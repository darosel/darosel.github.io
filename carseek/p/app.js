// CarSeek: delad plats. Ingen extern kod, inga spårare, inget skickas. All text sätts med textContent.
(function () {
  'use strict';

  // App Store-länken: byts bara här. null visar "Kommer snart".
  var APP_STORE_URL = 'https://apps.apple.com/se/app/carseek-hitta-bilen-p-skiva/id6844194340';

  var TEXTS = {
    sv: {
      kicker: 'Delad plats', fallback: { car: 'Bilen', mc: 'Motorcykeln', van: 'Skåpbilen', camper: 'Husbilen' },
      level: 'Plan', section: 'Sektion', maps: 'Öppna i Apple Kartor', get: 'Hämta CarSeek', soon: '· Kommer snart',
      note: 'Har du CarSeek öppnas länken direkt i appen.',
      errorTitle: 'Länken går inte att öppna', errorText: 'Platsen i länken saknas eller är felaktig. Be den som delade den att skicka länken igen.'
    },
    fi: {
      kicker: 'Jaettu sijainti', fallback: { car: 'Auto', mc: 'Moottoripyörä', van: 'Pakettiauto', camper: 'Matkailuauto' },
      level: 'Kerros', section: 'Osasto', maps: 'Avaa Apple Kartoissa', get: 'Lataa CarSeek', soon: '· Tulossa pian',
      note: 'Jos sinulla on CarSeek, linkki avautuu suoraan sovelluksessa.',
      errorTitle: 'Linkkiä ei voi avata', errorText: 'Linkin sijainti puuttuu tai on virheellinen. Pyydä jakajaa lähettämään linkki uudelleen.'
    },
    nb: {
      kicker: 'Delt posisjon', fallback: { car: 'Bilen', mc: 'Motorsykkelen', van: 'Varebilen', camper: 'Bobilen' },
      level: 'Plan', section: 'Seksjon', maps: 'Åpne i Apple Kart', get: 'Last ned CarSeek', soon: '· Kommer snart',
      note: 'Har du CarSeek, åpnes lenken direkte i appen.',
      errorTitle: 'Lenken kan ikke åpnes', errorText: 'Posisjonen i lenken mangler eller er feil. Be den som delte den om å sende lenken på nytt.'
    },
    da: {
      kicker: 'Delt position', fallback: { car: 'Bilen', mc: 'Motorcyklen', van: 'Varevognen', camper: 'Autocamperen' },
      level: 'Etage', section: 'Sektion', maps: 'Åbn i Apple Kort', get: 'Hent CarSeek', soon: '· Kommer snart',
      note: 'Har du CarSeek, åbnes linket direkte i appen.',
      errorTitle: 'Linket kan ikke åbnes', errorText: 'Positionen i linket mangler eller er forkert. Bed den, der delte det, om at sende linket igen.'
    },
    en: {
      kicker: 'Shared location', fallback: { car: 'The car', mc: 'The motorcycle', van: 'The van', camper: 'The motorhome' },
      level: 'Level', section: 'Section', maps: 'Open in Apple Maps', get: 'Get CarSeek', soon: '· Coming soon',
      note: 'If you have CarSeek, the link opens directly in the app.',
      errorTitle: 'The link cannot be opened', errorText: 'The location in the link is missing or invalid. Ask the person who shared it to send the link again.'
    }
  };

  function pickLanguage() {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || '').toLowerCase().split('-')[0];
      if (code === 'no' || code === 'nn') code = 'nb';
      if (TEXTS[code]) return code;
    }
    return 'en';
  }

  var lang = pickLanguage();
  var T = TEXTS[lang];
  document.documentElement.lang = lang;

  function clean(value, max) {
    return String(value || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max);
  }

  var q = new URLSearchParams(window.location.search);
  var lat = Number(q.get('lat'));
  var lon = Number(q.get('lon'));
  var valid = q.get('lat') !== null && q.get('lon') !== null && isFinite(lat) && isFinite(lon) &&
    Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0);

  var nodes = document.querySelectorAll('[data-t]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-t');
    if (typeof T[key] === 'string') nodes[i].textContent = T[key];
  }

  if (!valid) {
    document.title = 'CarSeek';
    document.getElementById('error').hidden = false;
    return;
  }

  var type = q.get('t');
  if (!T.fallback[type]) type = 'car';
  var name = clean(q.get('n'), 30) || T.fallback[type];
  var levelText = q.get('pl');
  var level = levelText !== null && /^-?\d{1,2}$/.test(levelText) ? Number(levelText) : null;
  var section = clean(q.get('s'), 10);

  var where = [];
  if (level !== null) where.push(T.level + ' ' + (level > 0 ? level : String(level).replace('-', '−')));
  if (section) where.push(T.section + ' ' + section);

  document.title = name + ' · CarSeek';
  document.getElementById('name').textContent = name;
  var whereNode = document.getElementById('where');
  if (where.length) whereNode.textContent = where.join(' · ');
  else whereNode.hidden = true;

  var latText = lat.toFixed(5);
  var lonText = lon.toFixed(5);
  document.getElementById('maps').href = 'https://maps.apple.com/?ll=' + latText + ',' + lonText + '&q=' + encodeURIComponent(name);

  var get = document.getElementById('get');
  if (APP_STORE_URL) {
    get.href = APP_STORE_URL;
    get.classList.remove('disabled');
    get.removeAttribute('aria-disabled');
    get.querySelector('.soon').hidden = true;
  }

  document.getElementById('place').hidden = false;
})();
