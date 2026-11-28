// Formulare „Testangler werden“ und „Gründerpreis sichern“ (Startseite): schickt an die Server-Funktion „warteliste“
// (Double-Opt-in, Bremsen gegen Missbrauch). Keine Cookies, nichts im Browser gespeichert.
// Vorschau (nicht auf piked.app, z. B. auf dem Mac): es wird nichts gesendet.
(function () {
  'use strict';
  var ADRESSE = 'https://rhbozjgtheqnqjlsdkmz.supabase.co/functions/v1/warteliste';
  var VORSCHAU = !/(^|\.)piked\.app$/.test(location.hostname);
  var T = {
    de: {
      danke: { test: 'Fast geschafft! Bitte bestätige noch deine E-Mail – danach bekommst du deine Gründer-Nummer.', gruender: 'Du bist dabei! Bitte bestätige noch deine E-Mail. Zum Start am 01.05.2027 schreiben wir dir. Tipp: Melde dich in der App mit derselben E-Mail an.' },
      email: 'Bitte prüf deine E-Mail-Adresse.', haken: 'Bitte setz noch das Häkchen.', viel: 'Gerade melden sich sehr viele an. Bitte versuch es in einer Stunde noch einmal.',
      voll: 'Alle Testangler-Plätze sind vergeben – sichere dir stattdessen den Gründerpreis!', beendet: 'Die Anmeldung ist beendet – PikeD ist gestartet!',
      server: 'Das hat nicht geklappt. Bitte versuch es später noch einmal.', netz: 'Keine Verbindung. Bitte versuch es später noch einmal.',
      moment: 'Einen Moment …', vorschau: 'Vorschau: Hier würde jetzt die Bestätigungs-Mail verschickt. Es wurde nichts gesendet.'
    },
    en: {
      danke: { test: 'Almost done! Please confirm your email – then you get your founder number.', gruender: 'You are in! Please confirm your email. We will write to you at the launch on 1 May 2027. Tip: sign in to the app with the same email.' },
      email: 'Please check your email address.', haken: 'Please tick the box.', viel: 'Lots of sign-ups right now. Please try again in an hour.',
      voll: 'All test angler spots are taken – secure the founder price instead!', beendet: 'Sign-up has closed – PikeD has launched!',
      server: 'That did not work. Please try again later.', netz: 'No connection. Please try again later.',
      moment: 'One moment …', vorschau: 'Preview: the confirmation email would be sent now. Nothing was sent.'
    }
  };
  var p = new URLSearchParams(location.search);

  // Wie carpd.de: zuerst „Testangler werden“, darunter der Gründerpreis. Sind alle Plätze vergeben, verschwindet das
  // Testangler-Formular und der Gründerpreis steht oben.
  // Vorschau ansehen: index.html?voll (Plätze voll) bzw. ?frei=12
  var box = document.querySelector('.mitmachen-einzeln');
  function zeigen(stand) {
    if (!box) return;
    var test = box.querySelector('form[data-liste="test"]');
    var gruender = box.querySelector('form[data-liste="gruender"]');
    if (stand.voll) {
      var h = box.querySelector('.voll-hinweis');
      h.innerHTML = '<b>' + box.dataset.vollTitel + '</b> ' + box.dataset.vollText;
      h.hidden = false;
      test.hidden = true;
      gruender.querySelector('h3').textContent = gruender.dataset.titelVorn || gruender.querySelector('h3').textContent;
      document.querySelectorAll('a[href="#mitmachen"].knopf').forEach(function (k) { k.textContent = gruender.querySelector('button').textContent; });
    } else if (stand.frei) {
      var f = test.querySelector('.frei');
      f.textContent = box.dataset.frei.replace('{n}', stand.frei);
      f.hidden = false;
    }
  }
  if (VORSCHAU) zeigen({ voll: p.has('voll'), frei: Number(p.get('frei')) || 0 });
  else fetch(ADRESSE + '?stand=1').then(function (r) { return r.json(); }).then(zeigen).catch(function () {});
  document.querySelectorAll('form.mitmachen').forEach(function (f) {
    var t = T[f.dataset.sprache === 'en' ? 'en' : 'de'];
    var meldung = f.querySelector('.meldung');
    var knopf = f.querySelector('button');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = f.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { meldung.textContent = t.email; return; }
      if (!f.einwilligung.checked) { meldung.textContent = t.haken; return; }
      if (VORSCHAU) { meldung.textContent = t.vorschau; return; }
      knopf.disabled = true;
      meldung.textContent = t.moment;
      var daten = {
        email: email, vorname: f.vorname.value.trim(), firma: f.firma.value, einwilligung: true,
        sprache: f.dataset.sprache, quelle: p.get('utm_source') || 'webseite', medium: p.get('utm_medium') || null, kanal: p.get('kanal') || null
      };
      if (f.dataset.liste === 'test') daten.liste = 'test';
      fetch(ADRESSE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(daten) })
        .then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (a) {
          if (a.ok) { f.reset(); meldung.textContent = t.danke[f.dataset.liste]; return; }
          meldung.textContent = t[a.grund] || t.server;
          knopf.disabled = false;
        })
        .catch(function () { meldung.textContent = t.netz; knopf.disabled = false; });
    });
  });
})();
