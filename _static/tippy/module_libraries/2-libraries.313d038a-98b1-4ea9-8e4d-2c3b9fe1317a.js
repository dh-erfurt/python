selector_to_html = {"a[href=\"#beispiel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel<a class=\"headerlink\" href=\"#beispiel\" title=\"Link to this heading\">#</a></h2><p>Man kann dem Import auch ein Alias geben.</p>", "a[href=\"#virtuelle-umgebungen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Virtuelle Umgebungen<a class=\"headerlink\" href=\"#virtuelle-umgebungen\" title=\"Link to this heading\">#</a></h2><p>Verschiedene Projekte ben\u00f6tigen oft verschiedene Bibliotheken oder verschiedene Versionen derselben Bibliothek. Damit sie sich nicht gegenseitig st\u00f6ren, legt man f\u00fcr jedes Projekt eine eigene virtuelle Umgebung (<em>virtual environment</em>) an. Pakete, die in einer aktivierten Umgebung installiert werden, stehen nur dort zur Verf\u00fcgung.</p>", "a[href=\"#libraries\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Libraries<a class=\"headerlink\" href=\"#libraries\" title=\"Link to this heading\">#</a></h1><p>Eine Python-Bibliothek (<em>Library</em>) ist eine Sammlung von Code, die man in den eigenen Code einbinden kann. Bibliotheken sind Sammlungen von Modulen, die zus\u00e4tzliche Funktionen, Klassen oder Konstanten bereitstellen, aber im Gegensatz zu den <em>Built-in</em> Python-Modulen nicht standardm\u00e4\u00dfig mit Python installiert werden.</p><p>Man kann sie u.a. mithilfe von <code class=\"docutils literal notranslate\"><span class=\"pre\">pip</span></code> im Terminal installieren:</p>", "a[href=\"#pakete-verwalten-mit-pip\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Pakete verwalten mit <code class=\"docutils literal notranslate\"><span class=\"pre\">pip</span></code><a class=\"headerlink\" href=\"#pakete-verwalten-mit-pip\" title=\"Link to this heading\">#</a></h2><p><code class=\"docutils literal notranslate\"><span class=\"pre\">pip</span></code> ist der Paketmanager von Python und wird zusammen mit Python installiert. Die Befehle werden im Terminal eingegeben, nicht im Python-Code:</p>"}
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
