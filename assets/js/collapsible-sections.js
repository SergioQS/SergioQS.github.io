// Posts with "collapsible: true": the text under each heading folds when the heading is clicked, and
// starts unfolded. A heading followed directly by another heading (a title for a group) stays as it is.
(function () {
  "use strict";

  var isHeading = (element) => /^H[2-6]$/.test(element.tagName);

  function start() {
    var content = document.getElementById("markdown-content");
    if (!content) return;
    Array.from(content.children)
      .filter(isHeading)
      .forEach(function (heading) {
        var next = heading.nextElementSibling;
        if (!next || isHeading(next)) return;
        var section = document.createElement("details");
        var summary = document.createElement("summary");
        section.className = "fold";
        section.open = true;
        content.insertBefore(section, heading);
        summary.appendChild(heading);
        section.appendChild(summary);
        while (section.nextSibling && !(section.nextSibling.nodeType === 1 && isHeading(section.nextSibling))) {
          section.appendChild(section.nextSibling);
        }
        // charts inside measure themselves again when they are shown
        section.addEventListener("toggle", () => window.dispatchEvent(new Event("resize")));
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
