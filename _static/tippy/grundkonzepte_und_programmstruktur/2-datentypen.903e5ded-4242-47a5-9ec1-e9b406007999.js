selector_to_html = {"a[href=\"#datentypen\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Datentypen<a class=\"headerlink\" href=\"#datentypen\" title=\"Link to this heading\">#</a></h1><p>In Python, wie auch in anderen Programmiersprachen,  gibt es einige zentrale Datentypen, die  h\u00e4ufig verwendet werden.</p>", "a[href=\"#operatoren\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Operatoren<a class=\"headerlink\" href=\"#operatoren\" title=\"Link to this heading\">#</a></h2><p>Mit Datentypen lassen sich Operationen durchf\u00fchren. Nicht jeder Operator ist f\u00fcr jeden Typ sinnvoll \u2013 deshalb lohnt sich ein Blick auf die wichtigsten Kategorien:</p>", "a[href=\"#deklaration\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Deklaration<a class=\"headerlink\" href=\"#deklaration\" title=\"Link to this heading\">#</a></h3><p>Die Deklaration eines Strings kann mit einfachen oder doppelten Anf\u00fchrungszeichen vorgenommen werden.</p>", "a[href=\"#dynamische-typisierung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Dynamische Typisierung<a class=\"headerlink\" href=\"#dynamische-typisierung\" title=\"Link to this heading\">#</a></h2><p>Ein wichtiges Merkmal von Python ist die <strong>dynamische Typisierung</strong>. Das bedeutet, dass man beim Anlegen einer Variablen den Datentyp nicht vorher festlegen muss. Der Interpreter erkennt den Typ automatisch anhand des zugewiesenen Werts. Weist man einer Variablen sp\u00e4ter einen anderen Wert zu, kann sich ihr Datentyp sogar \u00e4ndern.</p><p>Beispiel:</p>", "a[href=\"#f-strings\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">f-Strings<a class=\"headerlink\" href=\"#f-strings\" title=\"Link to this heading\">#</a></h3><p>Sollen Werte in einen Text eingef\u00fcgt werden, wird die Verkettung mit <code class=\"docutils literal notranslate\"><span class=\"pre\">+</span></code> schnell un\u00fcbersichtlich. Zahlen m\u00fcssen daf\u00fcr au\u00dferdem erst mit <code class=\"docutils literal notranslate\"><span class=\"pre\">str()</span></code> in einen String umgewandelt werden. Einfacher sind <em>f-Strings</em> (<em>formatted strings</em>): Vor das Anf\u00fchrungszeichen wird ein <code class=\"docutils literal notranslate\"><span class=\"pre\">f</span></code> gesetzt, Variablen und Ausdr\u00fccke stehen im Text in geschweiften Klammern.</p>", "a[href=\"4-operatoren.html\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Operatoren<a class=\"headerlink\" href=\"#operatoren\" title=\"Link to this heading\">#</a></h1><p>Python-Operatoren werden verwendet, um Operationen mit Variablen und Werten durchzuf\u00fchren.</p>", "a[href=\"#wichtige-methoden\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Wichtige Methoden<a class=\"headerlink\" href=\"#wichtige-methoden\" title=\"Link to this heading\">#</a></h3><p>Strings bieten viele eingebaute Methoden:</p>", "a[href=\"#indexing-und-slicing\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Indexing und Slicing<a class=\"headerlink\" href=\"#indexing-und-slicing\" title=\"Link to this heading\">#</a></h3><p>Strings sind Sequenzen von Zeichen, auf die man per Index zugreifen kann.</p>", "a[href=\"#verkettung\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Verkettung<a class=\"headerlink\" href=\"#verkettung\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#strings\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Strings<a class=\"headerlink\" href=\"#strings\" title=\"Link to this heading\">#</a></h2><p>Der Datentyp <strong>String</strong> (<code class=\"docutils literal notranslate\"><span class=\"pre\">str</span></code>) ist besonders wichtig, da Programme oft Text verarbeiten.</p>"}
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
