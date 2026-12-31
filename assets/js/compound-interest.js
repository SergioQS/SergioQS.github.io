// Interactive compound interest (_includes/compound_interest.liquid).
// Everything is in today's money. The contribution rises with inflation, so it is always the same amount
// of today's money, and both it and the capital grow at the real return: (1 + yearly) / (1 + inflation) - 1.
(function () {
  "use strict";

  var YEARS = 30;
  var MARKS = [10, 20, 30];
  var MAX = { initial: 1e12, contribution: 1e10, monthly: 7, yearly: 125.22, inflation: 20, alternative: 20 };
  // Yearly inflation used to start with, and to turn a return in dollars into pesos and back
  // (relative purchasing power parity: the dollar rises by the difference between both inflations)
  var DOLLAR = 0.03;
  var PESO = 0.071;
  // Safe alternatives, December 2026: average yield to maturity of the ETF IB01 (29th, ishares.com) and
  // average 360-day CDT (week of the 14th to the 20th, vanguardia.com)
  var IB01 = 0.0444;
  var CDT = 0.1254;
  var toPesos = (rate) => ((1 + rate) * (1 + PESO)) / (1 + DOLLAR) - 1;
  var toDollars = (rate) => ((1 + rate) * (1 + DOLLAR)) / (1 + PESO) - 1;
  // Starting values in each currency
  var CURRENCIES = {
    usd: {
      unit: "USD",
      initial: 0,
      contribution: 100,
      yearly: 0.1,
      inflation: DOLLAR,
      alternative: IB01,
      options: { ib01: IB01, cdt: toDollars(CDT) },
    },
    cop: {
      unit: "COP",
      initial: 0,
      contribution: 400000,
      yearly: 0.144,
      inflation: PESO,
      alternative: CDT,
      options: { ib01: toPesos(IB01), cdt: CDT },
    },
  };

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
  function money(value, short) {
    if (value <= -0.5) return "−" + money(-value, short);
    if (value < 1e6) return whole(value);
    var en = english();
    var large = value >= 1e12;
    var units = +(value / (large ? 1e12 : 1e6)).toFixed(value < 1e9 || large ? 2 : 0);
    if (short) return units.toLocaleString("en-US") + (large ? (en ? " T" : " B") : " M");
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
    var plans = {
      usd: Object.assign({}, CURRENCIES.usd),
      cop: Object.assign({}, CURRENCIES.cop),
    };
    var plan = plans.usd; // each currency keeps its own values
    var year = null; // the one under the pointer

    // in today's money, at a yearly return
    function grow(t, yearly) {
      var month = Math.pow((1 + yearly) / (1 + plan.inflation), 1 / 12) - 1;
      var growth = Math.pow(1 + month, 12 * t);
      var added = Math.abs(month) > 1e-9 ? (growth - 1) / month : 12 * t;
      return plan.initial * growth + plan.contribution * added;
    }
    var totalAt = (t) => grow(t, plan.yearly);
    var putAt = (t) => plan.initial + plan.contribution * 12 * t;

    function draw(source) {
      var en = english();
      var real = (1 + plan.yearly) / (1 + plan.inflation) - 1;
      var rates = {
        monthly: Math.pow(1 + plan.yearly, 1 / 12) - 1,
        yearly: plan.yearly,
        inflation: plan.inflation,
        alternative: plan.alternative,
      };

      inputs.forEach(function (input) {
        var name = input.dataset.ci;
        if (input === source) return; // never rewrite the box being used
        if (input.type === "text") input.value = whole(plan[name]);
        else input.value = +(rates[name] * 100).toFixed(name === "monthly" ? 3 : 2);
      });
      root.querySelectorAll("[data-ci-currency]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(plans[button.dataset.ciCurrency] === plan));
      });
      root.querySelectorAll("[data-ci-unit]").forEach(function (unit) {
        unit.textContent = plan.unit;
      });

      root.querySelectorAll("[data-ci-alternative]").forEach(function (button) {
        var rate = plan.options[button.dataset.ciAlternative];
        button.querySelector("[data-ci-rate]").textContent = percent(rate);
        button.setAttribute("aria-pressed", String(Math.abs(rate - plan.alternative) < 1e-9));
      });

      var other = grow(YEARS, plan.alternative);
      var difference = totalAt(YEARS) - other;
      var amountText = "<strong>" + money(Math.abs(difference)) + " " + plan.unit + "</strong>";
      var chosen = Object.keys(plan.options).find((name) => Math.abs(plan.options[name] - plan.alternative) < 1e-9);
      var rate = +(plan.alternative * 100).toFixed(2) + "%";
      var against = en
        ? "Against " + ({ ib01: "the IB01 bond ETF", cdt: "the Colombian CDT" }[chosen] || "an alternative at " + rate)
        : "Frente " + ({ ib01: "al Bono IB01", cdt: "al CDT colombiano" }[chosen] || "a una alternativa al " + rate);
      var verdict;
      if (Math.abs(difference) < 0.5) {
        verdict = en ? against + " you come out even." : against + " quedas igual.";
      } else if (en) {
        verdict = against + " you <strong>" + (difference > 0 ? "gain" : "lose") + "</strong> " + amountText;
        verdict += " of today in 30 years. There you would have " + money(other) + ".";
      } else {
        verdict = against + " <strong>" + (difference > 0 ? "ganas" : "pierdes") + "</strong> " + amountText;
        verdict += " de hoy a 30 años. Allí tendrías " + money(other) + ".";
      }
      root.querySelector(".ci-verdict").innerHTML = verdict;

      // chart: usual (linear) scale, on narrow screens in a smaller box so its text stays readable
      var narrow = (chart.clientWidth || 680) < 520;
      var box = { width: narrow ? 380 : 680, right: narrow ? 366 : 662, top: 26, bottom: 192 };
      var highest = 0;
      for (var m = 0; m <= YEARS * 4; m++) highest = Math.max(highest, totalAt(m / 4));
      highest = highest || 1;
      var magnitude = Math.pow(10, Math.floor(Math.log10(highest / 4)));
      var step = [1, 2, 2.5, 5, 10].map((k) => k * magnitude).find((k) => highest / k <= 4);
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
        svg += '<text x="' + x(t) + '" y="209" text-anchor="' + (last ? "end" : "middle") + '">';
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
      chart.setAttribute("viewBox", "0 0 " + box.width + " 214");
      chart.innerHTML = svg;
      chart.box = box;
      chart.setAttribute(
        "aria-label",
        (en ? "Total in today's money: " : "Total en dinero de hoy: ") +
          MARKS.map((mark) => mark + (en ? " years, " : " años, ") + money(totalAt(mark)) + " " + plan.unit).join("; ")
      );

      var note = root.querySelector(".ci-year");
      if (!plan.initial && !plan.contribution) {
        note.textContent = en ? "Set a starting capital or a monthly contribution." : "Pon un capital inicial o un aporte mensual.";
      } else if (year === null) {
        note.textContent = en
          ? narrow
            ? "Tap to see a year"
            : "Move over or tap the chart to see any year"
          : narrow
            ? "Toca para ver un año"
            : "Pasa el cursor o toca la gráfica para ver cualquier año";
      } else {
        note.textContent = (en ? "Year " : "Año ") + year + ": " + money(totalAt(year)) + " " + plan.unit;
      }

      root.querySelector(".ci-table tbody").innerHTML = MARKS.map(function (mark) {
        var cells = [
          mark + (en ? " years" : " años"),
          money(putAt(mark), narrow),
          money(totalAt(mark), narrow),
          money(totalAt(mark) - putAt(mark), narrow),
        ];
        return "<tr><td>" + cells.join("</td><td>") + "</td></tr>";
      }).join("");

      var pesos = plan === plans.cop;
      var fisher = "(1 + " + +plan.yearly.toFixed(4) + ") ÷ (1 + " + +plan.inflation.toFixed(4) + ") − 1 = <strong>" + percent(real) + "</strong>";
      var notes = en
        ? [
            "Everything is in today's money: inflation is already taken out.",
            "The monthly contribution rises with inflation, so it always buys the same.",
            "Real yearly return: " + fisher + ".",
            "Rates of December 2026: IB01 (US Treasury bonds of less than a year), 4.44% in dollars; average 360-day CDT, 12.54% in pesos.",
          ]
        : [
            "Todo está en dinero de hoy: ya se descontó la inflación.",
            "El aporte mensual sube con la inflación, así que siempre compra lo mismo.",
            "Rendimiento real anual: " + fisher + ".",
            "Tasas de diciembre de 2026: IB01 (bonos del Tesoro de EE. UU. a menos de un año), 4.44% en dólares; CDT promedio a 360 días, 12.54% en pesos.",
          ];
      if (pesos) {
        notes.push(
          en
            ? "The starting 14.4% is the S&P 500's 10% in dollars, turned into pesos: 1.10 × 1.071 ÷ 1.03 − 1. It assumes the dollar rises by the difference between inflation in Colombia (7.1%) and in the US (3%). The IB01 is converted the same way."
            : "El 14.4% inicial es el 10% del S&P 500 en dólares, pasado a pesos: 1.10 × 1.071 ÷ 1.03 − 1. Supone que el dólar sube según la diferencia entre la inflación de Colombia (7.1%) y la de EE. UU. (3%). El IB01 se convierte igual."
        );
      } else {
        notes.push(
          en
            ? "The CDT is turned into dollars assuming the dollar rises by the difference between inflation in Colombia (7.1%) and in the US (3%)."
            : "El CDT se pasa a dólares suponiendo que el dólar sube según la diferencia entre la inflación de Colombia (7.1%) y la de EE. UU. (3%)."
        );
      }
      root.querySelector(".ci-notes").innerHTML = "<li>" + notes.join("</li><li>") + "</li>";
    }

    inputs.forEach(function (input) {
      var name = input.dataset.ci;
      input.addEventListener("input", function () {
        var value = input.type === "text" ? amount(input.value) : parseFloat(input.value);
        if (!(value >= 0)) return;
        value = Math.min(value, MAX[name]);
        if (name === "monthly") plan.yearly = Math.pow(1 + value / 100, 12) - 1;
        else plan[name] = input.type === "text" ? value : value / 100;
        draw(input);
      });
      input.addEventListener("change", function () {
        draw();
      });
    });
    root.querySelectorAll("[data-ci-currency]").forEach(function (button) {
      button.addEventListener("click", function () {
        plan = plans[button.dataset.ciCurrency];
        draw();
      });
    });
    root.querySelectorAll("[data-ci-alternative]").forEach(function (button) {
      button.addEventListener("click", function () {
        plan.alternative = plan.options[button.dataset.ciAlternative];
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
