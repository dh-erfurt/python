selector_to_html = {"a[href=\"#python-installieren\"]": "<h1 class=\"tippy-header\" style=\"margin-top: 0;\">Python installieren<a class=\"headerlink\" href=\"#python-installieren\" title=\"Link to this heading\">#</a></h1><p>Damit wir mit Python arbeiten k\u00f6nnen, muss die Programmiersprache zun\u00e4chst auf dem Computer installiert werden. Python ist auf den meisten Systemen nicht automatisch vorinstalliert und muss daher heruntergeladen und eingerichtet werden.</p>", "a[href=\"#wichtiger-hinweis-fur-windows-nutzer-innen\"]": "<h3 class=\"tippy-header\" style=\"margin-top: 0;\">Wichtiger Hinweis f\u00fcr Windows-Nutzer*innen<a class=\"headerlink\" href=\"#wichtiger-hinweis-fur-windows-nutzer-innen\" title=\"Link to this heading\">#</a></h3><p>W\u00e4hrend der Installation wird die Option <code class=\"docutils literal notranslate\"><span class=\"pre\">Add</span> <span class=\"pre\">Python</span> <span class=\"pre\">to</span> <span class=\"pre\">PATH</span></code>/<code class=\"docutils literal notranslate\"><span class=\"pre\">Python</span> <span class=\"pre\">zu</span> <span class=\"pre\">PATH</span> <span class=\"pre\">hinzuf\u00fcgen</span></code> angezeigt, welche ausgew\u00e4hlt werden sollte.\nDamit wird Python in die Umgebungsvariable <code class=\"docutils literal notranslate\"><span class=\"pre\">PATH</span></code> eingetragen. Das sorgt daf\u00fcr, dass der Befehl <code class=\"docutils literal notranslate\"><span class=\"pre\">python</span></code> sp\u00e4ter direkt im Terminal oder in der Eingabeaufforderung erkannt wird.</p>", "a[href=\"#uberprufen-der-installation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">\u00dcberpr\u00fcfen der Installation<a class=\"headerlink\" href=\"#uberprufen-der-installation\" title=\"Link to this heading\">#</a></h2><p>Nach der Installation k\u00f6nnen Sie testen, ob alles funktioniert.</p><p>\u00d6ffnen Sie ein Terminal (macOS/Linux) oder die Eingabeaufforderung (Windows).</p>", "a[href=\"#download-und-installation\"]": "<h2 class=\"tippy-header\" style=\"margin-top: 0;\">Download und Installation<a class=\"headerlink\" href=\"#download-und-installation\" title=\"Link to this heading\">#</a></h2><h3>Wichtiger Hinweis f\u00fcr Windows-Nutzer*innen<a class=\"headerlink\" href=\"#wichtiger-hinweis-fur-windows-nutzer-innen\" title=\"Link to this heading\">#</a></h3><p>W\u00e4hrend der Installation wird die Option <code class=\"docutils literal notranslate\"><span class=\"pre\">Add</span> <span class=\"pre\">Python</span> <span class=\"pre\">to</span> <span class=\"pre\">PATH</span></code>/<code class=\"docutils literal notranslate\"><span class=\"pre\">Python</span> <span class=\"pre\">zu</span> <span class=\"pre\">PATH</span> <span class=\"pre\">hinzuf\u00fcgen</span></code> angezeigt, welche ausgew\u00e4hlt werden sollte.\nDamit wird Python in die Umgebungsvariable <code class=\"docutils literal notranslate\"><span class=\"pre\">PATH</span></code> eingetragen. Das sorgt daf\u00fcr, dass der Befehl <code class=\"docutils literal notranslate\"><span class=\"pre\">python</span></code> sp\u00e4ter direkt im Terminal oder in der Eingabeaufforderung erkannt wird.</p>"}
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
