selector_to_html = {"a[href=\"#objekte-und-modellierung\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Objekte und Modellierung<a class=\"headerlink\" href=\"#objekte-und-modellierung\" title=\"Link to this heading\">#</a></h1><p>Objekte sind zentrale Bausteine in der objektorientierten Programmierung. Sie stellen reale oder abstrakte Dinge aus der Wirklichkeit dar \u2013 z.\u202fB. ein Bankkonto, ein Auto oder ein Rezept.</p><p>Das Ziel der Modellierung ist es, reale Dinge und ihre Eigenschaften und Aktionen so abzubilden, dass sie von einem Computer verstanden und verarbeitet werden k\u00f6nnen.</p>"}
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
