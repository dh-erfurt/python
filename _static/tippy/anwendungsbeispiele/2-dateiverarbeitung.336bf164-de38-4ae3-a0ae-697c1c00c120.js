selector_to_html = {"a[href=\"#textdateien-schreiben\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Textdateien schreiben<a class=\"headerlink\" href=\"#textdateien-schreiben\" title=\"Link to this heading\">#</a></h2><p>Dementsprechend m\u00fcssen Dateien, die geschrieben werden sollen, mit dem passenden Modus ge\u00f6ffnet werden:</p>", "a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-CSV\"]": "<dt id=\"term-CSV\">CSV</dt><dd><p>Comma-Separated Values, Textformat f\u00fcr tabellarische Daten, deren Werte durch Kommas getrennt sind (vgl. <a class=\"reference internal\" href=\"../anwendungsbeispiele/2-dateiverarbeitung.html\"><span class=\"std std-doc\">Dateiverarbeitung</span></a>)</p></dd>", "a[href=\"#lesen-von-csv-dateien\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Lesen von <code class=\"docutils literal notranslate\"><span class=\"pre\">csv</span></code>-Dateien<a class=\"headerlink\" href=\"#lesen-von-csv-dateien\" title=\"Link to this heading\">#</a></h3><p>Die Spalten k\u00f6nnen \u00fcber Indizes angesprochen werden:</p>", "a[href=\"#arbeit-mit-csv-dateien\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Arbeit mit <code class=\"docutils literal notranslate\"><span class=\"pre\">csv</span></code>-Dateien<a class=\"headerlink\" href=\"#arbeit-mit-csv-dateien\" title=\"Link to this heading\">#</a></h2><p><em><a class=\"reference internal\" href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-CSV\"><span class=\"xref std std-term\">CSV</span></a> (comma-separated values)</em> ist ein Textdatenformat zum Speichern tabellarischer Daten. Jede Zeile entspricht einer Datenreihe, die Spaltenwerte sind jeweils getrennt durch Kommas (oder je nach Konvention auch anderen Trennzeichen, z. B. Semikolons). Python stellt zum Einlesen von <code class=\"docutils literal notranslate\"><span class=\"pre\">csv</span></code>-Dateien das <em>built-in</em> Modul <code class=\"docutils literal notranslate\"><span class=\"pre\">csv</span></code> zur Verf\u00fcgung, das zu Beginn des Codes importiert werden muss.</p>", "a[href=\"#schreiben-von-csv-dateien\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Schreiben von <code class=\"docutils literal notranslate\"><span class=\"pre\">csv</span></code>-Dateien<a class=\"headerlink\" href=\"#schreiben-von-csv-dateien\" title=\"Link to this heading\">#</a></h3><p>\u00c4hnlich funktioniert das Schreiben von <code class=\"docutils literal notranslate\"><span class=\"pre\">csv</span></code>-Dateien:</p>", "a[href=\"#dateiverarbeitung-dateien-lesen-schreiben\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Dateiverarbeitung: Dateien lesen/schreiben<a class=\"headerlink\" href=\"#dateiverarbeitung-dateien-lesen-schreiben\" title=\"Link to this heading\">#</a></h1><p>Die Arbeit mit Dateien ist eine grundlegende F\u00e4higkeit in der Programmierung. Python bietet daf\u00fcr einige Funktionen, mit denen man Dateien lesen, verarbeiten und schreiben kann.</p>", "a[href=\"#offnen-und-einlesen-einer-textdatei\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u00d6ffnen und Einlesen einer Textdatei<a class=\"headerlink\" href=\"#offnen-und-einlesen-einer-textdatei\" title=\"Link to this heading\">#</a></h2><p>Dazu muss man die Datei zun\u00e4chst \u00f6ffnen:</p>", "a[href=\"#aufgabe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Aufgabe<a class=\"headerlink\" href=\"#aufgabe\" title=\"Link to this heading\">#</a></h2><p>Legen Sie eine <code class=\"docutils literal notranslate\"><span class=\"pre\">txt</span></code>-Datei mit folgendem Text an:</p>"}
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
