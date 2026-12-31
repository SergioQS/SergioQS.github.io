/*
 * Runs the Python of the writing panel's "Gráfica Python" cells, in the browser, with Pyodide
 * (https://pyodide.org). It works in a Web Worker, so the panel never freezes and a run can be
 * stopped. Used by admin/admin.js (section 6); nothing here runs on the public site.
 *
 * in:  { id, code }
 * out: { id, status }                           what it is doing
 *      { id, ok: true, pngs, figures, output }  every figure drawn, as PNG (at most 24)
 *      { id, ok: false, error, output }         the Python error
 */
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

const SETUP = `
import io, os, sys, traceback, warnings
os.environ["MPLBACKEND"] = "AGG"
import matplotlib
import matplotlib.pyplot as plt

MAX_FIGURES = 24
_close, _clf = plt.close, plt.clf

def _panel_run(code):
    _close("all")
    matplotlib.rcdefaults()
    matplotlib.use("AGG")
    pngs = []

    # Keep a figure as it is now. Code often closes or clears its figures (after savefig, in a
    # loop), so they are kept at that moment and not only at the end.
    def keep(number):
        figure = plt.figure(number)
        if not (figure.axes or figure.texts or figure.images or figure.subfigs):
            return
        buffer = io.BytesIO()
        figure.savefig(buffer, format="png", dpi=200, bbox_inches="tight")
        png = buffer.getvalue()
        if png not in pngs:
            pngs.append(png)

    def keep_open():
        for number in plt.get_fignums():
            keep(number)

    def close(fig=None):
        if fig == "all":
            keep_open()
        elif plt.get_fignums():
            current = plt.gcf().number
            number = current if fig is None else getattr(fig, "number", fig)
            if isinstance(number, str):
                number = dict(zip(plt.get_figlabels(), plt.get_fignums())).get(number)
            if number in plt.get_fignums():
                keep(number)
                plt.figure(current)
        _close(fig)

    def clf():
        if plt.get_fignums():
            keep(plt.gcf().number)
        _clf()

    # as in a notebook: show() shows the open figures, and the next plot starts a new one
    def show(*args, **kwargs):
        keep_open()
        _close("all")

    plt.close, plt.clf, plt.show = close, clf, show
    out = io.StringIO()
    old = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = out
    try:
        with warnings.catch_warnings():
            # Matplotlib's notes about its own internals, not about the cell's code
            warnings.simplefilter("ignore", matplotlib.MatplotlibDeprecationWarning)
            # every cell starts from zero, so the code readers see is complete
            exec(compile(code, "<celda>", "exec"), {"__name__": "__main__"})
            keep_open()
        return {"ok": True, "pngs": pngs[:MAX_FIGURES], "figures": len(pngs), "output": out.getvalue()}
    except BaseException as error:
        # only the lines about the cell's own code
        lines = traceback.format_exception_only(type(error), error)
        numbers = [f.lineno for f in traceback.extract_tb(error.__traceback__) if f.filename == "<celda>"]
        text = "".join(lines).strip()
        if numbers:
            text = "Línea %d: %s" % (numbers[-1], text)
        return {"ok": False, "error": text, "output": out.getvalue()}
    finally:
        sys.stdout, sys.stderr = old
        plt.close, plt.clf = _close, _clf
        _close("all")
`;

let ready = null;
function start(url) {
  if (!ready) {
    ready = (async () => {
      const { loadPyodide } = await import(url + "pyodide.mjs");
      const pyodide = await loadPyodide({ indexURL: url });
      await pyodide.loadPackage(["matplotlib", "micropip"], { messageCallback: () => {} });
      pyodide.runPython(SETUP);
      return pyodide;
    })();
    ready.catch(() => (ready = null));
  }
  return ready;
}

// Libraries the code imports: from Pyodide when it has them, otherwise from PyPI
async function loadImports(pyodide, code) {
  await pyodide.loadPackagesFromImports(code, { messageCallback: () => {} });
  const { find_imports } = pyodide.pyimport("pyodide.code");
  const { find_spec } = pyodide.pyimport("importlib.util");
  const micropip = pyodide.pyimport("micropip");
  for (const name of find_imports(code).toJs()) {
    if (find_spec(name.split(".")[0])) continue;
    try {
      await micropip.install(name.split(".")[0]);
    } catch (e) {
      // the run itself then says: ModuleNotFoundError
    }
  }
}

async function run({ id, code, url }) {
  const status = (text) => self.postMessage({ id, status: text });
  try {
    if (!ready) status("Descargando Python (solo la primera vez en esta sesión)…");
    const pyodide = await start(url || PYODIDE_URL);
    status("Cargando librerías…");
    await loadImports(pyodide, code);
    status("Ejecutando…");
    const result = pyodide.globals.get("_panel_run")(code);
    const answer = Object.assign({ id }, result.toJs({ dict_converter: Object.fromEntries }));
    result.destroy();
    self.postMessage(answer);
  } catch (error) {
    self.postMessage({ id, ok: false, output: "", error: "No se pudo ejecutar Python: " + String((error && error.message) || error) });
  }
}

// one run at a time, in order
let queue = Promise.resolve();
self.onmessage = (event) => {
  queue = queue.then(() => run(event.data));
};
