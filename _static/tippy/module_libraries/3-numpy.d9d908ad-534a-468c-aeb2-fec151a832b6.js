selector_to_html = {"a[href=\"#weiterfuhrende-informationen-und-literatur\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Weiterf\u00fchrende Informationen und Literatur<a class=\"headerlink\" href=\"#weiterfuhrende-informationen-und-literatur\" title=\"Link to this heading\">#</a></h2><h3>Zitierte Literatur<a class=\"headerlink\" href=\"#zitierte-literatur\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#aufgabe\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Aufgabe<a class=\"headerlink\" href=\"#aufgabe\" title=\"Link to this heading\">#</a></h2><p>Sie haben eine Liste von Wortanzahlen in f\u00fcnf historischen Texten:</p>", "a[href=\"#beispiel\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel<a class=\"headerlink\" href=\"#beispiel\" title=\"Link to this heading\">#</a></h2>", "a[href=\"#zitierte-literatur\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Zitierte Literatur<a class=\"headerlink\" href=\"#zitierte-literatur\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#numpy\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">NumPy<a class=\"headerlink\" href=\"#numpy\" title=\"Link to this heading\">#</a></h1><p><em>NumPy (Numerical Python)</em> ist eine Python-Library f\u00fcr effiziente Zahlenverarbeitung und mathematische Operationen <span id=\"id1\">[<a class=\"reference internal\" href=\"../weiterfuehrende_informationen/1-zitierte_literatur.html#id5\" title=\"Charles R. Harris, K. Jarrod Millman, St\u00e9fan J. van der Walt, Ralf Gommers, Pauli Virtanen, David Cournapeau, Eric Wieser, Julian Taylor, Sebastian Berg, Nathaniel J. Smith, Robert Kern, Matti Picus, Stephan Hoyer, Marten H. van Kerkwijk, Matthew Brett, Allan Haldane, Jaime Fern\u00e1ndez del R\u00edo, Mark Wiebe, Pearu Peterson, Pierre G\u00e9rard-Marchant, Kevin Sheppard, Tyler Reddy, Warren Weckesser, Hameer Abbasi, Christoph Gohlke, and Travis E. Oliphant. Array programming with NumPy. Nature, 585(7825):357\u2013362, September 2020. doi:10.1038/s41586-020-2649-2.\">HMvandWalt+20</a>]</span> und fungiert als \u201cEckpfeiler des wissenschaftlichen Programmierens\u201d <span id=\"id2\">[<a class=\"reference internal\" href=\"../weiterfuehrende_informationen/1-zitierte_literatur.html#id10\" title=\"Wes McKinney. Datenanalyse mit Python: Auswertung von Daten mit Pandas, NumPy und IPython. O'Reilly, Heidelberg, 2. auflage edition, 2019. ISBN 978-3-96009-080-9 978-3-96010-213-7 978-3-96010-214-4 978-3-96010-215-1.\">McK19</a>]</span>. Sie bietet insbesondere:</p>", "a[href=\"#wichtige-funktionen\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Wichtige Funktionen<a class=\"headerlink\" href=\"#wichtige-funktionen\" title=\"Link to this heading\">#</a></h2>"}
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
