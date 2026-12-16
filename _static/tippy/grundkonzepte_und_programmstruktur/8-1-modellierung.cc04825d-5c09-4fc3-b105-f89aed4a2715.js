selector_to_html = {"a[href=\"#schritte-der-modellierung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Schritte der Modellierung<a class=\"headerlink\" href=\"#schritte-der-modellierung\" title=\"Link to this heading\">#</a></h2><h3>1. Objekte identifizieren<a class=\"headerlink\" href=\"#objekte-identifizieren\" title=\"Link to this heading\">#</a></h3><p>Zun\u00e4chst werden die Dinge bestimmt, die im Programm dargestellt werden sollen.</p>", "a[href=\"#modellierung\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Modellierung<a class=\"headerlink\" href=\"#modellierung\" title=\"Link to this heading\">#</a></h1><p>Modellierung bezeichnet den Prozess, reale oder abstrakte Objekte und Prozesse so darzustellen, dass ein Computer sie verarbeiten kann.</p><p>In Python und der objektorientierten Programmierung werden reale Dinge als Objekte modelliert \u2013 zum Beispiel ein Bankkonto, ein Auto oder ein Kochrezept.</p>", "a[href=\"#objekte-identifizieren\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">1. Objekte identifizieren<a class=\"headerlink\" href=\"#objekte-identifizieren\" title=\"Link to this heading\">#</a></h3><p>Zun\u00e4chst werden die Dinge bestimmt, die im Programm dargestellt werden sollen.</p>", "a[href=\"#beziehungen-zwischen-objekten-berucksichtigen\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">4. Beziehungen zwischen Objekten ber\u00fccksichtigen<a class=\"headerlink\" href=\"#beziehungen-zwischen-objekten-berucksichtigen\" title=\"Link to this heading\">#</a></h3><p>Manchmal stehen Objekte in Beziehung zueinander.</p><p><strong>Beispiele</strong>:</p>", "a[href=\"#attribute-definieren\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">2. Attribute definieren<a class=\"headerlink\" href=\"#attribute-definieren\" title=\"Link to this heading\">#</a></h3><p>Attribute speichern Daten, die ein Objekt charakterisieren.</p>", "a[href=\"#methoden-festlegen\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">3. Methoden festlegen<a class=\"headerlink\" href=\"#methoden-festlegen\" title=\"Link to this heading\">#</a></h3><p>Methoden beschreiben das Verhalten eines Objekts.</p>"}
skip_classes = ["headerlink", "sd-stretched-link"]

window.onload = function () {
    for (const [select, tip_html] of Object.entries(selector_to_html)) {
        const links = document.querySelectorAll(` ${select}`);
        for (const link of links) {
            if (skip_classes.some(c => link.classList.contains(c))) {
                continue;
            }

            tippy(link, {
                content: tip_html,
                allowHTML: true,
                arrow: true,
                placement: 'auto-start', maxWidth: 500, interactive: false,

            });
        };
    };
    console.log("tippy tips loaded!");
};
