// Startsidan. Fyll i App Store-länken när appen är publicerad: då byts "Kommer snart" mot Apples märke.
var APP_STORE_URL = '';

(function () {
  var root = document.documentElement;
  var video = document.getElementById('preview');
  var shots = document.getElementById('shots');
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var videoSeen = false, current = null;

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

  var arrows = document.querySelectorAll('.arrows button');
  for (var k = 0; k < arrows.length; k++) arrows[k].addEventListener('click', function () {
    var step = shots.children[1].offsetLeft - shots.children[0].offsetLeft;
    shots.scrollBy({ left: step * 2 * Number(this.getAttribute('data-dir')), behavior: calm ? 'auto' : 'smooth' });
  });
})();
