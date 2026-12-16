selector_to_html = {"a[href=\"#fehlerbehandlung\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Fehlerbehandlung<a class=\"headerlink\" href=\"#fehlerbehandlung\" title=\"Link to this heading\">#</a></h1><p>Fehlerbehandlung ist ein wichtiger Bestandteil der Programmierung. Sie sorgt daf\u00fcr, dass Programme robust sind und auch bei unerwarteten Eingaben oder Problemen kontrolliert reagieren, anstatt abzust\u00fcrzen.</p>"}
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
