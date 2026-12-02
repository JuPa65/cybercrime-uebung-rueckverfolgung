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
    mission: 'M1', titel: 'Runde 2: Vergabe-Puzzle', toleranz: 2, misch: true,
    auftrag: 'Kuvert B1: Ebenen von oben nach unten, dazu Beschreibung und Beispiel. Kuvert B2: jede RIR ihrer Region zuordnen. Dann alles eintippen und „Fertig melden“.',
    gruppen: {
      platz: { titel: 'Ebene: Platz von oben', kat: ['1 (oben)', '2', '3', '4 (unten)'] },
      ebene: { titel: 'Gehört zur Ebene', misch: true, kat: ['Endkunde', 'IANA', 'LIR', 'RIR'] },
      region: { titel: 'Region', misch: true, kat: ['Afrika', 'Asien-Pazifik', 'Europa, Naher Osten und Zentralasien', 'Lateinamerika und Karibik', 'Nordamerika'] },
    },
    // Kürzel und Reihenfolge sind absichtlich neutral: diese Datei ist öffentlich und darf die Lösung nicht verraten.
    karten: [
      { id: 't2', nr: 'Ebene', text: 'LIR', gruppe: 'platz' },
      { id: 'q4', nr: 'Ebene', text: 'IANA', gruppe: 'platz' },
      { id: 'h9', nr: 'Ebene', text: 'Endkunde', gruppe: 'platz' },
      { id: 'm7', nr: 'Ebene', text: 'RIR', gruppe: 'platz' },
      { id: 'n2', nr: 'Beispiel', text: 'Telekom Deutschland GmbH', gruppe: 'ebene' },
      { id: 'z1', nr: 'Beschreibung', text: 'Bekommt für seinen Anschluss eine Adresse, statisch oder dynamisch.', gruppe: 'ebene' },
      { id: 'd3', nr: 'Beschreibung', text: 'Verteilt den weltweiten Pool an Adressblöcken an fünf regionale Vergabestellen.', gruppe: 'ebene' },
      { id: 'f6', nr: 'Beispiel', text: 'RIPE NCC in Amsterdam', gruppe: 'ebene' },
      { id: 'p5', nr: 'Beschreibung', text: 'Gibt Adressen an ihre Kunden weiter, meist ein Internetprovider.', gruppe: 'ebene' },
      { id: 'c7', nr: 'Beispiel', text: 'Familie Meier mit Glasfaseranschluss in Göttelborn', gruppe: 'ebene' },
      { id: 'w8', nr: 'Beschreibung', text: 'Regionale Vergabestelle für einen Kontinent oder eine Weltregion.', gruppe: 'ebene' },
      { id: 'v4', nr: 'RIR', text: 'LACNIC', gruppe: 'region' },
      { id: 'g5', nr: 'RIR', text: 'AfriNIC', gruppe: 'region' },
      { id: 'j6', nr: 'RIR', text: 'RIPE NCC', gruppe: 'region' },
      { id: 'b8', nr: 'RIR', text: 'ARIN', gruppe: 'region' },
      { id: 'x3', nr: 'RIR', text: 'APNIC', gruppe: 'region' },
    ],
  },
  m1r3: {
    mission: 'M1', titel: 'Runde 3: Türsteher (Ports)', toleranz: 1, misch: true,
    auftrag: 'Legt Tür- und Paketkarten ins Türsteher-Haus. Dann jedes Paket der richtigen Tür (Port) zuordnen und „Fertig melden“.',
    gruppen: { port: { titel: 'Tür (Port)', kat: ['21', '22', '25', '53', '80', '443', '993'] } },
    karten: [
      ['u7', 'Das iPad fragt nach, welche IP-Adresse zu fhsv.saarland.de gehört.'],
      ['r5', 'Die Mail-App holt verschlüsselt neue Nachrichten vom IMAP-Server.'],
      ['a4', 'Ein großes ISO-Abbild wird von einem Dateiserver heruntergeladen.'],
      ['y8', 'Online-Banking im Browser, im Adressfeld steht https://'],
      ['e2', 'Der Mailserver von GMX liefert eine E-Mail an den Mailserver der FHSV aus.'],
      ['k3', 'Jemand ruft eine alte Webseite auf, im Adressfeld steht http://'],
      ['s9', 'Eine Administratorin meldet sich verschlüsselt per Kommandozeile auf einem entfernten Server an.'],
    ].map(([id, text]) => ({ id, nr: 'Paket', text, gruppe: 'port' })), // Kürzel neutral, siehe Runde 2
  },
};
export const STRAFE_SEK = 60;

// Phasenplan je Mission: [von Minute, bis Minute, Name, Runde (falls gewertet)]
export const PHASEN = {
  M1: [[0, 15, 'Organisatorisches'], [15, 20, 'Story, Regeln, Dashboard erklären'], [20, 30, 'Infokarten lesen'],
    [30, 40, 'Runde 1: IP-Sortierduell', 'm1r1'], [40, 42, 'Nachspielzeit'], [42, 50, 'Auflösung 1 und Fragen'],
    [50, 53, 'Runde 2 erklären'], [53, 63, 'Runde 2: Vergabe-Puzzle', 'm1r2'], [63, 69, 'Auflösung 2 und Fragen'],
    [69, 72, 'Runde 3 am Poster erklären'], [72, 82, 'Runde 3: Türsteher (Ports)', 'm1r3'], [82, 87, 'Auflösung 3 und Fragen'],
    [87, 90, 'Stand und Ausblick']],
};
export const MISSION = { M1: 'M1 Die Hausnummer im Netz' };

// Punkte eines Teams in einer Runde: Platzpunkte plus Bonus minus Joker. meta.b und meta.j schreibt nur die Lehrkraft.
export const rundenPunkte = (meta, v, r, eg) => (v?.[r]?.[eg]?.st === 'ok' ? v[r][eg].pts || 0 : 0) + (meta?.b?.[r]?.[eg] || 0) - (meta?.j?.[r]?.[eg] ? 1 : 0);

// Feste Mischung je Sitzung, Team und Gruppe: gleiche Reihenfolge bei jedem Neuaufbau, aber nicht die Lösungsreihenfolge.
export function misch(arr, seed) {
  let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; const j = (h >>> 0) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.length > 1 && a.every((x, i) => x === arr[i])) a.push(a.shift()); // nie die Ausgangsreihenfolge
  return a;
}
