selector_to_html = {"a[href=\"#kontrollstrukturen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Kontrollstrukturen<a class=\"headerlink\" href=\"#kontrollstrukturen\" title=\"Link to this heading\">#</a></h2><p>Python-Kontrollstrukturen werden in <a class=\"reference internal\" href=\"6-kontrollstrukturen.html\"><span class=\"std std-doc\">diesem Kapitel</span></a> n\u00e4her betrachtet.</p>", "a[href=\"#datentypen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Datentypen<a class=\"headerlink\" href=\"#datentypen\" title=\"Link to this heading\">#</a></h2><p>Python kennt verschiedene Datentypen (s. <a class=\"reference internal\" href=\"2-datentypen.html\"><span class=\"std std-doc\">n\u00e4chstes Kapitel</span></a>) und Datenstrukturen (s. <a class=\"reference internal\" href=\"3-datenstrukturen.html\"><span class=\"std std-doc\">\u00fcbern\u00e4chstes Kapitel</span></a>).</p>", "a[href=\"#variablen-und-zuweisungen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Variablen und Zuweisungen<a class=\"headerlink\" href=\"#variablen-und-zuweisungen\" title=\"Link to this heading\">#</a></h2><p>Variablen dienen dazu, Werte zu speichern, die sp\u00e4ter im Programm verwendet werden k\u00f6nnen.</p><p>Zuweisung:</p>", "a[href=\"#grundlegende-syntax\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Grundlegende Syntax<a class=\"headerlink\" href=\"#grundlegende-syntax\" title=\"Link to this heading\">#</a></h1><p>Python ist eine Programmiersprache, die auch f\u00fcr Menschen gut lesbar ist. Die Syntax erinnert an nat\u00fcrliche Sprache.</p>", "a[href=\"#operatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Operatoren<a class=\"headerlink\" href=\"#operatoren\" title=\"Link to this heading\">#</a></h2><p>Python-Operatoren sind Thema <a class=\"reference internal\" href=\"4-operatoren.html\"><span class=\"std std-doc\">dieses Kapitels</span></a>.</p>", "a[href=\"2-datentypen.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Datentypen<a class=\"headerlink\" href=\"#datentypen\" title=\"Link to this heading\">#</a></h1><p>In Python, wie auch in anderen Programmiersprachen,  gibt es einige zentrale Datentypen, die  h\u00e4ufig verwendet werden.</p>", "a[href=\"#kommentare\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Kommentare<a class=\"headerlink\" href=\"#kommentare\" title=\"Link to this heading\">#</a></h2><p>Kommentare dienen dazu, den Code zu dokumentieren. Sie werden beim Ausf\u00fchren des Codes ignoriert.</p><p>Einzeiliger Kommentar:</p>", "a[href=\"3-datenstrukturen.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Datenstrukturen<a class=\"headerlink\" href=\"#datenstrukturen\" title=\"Link to this heading\">#</a></h1><p>Datenstrukturen sind grundlegende Strukturen bzw. Container, mit denen Daten in Programmen organisiert oder gruppiert werden k\u00f6nnen.</p><p>Python stellt vier zentrale, eingebaute Strukturen bereit:</p>", "a[href=\"6-kontrollstrukturen.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Kontrollstrukturen<a class=\"headerlink\" href=\"#kontrollstrukturen\" title=\"Link to this heading\">#</a></h1><p>Kontrollstrukturen bestimmen die Reihenfolge, in der Anweisungen in einem Programm ausgef\u00fchrt werden.\nSie erlauben es, Entscheidungen zu treffen, Wiederholungen zu steuern und den Programmfluss flexibel zu gestalten.</p><p>Zentrale Kontrollstrukturen in Python sind:</p>", "a[href=\"4-operatoren.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operatoren<a class=\"headerlink\" href=\"#operatoren\" title=\"Link to this heading\">#</a></h1><p>Python-Operatoren werden verwendet, um Operationen mit Variablen und Werten durchzuf\u00fchren.</p>"}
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
