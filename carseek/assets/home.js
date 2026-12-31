// Startsidan. App Store-länken: byts bara här. Tom sträng visar "Kommer snart" i stället för Apples märke.
var APP_STORE_URL = 'https://apps.apple.com/se/app/carseek-hitta-bilen-p-skiva/id6844194340';

(function () {
  var root = document.documentElement;
  var video = document.getElementById('preview');
  var shots = document.getElementById('shots');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var videoSeen = false, current = null;
  var badge = document.querySelector('#store img');
  var BADGE_ALT = { sv: 'Hämta i App Store', fi: 'Lataa App Storesta', nb: 'Last ned fra App Store', da: 'Hent i App Store', en: 'Download on the App Store' };

  if (APP_STORE_URL) {
    var store = document.getElementById('store');
    store.href = APP_STORE_URL;
    store.hidden = false;
    document.getElementById('soon').hidden = true;
  }

  // Minska rörelse: ingen automatisk uppspelning, spelaren får knappar i stället.
  if (calm) { video.autoplay = false; video.controls = true; }

  function play() {
    if (calm) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }
  function loadVideo() {
    video.src = 'media/preview-' + current + '.mp4';
    play();
  }

  // site.js väljer språket och sätter <html lang>. Bilder, video och beskrivning följer med.
  function apply() {
    var l = root.lang;
    if (l === current) return;
    current = l;
    video.poster = 'media/poster-' + l + '.jpg';
    badge.src = 'assets/badges/app-store-' + l + '.svg';
    badge.alt = BADGE_ALT[l];
    if (videoSeen) loadVideo();
    var imgs = shots.querySelectorAll('img');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].alt = imgs[i].getAttribute('data-alt-' + l);
      imgs[i].src = 'media/' + imgs[i].getAttribute('data-shot') + '-' + l + '.jpg';
    }
    var d = document.querySelector('meta[name="x-desc-' + l + '"]');
    if (d) document.querySelector('meta[name="description"]').content = d.content;
  }
  apply();
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['lang'] });

  // Videon hämtas först när den syns och pausas utanför skärmen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      if (!entries[entries.length - 1].isIntersecting) { if (videoSeen) video.pause(); return; }
      if (videoSeen) { play(); return; }
      videoSeen = true;
      loadVideo();
    }, { threshold: 0.1 }).observe(video);
  } else { videoSeen = true; loadVideo(); }
})();
