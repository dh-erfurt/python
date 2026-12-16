selector_to_html = {"a[href=\"#zitierte-literatur\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zitierte Literatur<a class=\"headerlink\" href=\"#zitierte-literatur\" title=\"Link to this heading\">#</a></h2>", "a[href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-POS\"]": "<dt id=\"term-POS\">POS</dt><dd><p>Part of Speech, Wortart; beim POS-Tagging werden W\u00f6rtern automatisch Wortarten zugewiesen (vgl. <a class=\"reference internal\" href=\"../module_libraries/4-spacy.html\"><span class=\"std std-doc\">spaCy</span></a>)</p></dd>", "a[href=\"#aufgabe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Aufgabe<a class=\"headerlink\" href=\"#aufgabe\" title=\"Link to this heading\">#</a></h2><p>Wir betrachten diesen Beispieltext aus der Rhein-Ruhr-Zeitung vom 07.01.1919. [<a class=\"reference external\" href=\"https://www.deutsche-digitale-bibliothek.de/newspaper/item/ZBJ3S5LCHJIKSQHDTL4URASFOIV4RYXY?issuepage=8\">Quelle</a>]</p>", "a[href=\"#weiterfuhrende-informationen-und-literatur\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Weiterf\u00fchrende Informationen und Literatur<a class=\"headerlink\" href=\"#weiterfuhrende-informationen-und-literatur\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#wichtige-funktionen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Wichtige Funktionen<a class=\"headerlink\" href=\"#wichtige-funktionen\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#beispiel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel<a class=\"headerlink\" href=\"#beispiel\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#wichtige-anwendungsfelder\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Wichtige Anwendungsfelder<a class=\"headerlink\" href=\"#wichtige-anwendungsfelder\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#spacy\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">spaCy<a class=\"headerlink\" href=\"#spacy\" title=\"Link to this heading\">#</a></h1><p>Die Open-Source-Bibliothek <em>spaCy</em> bietet <a class=\"reference external\" href=\"https://dh-erfurt.github.io/digital-history/praxis/natural-language-processing.html\">Natural Language Processing (NLP)</a>-Funktionalit\u00e4t <span id=\"id1\">[<a class=\"reference internal\" href=\"../weiterfuehrende_informationen/1-zitierte_literatur.html#id5\" title=\"Matthew Honnibal, Ines Montani, Sofie Van Landeghem, and Adriane Boyd. spaCy: Industrial-strength Natural Language Processing in Python. Zenodo, 2020. doi:10.5281/zenodo.1212303.\">HMVLB20</a>]</span>. <em>spaCy</em> ist linguistisch motiviert und arbeitet mit Tokenisierung, Lemmatisierung, <a class=\"reference internal\" href=\"../weiterfuehrende_informationen/4-abkuerzungen.html#term-POS\"><span class=\"xref std std-term\">POS</span></a>-Tagging etc., um z.B. Satzstrukturen zu erkennen, W\u00f6rter zu kategorisieren oder Named Entities zu identifizieren.</p><p>Um <em>spaCy</em> zu verwenden, muss zun\u00e4chst ein Sprachmodell geladen werden, das auf einer bestimmten Sprache trainiert wurde. Anschlie\u00dfend wird der Text durch eine Pipeline geschickt, in der er tokenisiert (in W\u00f6rter und Satzzeichen zerlegt), getaggt (Wortarten und grammatische Funktionen zugewiesen) und nach Named Entities (z. B. Personen- oder Ortsnamen) durchsucht wird. Die Ergebnisse werden in einem strukturierten Doc-Objekt gespeichert, das sich gezielt durchsuchen l\u00e4sst.</p>"}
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
