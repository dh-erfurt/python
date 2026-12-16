selector_to_html = {"a[href=\"#ubungen-generieren\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcbungen generieren<a class=\"headerlink\" href=\"#ubungen-generieren\" title=\"Link to this heading\">#</a></h3><p><strong>M\u00f6gliche Prompts:</strong></p>", "a[href=\"#code-erklaren\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Code erkl\u00e4ren<a class=\"headerlink\" href=\"#code-erklaren\" title=\"Link to this heading\">#</a></h3><p><strong>Beispiel-Prompt:</strong></p>", "a[href=\"#fehlersuche\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Fehlersuche<a class=\"headerlink\" href=\"#fehlersuche\" title=\"Link to this heading\">#</a></h3><p>Fehlerhafter Code:</p>", "a[href=\"#welche-unterstutzung-kann-ki-bzw-ki-basierte-chatbots-beim-programmieren-geben\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Welche Unterst\u00fctzung kann KI (bzw. KI-basierte Chatbots) beim Programmieren geben?<a class=\"headerlink\" href=\"#welche-unterstutzung-kann-ki-bzw-ki-basierte-chatbots-beim-programmieren-geben\" title=\"Link to this heading\">#</a></h2><h3>Fragen beantworten<a class=\"headerlink\" href=\"#fragen-beantworten\" title=\"Link to this heading\">#</a></h3><p><strong>Beispiel-Prompt:</strong></p>", "a[href=\"#ki-als-hilfe-beim-programmieren\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">KI als Hilfe beim Programmieren<a class=\"headerlink\" href=\"#ki-als-hilfe-beim-programmieren\" title=\"Link to this heading\">#</a></h1><p><a class=\"reference internal\" href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-KI\"><span class=\"xref std std-term\">KI</span></a>-gest\u00fctzte Werkzeuge (z. B. Chatbots) k\u00f6nnen beim Schreiben, Verstehen und \u00dcberpr\u00fcfen von Code unterst\u00fctzen.</p><p>Ausprobieren kann man das z. B. mit <a class=\"reference external\" href=\"https://mistral.ai\">https://mistral.ai</a>, einem europ\u00e4ischen KI-Startup, das 2023 in Paris gegr\u00fcndet wurde, sich auf Open-Source-Sprachmodelle (u. a. Mistral) spezialisiert hat und auf Transparenz, Offenheit und Effizienz in KI setzt.</p>", "a[href=\"#fragen-beantworten\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Fragen beantworten<a class=\"headerlink\" href=\"#fragen-beantworten\" title=\"Link to this heading\">#</a></h3><p><strong>Beispiel-Prompt:</strong></p>", "a[href=\"#code-review-und-optimierung\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Code-Review und Optimierung<a class=\"headerlink\" href=\"#code-review-und-optimierung\" title=\"Link to this heading\">#</a></h3><p><strong>M\u00f6gliche Prompts:</strong></p>", "a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-KI\"]": "<dt id=\"term-KI\">KI</dt><dd><p>K\u00fcnstliche Intelligenz (vgl. <a class=\"reference internal\" href=\"../erste_schritte/6-programmierung_und_ki.html\"><span class=\"std std-doc\">KI als Hilfe beim Programmieren</span></a>)</p></dd>"}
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
