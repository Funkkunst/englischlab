# EnglischLab

Englisch für die **9. Klasse am Gymnasium** – interaktiv, kostenlos, ohne Anmeldung und ohne Server.

## Inhalt

- **8 Grammatikthemen** – Tenses, Passive, Reported Speech, Conditionals, Relative Clauses, Gerund & Infinitive, Modals, Word Order & Questions
- **24 Trainings-Sets** mit MC-, Lücken- und Satzbau-Aufgaben, Tipps und Erklärung zu jeder Lösung
- **72 Vokabeln** in sechs Wortfeldern (Environment, Media, Society, Globalisation, School & Work, Literature) als Karteikarten und Test
- **4 Reading-Texte** auf B1-Niveau mit Glossary und Verständnisfragen
- **3 Listening-Texte** mit Browser-Sprachausgabe, Geschwindigkeitsregler und Transkript
- **5 Writing-Guides** – Email, Opinion Essay, Summary, Mediation, Report – mit Aufbau, Phrasen, Mustertext, Checkliste und Text-Check
- **Language Coach** – lokaler Grammatik-Checker für typische Fehler plus Mini-Wissensbasis für Grammatikfragen
- **Probe-Klausur** – Grammar, Mixed oder Vocabulary, mit Zeitlimit, Notenschlüssel und Fehleranalyse
- **Fortschritt** lokal im Browser: XP, Level, Serie, Badges, Vokabel- und Klausurhistorie

## Struktur

```
index.html
assets/css/style.css      # gemeinsames Design-System des Lab-Netzwerks
assets/css/english.css    # Theme und eigene Bausteine
assets/js/content.js      # Grammatik, Vokabeln, Texte, Writing-Guides, FAQ
assets/js/coach.js        # lokaler Grammatik-Checker (Regelwerk)
assets/js/app.js          # Router, Quiz-Engine, Karteikarten, Reading/Listening/Writing
assets/js/labs.js         # Umschalter im Lab-Netzwerk
assets/js/sfx.js          # Web-Audio-Sounds
assets/fonts/             # Inter, Space Grotesk, Instrument Serif
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5503
```

Der Fortschritt bleibt ausschließlich im Browser (localStorage). Es gibt keine API, kein Tracking und keine Anmeldung.

## Language Coach

Der Coach ist ein Regelwerk, keine KI-API. Er erkennt rund 70 typische Fehlerbilder
(Zeiten, since/for, if-Sätze, indirekte Rede, Kollokationen, unzählbare Nomen,
Wortstellung, Apostrophe) und beantwortet Grammatikfragen auf Deutsch. Die Regeln
stehen in `assets/js/coach.js` und lassen sich leicht erweitern.
