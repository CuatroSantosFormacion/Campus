// =====================================================================
//  DECORACIÓN DE NAVIDAD · Cuatro Santos Formación
//  - Pantalla de acceso: cielo nocturno, paisaje de Belén y nacimiento
//    (Virgen, san José y el Niño en el pesebre bajo la estrella).
//  - Inicio: el nacimiento en dorado dentro del banner de bienvenida.
//  - Nieve suave por toda la web.
//  Se activa sola del 1 de diciembre al 7 de enero.
//  Para quitarla antes: borra la línea de navidad.js en index.html.
// =====================================================================
(function () {
  const hoy = new Date();
  const m = hoy.getMonth(); // 0 = enero, 11 = diciembre
  if (!(m === 11 || (m === 0 && hoy.getDate() <= 7))) return;
  const anioNuevo = m === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();

  // ---------- Dibujo del nacimiento (silueta original en SVG) ----------
  function dibujo(fill, oro, { portal = true, paisaje = true, viewBox = "0 0 1200 360" } = {}) {
    const estrella = `
      <path d="M600 70 L520 300 L680 300 Z" fill="url(#haz)"/>
      <circle cx="600" cy="62" r="60" fill="url(#brillo)"/>
      <path d="M600 22 L607 55 L640 62 L607 69 L600 102 L593 69 L560 62 L593 55 Z" fill="${oro}"/>
      <path d="M600 44 L604 58 L618 62 L604 66 L600 80 L596 66 L582 62 L596 58 Z" fill="${oro}" transform="rotate(45 600 62)"/>`;
    const ciudad = `<g fill="${fill}" fill-opacity=".5">
      <rect x="70" y="262" width="34" height="34"/><path d="M70 262 A17 17 0 0 1 104 262Z"/>
      <rect x="110" y="250" width="26" height="46"/><rect x="140" y="268" width="44" height="28"/><path d="M146 268 A16 14 0 0 1 178 268Z"/>
      <rect x="190" y="240" width="12" height="56"/><path d="M190 240 L196 226 L202 240Z"/><rect x="206" y="270" width="40" height="26"/>
      <rect x="250" y="258" width="30" height="38"/><path d="M250 258 A15 15 0 0 1 280 258Z"/></g>`;
    const suelo = `<path fill="${fill}" d="M0 300 Q150 272 300 292 Q420 306 450 330 L750 330 Q800 302 900 296 T1200 278 L1200 360 L0 360Z"/>`;
    const ovejas = `<g fill="${fill}" transform="translate(20 -30)">
      <ellipse cx="800" cy="318" rx="20" ry="12"/><circle cx="820" cy="311" r="6"/><rect x="788" y="326" width="4" height="10"/><rect x="808" y="326" width="4" height="10"/>
      <ellipse cx="850" cy="322" rx="17" ry="10"/><circle cx="834" cy="316" r="5"/><rect x="842" y="328" width="4" height="9"/><rect x="858" y="328" width="4" height="9"/></g>`;
    const palmera = `<g fill="${fill}">
      <path d="M1030 330 C1032 290 1040 250 1052 214 L1058 216 C1047 252 1040 292 1040 330Z"/>
      <path d="M1055 214 C1030 200 1005 206 990 222 C1012 212 1032 212 1055 218Z"/><path d="M1055 214 C1080 196 1106 200 1122 214 C1100 206 1078 210 1056 220Z"/>
      <path d="M1055 213 C1045 190 1025 182 1008 186 C1028 190 1042 200 1053 218Z"/><path d="M1056 213 C1070 190 1092 184 1110 190 C1090 192 1072 202 1058 218Z"/>
      <path d="M1055 212 C1056 194 1062 182 1072 176 C1066 188 1062 200 1059 216Z"/></g>`;
    const sagradaFamilia = `
      <path fill="${fill}" d="M440 214 L600 150 L760 214 L752 224 L600 165 L448 224 Z"/>
      <rect fill="${fill}" x="466" y="214" width="9" height="116"/><rect fill="${fill}" x="725" y="214" width="9" height="116"/>
      <path fill="${fill}" d="M520 228 C506 228 500 244 502 258 C496 284 486 310 482 330 L548 330 C548 316 546 302 541 291 C549 289 556 285 560 279 L554 272 C548 276 541 278 537 276 C535 262 537 245 532 236 C528 230 524 228 520 228Z"/>
      <circle cx="521" cy="243" r="18" fill="none" stroke="${oro}" stroke-width="2.5"/>
      <path fill="${fill}" d="M555 300 L645 300 L632 318 L568 318 Z"/>
      <path stroke="${fill}" stroke-width="6" d="M572 316 L596 334 M596 316 L572 334 M604 316 L628 334 M628 316 L604 334"/>
      <ellipse fill="${fill}" cx="606" cy="297" rx="24" ry="8"/><circle fill="${fill}" cx="585" cy="292" r="7"/>
      <circle cx="585" cy="292" r="12" fill="none" stroke="${oro}" stroke-width="2.5"/>
      <circle fill="${fill}" cx="681" cy="221" r="11"/>
      <path fill="${fill}" d="M669 233 C661 260 659 300 655 330 L706 330 C703 300 701 262 693 233 Z"/>
      <path stroke="${fill}" stroke-width="7" stroke-linecap="round" d="M697 252 L712 266"/>
      <path stroke="${fill}" stroke-width="5" stroke-linecap="round" fill="none" d="M714 200 C708 196 708 188 714 186 C720 185 721 192 716 196 L716 330"/>
      <circle cx="681" cy="221" r="18" fill="none" stroke="${oro}" stroke-width="2.5"/>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id="brillo"><stop offset="0" stop-color="${oro}" stop-opacity=".9"/><stop offset=".35" stop-color="${oro}" stop-opacity=".25"/><stop offset="1" stop-color="${oro}" stop-opacity="0"/></radialGradient>
        <linearGradient id="haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${oro}" stop-opacity=".35"/><stop offset="1" stop-color="${oro}" stop-opacity="0"/></linearGradient>
      </defs>
      ${portal ? estrella : ""}${paisaje ? ciudad : ""}${suelo}${paisaje ? ovejas + palmera : ""}${portal ? sagradaFamilia : ""}
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  const OSCURO = "#160c12";
  const ORO = "#f2c94c";
  const fondoPaisaje = dibujo(OSCURO, ORO, { portal: false });
  const escenaTarjeta = dibujo(OSCURO, ORO, { paisaje: false, viewBox: "200 0 800 345" });
  const escenaBanner = dibujo("#e8b739", "#f6d77b", { paisaje: false, viewBox: "400 0 400 345" });
  const CIELO = "linear-gradient(180deg, #0b1630 0%, #1d1f45 40%, #43264d 72%, #8a4044 92%, #b5603a 100%)";

  // Estrellas del cielo (puntitos) para la pantalla de acceso
  const puntos = Array.from({ length: 60 }, () => {
    const x = (Math.random() * 100).toFixed(1), y = (Math.random() * 60).toFixed(1);
    const t = (Math.random() * 1.4 + 0.6).toFixed(1);
    return `radial-gradient(${t}px ${t}px at ${x}% ${y}%, rgba(255,245,215,.9), transparent)`;
  }).join(",");

  // ---------- Estilos ----------
  const css = `
  .acceso { background: ${CIELO} !important; position: relative; overflow: hidden; }
  .acceso::before { content: ""; position: absolute; inset: 0; background: ${puntos}; animation: navTitila 5s ease-in-out infinite alternate; pointer-events: none; }
  .acceso::after {
    content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: clamp(150px, 32vh, 340px);
    background: ${fondoPaisaje} center bottom / max(100%, 900px) auto no-repeat; pointer-events: none;
  }
  .acceso-tarjeta { position: relative; z-index: 1; box-shadow: 0 20px 60px rgba(0,0,0,.45) !important; }

  .nav-felicitacion { position: relative; margin: 0 auto 1.2rem; border-radius: 12px; overflow: hidden; text-align: center; color: #fff;
    box-shadow: 0 6px 18px rgba(23, 12, 18, .3); animation: navEntra .8s ease-out both; }
  .nav-felicitacion .escena { height: 150px; background: ${escenaTarjeta} center bottom / cover no-repeat, ${CIELO}; }
  .nav-felicitacion .texto { padding: .55rem 1rem .75rem; background: linear-gradient(180deg, #160c12, #571520); }
  .nav-felicitacion .titulo {
    font-family: "Cormorant Garamond", Georgia, serif; font-weight: 700; font-size: 1.75rem; line-height: 1.1;
    background: linear-gradient(90deg, #f6d77b, #e8b739, #fff3c4, #e8b739, #f6d77b); background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text; color: transparent; animation: navDorado 4s linear infinite;
  }
  .nav-felicitacion .sub { font-size: .9rem; color: #f3e2d6; }

  .bienvenida::after { background: ${escenaBanner} right bottom / contain no-repeat !important; opacity: .55 !important;
    right: 1.5rem !important; top: auto !important; bottom: 0 !important; transform: none !important; width: 300px !important; height: 92% !important; }
  .bienvenida .pastilla-navidad { display: inline-flex; align-items: center; gap: .45rem; margin-bottom: .9rem; padding: .35rem .9rem;
    border-radius: 999px; background: rgba(255,255,255,.12); font-family: "Cormorant Garamond", Georgia, serif; font-weight: 700; font-size: 1.3rem; color: #f6d77b; }
  .bienvenida .pastilla-navidad span { animation: navBrilla 2.4s ease-in-out infinite; display: inline-block; }
  @media (max-width: 700px) { .bienvenida::after { opacity: .22 !important; width: 220px !important; right: .5rem !important; } }

  #nav-nieve { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 5; }
  @keyframes navBrilla { 0%, 100% { opacity: .6; transform: scale(.9); } 50% { opacity: 1; transform: scale(1.15); } }
  @keyframes navDorado { to { background-position: 200% center; } }
  @keyframes navEntra { from { opacity: 0; transform: translateY(-8px) scale(.97); } to { opacity: 1; transform: none; } }
  @keyframes navTitila { from { opacity: .55; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .acceso::before, .nav-felicitacion, .nav-felicitacion *, .pastilla-navidad span { animation: none !important; } }`;
  const estilo = document.createElement("style");
  estilo.textContent = css;
  document.head.appendChild(estilo);

  // ---------- Felicitaciones ----------
  function colocar() {
    const logo = document.querySelector(".acceso-logo");
    if (logo && !document.querySelector(".acceso-cuerpo .nav-felicitacion")) {
      const d = document.createElement("div");
      d.className = "nav-felicitacion";
      d.innerHTML = `<div class="escena" role="img" aria-label="Nacimiento: la Virgen, san José y el Niño Jesús bajo la estrella de Belén"></div>
        <div class="texto"><div class="titulo">¡Feliz Navidad!</div><div class="sub">y un próspero ${anioNuevo} lleno de logros</div></div>`;
      logo.insertAdjacentElement("afterend", d);
    }
    const banner = document.querySelector(".bienvenida");
    if (banner && !banner.querySelector(".pastilla-navidad")) {
      const p = document.createElement("div");
      p.className = "pastilla-navidad";
      p.innerHTML = `<span>★</span> ¡Feliz Navidad!`;
      banner.insertAdjacentElement("afterbegin", p);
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
  const nuevo = (inicio) => ({
    x: Math.random() * ancho, y: inicio ? Math.random() * alto : -10,
    r: 1.2 + Math.random() * 2.6, v: 0.35 + Math.random() * 0.9,
    fase: Math.random() * Math.PI * 2, oro: Math.random() < 0.18,
  });
  function medir() {
    const r = window.devicePixelRatio || 1;
    ancho = window.innerWidth; alto = window.innerHeight;
    lienzo.width = ancho * r; lienzo.height = alto * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    copos = Array.from({ length: Math.round(Math.min(70, ancho / 18)) }, () => nuevo(true));
  }
  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto);
    for (const c of copos) {
      c.y += c.v; c.fase += 0.012; c.x += Math.sin(c.fase) * 0.35;
      if (c.y > alto + 10) Object.assign(c, nuevo(false));
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.oro ? "rgba(232, 183, 57, .8)" : "rgba(205, 215, 228, .8)";
      ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }
  window.addEventListener("resize", medir);
  medir();
  dibujar();
})();
