selector_to_html = {"a[href=\"#webressourcen-und-bucher\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Webressourcen und B\u00fccher<a class=\"headerlink\" href=\"#webressourcen-und-bucher\" title=\"Link to this heading\">#</a></h1><p>Offizielle Python-Dokumentation:\n<a class=\"reference external\" href=\"https://www.python.org/doc\">https://www.python.org/doc</a></p><p>Kurzdokumentation auf W3Schools (mit kurzen Erkl\u00e4rungen und Code-Beispielen in Web-Editor zum direkten Ausprobieren):\n<a class=\"reference external\" href=\"https://www.w3schools.com/python\">https://www.w3schools.com/python</a></p>", "a[href=\"#bucher-und-tutorials-fur-weitergehende-beschaftigung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">B\u00fccher und Tutorials f\u00fcr weitergehende Besch\u00e4ftigung<a class=\"headerlink\" href=\"#bucher-und-tutorials-fur-weitergehende-beschaftigung\" title=\"Link to this heading\">#</a></h2><p><strong>openHPI: Python \u2013 schnell und intensiv Programmieren lernen</strong>\nAuf 4 Wochen angelegter Grundlagenkurs\n<a class=\"reference external\" href=\"https://open.hpi.de/courses/python2024\">https://open.hpi.de/courses/python2024</a></p><p><strong>Al Sweigart, Automate the Boring Stuff with Python</strong>\nDas Buch kann kostenlos online gelesen werden.\nFokus auf die Nutzung von Python mit der Kommandozeile und auf Beispiele zur Verarbeitung von Dokumenten und Tabellen\n<a class=\"reference external\" href=\"https://automatetheboringstuff.com\">https://automatetheboringstuff.com</a></p>"}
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
