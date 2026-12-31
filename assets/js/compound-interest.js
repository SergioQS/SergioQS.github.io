// Interactive compound interest (_includes/compound_interest.liquid).
// Each month the total earns the monthly return and then receives the contribution, which stays the
// same amount for 30 years. Everything shown is divided by (1 + inflation)^years: today's money.
(function () {
  "use strict";

  var YEARS = 30;
  var MARKS = [10, 20, 30];
  var MAX = { initial: 1e12, contribution: 1e10, monthly: 7, yearly: 125.22, inflation: 20 };
  // Starting values, and how far the money sliders go, in each currency
  var CURRENCIES = {
    usd: { unit: "USD", initial: 0, contribution: 100, inflation: 0.03, sliders: { initial: [50000, 500], contribution: [2000, 25] } },
    cop: { unit: "COP", initial: 0, contribution: 400000, inflation: 0.071, sliders: { initial: [200e6, 1e6], contribution: [8e6, 50000] } },
  };
  var YEARLY_RETURN = 0.1;

  function english() {
    return document.documentElement.getAttribute("data-lang") === "en";
  }

  function percent(value) {
    return (value * 100).toFixed(2) + "%";
  }

  function whole(value) {
    return Math.round(value).toLocaleString("en-US");
  }

  // Spanish "billón" is the English "trillion"
  function money(value) {
    if (value < 1e6) return whole(value);
    var en = english();
    var large = value >= 1e12;
    var units = +(value / (large ? 1e12 : 1e6)).toFixed(value < 1e9 || large ? 2 : 0);
    var name = large ? (en ? " trillion" : " billones") : en ? " million" : " millones";
    if (!en && units === 1) name = large ? " billón" : " millón";
    return units.toLocaleString("en-US") + name;
  }

  function axisLabel(value) {
    var unit = value >= 1e12 ? 1e12 : value >= 1e6 ? 1e6 : 1;
    return (+(value / unit).toPrecision(3)).toLocaleString("en-US") + (unit === 1 ? "" : unit === 1e6 ? " M" : english() ? " T" : " B");
  }

  // "400,000", "400.000" and "400000" are the same amount; one or two final decimals are dropped
  function amount(text) {
    var digits = text
      .trim()
      .replace(/[.,]\d{1,2}$/, "")
      .replace(/\D/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function setup(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    var chart = root.querySelector(".ci-chart");
    var inputs = root.querySelectorAll("input[data-ci]");
    var monthly = Math.pow(1 + YEARLY_RETURN, 1 / 12) - 1;
    var plans = {
      usd: Object.assign({}, CURRENCIES.usd),
      cop: Object.assign({}, CURRENCIES.cop),
    };
    var plan = plans.usd; // each currency keeps its own amounts and inflation
    var year = null; // the one under the pointer

    function totalAt(t) {
      var growth = Math.pow(1 + monthly, 12 * t);
      var added = monthly > 1e-9 ? (growth - 1) / monthly : 12 * t;
      return (plan.initial * growth + plan.contribution * added) / Math.pow(1 + plan.inflation, t);
    }

    function draw(source) {
      var en = english();
      var yearly = Math.pow(1 + monthly, 12) - 1;
      var real = (1 + yearly) / (1 + plan.inflation) - 1;
      var rates = { monthly: monthly, yearly: yearly, inflation: plan.inflation };

      inputs.forEach(function (input) {
        var name = input.dataset.ci;
        var slider = plan.sliders[name];
        if (slider && input.type === "range") {
          input.max = slider[0];
          input.step = slider[1];
        }
        if (input === source) return; // never rewrite the box or slider being used
        if (slider) input.value = input.type === "range" ? plan[name] : whole(plan[name]);
        else input.value = +(rates[name] * 100).toFixed(name === "monthly" ? 3 : 2);
      });
      root.querySelectorAll("[data-ci-currency]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(plans[button.dataset.ciCurrency] === plan));
      });
      root.querySelectorAll("[data-ci-unit]").forEach(function (unit) {
        unit.textContent = plan.unit;
      });

      var maths = root.querySelector(".ci-maths");
      maths.innerHTML =
        (en ? "Yearly return after inflation: " : "Rendimiento anual después de la inflación: ") +
        (1 + yearly).toFixed(4) +
        " ÷ " +
        (1 + plan.inflation).toFixed(3) +
        " − 1 = <strong>" +
        percent(real) +
        "</strong>";

      // chart: usual (linear) scale, on narrow screens in a smaller box so its text stays readable
      var narrow = (chart.clientWidth || 680) < 520;
      var box = { width: narrow ? 380 : 680, right: narrow ? 366 : 662, top: 34, bottom: 288 };
      var highest = 0;
      for (var m = 0; m <= YEARS * 4; m++) highest = Math.max(highest, totalAt(m / 4));
      highest = highest || 1;
      var magnitude = Math.pow(10, Math.floor(Math.log10(highest / 4)));
      var step = [1, 2, 2.5, 5, 10].map((k) => k * magnitude).find((k) => highest / k <= 5);
      var top = Math.ceil(highest / step) * step;
      box.left = 16 + 7 * Math.max(5, axisLabel(top).length, axisLabel(step).length);
      var x = (t) => box.left + (t / YEARS) * (box.right - box.left);
      var y = (v) => box.bottom - (v / top) * (box.bottom - box.top);

      var svg = "";
      for (var i = 0; i * step <= top * 1.001; i++) {
        svg += '<path d="M' + box.left + " " + y(i * step) + "H" + box.right + '" stroke="var(--global-divider-color)"/>';
        svg += '<text x="' + (box.left - 8) + '" y="' + (y(i * step) + 4) + '" text-anchor="end">' + axisLabel(i * step) + "</text>";
      }
      for (var t = 0; t <= YEARS; t += narrow ? 10 : 5) {
        var last = t === YEARS;
        svg += '<text x="' + x(t) + '" y="308" text-anchor="' + (last ? "end" : "middle") + '">';
        svg += t + (last ? (en ? " years" : " años") : "") + "</text>";
      }
      var line = "";
      for (var q = 0; q <= YEARS * 4; q++) line += (q ? "L" : "M") + x(q / 4).toFixed(1) + " " + y(totalAt(q / 4)).toFixed(1);
      svg += '<path class="ci-curve" d="' + line + '" fill="none" stroke="var(--global-theme-color)" stroke-width="2.5"/>';
      if (year !== null) {
        svg +=
          '<path d="M' +
          x(year) +
          " " +
          box.top +
          "V" +
          box.bottom +
          '" stroke="var(--global-text-color-light)" stroke-dasharray="6 4" opacity="0.6"/>';
        svg += '<circle cx="' + x(year) + '" cy="' + y(totalAt(year)) + '" r="4" fill="var(--global-text-color-light)"/>';
      }
      MARKS.forEach(function (mark) {
        var at = y(totalAt(mark));
        // on the side the line does not go
        var side = mark === YEARS || totalAt(mark + 1) > totalAt(mark) ? "end" : "start";
        svg += '<circle cx="' + x(mark) + '" cy="' + at + '" r="5" fill="var(--global-theme-color)"/>';
        svg += '<text class="ci-total" x="' + (x(mark) + (side === "end" ? 4 : -4)) + '" y="' + (at - 13) + '" text-anchor="';
        svg += side + '">' + money(totalAt(mark)) + "</text>";
      });
      chart.setAttribute("viewBox", "0 0 " + box.width + " 316");
      chart.innerHTML = svg;
      chart.box = box;
      chart.setAttribute(
        "aria-label",
        (en ? "Total in today's purchasing power: " : "Total en poder de compra de hoy: ") +
          MARKS.map((mark) => mark + (en ? " years, " : " años, ") + money(totalAt(mark)) + " " + plan.unit).join("; ")
      );

      var note = root.querySelector(".ci-year");
      if (!plan.initial && !plan.contribution) {
        note.textContent = en ? "Set a starting capital or a monthly contribution." : "Pon un capital inicial o un aporte mensual.";
      } else if (year === null) {
        note.textContent = en ? "Move over or tap the chart to see any year." : "Pasa el cursor o toca la gráfica para ver cualquier año.";
      } else {
        note.textContent = (en ? "Year " : "Año ") + year + ": " + money(totalAt(year)) + " " + plan.unit;
      }

      root.querySelector(".ci-table tbody").innerHTML = MARKS.map(function (mark) {
        var cells = [mark + (en ? " years" : " años"), money(plan.initial + plan.contribution * 12 * mark), money(totalAt(mark))];
        return "<tr><td>" + cells.join("</td><td>") + "</td></tr>";
      }).join("");
    }

    inputs.forEach(function (input) {
      var name = input.dataset.ci;
      input.addEventListener("input", function () {
        var value = input.type === "text" ? amount(input.value) : parseFloat(input.value);
        if (!(value >= 0)) return;
        value = Math.min(value, MAX[name]);
        if (name === "monthly") monthly = value / 100;
        else if (name === "yearly") monthly = Math.pow(1 + value / 100, 1 / 12) - 1;
        else if (name === "inflation") plan.inflation = value / 100;
        else plan[name] = value;
        draw(input);
      });
      input.addEventListener("change", function () {
        draw(input.type === "range" ? input : null);
      });
    });
    root.querySelectorAll("[data-ci-currency]").forEach(function (button) {
      button.addEventListener("click", function () {
        plan = plans[button.dataset.ciCurrency];
        draw();
      });
    });
    function follow(event) {
      var area = chart.getBoundingClientRect();
      var box = chart.box;
      var at = ((event.clientX - area.left) / area.width) * box.width;
      year = Math.max(0, Math.min(YEARS, Math.round(((at - box.left) / (box.right - box.left)) * YEARS)));
      draw(document.activeElement);
    }
    chart.addEventListener("pointermove", follow);
    chart.addEventListener("pointerdown", follow);
    chart.addEventListener("pointerleave", function (event) {
      if (event.pointerType !== "mouse") return; // on a phone the year stays after the tap
      year = null;
      draw(document.activeElement);
    });
    document.addEventListener("site-lang-change", () => draw());
    window.addEventListener("resize", () => draw(document.activeElement));
    draw();
  }

  function start() {
    document.querySelectorAll("[data-compound-interest]").forEach(setup);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
