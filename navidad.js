// =====================================================================
//  DECORACIÓN DE NAVIDAD · Cuatro Santos Formación
//  Nieve suave + felicitación en la pantalla de acceso y en Inicio.
//  Se activa sola del 1 de diciembre al 7 de enero.
//  Para quitarla antes: borra la línea de navidad.js en index.html.
// =====================================================================
(function () {
  const hoy = new Date();
  const m = hoy.getMonth(); // 0 = enero, 11 = diciembre
  const enFechas = m === 11 || (m === 0 && hoy.getDate() <= 7);
  if (!enFechas) return;

  const anioNuevo = m === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();

  // ---------- Estilos ----------
  const css = `
  .nav-felicitacion {
    position: relative; margin: 0 auto 1.2rem; padding: .9rem 1rem .8rem;
    border-radius: 12px; text-align: center; overflow: hidden;
    background: linear-gradient(135deg, #7b1e2a, #571520);
    color: #fff; box-shadow: 0 6px 18px rgba(87, 21, 32, .25);
    animation: navEntra .8s ease-out both;
  }
  .nav-felicitacion .estrella {
    display: inline-block; color: #e8b739; font-size: 1.5rem; line-height: 1;
    animation: navBrilla 2.4s ease-in-out infinite;
    text-shadow: 0 0 10px rgba(232, 183, 57, .8);
  }
  .nav-felicitacion .titulo {
    font-family: "Cormorant Garamond", Georgia, serif; font-weight: 700;
    font-size: 1.75rem; line-height: 1.1; margin: .2rem 0 .15rem;
    background: linear-gradient(90deg, #f6d77b, #e8b739, #fff3c4, #e8b739, #f6d77b);
    background-size: 200% auto; -webkit-background-clip: text; background-clip: text;
    color: transparent; animation: navDorado 4s linear infinite;
  }
  .nav-felicitacion .sub { font-size: .9rem; color: #f3e2d6; }
  .nav-felicitacion::before, .nav-felicitacion::after {
    content: "✦"; position: absolute; color: rgba(232, 183, 57, .55); font-size: .9rem;
    animation: navBrilla 3s ease-in-out infinite;
  }
  .nav-felicitacion::before { top: 10px; left: 16px; }
  .nav-felicitacion::after { bottom: 10px; right: 18px; animation-delay: 1.2s; }
  .bienvenida .nav-felicitacion { display: inline-block; margin: 0 0 1rem; padding: .5rem 1rem; background: rgba(255,255,255,.12); box-shadow: none; }
  .bienvenida .nav-felicitacion .titulo { font-size: 1.35rem; display: inline; margin: 0 .4rem; }
  .bienvenida .nav-felicitacion .estrella { font-size: 1.1rem; }
  .bienvenida .nav-felicitacion .sub, .bienvenida .nav-felicitacion::before, .bienvenida .nav-felicitacion::after { display: none; }
  #nav-nieve { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5; }
  @keyframes navBrilla { 0%, 100% { opacity: .55; transform: scale(.9) rotate(0deg); } 50% { opacity: 1; transform: scale(1.15) rotate(15deg); } }
  @keyframes navDorado { to { background-position: 200% center; } }
  @keyframes navEntra { from { opacity: 0; transform: translateY(-8px) scale(.97); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) {
    .nav-felicitacion, .nav-felicitacion *, .nav-felicitacion::before, .nav-felicitacion::after { animation: none !important; }
  }`;
  const estilo = document.createElement("style");
  estilo.textContent = css;
  document.head.appendChild(estilo);

  // ---------- Felicitación ----------
  function felicitacion() {
    const d = document.createElement("div");
    d.className = "nav-felicitacion";
    d.innerHTML = `<span class="estrella">★</span>
      <div class="titulo">¡Feliz Navidad!</div>
      <div class="sub">y un próspero ${anioNuevo} lleno de logros</div>`;
    return d;
  }

  function colocar() {
    // Pantalla de acceso: justo debajo del logo
    const logo = document.querySelector(".acceso-logo");
    if (logo && !document.querySelector(".acceso-cuerpo .nav-felicitacion")) {
      logo.insertAdjacentElement("afterend", felicitacion());
    }
    // Inicio: dentro del banner de bienvenida
    const banner = document.querySelector(".bienvenida");
    if (banner && !banner.querySelector(".nav-felicitacion")) {
      banner.insertAdjacentElement("afterbegin", felicitacion());
    }
  }

  new MutationObserver(colocar).observe(document.getElementById("app") || document.body, { childList: true, subtree: true });
  colocar();

  // ---------- Nieve ----------
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lienzo = document.createElement("canvas");
  lienzo.id = "nav-nieve";
  document.body.appendChild(lienzo);
  const ctx = lienzo.getContext("2d");
  let ancho, alto, copos = [];

  function medir() {
    const r = window.devicePixelRatio || 1;
    ancho = window.innerWidth; alto = window.innerHeight;
    lienzo.width = ancho * r; lienzo.height = alto * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.round(Math.min(70, ancho / 18));
    copos = Array.from({ length: n }, () => nuevo(true));
  }
  function nuevo(inicio) {
    return {
      x: Math.random() * ancho,
      y: inicio ? Math.random() * alto : -10,
      r: 1.2 + Math.random() * 2.6,
      v: 0.35 + Math.random() * 0.9,
      fase: Math.random() * Math.PI * 2,
      oro: Math.random() < 0.18,
    };
  }
  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);
    for (const c of copos) {
      c.y += c.v;
      c.fase += 0.012;
      c.x += Math.sin(c.fase) * 0.35;
      if (c.y > alto + 10) Object.assign(c, nuevo(false));
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.oro ? "rgba(232, 183, 57, .75)" : "rgba(176, 190, 207, .75)";
      ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }
  window.addEventListener("resize", medir);
  medir();
  dibujar();
})();
