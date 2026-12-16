selector_to_html = {"a[href=\"#die-programmiersprache-python\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Die Programmiersprache Python<a class=\"headerlink\" href=\"#die-programmiersprache-python\" title=\"Link to this heading\">#</a></h1><h2>Was ist Programmierung?<a class=\"headerlink\" href=\"#was-ist-programmierung\" title=\"Link to this heading\">#</a></h2><p>Programmierung \u201cbezeichnet die T\u00e4tigkeit, Computerprogramme zu erstellen\u201d (<a class=\"reference external\" href=\"https://de.wikipedia.org/wiki/Programmierung\">Wikipedia</a>).\nProgramme enthalten eine Reihe von Anweisungen, die der Computer Schritt f\u00fcr Schritt ausf\u00fchrt. Ziel ist es, durch den geschriebenen Code Aufgaben automatisiert ausf\u00fchren zu lassen oder Probleme zu l\u00f6sen.</p><p>Computer \u201everstehen\u201c nur einfache, klare Anweisungen. Daher ist es Aufgabe der Programmierenden, komplexe Abl\u00e4ufe in kleine, verst\u00e4ndliche Schritte zu zerlegen.</p>", "a[href=\"#programmierung-im-weiteren-sinne\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Programmierung im weiteren Sinne<a class=\"headerlink\" href=\"#programmierung-im-weiteren-sinne\" title=\"Link to this heading\">#</a></h3><p>Programmierarbeit umfasst mehr als nur das Schreiben von Code:</p>", "a[href=\"#warum-python\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Warum Python?<a class=\"headerlink\" href=\"#warum-python\" title=\"Link to this heading\">#</a></h3><p>Python bietet mehrere Vorteile, die es besonders f\u00fcr Einsteiger*innen attraktiv machen:</p>", "a[href=\"#was-ist-programmierung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Was ist Programmierung?<a class=\"headerlink\" href=\"#was-ist-programmierung\" title=\"Link to this heading\">#</a></h2><p>Programmierung \u201cbezeichnet die T\u00e4tigkeit, Computerprogramme zu erstellen\u201d (<a class=\"reference external\" href=\"https://de.wikipedia.org/wiki/Programmierung\">Wikipedia</a>).\nProgramme enthalten eine Reihe von Anweisungen, die der Computer Schritt f\u00fcr Schritt ausf\u00fchrt. Ziel ist es, durch den geschriebenen Code Aufgaben automatisiert ausf\u00fchren zu lassen oder Probleme zu l\u00f6sen.</p><p>Computer \u201everstehen\u201c nur einfache, klare Anweisungen. Daher ist es Aufgabe der Programmierenden, komplexe Abl\u00e4ufe in kleine, verst\u00e4ndliche Schritte zu zerlegen.</p>", "a[href=\"#id1\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Die Programmiersprache Python<a class=\"headerlink\" href=\"#id1\" title=\"Link to this heading\">#</a></h2><p>Python wurde in den 1990er Jahren vom niederl\u00e4ndischen Softwareentwickler Guido van Rossum entwickelt. 1994 erschien die erste Vollversion Python 1.0.</p><p>Ziel von Python war es, eine einfache und \u00fcbersichtliche Programmiersprache zu schaffen:</p>"}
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
