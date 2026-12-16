selector_to_html = {"a[href=\"#vergleichsoperatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Vergleichsoperatoren<a class=\"headerlink\" href=\"#vergleichsoperatoren\" title=\"Link to this heading\">#</a></h2><p>Vergleichsoperatoren pr\u00fcfen Relationen zwischen Werten und liefern als Ergebnis einen Booleschen Wert (<code class=\"docutils literal notranslate\"><span class=\"pre\">True</span></code> oder <code class=\"docutils literal notranslate\"><span class=\"pre\">False</span></code>).</p>", "a[href=\"#ubung\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcbung<a class=\"headerlink\" href=\"#ubung\" title=\"Link to this heading\">#</a></h3><p>Was ergeben die folgenden Ausdr\u00fccke?</p><p><code class=\"docutils literal notranslate\"><span class=\"pre\">(5</span> <span class=\"pre\">&gt;</span> <span class=\"pre\">2)</span> <span class=\"pre\">and</span> <span class=\"pre\">(3</span> <span class=\"pre\">==</span> <span class=\"pre\">3)</span></code></p>", "a[href=\"#mathematische-operatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Mathematische Operatoren<a class=\"headerlink\" href=\"#mathematische-operatoren\" title=\"Link to this heading\">#</a></h2><p>Mit den Grundrechenarten k\u00f6nnen wir Zahlen berechnen.</p>", "a[href=\"#operatoren-mit-strings-und-sequenzen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Operatoren mit Strings und Sequenzen<a class=\"headerlink\" href=\"#operatoren-mit-strings-und-sequenzen\" title=\"Link to this heading\">#</a></h2><p>Operatoren k\u00f6nnen auch mit Texten und Listen genutzt werden. Besonders n\u00fctzlich ist hier der Operator <code class=\"docutils literal notranslate\"><span class=\"pre\">in</span></code>.</p>", "a[href=\"#ubersicht-zu-operatoren\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcbersicht zu Operatoren:<a class=\"headerlink\" href=\"#ubersicht-zu-operatoren\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#operatoren\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operatoren<a class=\"headerlink\" href=\"#operatoren\" title=\"Link to this heading\">#</a></h1><p>Python-Operatoren werden verwendet, um Operationen mit Variablen und Werten durchzuf\u00fchren.</p>", "a[href=\"#logische-operatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Logische Operatoren<a class=\"headerlink\" href=\"#logische-operatoren\" title=\"Link to this heading\">#</a></h2><p>Logische Operatoren verkn\u00fcpfen Boolesche Ausdr\u00fccke:</p>", "a[href=\"#zusammenfassung-zentrale-operatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zusammenfassung zentrale Operatoren<a class=\"headerlink\" href=\"#zusammenfassung-zentrale-operatoren\" title=\"Link to this heading\">#</a></h2><h3>\u00dcbersicht zu Operatoren:<a class=\"headerlink\" href=\"#ubersicht-zu-operatoren\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#id1\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcbung<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h3><p>Deklarieren Sie zwei Zahlen als Variablen. Pr\u00fcfen Sie die Variablen auf folgende Fragen:</p>"}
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
