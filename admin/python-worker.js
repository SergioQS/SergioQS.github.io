/*
 * Runs the Python of the writing panel's "Gráfica Python" cells, in the browser, with Pyodide
 * (https://pyodide.org). It works in a Web Worker, so the panel never freezes and a run can be
 * stopped. Used by admin/admin.js (section 6); nothing here runs on the public site.
 *
 * in:  { id, code }
 * out: { id, status }                          what it is doing
 *      { id, ok: true, png, figures, output }  the last figure as PNG (null when none was drawn)
 *      { id, ok: false, error, output }        the Python error
 */
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

const SETUP = `
import io, os, sys, traceback, warnings
os.environ["MPLBACKEND"] = "AGG"
import matplotlib
import matplotlib.pyplot as plt

def _panel_run(code):
    plt.close("all")
    matplotlib.rcdefaults()
    matplotlib.use("AGG")
    plt.show = lambda *args, **kwargs: None  # the panel shows the figure itself
    out = io.StringIO()
    old = sys.stdout, sys.stderr
    sys.stdout = sys.stderr = out
    try:
        # every cell starts from zero, so the code readers see is complete
        exec(compile(code, "<celda>", "exec"), {"__name__": "__main__"})
        numbers = plt.get_fignums()
        png = None
        if numbers:
            buffer = io.BytesIO()
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")  # about saving, not about the cell's code
                plt.figure(numbers[-1]).savefig(buffer, format="png", dpi=200, bbox_inches="tight")
            png = buffer.getvalue()
        return {"ok": True, "png": png, "figures": len(numbers), "output": out.getvalue()}
    except BaseException as error:
        # only the lines about the cell's own code
        where = error.__traceback__
        while where and where.tb_frame.f_code.co_filename != "<celda>":
            where = where.tb_next
        lines = traceback.format_exception_only(type(error), error)
        numbers = [f.lineno for f in traceback.extract_tb(where) if f.filename == "<celda>"]
        text = "".join(lines).strip()
        if numbers:
            text = "Línea %d: %s" % (numbers[-1], text)
        return {"ok": False, "error": text, "output": out.getvalue()}
    finally:
        sys.stdout, sys.stderr = old
        plt.close("all")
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
    if (!answer.png) answer.png = null;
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
