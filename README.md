# Python: Einführung in die Programmierung

Open Educational Resource der Professur für Digital Humanities (Hybride Bildungs- und Kommunikationsräume) an der Universität Erfurt in Kooperation mit der Fachhochschule Erfurt.

Website: [https://dh-erfurt.github.io/python/](https://dh-erfurt.github.io/python/)

Die OER führt in die Programmierung mit Python ein, von den Grundkonzepten über Module und Bibliotheken bis zu Anwendungsbeispielen wie der Auswertung tabellarischer Daten, der Nutzung von APIs und Webscraping. Theorien, Methoden und Anwendungen der Digital History behandelt die Schwesterressource [Digital History](https://dh-erfurt.github.io/digital-history/).

## Lizenz

Die Texte und eigenen Abbildungen dieser OER stehen unter der Lizenz [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt), sofern nicht anders angegeben. Abbildungen Dritter sind in der jeweiligen Bildunterschrift mit ihrer eigenen Lizenz gekennzeichnet.

Der Programmcode (Konfiguration, CSS, Codebeispiele) steht unter der [GNU General Public License v3.0](LICENSE). Teile basieren auf einem [Template von Yen-Chia Hsu](https://github.com/yenchiah/jupyter-book-template), das unter der [MIT-Lizenz](LICENSES/MIT-YenChiaHsu.txt) steht (Copyright (c) 2023 Yen-Chia Hsu). Diese Bestandteile bleiben unter ihrer ursprünglichen Lizenz.

## Einsatz von KI

Die Texte dieser OER beruhen auf Lehrmaterialien, die wir selbst für unsere Lehrveranstaltungen erarbeitet haben. Teile dieser Texte wurden in früheren Fassungen mit ChatGPT (OpenAI) sprachlich überarbeitet. Seit Dezember 2026 werden die Kapitel mit Claude Code (Claude Opus 5.5, Anthropic) auf Grundlage dieser Lehrmaterialien aktualisiert und ergänzt. Claude Code wurde außerdem für die Prüfung von Links und Literaturangaben sowie für Anpassungen an der technischen Umsetzung des Jupyter Books verwendet. Alle KI-gestützten Inhalte wurden von uns geprüft und überarbeitet.

## Lokal bauen und veröffentlichen

Die OER ist ein [Jupyter Book](https://jupyter-book.readthedocs.io/v1/) in Version 1. Version 2 ist ein anderes System und mit dieser Konfiguration nicht kompatibel, deshalb ist die Version in `requirements.txt` festgelegt.

Einmalig die Umgebung einrichten:

```bash
python -m venv jupyterbook-env
source jupyterbook-env/bin/activate
pip install -r requirements.txt ghp-import
```

Buch bauen (das Ergebnis liegt in `_build/html`):

```bash
jupyter-book build .
```

Veröffentlichen über den Branch `gh-pages`:

```bash
ghp-import -n -p -f _build/html
```

Die Datei `references.bib` wird täglich automatisch aus der Zotero-Gruppenbibliothek aktualisiert (siehe `.github/workflows/zotero-bib-export.yml`). Neue Literatur deshalb in Zotero eintragen und nicht direkt in der `.bib`-Datei. Die Zitierschlüssel in den Kapiteln müssen mit den Schlüsseln übereinstimmen, die Zotero exportiert.
