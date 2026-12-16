selector_to_html = {"a[href=\"#typische-ausnahmen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Typische Ausnahmen<a class=\"headerlink\" href=\"#typische-ausnahmen\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#umgang-mit-exceptions\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Umgang mit Exceptions<a class=\"headerlink\" href=\"#umgang-mit-exceptions\" title=\"Link to this heading\">#</a></h2><p>Exceptions k\u00f6nnen mit <code class=\"docutils literal notranslate\"><span class=\"pre\">try</span></code> und <code class=\"docutils literal notranslate\"><span class=\"pre\">except</span></code> behandelt werden:</p>", "a[href=\"#exceptions\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Exceptions<a class=\"headerlink\" href=\"#exceptions\" title=\"Link to this heading\">#</a></h1><p>Exceptions sind spezielle Objekte, die von Python erzeugt werden, wenn ein Fehler im Programm auftritt. Sie erm\u00f6glichen eine strukturierte Behandlung von Fehlern.</p>"}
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
