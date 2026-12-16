selector_to_html = {"a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-HTML\"]": "<dt id=\"term-HTML\">HTML</dt><dd><p>Hypertext Markup Language, Auszeichnungssprache f\u00fcr die Struktur von Webseiten</p></dd>", "a[href=\"#beispiel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel<a class=\"headerlink\" href=\"#beispiel\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#wichtige-funktionen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Wichtige Funktionen<a class=\"headerlink\" href=\"#wichtige-funktionen\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#weiterfuhrende-informationen-und-literatur\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Weiterf\u00fchrende Informationen und Literatur<a class=\"headerlink\" href=\"#weiterfuhrende-informationen-und-literatur\" title=\"Link to this heading\">#</a></h2>", "a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-XML\"]": "<dt id=\"term-XML\">XML</dt><dd><p>Extensible Markup Language, Auszeichnungssprache f\u00fcr strukturierte Daten (vgl. <a class=\"reference internal\" href=\"../module_libraries/5-beautifulsoup.html\"><span class=\"std std-doc\">BeautifulSoup</span></a>)</p></dd>", "a[href=\"#aufgabe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Aufgabe<a class=\"headerlink\" href=\"#aufgabe\" title=\"Link to this heading\">#</a></h2><p>Sie haben folgendes XML-Dokument zu historischen Patientenbriefen (basierend auf <a class=\"reference external\" href=\"https://deutschestextarchiv.github.io/copadocs/\">CoPaDocs</a>):</p>", "a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-URL\"]": "<dt id=\"term-URL\">URL</dt><dd><p>Uniform Resource Locator, Adresse einer Ressource im Web</p></dd>", "a[href=\"#beautifulsoup\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">BeautifulSoup<a class=\"headerlink\" href=\"#beautifulsoup\" title=\"Link to this heading\">#</a></h1><p><em>BeautifulSoup</em> ist eine Python-Bibliothek zum Parsen von <a class=\"reference internal\" href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-HTML\"><span class=\"xref std std-term\">HTML</span></a>- und <a class=\"reference internal\" href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-XML\"><span class=\"xref std std-term\">XML</span></a>-Dokumenten.\nSie wird oft verwendet, um Webseiten zu \u201escrapen\u201c, d. h. Inhalte automatisiert aus HTML zu extrahieren, falls die Daten nicht \u00fcber eine <a class=\"reference internal\" href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-API\"><span class=\"xref std std-term\">API</span></a>-Schnittstelle zur Verf\u00fcgung gestellt werden.</p><p><em>Parsing</em> bezeichnet hierbei einen Prozess, bei dem ein Algorithmus eine Eingabe (z. B. HTML-Code) analysiert und in eine strukturierte Form (z. B. Baum) konvertiert, die f\u00fcr das Programm leicht durchsuchbar ist. Der <em>Parser</em> erkennt, wo Tags beginnen und enden, wie sie ineinander verschachtelt sind und welche Attribute sie besitzen.</p>", "a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-API\"]": "<dt id=\"term-API\">API</dt><dd><p>Application Programming Interface, Programmierschnittstelle, \u00fcber die Programme miteinander kommunizieren und Daten austauschen (vgl. <a class=\"reference internal\" href=\"../anwendungsbeispiele/6-api_verwenden.html\"><span class=\"std std-doc\">APIs</span></a>)</p></dd>"}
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
