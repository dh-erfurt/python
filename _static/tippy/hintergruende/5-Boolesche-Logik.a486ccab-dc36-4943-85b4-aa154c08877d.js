selector_to_html = {"a[href=\"#boolesche-ausdrucke-und-operatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Boolesche Ausdr\u00fccke und Operatoren<a class=\"headerlink\" href=\"#boolesche-ausdrucke-und-operatoren\" title=\"Link to this heading\">#</a></h2><p>Ein Boolescher Ausdruck kann nur zwei Werte annehmen:</p>", "a[href=\"#wo-begegnet-boolesche-logik-im-alltag\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Wo begegnet Boolesche Logik im Alltag?<a class=\"headerlink\" href=\"#wo-begegnet-boolesche-logik-im-alltag\" title=\"Link to this heading\">#</a></h3><p>Boolesche Logik taucht \u00fcberall auf, wo Such- und Filterfunktionen, Entscheidungen oder Verzweigungen ben\u00f6tigt werden. Ein konkretes Beispiel aus dem Alltag ist die Suche in Bibliothekskatalogen (s. <a class=\"reference internal\" href=\"#opac\"><span class=\"std std-numref\">Fig. 9</span></a>).</p><p>Im UB-Katalog kann man Suchbegriffe kombinieren, z.\u202fB.</p>", "a[href=\"#beispiel-in-python\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel in Python<a class=\"headerlink\" href=\"#beispiel-in-python\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#opac\"]": "<figure class=\"align-left\" id=\"opac\">\n<img alt=\"Screenshot der Suchmaske der UB Erfurt\" src=\"../_images/ub-opac.png\"/>\n<figcaption>\n<p><span class=\"caption-number\">Fig. 9 </span><span class=\"caption-text\">Screenshot der Suchmaske der UB Erfurt, <a class=\"reference external\" href=\"https://opac.uni-erfurt.de\">https://opac.uni-erfurt.de</a></span><a class=\"headerlink\" href=\"#opac\" title=\"Link to this image\">#</a></p>\n</figcaption>\n</figure>", "a[href=\"#zitierte-literatur\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Zitierte Literatur<a class=\"headerlink\" href=\"#zitierte-literatur\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#boolesche-logik-boolesche-algebra\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Boolesche Logik &amp; Boolesche Algebra<a class=\"headerlink\" href=\"#boolesche-logik-boolesche-algebra\" title=\"Link to this heading\">#</a></h1><p>Die Boolesche Algebra wurde im 19. Jahrhundert vom englischen Mathematiker George Boole entwickelt <span id=\"id1\">[<a class=\"reference internal\" href=\"../weiterfuehrende_informationen/1-zitierte_literatur.html#id2\" title=\"George Boole. An Investigation of the Laws of Thought, on Which Are Founded the Mathematical Theories of Logic and Probabilities. Walton and Maberly, London, 1854.\">Boo54</a>]</span>. Sie ist ein mathematisches System, das auf Logik basiert und bildet die Grundlage f\u00fcr digitale Schaltungen und die logische Steuerung von Programmen.</p><p>In der Programmierung begegnet boolesche Logik vor allem in Bedingungen und Entscheidungsstrukturen.</p>"}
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
