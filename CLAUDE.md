# CLAUDE.md: Cybercrime Übung Rückverfolgung (Live-Kontrolle)

Übergabe aus dem Claude-Chat vom 02.12.2026. Lies diese Datei ganz, bevor du etwas änderst.

WICHTIG: Den vollständigen Sachstand zu allen Übungsdokumenten (M1 bis M3, aktuelle Versionen, Generatoren, ILIAS, Entscheidungen, zu ändernde Dokumente) liest du zusätzlich in:
C:\Users\jpaul\OneDrive\01_Privat\92_KI\1 Projekte\A_Unterricht_FHSV\12_Cybercrime Unterricht_Paulus\01_Grundlagen IT\0-SACHSTAND_Einsatzbefehl_Rueckverfolgung.md

## Wer und wofür
Jürgen, Dozent Cybercrime an der FHSV Saarland (Polizei, gehobener Dienst). Gamification „Einsatzbefehl Ermittlung Rückverfolgung“ mit drei Missionen: M1 IP „Hausnummer im Netz“, M2 DNS „Telefonbuch des Internets“, M3 Header „Spurensuche im Header“. Roter Faden: Amok-Drohmail, Absender-IP 80.187.102.232.
Studiengruppen 25 bis 29 Personen, 5 Teams (EG 1 bis 5, EG 6 Kojak als Reserve), Tablets (iPad) oder Laptops.

## Regeln für Texte und Arbeit
* Deutsch, Anrede „Jürgen“, kurz und knapp.
* KEINE Gedankenstriche (– oder —) in Texten, Oberflächen, Dokumenten, Antworten. Bindestrich in Komposita ist erlaubt.
* Keine Fettschrift mit ** in Texten. Kein KI-Look, keine wortreichen Erklärungen.
* Nichts löschen: alte Stände nach `_to_delete` im jeweiligen Ordner.
* Dokumente (Lehrskript, Kartensets, Checklisten) erst ändern und neu anlegen, wenn Jürgen „los“ sagt. Sonst entstehen Dateileichen.
* Versionieren: jede neue Fassung eine Version höher (V1, V2 …), Datum vorn im Namen (JJJJ-MM-TT_…).
* Code nur hier in D:\projektcode-gitrepos, nie in OneDrive. Am Ende jeder Sitzung committen und pushen.

## Wo liegt was
* Code (dieses Repo, öffentlich wegen GitHub Pages): https://github.com/jupa65/cybercrime-uebung-rueckverfolgung
* Live: https://jupa65.github.io/cybercrime-uebung-rueckverfolgung/ (index.html Teams, lehrkraft.html Lehrkraft). Ohne Firebase-Daten läuft der Demo-Modus (`?demo`), nur innerhalb eines Browsers.
* Projektordner (Dokumente): C:\Users\jpaul\OneDrive\01_Privat\92_KI\1 Projekte\A_Unterricht_FHSV\12_Cybercrime Unterricht_Paulus\01_Grundlagen IT\Dashboard_Live-Kontrolle_Prototyp
  * `Loesungen_nicht_auf_GitHub.json`: Lösungen im Klartext. Nie ins Repo. Zum Verschlüsseln als `tools/loesungen.json` hierher kopieren (steht in .gitignore), dann `node tools/verschluesseln.mjs <Kennwort>`.
  * `2026-12-02_Generatoren_Material_M1-M3.zip`: Node-Skripte, die bisher alle Unterrichtsdokumente erzeugt haben (docx-js, Playwright, LibreOffice). Liefen in einer Linux-Umgebung mit Pfaden unter /home/claude/ipdns; für Windows Pfade anpassen. Gehören in ein eigenes privates Repo (z. B. D:\projektcode-gitrepos\cybercrime-uebung-material), weil sie Lösungen enthalten.
* Übungsordner M1 bis M3 (Lehrskripte, Kartensets usw.): …\01_Grundlagen IT\Uebung M1_IP_hausnummer_im_netz, …\Uebung M2_DNS_telefonbuch_des_internets, …\Uebung M3_Header_spurensuche_im_header
* Obsidian: C:\Users\jpaul\OneDrive\01_Privat\92_KI\5_Obsidian-Vault\60_Projekte\Cybercrime-Uebung-Rueckverfolgung.md
* Altes Leaderboard (Claude-Artefakt, läuft noch, wird erst stillgelegt, wenn das Neue im Unterricht läuft): Link-Datei Leaderboard_Ermittlung_Rueckverfolgung.url im M1-Ordner. Vorlage für Design und Funktionen der Beamer-Seite.

## Architektur
* Reines HTML und JavaScript (ES-Module), kein Build. `js/runden.js`: Teams, Runden, Karten (öffentlich, ohne Lösung). `js/store.js`: Firebase Realtime Database oder Demo-Modus (localStorage plus BroadcastChannel). `js/config.js`: Firebase-Konfiguration und Lehrkraft-E-Mail (noch leer). `js/loesung.enc.js`: Lösungen AES-GCM verschlüsselt. Das Kennwort steht NUR in der Sachstand-Datei im Projektordner, nie im Repo. `js/qrcode.js`: QR-Bibliothek (MIT).
* Engine: Jede Runde ist nur ein Datensatz aus Gruppen (mit Kategorien) und Karten. Neue Runden für M2 und M3 = neue Einträge in `runden.js` plus Lösung.
* Datenmodell (Realtime Database): `s/{sitzung}/meta` {kurs, teams, runde, offen}; `s/{sitzung}/in/{runde}/{eg}` {sel, at} schreiben die Teams; `s/{sitzung}/v/{runde}/{eg}` {st: fehler|ok, bis, fb, platz, pts, fehler, t} schreibt nur die Lehrkraft.
* Regeln: `database.rules.json` (Platzhalter LEHRKRAFT@EMAIL.DE ersetzen). Teams melden sich anonym an, die Lehrkraft mit E-Mail und Passwort. Regeln sind noch NICHT gegen echte Datenbank getestet.

## Spielregeln wie umgesetzt
* Teams legen Karten auf Papier, eine Person tippt am Tablet ein und meldet „Fertig“.
* Lehrkraft sieht Fertigmeldungen in Reihenfolge (Fertig 1, 2 …) mit Ton, prüft immer die erste offene Meldung.
* „Fehler“: Team verliert den Platz, 60 s Sperre, Eingaben gelöscht, Team sieht nur je Matte die Anzahl falscher Karten. Wer danach neu meldet, stellt sich hinten an.
* „Richtig“: Platz fest, Punkte 5, 4, 3, 2, 1.
* Toleranz Runde 1: bis 2 Fehler gelten als bestanden (Anzeige „bestanden“, volle Punkte).

## Runde 1, neues IP-Set
12 Karten aus dem alten 20er-Deck (Nummern bleiben): IP-01, 03, 04, 05, 06, 07, 08, 09, 12, 14, 16, 19. IP-14 bekommt einen neuen Inhalt. Zuordnung und Lösung NICHT hier (Repo ist öffentlich), sondern in Loesungen_nicht_auf_GitHub.json im Projektordner und in der Lösungskarte im M1-Ordner.

## Stand 02.12.2026
* GitHub Pages läuft (main, root). Jürgen hat nach D:\projektcode-gitrepos geklont. Bis hierhin wurde aus der Chat-Umgebung gepusht, ab jetzt Git nur in Claude Code am PC.
* Firebase noch nicht angelegt. Datenbankregeln ungetestet (Emulator war in der Chat-Umgebung blockiert).
* Am 03.12.2026 läuft M1 noch einmal mit dem alten 20er-Deck und dem alten Leaderboard.
* Umsetzungsdetails: Sperre über STRAFE_SEK = 60 in runden.js; Feld `toleranz` je Runde (nur Empfehlung, beide Knöpfe bleiben aktiv); Team wird je Browser-Tab gemerkt (sessionStorage); nur die erste offene Meldung ist entscheidbar; Runde 2 hat drei Gruppen (Platz, Ebene, Region).
* Altes Leaderboard: Claude-Artefakt UFFcE4kNN9TLtm4tRWNr1b (speichert über die Artefakt-Datenbank), Quelltext in der Generatoren-ZIP unter lb2/.
* Offene Alternative: Hosting als ILIAS-HTML-Lernmodul (Studierenden-Login), vorher prüfen, ob FHoeD-ILIAS Verbindungen nach außen sperrt. Nicht entschieden.
* M1 ohne Pause ist eine bewusste Ausnahme von Jürgens Regel „ZE 90 Min. inklusive 5 Min. Pause“.

## Stand 02.12.2026 abends (gilt vor dem Abschnitt darüber)
* Firebase läuft: Projekt cybercrime-uebung-it, Realtime Database europe-west1, Anmeldung anonym und E-Mail/Passwort. Konfiguration in js/config.js, LEHRKRAFT_EMAIL bleibt dort leer (Repo ist öffentlich).
* Regeln aus database.rules.json sind veröffentlicht und gegen die echte Datenbank geprüft (anonym: meta, v, Fremdfelder, gefälschte Meldezeit, fremde Runde werden abgelehnt; Zuordnen geht).
* Das GitHub-Repo wurde am 02.12. gelöscht und neu angelegt, weil alte Commits ein Kennwort enthielten. Nie wieder Kennwörter, E-Mail oder Lösungen committen.
* Zwei Fassungen, gleiche Datenbank, gleiche Sitzungen:
  * Hauptordner: eingefrorene Rückfall-Fassung (altes Design, getestet). Nicht mehr ändern, bis v2 im Unterricht bestanden hat.
  * Ordner v2/: neues Design (Beamer „Fallakte“, Team-Seite und Konsole „Lagezentrum“) plus Rückfall-Knöpfe „Fertig“ und „Fehler“ von Hand, Phasenlisten, QR groß, Sitzungsliste, Punktestand drucken. v2 lädt die Skripte aus ../js/.
* Neu in beiden: beamer.html (nur Anzeige, Punkte automatisch, Töne nach Klick auf „Ton einschalten“), Uhr mit Phasenplan in meta.uhr, Bonus in meta.b, Joker in meta.j, Ton in meta.ton, Bonusfragen in der verschlüsselten Lösung unter bonus.
* Karten von Runde 2 und 3 haben neutrale Kürzel und stehen in runden.js nicht in Lösungsreihenfolge. Das muss so bleiben, auch für M2 und M3.
* Echttest am 02.12. abends mit Edge und Handy: Runden 1 bis 3 mit einem Team bestanden, Ton geht. Nicht im Browser-Fenster der Claude-App testen (dort ersetzt „Beamer-Seite öffnen“ die Konsole, lokale Dateien bleiben bei „Lade …“).
* Jürgens Entscheidungen: Toleranz Runde 2 bis 2 Fehler, Runde 3 bis 1 Fehler, volle Platzpunkte bei Bestehen, keine automatische Sperre am Ende der Uhr.

## Plan ab 03.12.2026
1. Lösungs-Kennwort ersetzen (Jürgen führt `node tools/verschluesseln.mjs <Kennwort>` selbst aus, dann hochladen). Das jetzige ist schwach und war früher öffentlich. Jürgen will es bis nach dem Unterricht am 03.12. behalten.
2. Erfahrungen aus dem Unterricht am 03.12. einarbeiten.
3. Beamer-Seite folgt der Konsole automatisch auf eine neue Sitzung.
4. M2 und M3 auf Konsole und Beamer sichtbar machen, Rundendaten und Phasenpläne für M2 und M3, Gesamtwertung mit Siegerehrung wie im alten Leaderboard.
5. Wenn v2 bestanden hat: v2 in den Hauptordner übernehmen und die Doppelung auflösen.
6. Später: Lehrkraft in den Regeln über die UID statt über die E-Mail prüfen, Team-Eingaben an das Gerät binden.

## Nächste Schritte (Reihenfolge, Stand mittags, Punkte 1 bis 4 sind erledigt)
1. Firebase einrichten mit Jürgen: Projekt cybercrime-uebung, Realtime Database (europe-west1, gesperrt), Authentication: Anonym und E-Mail/Passwort, Lehrkraft-Nutzer, autorisierte Domain jupa65.github.io, Regeln aus database.rules.json, Web-App-Konfiguration in js/config.js.
2. Echttest mit zwei Geräten (Laptop Lehrkraft, Tablet oder Handy als Team), Regeln prüfen.
3. Beamer-Seite `beamer.html` (neu, nur Anzeige, für alle): Phase und große Uhr mit Phasenband und „Danach“, je Team Säule in Teamfarbe mit Punkten, „FÜHRT“, Status live (arbeitet x/12, gemeldet, Strafzeit, Platz), Einblendungen mit Ton (meldet fertig, übernimmt die Führung), Reiter M1, M2, M3, Gesamt, QR-Code mit Sitzungscode. Keine Lösungen. Design wie altes Leaderboard (Saarland-Blau #1F3864, Teamfarben, Teamsymbole).
4. Aus dem alten Leaderboard in die Lehrkraft-Seite übernehmen: Phasenplan je Mission mit Start, Zurück, Nächste Phase, Kurzwecker; Bonus +1, Joker −1; Rückgängig; Kurse speichern, Datum M1 bis M3, Teamzahl. Uhr läuft synchron auf Beamer und Tablets.
5. Rundendaten M2 und M3.

## Offene Fragen an Jürgen
* Toleranz für Runde 2 (Vorschlag 2) und Runde 3 (Vorschlag 1)?
* Punktabzug bei Fehlern trotz Bestehen oder volle Punkte?
* Countdown pro Runde mit automatischer Sperre am Ende?
* Beamer: Reihenfolge der Fertigmeldungen anzeigen?
* Bonus und Joker behalten?
* Sollen Phasenwechsel die Team-Seite automatisch freigeben und sperren?
* Zeitplan M1: Minuten 10 bis 15 (vorerst dem Organisatorischen zugeschlagen) und „+++--+“ bei Auflösung 1 klären.

## Neuer Zeitplan M1 (90 Min., ohne Pause, Entwurf)
0–15 Organisatorisches (15) | 15–20 Story, Regeln, Dashboard erklären (5) | 20–30 Infokarten lesen (10) | 30–40 Runde 1 (10) | 40–42 Nachspielzeit (2) | 42–50 Auflösung 1 (8) | 50–53 Runde 2 erklären (3) | 53–63 Runde 2 (10) | 63–69 Auflösung 2 (6) | 69–72 Runde 3 erklären (3) | 72–82 Runde 3 (10) | 82–87 Auflösung 3 (5) | 87–90 Stand und Ausblick (3)

## Material M1: erledigt am 02.12.2026 spät
Jürgen hat „los“ gesagt. Im M1-Ordner liegen Lehrskript V7, Kartensets V5 (PDF), Checklisten V5, Auflösungshilfe V3, Ergebnisblatt V4, Farbpunkte V2, Kurzanleitung V2, Änderungsprotokoll V7, Vorversionen in _to_delete. Erzeugt unter Windows 11 mit Node (Paket docx global), Word und Edge statt Playwright und LibreOffice. Angepasste Generatoren: Dashboard-Ordner, 2026-12-02_Generatoren_Windows-Ergaenzung_V1.zip. Offen: Erklärfolie, Material M2 und M3. Die Liste darunter ist damit bis auf Punkt 5 erledigt.

## Gesammelte Material-Änderungen (erst nach „los“)
1. IP-Karten auf das 12er-Set, IP-14 neu drucken (Datei 2026-12-02_M1_IP-14_Nachdruck_V1.pdf liegt schon im M1-Ordner).
2. Umschläge A, B1 (Ebenen), B2 (Regionen), C; Farbpunkte entsprechend.
3. Meldekarten aus Papier fallen weg; QR-Code und Kurzinfo in den Teamumschlag.
4. Lehrskript M1 mit neuem Zeitplan, Toleranz, Dashboard; Checklisten; Auflösungshilfe.
5. Erklärfolie Runde 1 und Dashboard.
