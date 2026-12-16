selector_to_html = {"a[href=\"#bankkonto-als-klasse\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Bankkonto als Klasse<a class=\"headerlink\" href=\"#bankkonto-als-klasse\" title=\"Link to this heading\">#</a></h3>", "a[href=\"#beispiel-bankkonto\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Beispiel: Bankkonto<a class=\"headerlink\" href=\"#beispiel-bankkonto\" title=\"Link to this heading\">#</a></h2><p>Welche Eigenschaften hat ein Bankkonto?\nWelche Methoden hat ein Bankkonto? (Welche Aktion kann man auf/mit einem Bankkonto ausf\u00fchren?)</p><p><strong>Eigenschaften (Attribute):</strong></p>", "a[href=\"#ubung-rezepte-verwaltung\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcbung: Rezepte-Verwaltung<a class=\"headerlink\" href=\"#ubung-rezepte-verwaltung\" title=\"Link to this heading\">#</a></h2><p>Wir erstellen eine Klasse, um Kochrezepte zu verwalten, zum Beispiel in einer App.</p><p><strong>M\u00f6gliche Attribute:</strong></p>", "a[href=\"#klassen\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Klassen<a class=\"headerlink\" href=\"#klassen\" title=\"Link to this heading\">#</a></h1><p>Klassen sind Baupl\u00e4ne f\u00fcr Objekte. Sie erm\u00f6glichen es, Daten (Attribute) und Funktionen (Methoden) zu b\u00fcndeln, die zu einem bestimmten Typ von Objekt geh\u00f6ren.</p><p>Mit Klassen kann man komplexe Programme \u00fcbersichtlicher und modularer gestalten, weil \u00e4hnliche Objekte auf Grundlage derselben Klasse erstellt werden k\u00f6nnen.</p>", "a[href=\"#objekt-erstellen-und-werte-ausgeben\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Objekt erstellen und Werte ausgeben<a class=\"headerlink\" href=\"#objekt-erstellen-und-werte-ausgeben\" title=\"Link to this heading\">#</a></h3><p>Erstellen eines neuen Objekts:</p>"}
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
