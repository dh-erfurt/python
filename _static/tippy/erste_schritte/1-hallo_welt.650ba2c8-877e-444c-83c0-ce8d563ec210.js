selector_to_html = {"a[href=\"#flexibilitat-reinbringen-werte-benennen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Flexibilit\u00e4t reinbringen: Werte benennen<a class=\"headerlink\" href=\"#flexibilitat-reinbringen-werte-benennen\" title=\"Link to this heading\">#</a></h2><p>Man kann der Funktion auch eine Variable, die zuvor deklariert wurde, \u00fcbergeben.</p>", "a[href=\"#was-ist-zu-sehen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Was ist zu sehen?<a class=\"headerlink\" href=\"#was-ist-zu-sehen\" title=\"Link to this heading\">#</a></h2><p>Bei <code class=\"docutils literal notranslate\"><span class=\"pre\">print()</span></code> handelt es sich um eine eingebaute (<em>built-in</em>) Funktion in Python. Der Funktion kann man in Klammern einen Wert \u00fcbergeben. Dieser Wert wird in der Konsole des Editors, den man verwendet, ausgegeben.</p><p><code class=\"docutils literal notranslate\"><span class=\"pre\">\"Hello,</span> <span class=\"pre\">World!\"</span></code> ist ein String, d.\u00a0h. eine Zeichenkette. Eine Zeichenkette ist eine Folge von Zeichen wie Buchstaben, Zahlen, Leerzeichen oder Sonderzeichen. Die Konvention in Python sieht vor, dass sie in Anf\u00fchrungszeichen geschrieben werden. Bei einem String handelt es sich um einen Datentyp.</p>", "a[href=\"#hallo-welt\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Hallo Welt!<a class=\"headerlink\" href=\"#hallo-welt\" title=\"Link to this heading\">#</a></h1><h2>Was ist zu sehen?<a class=\"headerlink\" href=\"#was-ist-zu-sehen\" title=\"Link to this heading\">#</a></h2><p>Bei <code class=\"docutils literal notranslate\"><span class=\"pre\">print()</span></code> handelt es sich um eine eingebaute (<em>built-in</em>) Funktion in Python. Der Funktion kann man in Klammern einen Wert \u00fcbergeben. Dieser Wert wird in der Konsole des Editors, den man verwendet, ausgegeben.</p><p><code class=\"docutils literal notranslate\"><span class=\"pre\">\"Hello,</span> <span class=\"pre\">World!\"</span></code> ist ein String, d.\u00a0h. eine Zeichenkette. Eine Zeichenkette ist eine Folge von Zeichen wie Buchstaben, Zahlen, Leerzeichen oder Sonderzeichen. Die Konvention in Python sieht vor, dass sie in Anf\u00fchrungszeichen geschrieben werden. Bei einem String handelt es sich um einen Datentyp.</p>"}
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
