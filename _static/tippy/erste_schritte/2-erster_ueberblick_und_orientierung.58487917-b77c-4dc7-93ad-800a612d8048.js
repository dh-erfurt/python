selector_to_html = {"a[href=\"#zahlen-als-variablen-deklarieren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zahlen als Variablen deklarieren<a class=\"headerlink\" href=\"#zahlen-als-variablen-deklarieren\" title=\"Link to this heading\">#</a></h2><p>Nicht nur Texte (Strings), sondern auch Zahlen lassen sich als Variablen speichern. Mit <code class=\"docutils literal notranslate\"><span class=\"pre\">print</span></code> k\u00f6nnen wir diese Werte wiederum ausgeben.</p>", "a[href=\"#ausgaben-ubersichtlicher-gestalten\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Ausgaben \u00fcbersichtlicher gestalten<a class=\"headerlink\" href=\"#ausgaben-ubersichtlicher-gestalten\" title=\"Link to this heading\">#</a></h2><p>Wenn wir mehrere Variablen ausgeben m\u00f6chten, ist es oft sinnvoll, die Ausgabe zu beschriften. So behalten wir leichter den \u00dcberblick.</p>", "a[href=\"#variablen-deklarieren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Variablen deklarieren<a class=\"headerlink\" href=\"#variablen-deklarieren\" title=\"Link to this heading\">#</a></h2><p>In Python werden Variablen genutzt, um Werte zu speichern. Eine Variable ist ein abstrakter Platzhalter f\u00fcr Daten, die wir im Programm weiterverwenden m\u00f6chten. Wir k\u00f6nnen ihr einen Namen geben und anschlie\u00dfend einen Wert zuweisen.</p><p>Ein erstes Beispiel:</p>", "a[href=\"#erster-uberblick-und-orientierung\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Erster \u00dcberblick und Orientierung<a class=\"headerlink\" href=\"#erster-uberblick-und-orientierung\" title=\"Link to this heading\">#</a></h1><h2>Variablen deklarieren<a class=\"headerlink\" href=\"#variablen-deklarieren\" title=\"Link to this heading\">#</a></h2><p>In Python werden Variablen genutzt, um Werte zu speichern. Eine Variable ist ein abstrakter Platzhalter f\u00fcr Daten, die wir im Programm weiterverwenden m\u00f6chten. Wir k\u00f6nnen ihr einen Namen geben und anschlie\u00dfend einen Wert zuweisen.</p><p>Ein erstes Beispiel:</p>"}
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
