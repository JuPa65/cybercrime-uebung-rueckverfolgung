# Cybercrime Übung Rückverfolgung

Projektordner (Dokumente, Lösungen im Klartext): `C:\Users\jpaul\OneDrive\01_Privat\92_KI\1 Projekte\A_Unterricht_FHSV\12_Cybercrime Unterricht_Paulus\01_Grundlagen IT\Dashboard_Live-Kontrolle_Prototyp`  
Obsidian: `60_Projekte\Cybercrime-Uebung-Rueckverfolgung.md`

Live-Kontrolle für die Gamification „Einsatzbefehl Ermittlung Rückverfolgung“ (FHSV, Cybercrime).

* `index.html`: Seite für die Teams (Tablet/Laptop), Aufruf per QR-Code
* `lehrkraft.html`: Seite für die Lehrkraft (Anmeldung, Lösungen verschlüsselt)
* Ohne Firebase-Zugangsdaten läuft alles im Demo-Modus (nur ein Browser, mehrere Tabs): `lehrkraft.html?demo`

## Einrichtung (einmalig, etwa 15 Minuten)

1. GitHub: Repository `cybercrime-uebung-rueckverfolgung` (öffentlich) anlegen, Dateien hochladen.
   Settings, Pages, Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
2. Firebase: https://console.firebase.google.com, „Projekt hinzufügen“, Name `cybercrime-uebung`, Google Analytics aus.
3. Build, Realtime Database, „Datenbank erstellen“, Standort Belgien (europe-west1), „Im gesperrten Modus starten“.
4. Reiter „Regeln“: Inhalt von `database.rules.json` einfügen, `LEHRKRAFT@EMAIL.DE` durch die eigene E-Mail ersetzen (3-mal), Veröffentlichen.
5. Build, Authentication, „Jetzt starten“, Anmeldemethoden: „Anonym“ aktivieren und „E-Mail/Passwort“ aktivieren.
6. Authentication, Users, „Nutzer hinzufügen“: eigene E-Mail und ein Passwort.
7. Authentication, Einstellungen, Autorisierte Domains: `<github-name>.github.io` hinzufügen.
8. Projekteinstellungen (Zahnrad), „Meine Apps“, Web-App (`</>`) hinzufügen, Name `uebung`. Die angezeigte `firebaseConfig` in `js/config.js` übertragen, dazu `LEHRKRAFT_EMAIL`.

## Lösungen ändern

`Loesungen_nicht_auf_GitHub.json` aus dem Projektordner als `tools/loesungen.json` ins Repo kopieren (wird durch .gitignore nie hochgeladen), bearbeiten, dann
`node tools/verschluesseln.mjs <Kennwort>` ausführen. Das erzeugt `js/loesung.enc.js`.
