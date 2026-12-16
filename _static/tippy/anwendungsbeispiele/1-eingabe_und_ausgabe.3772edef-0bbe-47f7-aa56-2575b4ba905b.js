selector_to_html = {"a[href=\"#beispiel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel<a class=\"headerlink\" href=\"#beispiel\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#aufgabe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Aufgabe<a class=\"headerlink\" href=\"#aufgabe\" title=\"Link to this heading\">#</a></h2><p>Fragen Sie nach Name und Geburtsjahr und geben Sie Name und Alter aus.</p>", "a[href=\"#eingabe-und-ausgabe\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Eingabe und Ausgabe<a class=\"headerlink\" href=\"#eingabe-und-ausgabe\" title=\"Link to this heading\">#</a></h1><p>Die Funktion <code class=\"docutils literal notranslate\"><span class=\"pre\">print()</span></code> gibt Text oder Variablen aus.</p>"}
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
