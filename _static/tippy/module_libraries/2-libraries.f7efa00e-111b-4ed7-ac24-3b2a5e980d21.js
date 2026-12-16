selector_to_html = {"a[href=\"#libraries\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Libraries<a class=\"headerlink\" href=\"#libraries\" title=\"Link to this heading\">#</a></h1><p>Eine Python-Bibliothek (<em>Library</em>) ist eine Sammlung von Code, die man in den eigenen Code einbinden kann. Bibliotheken sind Sammlungen von Modulen, die zus\u00e4tzliche Funktionen, Klassen oder Konstanten bereitstellen, aber im Gegensatz zu den <em>Built-in</em> Python-Modulen nicht standardm\u00e4\u00dfig mit Python installiert werden.</p><p>Man kann sie u.a. mithilfe von <code class=\"docutils literal notranslate\"><span class=\"pre\">pip</span></code> im Terminal installieren:</p>", "a[href=\"#beispiel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel<a class=\"headerlink\" href=\"#beispiel\" title=\"Link to this heading\">#</a></h2><p>Man kann dem Import auch ein Alias geben.</p>"}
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
