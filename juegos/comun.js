// Código compartido por todos los juegos del portal:
//  - botón 🏠 para volver al portal
//  - en los juegos de los más chiquitos (data-hold="1") hay que mantenerlo apretado, para que no salgan sin querer
//  - registra la app para que funcione sin internet
//
// Uso: <script src="comun.js" data-hold="1" data-pos="tl" data-into="#header"></script>
//   data-pos:  tl | tr | bl | br  (esquina, si el botón va flotando)
//   data-into: selector de un contenedor donde insertar el botón (en vez de flotar)
(function () {
  const s = document.currentScript;
  const hold = s && s.dataset.hold === '1';
  const pos = (s && s.dataset.pos) || 'tl';
  const into = s && s.dataset.into;

  const css = document.createElement('style');
  css.textContent = `
    #jm-home{z-index:99999;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:46px;height:46px;padding:0 12px;
      border:0;border-radius:16px;background:var(--sky,#38bdf8);color:#fff;font:600 14px Fredoka,system-ui,-apple-system,sans-serif;
      text-decoration:none;box-shadow:0 4px 0 var(--sky-d,#0284c7),0 6px 14px rgba(0,0,0,.3);touch-action:none;-webkit-user-select:none;user-select:none;cursor:pointer;
      overflow:hidden;flex:none;transition:transform .16s cubic-bezier(.23,1,.32,1)}
    #jm-home:active{transform:scale(.95)}
    #jm-home.float{position:fixed}
    #jm-home.tl{top:calc(10px + env(safe-area-inset-top,0px));left:calc(10px + env(safe-area-inset-left,0px))}
    #jm-home.tr{top:calc(10px + env(safe-area-inset-top,0px));right:calc(10px + env(safe-area-inset-right,0px))}
    #jm-home.bl{bottom:calc(10px + env(safe-area-inset-bottom,0px));left:calc(10px + env(safe-area-inset-left,0px))}
    #jm-home.br{bottom:calc(10px + env(safe-area-inset-bottom,0px));right:calc(10px + env(safe-area-inset-right,0px))}
    #jm-home.inline{position:relative;height:38px;min-width:38px;padding:0 8px;border-radius:12px;font-size:12px}
    #jm-home .ic{font-size:20px;line-height:1}
    #jm-home .fill{position:absolute;left:0;bottom:0;height:100%;width:0;background:rgba(239,68,68,.85);z-index:-1}
    #jm-home.holding .fill{width:100%;transition:width 1.1s linear}
    #jm-home{isolation:isolate}`;
  document.head.appendChild(css);

  const b = document.createElement('a');
  b.id = 'jm-home';
  b.href = '../index.html';
  b.setAttribute('aria-label', hold ? 'Volver a los juegos (mantené apretado)' : 'Volver a los juegos');
  b.innerHTML = '<span class="fill"></span><span class="ic">🏠</span>' + (hold ? '<span>mantené</span>' : '');
  b.className = into ? 'inline' : 'float ' + pos;

  if (hold) {
    let t = null;
    const cancel = () => { clearTimeout(t); b.classList.remove('holding'); };
    b.addEventListener('click', e => e.preventDefault());
    b.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      b.classList.add('holding');
      t = setTimeout(() => { location.href = '../index.html'; }, 1150);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, cancel));
    b.addEventListener('contextmenu', e => e.preventDefault());
  } else {
    // que el toque no le llegue al juego que está debajo
    b.addEventListener('pointerdown', e => e.stopPropagation());
  }
  // touchstart/mousedown: algunos juegos escuchan estos eventos en la pantalla entera
  b.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
  b.addEventListener('mousedown', e => e.stopPropagation());

  function mount() {
    const target = into && document.querySelector(into);
    if (target) target.insertBefore(b, target.firstChild);
    else { b.className = 'float ' + pos; document.body.appendChild(b); }
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  // App offline
  if ('serviceWorker' in navigator && location.protocol === 'https:')
    addEventListener('load', () => navigator.serviceWorker.register('../sw.js').catch(() => {}));
})();
