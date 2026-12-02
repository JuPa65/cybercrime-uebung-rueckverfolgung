// Öffentliche Rundendaten: Karten und Kategorien. Die Lösungen stehen NICHT hier, sondern verschlüsselt in loesung.enc.js.
export const TEAMS = {
  1: { name: 'Sherlock Holmes', farbe: '#E53935' },
  2: { name: 'Miss Marple', farbe: '#1E88E5' },
  3: { name: 'Schimanski', farbe: '#43A047' },
  4: { name: 'Columbo', farbe: '#FB8C00' },
  5: { name: 'Lisbeth Salander', farbe: '#8E24AA' },
  6: { name: 'Kojak', farbe: '#00897B' },
};
export const PUNKTE = [5, 4, 3, 2, 1];

// Jede Runde: Gruppen mit eigenen Kategorien; jede Karte gehört zu einer Gruppe.
export const RUNDEN = {
  m1r1: {
    mission: 'M1', titel: 'Runde 1: IP-Sortierduell', toleranz: 2,
    auftrag: 'Legt die 12 IP-Karten am Tisch auf die Sortiermatte. Dann tippt eine Person jede Karte an und wählt die Matte. Zum Schluss auf „Fertig melden“.',
    gruppen: { matte: { titel: 'Sortiermatte', kat: ['IPv4 privat', 'IPv4 öffentlich', 'IPv6', 'ungültig'] } },
    karten: [
      ['IP-01', '192.168.178.1'], ['IP-03', '2001:0db8:85a3:0000:0000:8a2e:0370:7334'], ['IP-04', '192.168.1.300'],
      ['IP-05', '10.0.0.138'], ['IP-06', '80.187.102.232'], ['IP-07', '50b2:6400:0000:0000:6z3g:07zh:5rg4:123h'],
      ['IP-08', '172.20.14.3'], ['IP-09', '172.32.0.5'], ['IP-12', '8.8.8.8'], ['IP-14', '213.95.204'],
      ['IP-16', '2001:db8:85a3:8a2e:370:7334'], ['IP-19', '2003:e8:1f0a:6b00::12'],
    ].map(([id, text]) => ({ id, nr: id, text, gruppe: 'matte', mono: true })),
  },
  m1r2: {
    mission: 'M1', titel: 'Runde 2: Vergabe-Puzzle',
    auftrag: 'Kuvert B1: Ebenen von oben nach unten, dazu Beschreibung und Beispiel. Kuvert B2: jede RIR ihrer Region zuordnen. Dann alles eintippen und „Fertig melden“.',
    gruppen: {
      platz: { titel: 'Ebene: Platz von oben', kat: ['1 (oben)', '2', '3', '4 (unten)'] },
      ebene: { titel: 'Gehört zur Ebene', kat: ['IANA', 'RIR', 'LIR', 'Endkunde'] },
      region: { titel: 'Region', kat: ['Afrika', 'Asien-Pazifik', 'Nordamerika', 'Lateinamerika und Karibik', 'Europa, Naher Osten und Zentralasien'] },
    },
    karten: [
      ...['IANA', 'RIR', 'LIR', 'Endkunde'].map((t, i) => ({ id: 'E' + i, nr: 'Ebene', text: t, gruppe: 'platz' })),
      { id: 'B0', nr: 'Beschreibung', text: 'Verteilt den weltweiten Pool an Adressblöcken an fünf regionale Vergabestellen.', gruppe: 'ebene' },
      { id: 'B1', nr: 'Beschreibung', text: 'Regionale Vergabestelle für einen Kontinent oder eine Weltregion.', gruppe: 'ebene' },
      { id: 'B2', nr: 'Beschreibung', text: 'Gibt Adressen an ihre Kunden weiter, meist ein Internetprovider.', gruppe: 'ebene' },
      { id: 'B3', nr: 'Beschreibung', text: 'Bekommt für seinen Anschluss eine Adresse, statisch oder dynamisch.', gruppe: 'ebene' },
      { id: 'X1', nr: 'Beispiel', text: 'RIPE NCC in Amsterdam', gruppe: 'ebene' },
      { id: 'X2', nr: 'Beispiel', text: 'Telekom Deutschland GmbH', gruppe: 'ebene' },
      { id: 'X3', nr: 'Beispiel', text: 'Familie Meier mit Glasfaseranschluss in Göttelborn', gruppe: 'ebene' },
      ...['AfriNIC', 'APNIC', 'ARIN', 'LACNIC', 'RIPE NCC'].map((t, i) => ({ id: 'R' + i, nr: 'RIR', text: t, gruppe: 'region' })),
    ],
  },
  m1r3: {
    mission: 'M1', titel: 'Runde 3: Türsteher (Ports)',
    auftrag: 'Legt Tür- und Paketkarten ins Türsteher-Haus. Dann jedes Paket der richtigen Tür (Port) zuordnen und „Fertig melden“.',
    gruppen: { port: { titel: 'Tür (Port)', kat: ['21', '22', '25', '53', '80', '443', '993'] } },
    karten: [
      ['P1', 'Ein großes ISO-Abbild wird von einem Dateiserver heruntergeladen.'],
      ['P2', 'Eine Administratorin meldet sich verschlüsselt per Kommandozeile auf einem entfernten Server an.'],
      ['P3', 'Der Mailserver von GMX liefert eine E-Mail an den Mailserver der FHSV aus.'],
      ['P4', 'Das iPad fragt nach, welche IP-Adresse zu fhsv.saarland.de gehört.'],
      ['P5', 'Jemand ruft eine alte Webseite auf, im Adressfeld steht http://'],
      ['P6', 'Online-Banking im Browser, im Adressfeld steht https://'],
      ['P7', 'Die Mail-App holt verschlüsselt neue Nachrichten vom IMAP-Server.'],
    ].map(([id, text]) => ({ id, nr: id, text, gruppe: 'port' })),
  },
};
export const STRAFE_SEK = 60;
