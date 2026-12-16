selector_to_html = {"a[href=\"#was-ist-vs-code\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Was ist VS Code?<a class=\"headerlink\" href=\"#was-ist-vs-code\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#python-extension\"]": "<figure class=\"align-left\" id=\"python-extension\">\n<a class=\"reference internal image-reference\" href=\"../_images/python-vs-extension.png\"><img alt=\"Screenshot Python-Extension\" src=\"../_images/python-vs-extension.png\" style=\"width: 800px;\"/></a>\n<figcaption>\n<p><span class=\"caption-number\">Fig. 2 </span><span class=\"caption-text\">Python-Extension in VS Code</span><a class=\"headerlink\" href=\"#python-extension\" title=\"Link to this image\">#</a></p>\n</figcaption>\n</figure>", "a[href=\"#vs-code\"]": "<figure class=\"align-left\" id=\"vs-code\">\n<a class=\"reference internal image-reference\" href=\"../_images/vs-code-ide.png\"><img alt=\"Screenshot VS Code\" src=\"../_images/vs-code-ide.png\" style=\"width: 800px;\"/></a>\n<figcaption>\n<p><span class=\"caption-number\">Fig. 1 </span><span class=\"caption-text\">Startseite VS Code</span><a class=\"headerlink\" href=\"#vs-code\" title=\"Link to this image\">#</a></p>\n</figcaption>\n</figure>", "a[href=\"#installation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Installation<a class=\"headerlink\" href=\"#installation\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#erste-schritte-in-vs-code\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Erste Schritte in VS Code<a class=\"headerlink\" href=\"#erste-schritte-in-vs-code\" title=\"Link to this heading\">#</a></h2><p>Beim ersten \u00d6ffnen von VS Code sieht man einen leeren Editor (<a class=\"reference internal\" href=\"#vs-code\"><span class=\"std std-numref\">Fig. 1</span></a>). Damit Python darin richtig funktioniert, ben\u00f6tigen wir noch eine Erweiterung:</p>", "a[href=\"#entwicklungsumgebung-einrichten-vs-code\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Entwicklungsumgebung einrichten (VS Code)<a class=\"headerlink\" href=\"#entwicklungsumgebung-einrichten-vs-code\" title=\"Link to this heading\">#</a></h1><p>Um mit Python zu arbeiten, brauchen wir nicht nur die Sprache selbst, sondern auch eine Umgebung, in der wir den Code bequem schreiben und ausf\u00fchren k\u00f6nnen. Daf\u00fcr eignet sich Visual Studio Code (VS Code).</p>"}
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
