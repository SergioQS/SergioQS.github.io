// Interactive compound interest (_includes/compound_interest.liquid).
// yearly = (1 + monthly)^12 - 1 real = (1 + yearly) / (1 + inflation) - 1
(function () {
  "use strict";

  var YEARS = 30;
  var MAX = { monthly: 7, yearly: 125.22, inflation: 20 };
  var BOX = { width: 680, left: 68, right: 662, top: 14, bottom: 268 };

  function english() {
    return document.documentElement.getAttribute("data-lang") === "en";
  }

  function percent(value) {
    return (value * 100).toFixed(2) + "%";
  }

  function multiple(value) {
    if (value < 1000) return value.toFixed(2);
    if (value < 1e6) return Math.round(value).toLocaleString("en-US");
    var millions = value / 1e6;
    var text = millions < 1000 ? millions.toFixed(2) : Math.round(millions).toLocaleString("en-US");
    return text + (english() ? " million" : " millones");
  }

  function axisLabel(value) {
    return value >= 1e6 ? (+(value / 1e6).toPrecision(3)).toLocaleString("en-US") + " M" : (+value.toPrecision(3)).toLocaleString("en-US");
  }

  function setup(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "true";
    var chart = root.querySelector(".ci-chart");
    var monthly = 0.01;
    var inflation = 0.071;
    var year = 20;

    function draw(source) {
      var en = english();
      var yearly = Math.pow(1 + monthly, 12) - 1;
      var real = (1 + yearly) / (1 + inflation) - 1;
      var values = { monthly: monthly, yearly: yearly, inflation: inflation };
      var nominalAt = (t) => Math.pow(1 + yearly, t);
      var realAt = (t) => Math.pow(1 + real, t);

      root.querySelectorAll("input[data-ci]").forEach(function (input) {
        // never rewrite the box or slider being used
        if (input !== source) input.value = +(values[input.dataset.ci] * 100).toFixed(input.dataset.ci === "monthly" ? 3 : 2);
      });
      root.querySelectorAll("[data-ci-inflation]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(Math.abs(button.dataset.ciInflation / 100 - inflation) < 1e-9));
      });

      var meaning;
      if (real > 1e-5) {
        var double = (Math.log(2) / Math.log(1 + real)).toFixed(1);
        meaning = en
          ? "Your purchasing power doubles every <strong>" + double + " years</strong>."
          : "Tu poder de compra se duplica cada <strong>" + double + " años</strong>.";
      } else if (real < -1e-5) {
        meaning = en
          ? "With this inflation you <strong>lose purchasing power</strong>, even if you have more money."
          : "Con esta inflación <strong>pierdes poder de compra</strong>, aunque tengas más dinero.";
      } else meaning = en ? "Your purchasing power stays the same." : "Tu poder de compra se queda igual.";
      root.querySelector(".ci-maths").innerHTML =
        (en ? "Yearly" : "Anual") +
        ": (1 + " +
        +monthly.toFixed(5) +
        ")<sup>12</sup> − 1 = <strong>" +
        percent(yearly) +
        "</strong><br>Real: " +
        (1 + yearly).toFixed(4) +
        " ÷ " +
        (1 + inflation).toFixed(3) +
        " − 1 = <strong>" +
        percent(real) +
        "</strong><br>" +
        meaning;

      // chart: usual (linear) scale, on narrow screens in a smaller box so its text stays readable
      var box = Object.assign({}, BOX);
      var width = chart.clientWidth || BOX.width;
      if (width < 520) {
        box.width = 380;
        box.right = 366;
        box.left = 58;
      }
      var top = Math.max(nominalAt(YEARS), realAt(YEARS), 1.2);
      var magnitude = Math.pow(10, Math.floor(Math.log10(top / 4)));
      var step = [1, 2, 2.5, 5, 10].map((k) => k * magnitude).find((k) => top / k <= 5);
      top = Math.ceil(top / step) * step;
      var x = (t) => box.left + (t / YEARS) * (box.right - box.left);
      var y = (v) => box.bottom - (v / top) * (box.bottom - box.top);
      var line = function (at) {
        var path = "";
        for (var t = 0; t <= YEARS; t += 0.25) path += (t ? "L" : "M") + x(t).toFixed(1) + " " + y(at(t)).toFixed(1);
        return path;
      };
      var svg = "";
      for (var i = 0; i * step <= top * 1.001; i++) {
        svg += '<path d="M' + box.left + " " + y(i * step) + "H" + box.right + '" stroke="var(--global-divider-color)"/>';
        svg += '<text x="' + (box.left - 8) + '" y="' + (y(i * step) + 4) + '" text-anchor="end">' + axisLabel(i * step) + "</text>";
      }
      for (var t = 0; t <= YEARS; t += box.width < 520 ? 10 : 5) {
        var last = t === YEARS;
        svg +=
          '<text x="' +
          (last ? box.right : x(t)) +
          '" y="288" text-anchor="' +
          (last ? "end" : "middle") +
          '">' +
          t +
          (last ? (en ? " years" : " años") : "") +
          "</text>";
      }
      svg += '<path d="' + line(nominalAt) + '" fill="none" stroke="var(--global-text-color-light)" stroke-width="2" stroke-dasharray="2 4"/>';
      svg += '<path d="' + line(realAt) + '" fill="none" stroke="var(--global-theme-color)" stroke-width="2.5"/>';
      svg +=
        '<path d="M' +
        x(year) +
        " " +
        box.top +
        "V" +
        box.bottom +
        '" stroke="var(--global-text-color-light)" stroke-dasharray="6 4" opacity="0.6"/>';
      svg += '<circle cx="' + x(year) + '" cy="' + y(nominalAt(year)) + '" r="4" fill="var(--global-text-color-light)"/>';
      svg += '<circle cx="' + x(year) + '" cy="' + y(realAt(year)) + '" r="5" fill="var(--global-theme-color)"/>';
      chart.setAttribute("viewBox", "0 0 " + box.width + " 296");
      chart.innerHTML = svg;
      chart.box = box;
      chart.setAttribute(
        "aria-label",
        en
          ? "After 30 years 1 becomes " + multiple(nominalAt(YEARS)) + "; in purchasing power, " + multiple(realAt(YEARS))
          : "A 30 años, 1 se vuelve " + multiple(nominalAt(YEARS)) + "; en poder de compra, " + multiple(realAt(YEARS))
      );
      root.querySelector(".ci-year").textContent = en
        ? "Year " + year + ": 1 becomes " + multiple(nominalAt(year)) + ", which buys what " + multiple(realAt(year)) + " buys today."
        : "Año " + year + ": 1 se vuelve " + multiple(nominalAt(year)) + ", que compra lo que hoy compran " + multiple(realAt(year)) + ".";

      root.querySelector(".ci-table tbody").innerHTML = [1, 5, 10, 20, 30]
        .map(function (t) {
          var term = t + (en ? (t > 1 ? " years" : " year") : t > 1 ? " años" : " año");
          return (
            "<tr><td>" + [term, multiple(nominalAt(t)), multiple(Math.pow(1 + inflation, t)), multiple(realAt(t))].join("</td><td>") + "</td></tr>"
          );
        })
        .join("");
    }

    root.querySelectorAll("input[data-ci]").forEach(function (input) {
      var name = input.dataset.ci;
      input.addEventListener("input", function () {
        var value = parseFloat(input.value);
        if (!(value >= 0)) return;
        value = Math.min(value, MAX[name]) / 100;
        if (name === "monthly") monthly = value;
        else if (name === "yearly") monthly = Math.pow(1 + value, 1 / 12) - 1;
        else inflation = value;
        draw(input);
      });
      input.addEventListener("change", function () {
        draw(input.type === "range" ? input : null);
      });
    });
    root.querySelectorAll("[data-ci-inflation]").forEach(function (button) {
      button.addEventListener("click", function () {
        inflation = button.dataset.ciInflation / 100;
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
