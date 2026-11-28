// Baut die Seiten der PikeD-Webseite neu.
// Impressum und Datenschutz kommen direkt aus der App (~/PikeD/src/rechtliches/texte.ts),
// damit App und Webseite immer dasselbe sagen. Startseite und Nutzungsbedingungen stehen unten.
// Aufruf (im Ordner ~/PikeD-Webseite):  node werkzeug/bauen.mjs

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = join(HIER, '..', 'PikeD');
const require = createRequire(join(APP, 'package.json'));
const ts = require('typescript');

// texte.ts aus der App in JavaScript umwandeln und laden
const quelle = readFileSync(join(APP, 'src/rechtliches/texte.ts'), 'utf8');
const js = ts.transpileModule(quelle, { compilerOptions: { module: ts.ModuleKind.ES2020, target: ts.ScriptTarget.ES2020 } }).outputText;
const texte = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
const MAIL = texte.KONTAKT_MAIL;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Mail-Adressen im Text anklickbar machen
const mitLinks = (s) => esc(s).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, (m) => `<a href="mailto:${m}">${m}</a>`);

const SPRACHE = {
  de: {
    lang: 'de', wurzel: '', andere: 'en/', andereName: 'English',
    seiten: { start: 'index.html', datenschutz: 'datenschutz.html', impressum: 'impressum.html', bedingungen: 'nutzungsbedingungen.html', loeschen: 'konto-loeschen.html', testplan: 'testplan.html' },
    nav: { datenschutz: 'Datenschutz', impressum: 'Impressum', bedingungen: 'Nutzungsbedingungen', kontakt: 'Kontakt', hilfe: 'Hilfe & FAQ', loeschen: 'Konto löschen' },
    zurueck: '← zurück zu PikeD',
    fuss: 'Gewässerdaten ©',
    osm: 'OpenStreetMap-Mitwirkende',
    titelDatenschutz: 'Datenschutzerklärung',
    titelImpressum: 'Impressum',
    titelBedingungen: 'Nutzungsbedingungen',
    assistent: {
      id: 'assistent',
      titel: 'Hilfe-Assistentin „Frag PikeD“ und Vorlesen',
      absaetze: [
        'Auf piked.app/hilfe beantwortet die KI-Assistentin Kim Fragen zu PikeD – nur aus unseren Hilfe-Texten. Deine Frage und die letzten Nachrichten des Gesprächs schicken wir über unseren Server (Supabase, Irland) an Anthropic PBC (USA), das KI-Modell Claude erzeugt die Antwort. Anthropic verwendet die Inhalte nicht zum Training und löscht sie nach kurzer Zeit. Für die Übermittlung in die USA gilt das EU-US Data Privacy Framework, zusätzlich die Standardvertragsklauseln.',
        'Wir speichern die Frage selbst, die Sprache und ob sie beantwortet wurde – ohne IP-Adresse und ohne Namen –, um die Hilfe zu verbessern, und löschen sie nach 365 Tagen. Gegen Missbrauch zählen wir Fragen pro Tag mit einer Prüfsumme aus IP-Adresse und einem geheimen Wert, die täglich wechselt. Bitte tipp keine persönlichen Daten ein.',
        'Vorlesen: Tippst du auf den Lautsprecher, wird die Antwort von Google Cloud Text-to-Speech (Google Ireland / Google LLC, USA) gesprochen; übertragen wird nur der Antworttext. Klappt das nicht, liest dein Gerät selbst vor. Sprichst du eine Frage ein, übernimmt die Spracherkennung deines Browsers (z. B. Apple oder Google) die Umwandlung – wir bekommen nur den Text.',
        'Rechtsgrundlage ist unser berechtigtes Interesse an einer guten Hilfe (Art. 6 Abs. 1 lit. f DSGVO). Die Nutzung ist freiwillig – alle Antworten stehen auch in der Hilfe zum Nachlesen.',
      ],
    },
    zaehler: {
      id: 'besucher',
      titel: 'Besucherzähler (ohne Cookies)',
      absaetze: [
        'Beim Öffnen einer Seite schickt piked.app einmal an unseren Server (Supabase, Irland): welche Seite, die Seitensprache, die Browsersprache, woher du kamst (z. B. „instagram“ aus dem Link oder die verweisende Domain) und ob du ein Handy nutzt. Dazu speichern wir eine Prüfsumme aus IP-Adresse, Browser, Tag und einem geheimen Wert – sie wechselt jeden Tag und dient nur dazu, Besucher pro Tag nicht doppelt zu zählen. Die IP-Adresse selbst speichern wir nicht, Cookies oder Speicher auf deinem Gerät verwenden wir nicht.',
        'Rechtsgrundlage ist unser berechtigtes Interesse zu verstehen, wie viele Besucher kommen und welche Werbung wirkt (Art. 6 Abs. 1 lit. f DSGVO). Die Daten löschen wir nach 14 Monaten.',
      ],
    },
    testflight: {
      id: 'testflight',
      titel: 'Einladung über TestFlight',
      absaetze: [
        'Testangler laden PikeD über TestFlight, die Test-App von Apple. Dafür schicken wir dir einen öffentlichen Einladungslink per Mail. Beim Einlösen verarbeitet Apple deine Apple-ID und Angaben zu deinem Gerät, und du kannst uns über TestFlight Feedback und Absturzberichte schicken. Dafür gelten die Datenschutzbestimmungen von Apple. Rechtsgrundlage ist die Teilnahme an der Testphase (Art. 6 Abs. 1 lit. b DSGVO).',
      ],
    },
    warteliste: {
      id: 'warteliste',
      titel: 'Testangler und Warteliste (Gründerpreis)',
      absaetze: [
        'Über die Formulare auf dieser Webseite kannst du dich als Testangler oder für den Gründerpreis eintragen. Wir speichern deine E-Mail-Adresse, freiwillig deinen Vornamen, die Sprache, woher du kamst (z. B. „instagram“ aus dem Link), Zeitpunkt der Anmeldung, der Bestätigung und deiner Einwilligung. Nach der Bestätigung vergeben wir eine Gründer-Nummer und einen Gründer-Code (z. B. PIKE-7K2M9Q).',
        'Die Daten liegen bei Supabase (Rechenzentrum in Irland, EU). Die Mails verschicken wir über unser Postfach app@piked.app bei IONOS SE (Montabaur) bzw. über Mailjet (Sinch, Paris, EU). Wir verwenden die Daten nur, um dir zur Testphase, zum Start von PikeD und zu deinem Gründerpreis zu schreiben, und um dich in der App als Gründer zu erkennen – über deine bestätigte Login-E-Mail oder den Gründer-Code. Dann speichern wir die Verbindung deines Kontos mit dem Eintrag.',
        'Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du mit dem Häkchen und dem Bestätigungslink gibst (Double-Opt-in). Du kannst sie jederzeit über den Abmelde-Link in jeder Mail oder an info@piked.app widerrufen – dann löschen wir den Eintrag. Unbestätigte Anmeldungen löschen wir nach 30 Tagen automatisch. Zum Schutz vor Missbrauch merkt sich der Server kurzzeitig (höchstens 1 Stunde, nur im Arbeitsspeicher), wie oft sich eine Internet-Adresse angemeldet hat.',
      ],
    },
    dieseWebseite: {
      titel: 'Diese Webseite',
      absaetze: [
        'Diese Webseite verwendet keine Cookies, keine Analyse- oder Werbedienste und lädt keine Inhalte von fremden Servern (auch keine Schriften).',
        'Sie liegt bei GitHub Pages (GitHub, Inc., USA). Beim Aufruf verarbeitet GitHub technisch bedingt deine IP-Adresse und Angaben zum Browser, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren, erreichbaren Webseite). Für Übermittlungen in die USA gilt das EU-US Data Privacy Framework.',
      ],
    },
  },
  en: {
    lang: 'en', wurzel: '../', andere: '../', andereName: 'Deutsch',
    seiten: { start: 'index.html', datenschutz: 'privacy.html', impressum: 'imprint.html', bedingungen: 'terms.html', loeschen: 'delete-account.html', testplan: 'test-plan.html' },
    nav: { datenschutz: 'Privacy', impressum: 'Imprint', bedingungen: 'Terms of use', kontakt: 'Contact', hilfe: 'Help & FAQ', loeschen: 'Delete account' },
    zurueck: '← back to PikeD',
    fuss: 'Water data ©',
    osm: 'OpenStreetMap contributors',
    titelDatenschutz: 'Privacy policy',
    titelImpressum: 'Imprint',
    titelBedingungen: 'Terms of use',
    assistent: {
      id: 'assistent',
      titel: 'Help assistant “Ask PikeD” and read-aloud',
      absaetze: [
        'On piked.app/hilfe the AI assistant Kim answers questions about PikeD – only from our help texts. We send your question and the last messages of the conversation via our server (Supabase, Ireland) to Anthropic PBC (USA); the AI model Claude creates the answer. Anthropic does not use the content for training and deletes it after a short time. Transfers to the USA are covered by the EU-US Data Privacy Framework and the standard contractual clauses.',
        'We store the question itself, the language and whether it was answered – without IP address and without names – to improve the help, and delete it after 365 days. To prevent abuse we count questions per day using a checksum of the IP address and a secret value that changes daily. Please do not type in personal data.',
        'Read-aloud: if you tap the speaker, the answer is spoken by Google Cloud Text-to-Speech (Google Ireland / Google LLC, USA); only the answer text is transmitted. If that fails, your device reads it out itself. If you speak a question, your browser’s speech recognition (e.g. Apple or Google) converts it – we only receive the text.',
        'The legal basis is our legitimate interest in good help (Art. 6(1)(f) GDPR). Use is voluntary – all answers can also be read in the help.',
      ],
    },
    zaehler: {
      id: 'besucher',
      titel: 'Visitor counter (no cookies)',
      absaetze: [
        'When a page opens, piked.app sends once to our server (Supabase, Ireland): which page, the page language, the browser language, where you came from (e.g. “instagram” from the link or the referring domain) and whether you use a phone. We also store a checksum of IP address, browser, day and a secret value – it changes every day and only serves to count visitors per day once. We do not store the IP address itself and use no cookies or storage on your device.',
        'The legal basis is our legitimate interest in understanding how many visitors come and which advertising works (Art. 6(1)(f) GDPR). We delete the data after 14 months.',
      ],
    },
    testflight: {
      id: 'testflight',
      titel: 'Invitation via TestFlight',
      absaetze: [
        'Test anglers install PikeD via TestFlight, Apple’s test app. For this we email you a public invitation link. When you redeem it, Apple processes your Apple ID and device information, and you can send us feedback and crash reports via TestFlight. Apple’s privacy policy applies. The legal basis is taking part in the test phase (Art. 6(1)(b) GDPR).',
      ],
    },
    warteliste: {
      id: 'warteliste',
      titel: 'Test anglers and waiting list (founder price)',
      absaetze: [
        'With the forms on this website you can sign up as a test angler or for the founder price. We store your email address, optionally your first name, the language, where you came from (e.g. “instagram” from the link), and the time of sign-up, confirmation and consent. After confirmation we assign a founder number and a founder code (e.g. PIKE-7K2M9Q).',
        'The data is stored at Supabase (data centre in Ireland, EU). We send emails via our mailbox app@piked.app at IONOS SE (Montabaur, Germany) or via Mailjet (Sinch, Paris, EU). We only use the data to write to you about the test phase, the launch of PikeD and your founder price, and to recognise you as a founder in the app – via your confirmed login email or the founder code. We then store the link between your account and the entry.',
        'The legal basis is your consent (Art. 6(1)(a) GDPR), which you give with the tick box and the confirmation link (double opt-in). You can withdraw it at any time via the unsubscribe link in every email or at info@piked.app – we then delete the entry. We delete unconfirmed sign-ups automatically after 30 days. To prevent abuse the server briefly remembers (at most 1 hour, in memory only) how often an internet address has signed up.',
      ],
    },
    dieseWebseite: {
      titel: 'This website',
      absaetze: [
        'This website uses no cookies, no analytics or advertising services and loads no content from third-party servers (not even fonts).',
        'It is hosted on GitHub Pages (GitHub, Inc., USA). When you visit, GitHub necessarily processes your IP address and browser information to deliver the page and protect it against attacks. The legal basis is Art. 6(1)(f) GDPR (legitimate interest in a secure, available website). Transfers to the USA are covered by the EU-US Data Privacy Framework.',
      ],
    },
  },
};

function rahmen(s, titel, beschreibung, inhalt, startseite = false) {
  const w = s.wurzel;
  return `<!DOCTYPE html>
<html lang="${s.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titel)}</title>
  <meta name="description" content="${esc(beschreibung)}">
  ${startseite ? '' : '<meta name="robots" content="noindex">\n  '}<meta name="theme-color" content="#0b0b0b">
  <link rel="icon" href="${w}logo.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${w}apple-touch-icon.png">
  <link rel="stylesheet" href="${w}stil.css">
${startseite ? kopfStart(s, titel, beschreibung) : ''}</head>
<body>
  <header class="leiste">
    <div class="breite">
      <a class="marke" href="${s.seiten.start}"><img src="${w}logo.svg" alt="" width="36" height="36"><span>Pike<span class="d">D</span></span></a>
      <nav>
${
  startseite
    ? `        <a href="#tour">${START[s.lang].nav.funktionen}</a>
        <a href="#crews">${START[s.lang].nav.crews}</a>
        <a href="${s.lang === 'de' ? 'preise.html' : 'prices.html'}">${START[s.lang].nav.preise}</a>
        <a href="${s.wurzel}hilfe/">${START[s.lang].nav.hilfe}</a>
        <button class="mond" type="button" data-rotlicht aria-pressed="false" title="${START[s.lang].nav.rotlichtTitel}"><span class="punkt" aria-hidden="true"></span>${START[s.lang].nav.rotlicht}</button>
        <a href="${s.andere}" lang="${s === SPRACHE.de ? 'en' : 'de'}" hreflang="${s === SPRACHE.de ? 'en' : 'de'}">${s.andereName}</a>
        <a class="knopf klein" href="#mitmachen">${START[s.lang].nav.mitmachen}</a>`
    : `        <a href="${s.seiten.start}#kontakt">${s.nav.kontakt}</a>
        <a href="${s.seiten.datenschutz}">${s.nav.datenschutz}</a>
        <a href="${s.andere}${s === SPRACHE.de ? SPRACHE.en.seiten[seiteVon(s, titel)] : SPRACHE.de.seiten[seiteVon(s, titel)]}" lang="${s === SPRACHE.de ? 'en' : 'de'}">${s.andereName}</a>`
}
      </nav>
    </div>
  </header>
${inhalt}
  <footer>
    <div class="breite">
      <span>${s.fuss} <a href="https://www.openstreetmap.org/copyright">${s.osm}</a>${startseite ? ` · ${esc(START[s.lang].geoapify).replace('Geoapify', '<a href="https://www.geoapify.com/">Geoapify</a>')}` : ''}</span>
      <span><a href="${s.wurzel}hilfe/">${s.nav.hilfe}</a> · <a href="${s.seiten.impressum}">${s.nav.impressum}</a> · <a href="${s.seiten.datenschutz}">${s.nav.datenschutz}</a> · <a href="${s.seiten.bedingungen}">${s.nav.bedingungen}</a> · <a href="${s.seiten.loeschen}">${s.nav.loeschen}</a></span>
    </div>
  </footer>
  <script src="${s.wurzel}zaehler.js" defer></script>
</body>
</html>
`;
}

// Startseite: Sprach-Verweise, Vorschau beim Teilen (WhatsApp, Facebook …) und Angaben für Suchmaschinen
function kopfStart(s, titel, beschreibung) {
  const url = s.lang === 'de' ? 'https://piked.app/' : 'https://piked.app/en/';
  const daten = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'PikeD',
    url,
    description: beschreibung,
    applicationCategory: 'SportsApplication',
    operatingSystem: 'iOS',
    inLanguage: ['de', 'en', 'fr', 'it', 'pl', 'cs', 'sk', 'sl', 'hu', 'hr'],
    image: 'https://piked.app/logo-512.png',
    publisher: { '@type': 'Organization', name: 'workping GbR', email: MAIL },
  };
  return `  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="de" href="https://piked.app/">
  <link rel="alternate" hreflang="en" href="https://piked.app/en/">
  <link rel="alternate" hreflang="x-default" href="https://piked.app/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="PikeD">
  <meta property="og:locale" content="${s.lang === 'de' ? 'de_DE' : 'en_GB'}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(titel)}">
  <meta property="og:description" content="${esc(beschreibung)}">
  <meta property="og:image" content="https://piked.app/logo-512.png">
  <meta property="og:image:width" content="512">
  <meta property="og:image:height" content="512">
  <meta name="twitter:card" content="summary">
  <script type="application/ld+json">${JSON.stringify(daten)}</script>
`;
}

// Welche Seite gerade gebaut wird (für den Sprach-Link auf dieselbe Seite in der anderen Sprache)
let aktuelleSeite = 'start';
const seiteVon = () => aktuelleSeite;

function textSeite(s, titel, abschnitte, stand) {
  const teile = abschnitte
    .map((a) => `    <h2${a.id ? ` id="${a.id}"` : ''}>${esc(a.titel)}</h2>\n${a.absaetze.map((p) => `    <p>${mitLinks(p)}</p>`).join('\n')}`)
    .join('\n\n');
  return `  <main class="text">
    <p class="zurueck"><a href="${s.seiten.start}">${s.zurueck}</a></p>
    <h1>${esc(titel)}</h1>
${teile}
${stand ? `\n    <p class="klein">${esc(stand)}</p>` : ''}
  </main>`;
}

function schreiben(datei, html) {
  mkdirSync(dirname(join(HIER, datei)), { recursive: true });
  writeFileSync(join(HIER, datei), html);
  console.log('geschrieben:', datei);
}

// ---------- Startseite ----------
// Aufbau wie carpd.de (Start, Spots geheim, Funktionen in der Reihenfolge einer Tour, Rotlicht, Crews, Fragen,
// Wer steckt dahinter), Inhalte für Raubfischangler. Bildschirmfotos folgen – bis dahin Platzhalter-Karten.
// Texte mit **fett** werden zu <b>.
const START = {
  de: {
    titel: 'PikeD – die App für Raubfischangler: Beißindex, Fangbuch, Köderbox',
    beschreibung: 'PikeD ist die App für Raubfischangler: Beißindex für Hecht, Zander und Barsch, Pegel und Strömung, Köder-Tipp, Fangbuch mit Köderbox und Touren mit Strecke. Deine Spots bleiben auf deinem Handy.',
    nav: { funktionen: 'Funktionen', crews: 'Crews', fragen: 'Fragen', rotlicht: 'Rotlicht', rotlichtTitel: 'Rotlicht-Modus', mitmachen: 'Testangler werden', preise: 'Kostenlos & Pro', hilfe: 'Hilfe & FAQ' },
    schild: 'Bald im App Store · Testphase läuft',
    h1: 'Die App für <span>Raubfischangler</span>.',
    slogan: ['Dein Revier.', 'Deine Köder.', 'Dein nächster Drill.'],
    text: 'Hecht, Zander, Barsch und Wels: PikeD sagt dir, wann es sich lohnt, welcher Köder passt und was das Wasser gerade macht. Fänge trägst du in Sekunden ein, deine Spots bleiben auf deinem Handy.',
    knoepfe: [['#mitmachen', 'Jetzt Testangler werden'], ['#tour', 'Funktionen ansehen']],
    eckdaten: [['13', 'Länder mit Gewässern, offline'], ['10', 'Sprachen'], ['16', 'Bundesländer mit Schonzeiten']],

    geheim: {
      titel: 'Deine Spots bleiben geheim.',
      text: 'Ein guter Hechtspot ist Gold wert. Darum ist PikeD so gebaut, dass er bei dir bleibt.',
      bleibt: { titel: 'Bleibt auf deinem Handy', punkte: [
        ['Fänge mit der genauen Stelle', 'Bei jedem Fang entscheidest du, ob und mit wem du ihn teilst. Standard ist immer: privat.'],
        ['Spots, Touren und Strecken', 'Kanten, Krautfelder, Tiefe und Notizen – und der Weg, den du am Ufer gegangen bist.'],
        ['Köderbox und Notizen', 'Ohne Konto geht nichts davon an einen Server. Mit Cloud-Sicherung sieht es nur du.'],
      ] },
      nie: { titel: 'Geht nie an andere', punkte: [
        ['Die Stelle deines Spots', 'Auch nicht in der Crew und nicht in der anonymen Statistik. Dort steht höchstens der Name des Gewässers.'],
        ['Standort in geteilten Fotos', 'Fotos für deine Crew haben keine GPS-Daten, und Ufer, Brücken und Häuser im Hintergrund machst du mit dem Finger unscharf.'],
        ['Dein Köder', 'Welcher Köder gefangen hat, behältst du für dich – auch wenn du den Fang in der Crew zeigst.'],
      ] },
      versprechen: [
        ['Teilen mit Zeitversatz', 'Fänge erst nach Tour-Ende oder 3, 7 oder 14 Tage später zeigen, wenn du längst woanders stehst.'],
        ['Keine Werbung, kein Tracking', 'Keine Werbe-Netzwerke, kein Verkauf von Daten. Auch nicht auf dieser Webseite.'],
        ['Server in der EU', 'Nur wenn du freiwillig ein Konto nutzt, liegen Daten bei uns – in Irland. Konto löschen löscht alles, sofort.'],
      ],
    },

    tour: {
      titel: 'Alles für deine Tour.',
      text: 'Nur fürs Raubfischangeln, ohne Ballast. In der Reihenfolge, in der du es brauchst: vom Planen bis zum Rückblick.',
      phasen: [
        { id: 'vorher', foto: 'bilder/karte.jpg', wann: 'Vorher', titel: 'Planen, wohin es geht.', bild: ['Gewässer-Karte', 'Seen, Flüsse und Kanäle'], punkte: [
          ['Gewässer-Karte.', 'Seen, Flüsse und Kanäle in 13 Ländern auf der Satellitenkarte, auch ohne Netz. Eigene Spots, Fotos und Navigation dazu.'],
          ['Planer mit Wetter.', 'Angeltage planen, mit Beißindex, Luftdruck und Wind für den Tag – und einer Erinnerung am Abend vorher.'],
          ['Packliste und Scheine.', 'Zum Abhaken, mit eigenen Vorlagen fürs Ufer oder Boot, und eine Erinnerung, bevor dein Angelschein abläuft.'],
        ] },
        { id: 'am-wasser', foto: 'bilder/heute.jpg', wann: 'Am Wasser', titel: 'Wann lohnt es sich?', bild: ['Heute', 'Wetter, Luftdruck, Beißindex'], punkte: [
          ['Beißindex je Fischart.', 'Für Hecht, Zander, Barsch, Wels und mehr – aus Wassertemperatur, Tageszeit, Licht, Wind und Luftdruck. Mit der besten Zeit der nächsten 24 Stunden.'],
          ['Luftdruck und Wind.', 'Trend über 3 Stunden, 24 Stunden und 3 Tage, Wind mit Richtung – und ob er auf dein Ufer drückt.'],
          ['Tour mit Strecke.', 'Starte eine Tour, PikeD zeichnet deinen Weg am Ufer auf. Fänge landen automatisch an der richtigen Stelle.'],
        ] },
        { id: 'wasser', foto: 'bilder/wasser.jpg', wann: 'Das Wasser lesen', titel: 'Was macht das Wasser?', neu: true, bild: ['Pegel & Satellit', 'Wasserstand, Strömung, Trübung'], punkte: [
          ['Pegel und Hochwasser.', 'Wasserstand, Abfluss und Trend an deinem Fluss, dazu die offizielle Hochwasser-Lage.'],
          ['Strömung.', 'Stärker oder schwächer als sonst – an großen Flüssen sogar geschätzt in Metern pro Sekunde.'],
          ['Wassertemperatur und Trübung.', 'Geschätzt für dein Gewässer, an vielen Flüssen gemessen, und am See vom Satelliten: klar, angetrübt oder trüb. Miss selbst nach, und PikeD lernt dazu.'],
        ] },
        { id: 'koeder', foto: 'bilder/koederbox.jpg', wann: 'Köder', titel: 'Welcher Köder passt?', neu: true, bild: ['Köder-Tipp', 'aus Wasser, Licht und deiner Box'], punkte: [
          ['Köder-Tipp.', 'Aus Wassertemperatur, Trübung, Licht und Strömung schlägt PikeD Köderart, Farbe und Größe vor – und sucht passende aus deiner Box.'],
          ['Köderbox.', 'Deine Köder mit Foto, Farbe, Länge und Gewicht. Die Statistik zeigt, welche Farbe und Größe bei dir wirklich fängt.'],
          ['Köder-Lexikon.', '18 Köderarten von Gummifisch bis Jerkbait, erklärt mit Einsatz und Führung. Eigene Arten trägst du selbst ein.'],
        ] },
        { id: 'fang', foto: 'bilder/fang.jpg', wann: 'Beim Fang', titel: 'Foto, Art, Köder – fertig.', bild: ['Fang eintragen', 'Foto, Art, Länge, Köder'], punkte: [
          ['Fang in Sekunden.', 'Art, Länge und Köder antippen. Zeit, Ort, Gewässer, Wetter und Wassertemperatur speichert PikeD von selbst.'],
          ['Fangfoto mit Selbstauslöser.', 'Countdown mit Piepton und Serienbild, danach suchst du dir das beste Foto aus.'],
          ['Schonzeit-Warnung.', 'Für alle 16 Bundesländer: PikeD warnt dich, wenn ein Fisch geschont ist oder unter dem Mindestmaß liegt.'],
        ] },
        { id: 'danach', foto: 'bilder/fangbuch.jpg', wann: 'Danach', titel: 'Sehen, was wirklich fängt.', bild: ['Fangbuch', 'Statistik und Jahresrückblick'], punkte: [
          ['Fangbuch und Statistik.', 'Fänge nach Art, Köder, Uhrzeit, Luftdruck, Wassertemperatur und Gewässer – und „Was fängt gerade?“.'],
          ['Der Beißindex lernt.', 'Aus deinen eigenen Touren lernt PikeD, welches Wetter bei dir wirklich zählt.'],
          ['Jahresrückblick.', 'Dein Raubfischjahr als Bild zum Teilen – ohne Orte.'],
        ] },
      ],
    },

    nacht: {
      titel: 'Gemacht fürs Wasser.',
      text: 'Rotlicht-Modus: die ganze App in Rot auf Schwarz, damit du in der Dämmerung und nachts nicht geblendet wirst. Auf Wunsch schaltet PikeD bei Sonnenuntergang von selbst um.',
      probier: 'Probier es hier auf der Seite aus',
      an: 'Rotlicht ist an. Noch mal tippen zum Ausschalten.',
      punkte: [
        ['Große Knöpfe', 'Für nasse Hände, Handschuhe und wenig Tippen.'],
        ['Ohne Netz', 'Fänge, Touren, Spots und Karte gehen offline. Fehlendes Wetter holt PikeD später nach.'],
        ['Warnungen', 'Bei Gewitter, Sturm und Wetterumschwung meldet sich die App.'],
      ],
    },

    crews: {
      titel: 'Crews: nur deine Kumpels.',
      text: 'Geschlossene Gruppen mit bis zu 20 Anglern. Was darin geteilt wird, sieht niemand sonst. Nichts ist öffentlich.',
      punkte: [
        ['Fänge teilen, Tight Lines geben', 'Foto, Art, Länge, Gewicht und Gewässer – nie dein Spot und nie dein Köder.'],
        ['Wer ist wann am Wasser?', 'Angeltage in der Crew zeigen und zusammen losziehen.'],
        ['Einladen nur per Code', 'Chef und Admins laden ein. Melden und Blockieren geht jederzeit.'],
      ],
    },

    fragen: {
      titel: 'Gute Fragen.',
      liste: [
        ['Sind meine Spots geschützt?', 'Ja. Spots und genaue Standorte verlassen dein Handy nie – außer in deiner privaten Cloud-Sicherung, an die nur du kommst. Crews und die freiwillige anonyme Statistik sehen höchstens den Namen des Gewässers.'],
        ['Wo liegen meine Daten?', 'Alles, was du einträgst, liegt auf deinem Handy. Nur wenn du ein Konto nutzt (Crews, Cloud-Sicherung) oder die anonyme Statistik einschaltest, kommt etwas auf unseren Server: Supabase in einem Rechenzentrum in Irland (EU).'],
        ['Was kostet PikeD?', 'PikeD ist kostenlos – Fänge, Touren, Karte, Wetter und Schonzeiten ohne Abo. PikeD Pro kostet 49,99 € im Jahr oder 5,99 € im Monat, jeweils mit 1 Monat gratis. Testangler bekommen PikeD Pro ab dem Start ein Jahr kostenlos, Gründer von der Warteliste den Gründerpreis von 39,99 € im Jahr. Während der Testphase ist alles frei.'],
        ['Funktioniert PikeD ohne Netz?', 'Ja. Fänge, Fotos, Touren, Fangbuch, Spots und Scheine gehen ohne Netz, und die Gewässer von 13 Ländern sind in der App. Fehlendes Wetter lädt PikeD nach, sobald du wieder Netz hast.'],
        ['Wie lösche ich mein Konto?', 'In der App unter Mehr → Konto → „Konto löschen“. Dein Konto und alles, was daran hängt, wird sofort vom Server gelöscht – auch Cloud-Sicherungen und in Crews Geteiltes. Auf deinem Handy bleibt alles erhalten.'],
      ],
    },

    mitmachen: {
      titel: 'Testangler gesucht.',
      text: 'PikeD startet am 01.05.2027 im App Store. Vorher suchen wir 200 Raubfischangler, die PikeD am Wasser testen – als Dankeschön gibt es ein Jahr PikeD Pro gratis.',
      test: { titel: 'Testangler werden', punkte: ['PikeD jetzt testen (iPhone, über TestFlight)', '1 Jahr PikeD Pro gratis ab dem Start', 'Danach der Gründerpreis – und dein Gründer-Abzeichen'], knopf: 'Testangler werden', haken: 'Ich möchte als Testangler mitmachen und Mails zur Testphase und zu meinem Gründerpreis bekommen (Abmelden jederzeit). Mehr in der <a href="datenschutz.html#warteliste">Datenschutzerklärung</a>.' },
      gruender: { titel: 'Testplatz verpasst? Sichere dir den Gründerpreis.', titelVorn: 'Gründerpreis sichern', punkte: ['PikeD Pro für 39,99 € statt 49,99 € im Jahr', 'Solange dein Abo läuft – mit 1 Monat gratis', 'Gründer-Abzeichen in der App'], knopf: 'Gründerpreis sichern', haken: 'Ich möchte Infos zu PikeD und zu meinem Gründerpreis per Mail bekommen (Abmelden jederzeit). Mehr in der <a href="datenschutz.html#warteliste">Datenschutzerklärung</a>.' },
      vollTitel: 'Alle Testangler-Plätze sind vergeben – danke!', vollText: 'Verpasst? Sichere dir jetzt den Gründerpreis.', frei: 'Noch {n} Plätze frei',
      email: 'Deine E-Mail-Adresse', vorname: 'Vorname (freiwillig)', klein: 'Du bekommst eine Mail zur Bestätigung. Nur bestätigte Adressen zählen.', bedingungen: 'Bedingungen zum Gründerpreis', preise: 'Kostenlos & Pro im Vergleich',
    },

    wir: {
      titel: 'Wer steckt dahinter?',
      text: 'Wir sind Davide und Kresimir aus Fellbach. Mit CarpD bauen wir schon die App fürs Karpfenangeln – PikeD ist ihre Schwester für alle, die mit Kunstköder und Spinnrute unterwegs sind. Eure Rückmeldungen aus der Testphase fließen direkt in die App ein.',
      gruss: 'Tight Lines!',
    },

    kontaktTitel: 'Kontakt & Hilfe',
    kontaktText: `Fragen, Fehler oder Ideen? Schreib uns an <a href="mailto:${MAIL}">${MAIL}</a> – oder direkt in der App unter Mehr → Feedback.`,
    platzhalter: 'Bildschirmfoto folgt',
    neu: 'NEU',
    geoapify: 'Ortssuche: Powered by Geoapify',
  },
  en: {
    titel: 'PikeD – the app for predator anglers: bite index, catch log, lure box',
    beschreibung: 'PikeD is the app for predator anglers: bite index for pike, zander and perch, river levels and current, lure tips, catch log with lure box and trips with route. Your spots stay on your phone.',
    nav: { funktionen: 'Features', crews: 'Crews', fragen: 'FAQ', rotlicht: 'Red light', rotlichtTitel: 'Red-light mode', mitmachen: 'Become a tester', preise: 'Free & Pro', hilfe: 'Help & FAQ' },
    schild: 'Coming soon to the App Store · test phase running',
    h1: 'The app for <span>predator anglers</span>.',
    slogan: ['Your water.', 'Your lures.', 'Your next fish.'],
    text: 'Pike, zander, perch and catfish: PikeD tells you when it is worth going, which lure fits and what the water is doing right now. You log catches in seconds, and your spots stay on your phone.',
    knoepfe: [['#mitmachen', 'Become a test angler'], ['#tour', 'See the features']],
    eckdaten: [['13', 'countries with waters, offline'], ['10', 'languages'], ['16', 'German states with closed seasons']],

    geheim: {
      titel: 'Your spots stay secret.',
      text: 'A good pike spot is worth gold. That is why PikeD is built so it stays with you.',
      bleibt: { titel: 'Stays on your phone', punkte: [
        ['Catches with the exact place', 'For every catch you decide whether and with whom to share it. The default is always: private.'],
        ['Spots, trips and routes', 'Drop-offs, weed beds, depth and notes – and the way you walked along the bank.'],
        ['Lure box and notes', 'Without an account none of it goes to a server. With cloud backup only you can see it.'],
      ] },
      nie: { titel: 'Never goes to others', punkte: [
        ['The place of your spot', 'Not in your crew and not in the anonymous statistics either. At most the name of the water is shown there.'],
        ['Location in shared photos', 'Photos for your crew carry no GPS data, and you blur banks, bridges and houses in the background with your finger.'],
        ['Your lure', 'Which lure caught the fish stays with you – even when you show the catch in your crew.'],
      ] },
      versprechen: [
        ['Share with a delay', 'Show catches only after the trip or 3, 7 or 14 days later, when you are long gone.'],
        ['No ads, no tracking', 'No ad networks, no selling of data. Not on this website either.'],
        ['Servers in the EU', 'Only if you choose to use an account is data stored with us – in Ireland. Deleting your account deletes everything, immediately.'],
      ],
    },

    tour: {
      titel: 'Everything for your trip.',
      text: 'Only for predator fishing, no clutter. In the order you need it: from planning to looking back.',
      phasen: [
        { id: 'vorher', foto: 'bilder/karte.jpg', wann: 'Before', titel: 'Plan where to go.', bild: ['Water map', 'lakes, rivers and canals'], punkte: [
          ['Water map.', 'Lakes, rivers and canals in 13 countries on the satellite map, even offline. With your own spots, photos and navigation.'],
          ['Planner with weather.', 'Plan fishing days with bite index, air pressure and wind for the day – and a reminder the evening before.'],
          ['Packing list and permits.', 'Tick it off, with your own templates for bank or boat, and a reminder before your fishing permit expires.'],
        ] },
        { id: 'am-wasser', foto: 'bilder/heute.jpg', wann: 'At the water', titel: 'Is it worth going?', bild: ['Today', 'weather, pressure, bite index'], punkte: [
          ['Bite index per species.', 'For pike, zander, perch, catfish and more – from water temperature, time of day, light, wind and air pressure. With the best time of the next 24 hours.'],
          ['Air pressure and wind.', 'Trend over 3 hours, 24 hours and 3 days, wind with direction – and whether it blows onto your bank.'],
          ['Trip with route.', 'Start a trip and PikeD records your way along the bank. Catches land in the right place automatically.'],
        ] },
        { id: 'wasser', foto: 'bilder/wasser.jpg', wann: 'Reading the water', titel: 'What is the water doing?', neu: true, bild: ['Gauges & satellite', 'level, current, clarity'], punkte: [
          ['River levels and floods.', 'Water level, discharge and trend on your river, plus the official flood situation.'],
          ['Current.', 'Stronger or weaker than usual – on big rivers even estimated in metres per second.'],
          ['Water temperature and clarity.', 'Estimated for your water, measured on many rivers, and on lakes from the satellite: clear, slightly murky or murky. Measure it yourself and PikeD learns.'],
        ] },
        { id: 'koeder', foto: 'bilder/koederbox.jpg', wann: 'Lures', titel: 'Which lure fits?', neu: true, bild: ['Lure tip', 'from water, light and your box'], punkte: [
          ['Lure tip.', 'From water temperature, clarity, light and current PikeD suggests lure type, colour and size – and picks matching ones from your box.'],
          ['Lure box.', 'Your lures with photo, colour, length and weight. The statistics show which colour and size really catches for you.'],
          ['Lure guide.', '18 lure types from soft bait to jerkbait, explained with use and retrieve. Add your own types yourself.'],
        ] },
        { id: 'fang', foto: 'bilder/fang.jpg', wann: 'When you catch', titel: 'Photo, species, lure – done.', bild: ['Log a catch', 'photo, species, length, lure'], punkte: [
          ['Catch in seconds.', 'Tap species, length and lure. PikeD saves time, place, water, weather and water temperature by itself.'],
          ['Catch photo with self-timer.', 'Countdown with beep and burst mode, then you pick the best photo.'],
          ['Closed-season warning.', 'For all 16 German states: PikeD warns you when a fish is protected or below the minimum size.'],
        ] },
        { id: 'danach', foto: 'bilder/fangbuch.jpg', wann: 'Afterwards', titel: 'See what really catches.', bild: ['Catch log', 'statistics and year in review'], punkte: [
          ['Catch log and statistics.', 'Catches by species, lure, time, air pressure, water temperature and water – and “What is catching now?”.'],
          ['The bite index learns.', 'From your own trips PikeD learns which weather really matters for you.'],
          ['Year in review.', 'Your predator year as a picture to share – without places.'],
        ] },
      ],
    },

    nacht: {
      titel: 'Made for the water.',
      text: 'Red-light mode: the whole app in red on black, so you are not dazzled at dusk and at night. If you like, PikeD switches automatically at sunset.',
      probier: 'Try it here on this page',
      an: 'Red light is on. Tap again to switch it off.',
      punkte: [
        ['Big buttons', 'For wet hands, gloves and little tapping.'],
        ['Offline', 'Catches, trips, spots and map work without signal. PikeD fetches missing weather later.'],
        ['Warnings', 'The app alerts you to thunderstorms, gales and weather changes.'],
      ],
    },

    crews: {
      titel: 'Crews: just your mates.',
      text: 'Closed groups of up to 20 anglers. What is shared there, nobody else sees. Nothing is public.',
      punkte: [
        ['Share catches, give Tight Lines', 'Photo, species, length, weight and water – never your spot and never your lure.'],
        ['Who is at the water when?', 'Show fishing days in your crew and head out together.'],
        ['Invite by code only', 'The chief and admins invite. Reporting and blocking work at any time.'],
      ],
    },

    fragen: {
      titel: 'Good questions.',
      liste: [
        ['Are my spots protected?', 'Yes. Spots and exact locations never leave your phone – except in your private cloud backup, which only you can access. Crews and the optional anonymous statistics see at most the name of the water.'],
        ['Where is my data stored?', 'Everything you enter is stored on your phone. Only if you use an account (crews, cloud backup) or turn on the anonymous statistics does anything reach our server: Supabase in a data centre in Ireland (EU).'],
        ['What does PikeD cost?', 'PikeD is free – catches, trips, map, weather and closed seasons without a subscription. PikeD Pro costs €49.99 a year or €5.99 a month, each with 1 month free. Test anglers get PikeD Pro free for one year from the launch, founders from the waiting list the founder price of €39.99 a year. During the test phase everything is free.'],
        ['Does PikeD work offline?', 'Yes. Catches, photos, trips, catch log, spots and permits work without signal, and the waters of 13 countries are inside the app. PikeD fetches missing weather as soon as you are back online.'],
        ['How do I delete my account?', 'In the app under More → Account → “Delete account”. Your account and everything linked to it is deleted from the server immediately – including cloud backups and anything shared in crews. Everything on your phone stays.'],
      ],
    },

    mitmachen: {
      titel: 'Test anglers wanted.',
      text: 'PikeD launches on 1 May 2027 in the App Store. Before that we are looking for 200 predator anglers to test PikeD at the water – as a thank you you get one year of PikeD Pro free.',
      test: { titel: 'Become a test angler', punkte: ['Test PikeD now (iPhone, via TestFlight)', '1 year of PikeD Pro free from the launch', 'Then the founder price – and your founder badge'], knopf: 'Become a test angler', haken: 'I would like to take part as a test angler and receive emails about the test phase and my founder price (unsubscribe at any time). More in the <a href="privacy.html#warteliste">privacy policy</a>.' },
      gruender: { titel: 'Missed a test spot? Secure the founder price.', titelVorn: 'Secure the founder price', punkte: ['PikeD Pro for €39.99 instead of €49.99 a year', 'As long as your subscription runs – with 1 month free', 'Founder badge in the app'], knopf: 'Secure founder price', haken: 'I would like to receive information about PikeD and my founder price by email (unsubscribe at any time). More in the <a href="privacy.html#warteliste">privacy policy</a>.' },
      vollTitel: 'All test angler spots are taken – thank you!', vollText: 'Missed it? Secure the founder price now.', frei: 'Only {n} spots left',
      email: 'Your email address', vorname: 'First name (optional)', klein: 'You will receive an email to confirm. Only confirmed addresses count.', bedingungen: 'Founder price terms', preise: 'Free & Pro compared',
    },

    wir: {
      titel: 'Who is behind it?',
      text: 'We are Davide and Kresimir from Fellbach, Germany. With CarpD we are already building the app for carp fishing – PikeD is its sister for everyone who fishes with lures and a spinning rod. Your feedback from the test phase goes straight into the app.',
      gruss: 'Tight Lines!',
    },

    kontaktTitel: 'Contact & help',
    kontaktText: `Questions, bugs or ideas? Write to <a href="mailto:${MAIL}">${MAIL}</a> – or right in the app under More → Feedback.`,
    platzhalter: 'Screenshot coming soon',
    neu: 'NEW',
    geoapify: 'Place search: Powered by Geoapify',
  },
};

const fett = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const liste = (punkte) => `<ul>\n${punkte.map(([b, t]) => `              <li><b>${esc(b)}</b><span>${esc(t)}</span></li>`).join('\n')}\n            </ul>`;

function startInhalt(s, st) {
  const w = s.wurzel;
  const phasen = st.tour.phasen
    .map(
      (p) => `          <div class="phase" id="${p.id}">
            ${p.foto ? `<div class="handy"><img src="${w}${p.foto}" alt="${esc(p.bild[0])} – ${esc(p.bild[1])}" width="450" height="976" loading="lazy"></div>` : `<div class="handy platzhalter" aria-hidden="true"><span>${esc(p.bild[0])}<small>${esc(p.bild[1])}</small><em>${esc(st.platzhalter)}</em></span></div>`}
            <div>
              <p class="wann">${esc(p.wann)}${p.neu ? ` <span class="neu">${st.neu}</span>` : ''}</p>
              <h3>${esc(p.titel)}</h3>
              <ul class="punkte">
${p.punkte.map(([b, t]) => `                <li><b>${esc(b)}</b> <span>${esc(t)}</span></li>`).join('\n')}
              </ul>
            </div>
          </div>`,
    )
    .join('\n');
  return `  <main>
    <section class="held breite">
      <div>
        <span class="schild">${esc(st.schild)}</span>
        <h1>${st.h1}</h1>
        <p class="slogan">${st.slogan.map((z) => `<span><span class="d">${esc(z[0])}</span>${esc(z.slice(1))}</span>`).join(' ')}</p>
        <p>${esc(st.text)}</p>
        <div class="aufruf">${st.knoepfe.map(([h, t], i) => `<a class="knopf${i ? ' rand' : ''}" href="${h}">${esc(t)}</a>`).join('')}</div>
        <ul class="eckdaten">${st.eckdaten.map(([z, t]) => `<li><b>${z}</b>${esc(t)}</li>`).join('')}</ul>
      </div>
      <div class="bild"><div class="handy held-handy"><img src="${w}bilder/heute.jpg" alt="PikeD – Heute" width="450" height="976"></div></div>
    </section>

    <section id="geheim" class="band">
      <div class="breite">
        <div class="abschnitt-kopf"><h2>${esc(st.geheim.titel)}</h2><p>${esc(st.geheim.text)}</p></div>
        <div class="zwei">
          <div class="liste"><h3>${esc(st.geheim.bleibt.titel)}</h3>
            ${liste(st.geheim.bleibt.punkte)}
          </div>
          <div class="liste nie"><h3>${esc(st.geheim.nie.titel)}</h3>
            ${liste(st.geheim.nie.punkte)}
          </div>
        </div>
        <div class="versprechen">${st.geheim.versprechen.map(([b, t]) => `<p><b>${esc(b)}</b>${esc(t)}</p>`).join('')}</div>
      </div>
    </section>

    <section id="tour">
      <div class="breite">
        <div class="abschnitt-kopf"><h2>${esc(st.tour.titel)}</h2><p>${esc(st.tour.text)}</p></div>
        <ul class="wegweiser">${st.tour.phasen.map((p) => `<li><a href="#${p.id}">${esc(p.wann)}</a></li>`).join('')}</ul>
${phasen}
      </div>
    </section>

    <section id="rotlicht" class="band">
      <div class="breite zwei mitte">
        <div>
          <h2>${esc(st.nacht.titel)}</h2>
          <p>${esc(st.nacht.text)}</p>
          <button class="knopf" type="button" data-rotlicht aria-pressed="false" data-aus="${esc(st.nacht.probier)}" data-an="${esc(st.nacht.an)}">${esc(st.nacht.probier)}</button>
        </div>
        <div class="kleine">${st.nacht.punkte.map(([b, t]) => `<p><b>${esc(b)}</b>${esc(t)}</p>`).join('')}</div>
      </div>
    </section>

    <section id="crews">
      <div class="breite">
        <div class="abschnitt-kopf"><h2>${esc(st.crews.titel)}</h2><p>${esc(st.crews.text)}</p></div>
        <div class="versprechen">${st.crews.punkte.map(([b, t]) => `<p><b>${esc(b)}</b>${esc(t)}</p>`).join('')}</div>
      </div>
    </section>

    <section id="mitmachen">
      <div class="breite">
        <div class="abschnitt-kopf"><h2>${esc(st.mitmachen.titel)}</h2><p>${esc(st.mitmachen.text)}</p></div>
        <div class="mitmachen-einzeln" data-voll-titel="${esc(st.mitmachen.vollTitel)}" data-voll-text="${esc(st.mitmachen.vollText)}" data-frei="${esc(st.mitmachen.frei)}">
          <p class="voll-hinweis" hidden></p>
${['test', 'gruender']
  .map((art) => {
    const m = st.mitmachen[art];
    return `          <form class="liste mitmachen" data-liste="${art}" data-sprache="${s.lang}" novalidate${art === 'gruender' ? ` data-titel-vorn="${esc(m.titelVorn)}"` : ''}>
            <h3>${esc(m.titel)}</h3>${art === 'test' ? '\n            <p class="frei" hidden></p>' : ''}
            <ul>${m.punkte.map((pk) => `<li><span>✓ ${esc(pk)}</span></li>`).join('')}</ul>
            <label>${esc(st.mitmachen.email)}<input type="email" name="email" autocomplete="email" required></label>
            <label>${esc(st.mitmachen.vorname)}<input type="text" name="vorname" autocomplete="given-name" maxlength="40"></label>
            <input class="falle" type="text" name="firma" tabindex="-1" autocomplete="off" aria-hidden="true">
            <label class="haken"><input type="checkbox" name="einwilligung"> <span>${m.haken}</span></label>
            <button class="knopf" type="submit">${esc(m.knopf)}</button>
            <p class="meldung" role="status"></p>
            <p class="klein">${esc(st.mitmachen.klein)}${art === 'gruender' ? ` <a href="${s.lang === 'de' ? 'gruender/' : 'founder.html'}">${esc(st.mitmachen.bedingungen)}</a>` : ''}</p>
          </form>`;
  })
  .join('\n')}
        </div>
        <p class="klein mitte"><a href="${s.lang === 'de' ? 'preise.html' : 'prices.html'}">${esc(st.mitmachen.preise)}</a></p>
      </div>
    </section>

    <section id="fragen" class="band">
      <div class="breite">
        <div class="abschnitt-kopf"><h2>${esc(st.fragen.titel)}</h2></div>
        <div class="fragen">
${st.fragen.liste.map(([f, a]) => `          <details><summary>${esc(f)}</summary><p>${fett(a)}</p></details>`).join('\n')}
        </div>
      </div>
    </section>

    <section id="wir">
      <div class="breite schmal">
        <h2>${esc(st.wir.titel)}</h2>
        <p>${esc(st.wir.text)}</p>
        <p class="gruss">${esc(st.wir.gruss)}</p>
      </div>
    </section>

    <section class="abschnitt breite" id="kontakt">
      <h2>${esc(st.kontaktTitel)}</h2>
      <p>${st.kontaktText}</p>
    </section>
  </main>
  <script src="${w}rotlicht.js"></script>
  <script src="${w}mitmachen.js"></script>`;
}

// ---------- Nutzungsbedingungen ----------
const BEDINGUNGEN = {
  de: [
    { titel: '1. Was PikeD ist', absaetze: ['PikeD ist eine App für Raubfischangler: Gewässerkarte, Wetter, Luftdruck, Beißindex, Fangbuch, Köderbox, Touren, Planer und – freiwillig mit Konto – weitere Funktionen, die nach und nach dazukommen. Während der Testphase ist PikeD kostenlos. Testversionen können Fehler enthalten und sich jederzeit ändern.'] },
    { titel: '2. Angaben ohne Gewähr', absaetze: ['Gewässerdaten stammen aus OpenStreetMap, Wetter von Open-Meteo. Beißindex und Wassertemperatur sind Schätzungen. Schonzeiten und Mindestmaße sind eine Hilfe ohne Gewähr. Ob, wo und was du angeln darfst, regeln allein dein Erlaubnisschein, die Gewässerordnung und die Gesetze. Achte am Wasser selbst auf Wetter und deine Sicherheit.'] },
    { titel: '3. Konto', absaetze: ['Ein Konto ist freiwillig und nur für Cloud-Sicherung und Crews nötig. Du bist für deinen Zugang verantwortlich und gibst ihn nicht weiter. Du musst mindestens 16 Jahre alt sein. Du kannst dein Konto jederzeit in der App löschen (Mehr → Konto → Konto löschen).'] },
    { titel: '4. Crew-Regeln – null Toleranz für anstößige Inhalte', absaetze: ['Crews sind geschlossene Gruppen für Angler, die sich gegenseitig respektieren. Bevor du eine Crew gründest oder ihr beitrittst, stimmst du diesen Regeln zu. In Crews ist nicht erlaubt: Beleidigungen, Drohungen, Belästigung oder Hetze; sexuelle, gewalttätige oder anderweitig anstößige Inhalte; Tierquälerei oder Fotos, die Fische unwürdig zeigen; Werbung, Spam oder Betrug; fremde Spots, Namen oder Fotos anderer ohne deren Erlaubnis verraten; Inhalte, die gegen Gesetze oder Gewässerordnungen verstoßen.', 'Jeden Fang kannst du melden und jede Person blockieren. Gemeldete Inhalte prüfen wir innerhalb von 24 Stunden. Verstöße entfernen wir; wer gegen die Regeln verstößt, kann aus Crews und aus PikeD ausgeschlossen werden. Chef und Admins einer Crew können Mitglieder entfernen.'] },
    { titel: '5. Deine Inhalte', absaetze: ['Was du in PikeD einträgst, gehört dir. Teilst du etwas in einer Crew (z. B. Foto, Art, Länge, Gewicht, Gewässer, geplanter Angeltag), erlaubst du uns, es den Mitgliedern dieser Crew anzuzeigen – nur dafür und nur so lange, bis du es aus der Crew nimmst, die Crew verlässt oder dein Konto löschst. Du teilst nur Fotos und Inhalte, an denen du die Rechte hast, und zeigst andere Personen nur mit deren Einverständnis.'] },
    { titel: '6. Verfügbarkeit und Haftung', absaetze: ['Wir bemühen uns um einen zuverlässigen Betrieb, können aber keine ununterbrochene Verfügbarkeit zusagen. Sichere deine Daten regelmäßig (Mehr → Datensicherung). Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper und Gesundheit; im Übrigen nur bei Verletzung wesentlicher Pflichten und begrenzt auf den typischen, vorhersehbaren Schaden.'] },
    { titel: '7. Änderungen', absaetze: ['Wir können diese Bedingungen anpassen, z. B. für neue Funktionen oder den Start einer bezahlten Version. Wesentliche Änderungen zeigen wir dir vorher in der App an.'] },
    { titel: '8. Kontakt', absaetze: [`Fragen, Meldungen oder Hinweise: ${MAIL}. Es gilt deutsches Recht.`] },
  ],
  en: [
    { titel: '1. What PikeD is', absaetze: ['PikeD is an app for predator anglers: water map, weather, air pressure, bite index, catch log, lure box, trips, planner and – optionally with an account – further features added over time. During the test phase PikeD is free. Test versions may contain bugs and can change at any time.'] },
    { titel: '2. No guarantee', absaetze: ['Water data comes from OpenStreetMap, weather from Open-Meteo. Bite index and water temperature are estimates. Closed seasons and minimum sizes are a guide without guarantee. Whether, where and what you may fish is governed solely by your permit, the water’s rules and the law. Watch the weather and your own safety at the water.'] },
    { titel: '3. Account', absaetze: ['An account is optional and only needed for cloud backup and crews. You are responsible for your access and do not share it. You must be at least 16 years old. You can delete your account in the app at any time (More → Account → Delete account).'] },
    { titel: '4. Crew rules – zero tolerance for objectionable content', absaetze: ['Crews are closed groups for anglers who respect each other. Before you start or join a crew, you agree to these rules. Not allowed in crews: insults, threats, harassment or hate; sexual, violent or otherwise objectionable content; animal cruelty or photos that show fish without respect; advertising, spam or fraud; revealing other people’s spots, names or photos without their permission; content that breaks laws or water rules.', 'You can report any catch and block any person. We review reported content within 24 hours. We remove violations; anyone who breaks the rules can be excluded from crews and from PikeD. The chief and admins of a crew can remove members.'] },
    { titel: '5. Your content', absaetze: ['What you enter in PikeD belongs to you. If you share something in a crew (e.g. photo, species, length, weight, water, planned fishing day), you allow us to show it to the members of that crew – only for this and only until you remove it from the crew, leave the crew or delete your account. Only share photos and content you have the rights to, and only show other people with their consent.'] },
    { titel: '6. Availability and liability', absaetze: ['We strive for reliable operation but cannot promise uninterrupted availability. Back up your data regularly (More → Backup). We are fully liable for intent and gross negligence and for injury to life, body and health; otherwise only for breach of essential obligations and limited to typical, foreseeable damage.'] },
    { titel: '7. Changes', absaetze: ['We may adjust these terms, e.g. for new features or the launch of a paid version. We will show you significant changes in the app beforehand.'] },
    { titel: '8. Contact', absaetze: [`Questions, reports or notes: ${MAIL}. German law applies.`] },
  ],
};
const BEDINGUNGEN_EINLEITUNG = {
  de: 'Diese Bedingungen gelten für die App PikeD. Anbieter ist die workping GbR – Marino & Kamensek, Egerlandweg 34, 70736 Fellbach (siehe Impressum). Wie wir mit deinen Daten umgehen, steht in der Datenschutzerklärung.',
  en: 'These terms apply to the PikeD app. The provider is workping GbR – Marino & Kamensek, Egerlandweg 34, 70736 Fellbach, Germany (see imprint). How we handle your data is described in the privacy policy.',
};
const STAND = { de: 'Stand: November 2026', en: 'As of November 2026 · The German version is legally binding.' };

for (const k of ['de', 'en']) {
  const s = SPRACHE[k];
  const r = texte.rechtstexte(k);
  const ord = k === 'de' ? '' : 'en/';
  const st = START[k];

  aktuelleSeite = 'start';
  schreiben(
    ord + 'index.html',
    rahmen(
      s,
      st.titel,
      st.beschreibung,
      startInhalt(s, st),
      true,
    ),
  );

  aktuelleSeite = 'impressum';
  const impressum = [{ titel: '', absaetze: r.impressum }];
  schreiben(
    ord + s.seiten.impressum,
    rahmen(s, `${s.titelImpressum} – PikeD`, s.titelImpressum, textSeite(s, s.titelImpressum, impressum, '').replace('    <h2></h2>\n', '')),
  );

  aktuelleSeite = 'datenschutz';
  schreiben(
    ord + s.seiten.datenschutz,
    rahmen(s, `${s.titelDatenschutz} – PikeD`, s.titelDatenschutz, textSeite(s, s.titelDatenschutz, [...r.datenschutz, s.warteliste, s.testflight, s.assistent, s.zaehler, s.dieseWebseite], r.stand)),
  );

  aktuelleSeite = 'bedingungen';
  schreiben(
    ord + s.seiten.bedingungen,
    rahmen(
      s,
      `${s.titelBedingungen} – PikeD`,
      s.titelBedingungen,
      textSeite(s, s.titelBedingungen, [{ titel: '', absaetze: [BEDINGUNGEN_EINLEITUNG[k]] }, ...BEDINGUNGEN[k]], STAND[k]).replace('    <h2></h2>\n', ''),
    ),
  );
}

// ---------- Preise, Gründer-Bedingungen, Bestätigungsseite (Warteliste) ----------
const PREISE = {
  de: {
    datei: 'preise.html', titel: 'Kostenlos oder PikeD Pro?', seitenTitel: 'Preise – PikeD kostenlos oder Pro',
    text: 'Alles, was du am Wasser brauchst, ist kostenlos – und bleibt es. Pro bringt die Wasser-Daten, den Köder-Tipp, die Auswertung und die Planung dazu.',
    kostenlos: 'Kostenlos', pro: 'PikeD Pro', proPreis: '49,99 € im Jahr · oder 5,99 € im Monat · 1 Monat gratis',
    test: 'Testphase bis 01.05.2027: Für Tester ist alles frei. Testangler bekommen danach ein Jahr PikeD Pro gratis, Gründer von der Warteliste den Gründerpreis von 39,99 € im Jahr.',
    zeilen: [
      ['Beißindex', 'Wert für jetzt', 'beste Zeit, 24 Stunden, Begründung, lernt aus deinen Touren'],
      ['Köder-Tipp', 'Köderart', 'Farbe, Größe, Führung + passende Köder aus deiner Box'],
      ['Köderbox', 'bis 20 Köder', 'unbegrenzt + Statistik nach Farbe und Größe'],
      ['Wasser', 'Hochwasser-Lage', 'Wasserstand, Strömung, Fließgeschwindigkeit, Wassertemperatur, Satellit'],
      ['Wetter', '7 Tage, Luftdruck 24 Std.', '14 Tage, Luftdruck 3 Tage, Wind aufs Ufer'],
      ['Gewässer-Karte', 'dein Heimatland + Grenzgewässer', 'alle 13 Länder'],
      ['Touren mit Strecke', 'Strecke der letzten 30 Tage', 'alle Touren für immer'],
      ['Fangbuch', 'alle Fänge, Details 30 Tage', 'alle Details + ausführliche Statistik'],
      ['Fangfoto', 'ohne Selbstauslöser, mit Wasserzeichen', 'Selbstauslöser, ohne Wasserzeichen, Foto-Schutz'],
      ['Planen', '3 Spots, 1 Angeltag, 1 Schein, 1 Packlisten-Vorlage', 'unbegrenzt + Erinnerungen'],
      ['Hinweise', 'Gewitter und Sturm', 'Luftdruck-Umschwung, Regen, Sonnenzeiten'],
      ['Crews', 'beitreten, 3 Fänge im Monat teilen', 'gründen, unbegrenzt teilen'],
      ['Sicherung', 'als Datei', 'automatische Cloud-Sicherung'],
      ['Immer kostenlos', 'Fänge eintragen, Schonzeit-Warnung, Rotlicht, Köder-Lexikon, 10 Sprachen', '✓'],
    ],
    stand: 'Stand November 2026 – die genaue Aufteilung kann sich bis zum Start noch leicht ändern.',
  },
  en: {
    datei: 'prices.html', titel: 'Free or PikeD Pro?', seitenTitel: 'Pricing – PikeD free or Pro',
    text: 'Everything you need at the water is free – and stays free. Pro adds the water data, the lure tip, the analysis and the planning.',
    kostenlos: 'Free', pro: 'PikeD Pro', proPreis: '€49.99 a year · or €5.99 a month · 1 month free',
    test: 'Test phase until 1 May 2027: everything is free for testers. Test anglers then get one year of PikeD Pro free, founders from the waiting list the founder price of €39.99 a year.',
    zeilen: [
      ['Bite index', 'value for now', 'best time, 24 hours, reasons, learns from your trips'],
      ['Lure tip', 'lure type', 'colour, size, retrieve + matching lures from your box'],
      ['Lure box', 'up to 20 lures', 'unlimited + statistics by colour and size'],
      ['Water', 'flood situation', 'water level, current, flow speed, water temperature, satellite'],
      ['Weather', '7 days, pressure 24 h', '14 days, pressure 3 days, wind onto the bank'],
      ['Water map', 'your home country + border waters', 'all 13 countries'],
      ['Trips with route', 'route of the last 30 days', 'all trips forever'],
      ['Catch log', 'all catches, details 30 days', 'all details + detailed statistics'],
      ['Catch photo', 'no self-timer, with watermark', 'self-timer, no watermark, photo protection'],
      ['Planning', '3 spots, 1 fishing day, 1 permit, 1 packing template', 'unlimited + reminders'],
      ['Alerts', 'thunderstorm and gale', 'pressure change, rain, sun times'],
      ['Crews', 'join, share 3 catches a month', 'start crews, share without limit'],
      ['Backup', 'as a file', 'automatic cloud backup'],
      ['Always free', 'log catches, closed-season warning, red light, lure guide, 10 languages', '✓'],
    ],
    stand: 'As of November 2026 – the exact split may still change slightly before the launch.',
  },
};

const GRUENDER_SEITE = {
  de: {
    datei: 'gruender/index.html', titel: 'Gründerpreis PikeD Pro',
    punkte: [
      'PikeD Pro zum Gründerpreis von 39,99 € pro Jahr statt regulär 49,99 € pro Jahr bzw. 5,99 € pro Monat (12 × 5,99 € = 71,88 € im Jahr).',
      'Der Gründerpreis gilt, solange dein Abo ohne Unterbrechung läuft – vorbehaltlich Anpassungen durch den App Store aufgrund von Steuer- oder Währungsänderungen.',
      'Das Abo verlängert sich nach den Bedingungen des App Store, bis du kündigst.',
      'Inklusive Gründerstatus (Abzeichen) in der App, solange das Gründer-Abo aktiv ist.',
      'Kündigst du oder läuft dein Abo aus, entfallen Gründerpreis und Gründerstatus. Ein späteres Abo ist nur zum dann gültigen Normalpreis möglich.',
      'Warteliste: Der Gründerpreis kann nur bis einschließlich 15.05.2027 abgeschlossen werden und nur mit der E-Mail-Adresse, die auf der Warteliste bestätigt wurde (oder mit dem Gründer-Code aus der Mail).',
      'Testangler: erhalten ab dem Start (01.05.2027) 1 Jahr PikeD Pro kostenlos. Danach können sie den Gründerpreis ohne Frist abschließen. Das Gratisjahr verlängert sich nicht automatisch und kostet nichts.',
      'Das Gründer-Abo startet mit 1 Monat gratis.',
      'Abschluss, Zahlung und Kündigung laufen über den App Store. Kündigen kannst du jederzeit in deinen Store-Einstellungen.',
      'Gesetzliche Rechte (z. B. Widerrufsrecht) bleiben unberührt.',
    ],
  },
  en: {
    datei: 'en/founder.html', titel: 'PikeD Pro founder price',
    punkte: [
      'PikeD Pro at the founder price of €39.99 per year instead of the regular €49.99 per year or €5.99 per month (12 × €5.99 = €71.88 per year).',
      'The founder price applies for as long as your subscription runs without a break – subject to adjustments by the App Store due to tax or currency changes.',
      'The subscription renews according to the App Store terms until you cancel.',
      'Includes founder status (badge) in the app for as long as the founder subscription is active.',
      'If you cancel or your subscription expires, the founder price and founder status end. A later subscription is only possible at the regular price valid then.',
      'Waiting list: the founder price can only be taken up until and including 15 May 2027 and only with the email address confirmed on the waiting list (or with the founder code from the email).',
      'Test anglers: get 1 year of PikeD Pro free from the launch (1 May 2027). After that they can take the founder price without a deadline. The free year does not renew automatically and costs nothing.',
      'The founder subscription starts with 1 month free.',
      'Purchase, payment and cancellation run via the App Store. You can cancel at any time in your store settings.',
      'Statutory rights (e.g. right of withdrawal) remain unaffected.',
    ],
  },
};

for (const k of ['de', 'en']) {
  const s = SPRACHE[k];
  const pr = PREISE[k];
  const ord = k === 'de' ? '' : 'en/';
  aktuelleSeite = 'start';
  schreiben(
    ord + pr.datei,
    rahmen(
      s,
      pr.seitenTitel,
      pr.text,
      `  <main class="breite preise">
    <p class="zurueck"><a href="${s.seiten.start}">${s.zurueck}</a></p>
    <h1>${esc(pr.titel)}</h1>
    <p>${esc(pr.text)}</p>
    <div class="preis-kopf"><b>${esc(pr.pro)}</b><span>${esc(pr.proPreis)}</span></div>
    <p class="hinweis-box">${esc(pr.test)}</p>
    <table class="vergleich">
      <thead><tr><th></th><th>${esc(pr.kostenlos)}</th><th>${esc(pr.pro)}</th></tr></thead>
      <tbody>
${pr.zeilen.map(([a, b, c]) => `        <tr><th>${esc(a)}</th><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('\n')}
      </tbody>
    </table>
    <p class="klein">${esc(pr.stand)}</p>
  </main>`,
    ).replace('<meta name="robots" content="noindex">\n  ', ''),
  );

  const g = GRUENDER_SEITE[k];
  const wurzel = k === 'de' ? '../' : '../';
  const sg = k === 'de' ? { ...s, wurzel: '../', seiten: Object.fromEntries(Object.entries(s.seiten).map(([a, b]) => [a, '../' + b])), andere: '../en/' } : s;
  schreiben(
    g.datei,
    rahmen(
      sg,
      `${g.titel} – PikeD`,
      g.titel,
      `  <main class="text">
    <p class="zurueck"><a href="${sg.seiten.start}">${s.zurueck}</a></p>
    <h1>${esc(g.titel)}</h1>
    <ul>
${g.punkte.map((pk) => `      <li>${esc(pk)}</li>`).join('\n')}
    </ul>
    <p class="klein">${k === 'de' ? 'Stand: November 2026' : 'As of November 2026 · The German version is legally binding.'}</p>
  </main>`,
    ),
  );
  void wurzel;
}

// Bestätigungsseite für die Links aus den Mails (zweisprachig über ?l=en): erst der Knopf schickt an den Server
aktuelleSeite = 'start';
schreiben(
  'warteliste.html',
  rahmen(
    SPRACHE.de,
    'Bestätigung – PikeD',
    'Anmeldung bestätigen oder abmelden',
    `  <main class="text warteliste">
    <h1 id="titel">PikeD</h1>
    <p id="text"></p>
    <button class="knopf" id="knopf" type="button" hidden></button>
    <p><a href="index.html" id="zurueck">← zurück zu PikeD</a></p>
  </main>
  <script>
  (function () {
    var ADRESSE = 'https://rhbozjgtheqnqjlsdkmz.supabase.co/functions/v1/warteliste';
    var p = new URLSearchParams(location.search);
    var en = p.get('l') === 'en';
    var T = en ? {
      b: ['Confirm founder price', 'Please confirm your email address to secure your founder price.', 'Confirm now'],
      tb: ['Confirm test angler', 'Please confirm your sign-up as a test angler.', 'Confirm now'],
      x: ['Unsubscribe', 'Do you want to remove your email address from the PikeD list?', 'Unsubscribe now'],
      ok: 'Done – your founder price is secured{nr}! We have sent you an email with your founder code.',
      testok: 'Done – you are a PikeD test angler{nr}! We have sent you an email with your founder code.',
      testvoll: 'Sorry – all test angler spots are taken. You can still secure the founder price on piked.app.',
      abgemeldet: 'You have been unsubscribed. We have deleted your email address.', fehler: 'This link is no longer valid.', nr: ' (founder no. {n})', zurueck: '← back to PikeD', moment: 'One moment …'
    } : {
      b: ['Gründerpreis bestätigen', 'Bitte bestätige deine E-Mail-Adresse, damit dein Gründerpreis gesichert ist.', 'Jetzt bestätigen'],
      tb: ['Testangler bestätigen', 'Bitte bestätige deine Anmeldung als Testangler.', 'Jetzt bestätigen'],
      x: ['Abmelden', 'Möchtest du deine E-Mail-Adresse von der PikeD-Liste löschen?', 'Jetzt abmelden'],
      ok: 'Geschafft – dein Gründerpreis ist gesichert{nr}! Wir haben dir eine Mail mit deinem Gründer-Code geschickt.',
      testok: 'Geschafft – du bist PikeD-Testangler{nr}! Wir haben dir eine Mail mit deinem Gründer-Code geschickt.',
      testvoll: 'Schade – alle Testangler-Plätze sind vergeben. Den Gründerpreis kannst du dir auf piked.app trotzdem sichern.',
      abgemeldet: 'Du bist abgemeldet. Wir haben deine E-Mail-Adresse gelöscht.', fehler: 'Dieser Link gilt nicht mehr.', nr: ' (Gründer Nr. {n})', zurueck: '← zurück zu PikeD', moment: 'Einen Moment …'
    };
    if (en) { document.documentElement.lang = 'en'; document.getElementById('zurueck').href = 'en/'; }
    document.getElementById('zurueck').textContent = T.zurueck;
    var titel = document.getElementById('titel'), text = document.getElementById('text'), knopf = document.getElementById('knopf');
    var aktion = ['b', 'tb', 'x', 'tx'].find(function (a) { return p.get(a); });
    if (!aktion) { text.textContent = T.fehler; return; }
    var t = T[aktion === 'tx' ? 'x' : aktion];
    titel.textContent = t[0]; text.textContent = t[1]; knopf.textContent = t[2]; knopf.hidden = false;
    knopf.addEventListener('click', function () {
      knopf.disabled = true; text.textContent = T.moment;
      fetch(ADRESSE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ aktion: aktion, token: p.get(aktion) }) })
        .then(function (r) { return r.json(); })
        .then(function (a) {
          knopf.hidden = true;
          text.textContent = (T[a.s] || T.fehler).replace('{nr}', a.nr ? T.nr.replace('{n}', a.nr) : '');
        })
        .catch(function () { knopf.disabled = false; text.textContent = T.fehler; });
    });
  })();
  </script>`,
  ),
);

// ---------- Konto löschen (Link für die Stores) und Testplan für Testangler ----------
const EXTRA_SEITEN = {
  de: {
    loeschen: { titel: 'PikeD-Konto und Daten löschen', absaetze: [
      'Ein Konto ist bei PikeD freiwillig. Ohne Konto liegen alle Daten nur auf deinem Handy – löschst du die App, sind sie weg.',
      'Konto löschen in der App: Mehr → Konto → „Konto löschen“. Dein Konto und alles, was daran hängt, wird sofort von unserem Server gelöscht: Profil, Cloud-Sicherungen mit Fotos, in Crews Geteiltes, Gründer-Verbindung und Push-Anmeldung. Bei „Mit Apple anmelden“ geben wir die Anmeldung auch bei Apple zurück. Auf deinem Handy bleibt alles erhalten.',
      'Kein Zugriff mehr auf die App? Schreib an info@piked.app mit der E-Mail-Adresse deines Kontos – wir löschen es innerhalb von 30 Tagen und bestätigen es dir. Ein laufendes Abo kündigst du in den Einstellungen deines iPhones (dein Name → Abonnements).',
      'Warteliste oder Testangler verlassen: über den Abmelde-Link in jeder Mail von uns oder an info@piked.app.',
    ] },
    testplan: { titel: 'Testplan für Testangler', absaetze: [
      'Schön, dass du PikeD testest! So hilfst du uns am meisten:',
      '1. Einrichten: PikeD über TestFlight installieren, die Einführung durchgehen, Bundesland und Heimatland prüfen.',
      '2. Heute: Stimmen Gewässer, Wetter und Beißindex an deinem Wasser? Ist der Köder-Tipp für dich plausibel?',
      '3. Tour: Beim nächsten Ausflug eine Tour starten, Handy sperren und am Ende die Strecke ansehen.',
      '4. Fang eintragen: Foto, Art, Köder – geht das schnell genug mit nassen Händen?',
      '5. Köderbox: ein paar Köder mit Farbe und Größe eintragen und nach ein paar Fängen die Statistik ansehen.',
      '6. Wasser: an einem Fluss den Pegel und die Strömung prüfen, an einem See den Satelliten.',
      '7. Pro testen: Mehr → Einstellungen → „Als kostenlos ansehen“ – passt, was kostenlos ist und was Pro?',
      'Feedback, Fehler, Ideen: in der App unter Mehr → Feedback oder per TestFlight-Screenshot. Danke – Tight Lines!',
    ] },
  },
  en: {
    loeschen: { titel: 'Delete your PikeD account and data', absaetze: [
      'An account is optional in PikeD. Without an account all data is only on your phone – if you delete the app, it is gone.',
      'Delete your account in the app: More → Account → “Delete account”. Your account and everything linked to it is deleted from our server immediately: profile, cloud backups with photos, anything shared in crews, founder link and push registration. With “Sign in with Apple” we also revoke the sign-in at Apple. Everything on your phone stays.',
      'No access to the app any more? Write to info@piked.app with your account’s email address – we delete it within 30 days and confirm it. You cancel a running subscription in your iPhone settings (your name → Subscriptions).',
      'Leaving the waiting list or the test anglers: via the unsubscribe link in every email from us or at info@piked.app.',
    ] },
    testplan: { titel: 'Test plan for test anglers', absaetze: [
      'Great that you are testing PikeD! This is how you help us most:',
      '1. Setup: install PikeD via TestFlight, go through the intro, check state and home country.',
      '2. Today: are water, weather and bite index right at your water? Does the lure tip make sense to you?',
      '3. Trip: start a trip on your next outing, lock the phone and look at the route at the end.',
      '4. Log a catch: photo, species, lure – is it fast enough with wet hands?',
      '5. Lure box: add a few lures with colour and size and look at the statistics after a few catches.',
      '6. Water: check gauge and current at a river, the satellite at a lake.',
      '7. Test Pro: More → Settings → “View as free” – does the split between free and Pro feel right?',
      'Feedback, bugs, ideas: in the app under More → Feedback or via a TestFlight screenshot. Thank you – tight lines!',
    ] },
  },
};
for (const k of ['de', 'en']) {
  const s = SPRACHE[k];
  const ord = k === 'de' ? '' : 'en/';
  for (const art of ['loeschen', 'testplan']) {
    const e = EXTRA_SEITEN[k][art];
    aktuelleSeite = art;
    schreiben(ord + s.seiten[art], rahmen(s, `${e.titel} – PikeD`, e.titel, textSeite(s, e.titel, [{ titel: '', absaetze: e.absaetze }], '').replace('    <h2></h2>\n', '')));
  }
}
