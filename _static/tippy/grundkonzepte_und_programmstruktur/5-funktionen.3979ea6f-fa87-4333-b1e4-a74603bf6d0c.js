selector_to_html = {"a[href=\"#unterschied-von-print-und-return\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Unterschied von <code class=\"docutils literal notranslate\"><span class=\"pre\">print()</span></code> und <code class=\"docutils literal notranslate\"><span class=\"pre\">return</span></code><a class=\"headerlink\" href=\"#unterschied-von-print-und-return\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#beispiel-addition-zweier-werte\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel: Addition zweier Werte<a class=\"headerlink\" href=\"#beispiel-addition-zweier-werte\" title=\"Link to this heading\">#</a></h3><p>Namenskonventionen folgen wie bei Variablen dem <code class=\"docutils literal notranslate\"><span class=\"pre\">snake_case</span></code>-Stil: Funktionsnamen werden klein geschrieben, W\u00f6rter durch Unterstriche getrennt.</p><p>Weitere Informationen: Python Functions, <a class=\"reference external\" href=\"https://www.w3schools.com/python/python_functions.asp\">https://www.w3schools.com/python/python_functions.asp</a>, <a class=\"reference external\" href=\"https://docs.python.org/3/tutorial/controlflow.html#defining-functions\">Python-Dokumentation</a></p>", "a[href=\"#rolle-von-funktionen-in-der-programmierung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Rolle von Funktionen in der Programmierung<a class=\"headerlink\" href=\"#rolle-von-funktionen-in-der-programmierung\" title=\"Link to this heading\">#</a></h2><p>Funktionen \u2026</p>", "a[href=\"#beispiel-begruszung-einer-person\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel: Begr\u00fc\u00dfung einer Person<a class=\"headerlink\" href=\"#beispiel-begruszung-einer-person\" title=\"Link to this heading\">#</a></h2><p>Was ist zu sehen?</p>", "a[href=\"#grundstruktur\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Grundstruktur<a class=\"headerlink\" href=\"#grundstruktur\" title=\"Link to this heading\">#</a></h2><p>Eine Funktion wird in Python mit dem Schl\u00fcsselwort def definiert. Danach folgt der Funktionsname, optionale Parameter in runden Klammern und ein Doppelpunkt. Der Rumpf der Funktion wird einger\u00fcckt.</p>", "a[href=\"#funktionen\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Funktionen<a class=\"headerlink\" href=\"#funktionen\" title=\"Link to this heading\">#</a></h1><p>Funktionen sind ein zentrales Konzept in Python (und in fast allen Programmiersprachen). Sie erm\u00f6glichen es, bestimmte Aufgaben in wiederverwendbare, klar abgegrenzte Codebl\u00f6cke zu kapseln.</p>", "a[href=\"#erweiterung-der-funktion-mit-mehreren-parametern\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Erweiterung der Funktion mit mehreren Parametern<a class=\"headerlink\" href=\"#erweiterung-der-funktion-mit-mehreren-parametern\" title=\"Link to this heading\">#</a></h3><p>Eine Funktion kann mehrere Parameter entgegennehmen. So kann z. B. zus\u00e4tzlich die Tageszeit \u00fcbergeben werden:</p>", "a[href=\"#return-statement\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\"><code class=\"docutils literal notranslate\"><span class=\"pre\">return</span></code>-Statement<a class=\"headerlink\" href=\"#return-statement\" title=\"Link to this heading\">#</a></h2><p>Das Schl\u00fcsselwort return beendet die Ausf\u00fchrung einer Funktion und gibt einen Wert zur\u00fcck.</p>"}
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
