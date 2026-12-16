/* Arregla la voz hablada en iPhone/iPad (Safari). Cargar antes que el resto de los scripts.
   - iOS ignora un speak() que llega justo después de cancel(): se espera un instante.
   - iOS exige un primer toque del usuario para habilitar la voz: se "desbloquea" solo.
   - Se guardan referencias a los utterances para que no los recoja el recolector de basura. */
(function () {
  var ss = window.speechSynthesis;
  if (!ss || ss.__jm) return;
  var speak = ss.speak.bind(ss), cancel = ss.cancel.bind(ss);
  var alive = [], lastCancel = 0, GAP = 90;

  function release(u) { var i = alive.indexOf(u); if (i > -1) alive.splice(i, 1); }

  ss.cancel = function () {
    try { if (ss.speaking || ss.pending) { cancel(); lastCancel = Date.now(); } } catch (e) {}
  };

  ss.speak = function (u) {
    alive.push(u);
    u.addEventListener('end', function () { release(u); });
    u.addEventListener('error', function () { release(u); });
    var go = function () { try { if (ss.paused) ss.resume(); speak(u); } catch (e) { release(u); } };
    var wait = GAP - (Date.now() - lastCancel);
    if (wait > 0) setTimeout(go, wait); else go();
  };

  ss.__jm = true;

  function unlock() {
    removeEventListener('touchend', unlock, true);
    removeEventListener('pointerdown', unlock, true);
    removeEventListener('keydown', unlock, true);
    try {
      var u = new SpeechSynthesisUtterance(' ');
      u.volume = 0; u.lang = 'es-ES';
      speak(u);
    } catch (e) {}
  }
  addEventListener('touchend', unlock, true);
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', unlock, true);

  // iOS a veces carga las voces tarde: se piden de nuevo al volver a la app.
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { try { ss.getVoices(); if (ss.paused) ss.resume(); } catch (e) {} }
  });
})();
