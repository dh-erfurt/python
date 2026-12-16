selector_to_html = {"a[href=\"#debugging-in-visual-studio-code\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Debugging in Visual Studio Code<a class=\"headerlink\" href=\"#debugging-in-visual-studio-code\" title=\"Link to this heading\">#</a></h2><p>Visual Studio Code enth\u00e4lt einen integrierten Debugger, der auch f\u00fcr Python genutzt werden kann.</p>", "a[href=\"#der-debugger-als-werkzeug\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Der Debugger als Werkzeug<a class=\"headerlink\" href=\"#der-debugger-als-werkzeug\" title=\"Link to this heading\">#</a></h2><p>Ein Debugger ist ein Werkzeug, das bei der Fehlersuche unterst\u00fctzt. Er erlaubt es, den Ablauf eines Programms detailliert zu untersuchen und den Zustand einzelner Variablen oder Datenstrukturen zu pr\u00fcfen. Er erlaubt:</p>", "a[href=\"#debugging\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Debugging<a class=\"headerlink\" href=\"#debugging\" title=\"Link to this heading\">#</a></h1><p>Debugging bezeichnet die systematische Suche und Behebung von Fehlern (<em>Bugs</em>) in Programmen. Ziel ist es, Fehlerursachen zu erkennen, nachzuvollziehen und durch gezielte \u00c4nderungen im Code zu beseitigen.</p>", "a[href=\"#einfache-debugging-techniken\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Einfache Debugging-Techniken<a class=\"headerlink\" href=\"#einfache-debugging-techniken\" title=\"Link to this heading\">#</a></h2><p>Nicht jeder Fehler erfordert sofort den Einsatz eines Debuggers. Oft helfen schon einfache Methoden:</p>"}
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
