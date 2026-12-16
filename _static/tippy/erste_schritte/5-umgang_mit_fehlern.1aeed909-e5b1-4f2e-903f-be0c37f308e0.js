selector_to_html = {"a[href=\"#umgang-mit-fehlern\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Umgang mit Fehlern<a class=\"headerlink\" href=\"#umgang-mit-fehlern\" title=\"Link to this heading\">#</a></h1><p>Fehler geh\u00f6ren zum Programmieren dazu. Kaum ein Programm l\u00e4uft beim ersten Versuch fehlerfrei. Daher ist es wichtig, zu lernen, wie man Probleme erkennt, versteht und gezielt behebt. Diesen Prozess nennt man Debugging.</p><p>Einfache Fehler lassen sich oft schon aufsp\u00fcren, indem man sich mit <code class=\"docutils literal notranslate\"><span class=\"pre\">print</span></code>-Anweisungen den Programmablauf und Zwischenergebnisse ausgeben l\u00e4sst. Ebenso hilfreich ist es, Fehlermeldungen aufmerksam zu lesen und zu verstehen, da sie meist wertvolle Hinweise auf die Ursache enthalten.</p>", "a[href=\"../grundkonzepte_und_programmstruktur/7-fehlerbehandlung.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Fehlerbehandlung<a class=\"headerlink\" href=\"#fehlerbehandlung\" title=\"Link to this heading\">#</a></h1><p>Fehlerbehandlung ist ein wichtiger Bestandteil der Programmierung. Sie sorgt daf\u00fcr, dass Programme robust sind und auch bei unerwarteten Eingaben oder Problemen kontrolliert reagieren, anstatt abzust\u00fcrzen.</p>"}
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
