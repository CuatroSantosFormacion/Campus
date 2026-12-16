// =====================================================================
//  DECORACIÓN DE NAVIDAD · Cuatro Santos Formación
//  - Pantalla de acceso: de fondo, la ciudad de Belén de noche, los pastores
//    con su hoguera y la estrella; en la tarjeta, "¡Feliz Navidad!".
//  - Inicio (dentro del campus): el nacimiento en dorado en el banner de bienvenida.
//  - Nieve suave durante 10 segundos al abrir la web.
//  Se activa sola del 1 de diciembre al 7 de enero.
//  Para quitarla antes: borra la línea de navidad.js en index.html.
// =====================================================================
(function () {
  const hoy = new Date();
  const m = hoy.getMonth(); // 0 = enero, 11 = diciembre
  if (!(m === 11 || (m === 0 && hoy.getDate() <= 7))) return;
  const anioNuevo = m === 11 ? hoy.getFullYear() + 1 : hoy.getFullYear();

  const CIELO = "linear-gradient(180deg, #0b1630 0%, #1d1f45 40%, #43264d 72%, #8a4044 92%, #b5603a 100%)";

  // ---------- Nacimiento en dorado para el banner de Inicio ----------
  function nacimiento(fill, oro, viewBox) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id="brillo"><stop offset="0" stop-color="${oro}" stop-opacity=".9"/><stop offset=".35" stop-color="${oro}" stop-opacity=".25"/><stop offset="1" stop-color="${oro}" stop-opacity="0"/></radialGradient>
        <linearGradient id="haz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${oro}" stop-opacity=".35"/><stop offset="1" stop-color="${oro}" stop-opacity="0"/></linearGradient>
      </defs>
      <path d="M600 70 L520 300 L680 300 Z" fill="url(#haz)"/>
      <circle cx="600" cy="62" r="60" fill="url(#brillo)"/>
      <path d="M600 22 L607 55 L640 62 L607 69 L600 102 L593 69 L560 62 L593 55 Z" fill="${oro}"/>
      <path d="M600 44 L604 58 L618 62 L604 66 L600 80 L596 66 L582 62 L596 58 Z" fill="${oro}" transform="rotate(45 600 62)"/>
      <path fill="${fill}" d="M0 300 Q150 272 300 292 Q420 306 450 330 L750 330 Q800 302 900 296 T1200 278 L1200 360 L0 360Z"/>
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
      <circle cx="681" cy="221" r="18" fill="none" stroke="${oro}" stroke-width="2.5"/>
    </svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  const escenaBanner = nacimiento("#e8b739", "#f6d77b", "400 0 400 345");

  // ---------- Fondo: Belén de noche ----------
  function fondoBelen() {
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const url = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    const LUZ = "#f5b94e";
    const palmera = (x, y, h, f) => {
      const tx = x + h * 0.12, ty = y - h;
      return `<g fill="${f}"><path d="M${x - 4} ${y} C${x - 2} ${y - h * .4} ${tx - 6} ${ty + h * .3} ${tx - 2} ${ty} L${tx + 3} ${ty + 1} C${tx - 1} ${ty + h * .3} ${x + 4} ${y - h * .4} ${x + 5} ${y}Z"/>
        ${[[-1, .1], [1, .05], [-.7, -.35], [.75, -.3], [.1, -.55], [-1.1, .35], [1.1, .3]].map(([dx, dy]) => {
          const ex = tx + dx * h * .42, ey = ty + dy * h * .42 + h * .12;
          return `<path d="M${tx} ${ty} Q${(tx + ex) / 2} ${ty + dy * h * .3 - h * .1} ${ex} ${ey} Q${(tx + ex) / 2} ${ty + dy * h * .3 - h * .02} ${tx} ${ty + 4}Z"/>`;
        }).join("")}</g>`;
    };
    // --- Ciudad de Belén sobre su colina (izquierda) ---
    const W = 640, H = 460;
    const colinaY = (x) => 236 + 0.0011 * (x - 190) ** 2;
    const casas = (fila) => {
      let out = "", x = fila ? 8 : 20;
      const max = fila ? 470 : 520;
      while (x < max) {
        const w = 26 + rnd() * 34, h = (fila ? 18 : 24) + rnd() * (fila ? 30 : 38);
        const base = colinaY(x + w / 2) + (fila ? -14 : 8);
        const color = fila ? "#34253d" : ["#2a1b2e", "#26182b", "#2f2034"][Math.floor(rnd() * 3)];
        out += `<rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${w.toFixed(1)}" height="${(h + 40).toFixed(1)}" fill="${color}"/>`;
        const r = rnd();
        if (r < 0.2) out += `<path d="M${(x + w * .15).toFixed(1)} ${(base - h).toFixed(1)} A${(w * .35).toFixed(1)} ${(w * .35).toFixed(1)} 0 0 1 ${(x + w * .85).toFixed(1)} ${(base - h).toFixed(1)}Z" fill="${color}"/>`;
        else if (r < 0.28 && !fila) {
          const tw = 12, th = 40 + rnd() * 30, tx = x + w / 2 - tw / 2;
          out += `<rect x="${tx.toFixed(1)}" y="${(base - h - th).toFixed(1)}" width="${tw}" height="${th.toFixed(1)}" fill="${color}"/><path d="M${tx} ${(base - h - th).toFixed(1)} L${tx + tw / 2} ${(base - h - th - 14).toFixed(1)} L${tx + tw} ${(base - h - th).toFixed(1)}Z" fill="${color}"/>`;
        }
        const nv = fila ? (rnd() < .5 ? 1 : 0) : Math.floor(rnd() * 3);
        for (let i = 0; i < nv; i++) {
          const vx = x + 4 + rnd() * (w - 10), vy = base - h + 6 + rnd() * (h - 14);
          out += `<rect x="${vx.toFixed(1)}" y="${vy.toFixed(1)}" width="5" height="7" rx="1" fill="${LUZ}" fill-opacity="${(fila ? .45 : .6) + rnd() * .35}"/>`;
        }
        x += w + (rnd() < .3 ? rnd() * 10 : -2);
      }
      return out;
    };
    let colina = `M0 ${H} L0 ${colinaY(0)}`;
    for (let x = 0; x <= W; x += 20) colina += ` L${x} ${Math.min(colinaY(x), H).toFixed(1)}`;
    colina += ` L${W} ${H}Z`;
    const ciudad = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
      <defs><radialGradient id="h" cx="35%" cy="55%" r="55%"><stop offset="0" stop-color="${LUZ}" stop-opacity=".18"/><stop offset="1" stop-color="${LUZ}" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="200" cy="230" rx="300" ry="140" fill="url(#h)"/>
      ${casas(1)}<path d="${colina}" fill="#1c1222"/>${casas(0)}
      ${palmera(30, 300, 120, "#1a1020")}${palmera(560, 420, 150, "#150c13")}
    </svg>`;

    // --- Pastores con hoguera y ovejas (derecha) ---
    const pastores = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 420">
      <defs><radialGradient id="f" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb347" stop-opacity=".65"/><stop offset=".4" stop-color="#ff8a3c" stop-opacity=".22"/><stop offset="1" stop-color="#ff8a3c" stop-opacity="0"/></radialGradient></defs>
      ${palmera(470, 330, 190, "#1a1020")}${palmera(90, 340, 150, "#1a1020")}
      <circle cx="300" cy="320" r="95" fill="url(#f)"/>
      <path d="M0 420 C60 380 120 330 200 320 C260 314 320 314 380 318 C440 322 490 330 520 334 L520 420Z" fill="#150c13"/>
      <path d="M282 330 C286 314 294 306 296 292 C302 304 300 312 306 316 C310 306 312 300 316 296 C320 310 322 322 316 330Z" fill="#ffb347"/>
      <path d="M292 330 C294 320 300 314 301 306 C305 314 304 320 309 330Z" fill="#ffe08a"/>
      <path d="M276 334 L326 326 M278 326 L324 334" stroke="#2a1717" stroke-width="5" stroke-linecap="round"/>
      <g fill="#150c13">
        <circle cx="226" cy="236" r="10"/>
        <path d="M216 247 C208 270 206 300 203 326 L248 326 C246 300 244 270 236 247Z"/>
        <path d="M234 252 L262 214" stroke="#150c13" stroke-width="7" stroke-linecap="round"/>
        <path d="M196 214 C190 210 190 202 196 200 C202 199 203 206 198 210 L198 326" stroke="#150c13" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="368" cy="282" r="9"/>
        <path d="M358 292 C352 304 350 316 352 326 L392 326 C392 318 386 312 380 308 C378 302 376 296 376 292Z"/>
        <ellipse cx="420" cy="318" rx="18" ry="11"/><circle cx="438" cy="312" r="6"/>
        <ellipse cx="462" cy="324" rx="16" ry="10"/><circle cx="447" cy="318" r="5"/>
        <ellipse cx="150" cy="330" rx="17" ry="10"/><circle cx="133" cy="324" r="5"/>
      </g>
    </svg>`;

    // --- Estrella de Belén ---
    const estrella = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <defs><radialGradient id="g"><stop offset="0" stop-color="#f6d77b" stop-opacity=".9"/><stop offset=".3" stop-color="#f6d77b" stop-opacity=".25"/><stop offset="1" stop-color="#f6d77b" stop-opacity="0"/></radialGradient></defs>
      <circle cx="100" cy="100" r="100" fill="url(#g)"/>
      <path d="M100 30 L108 92 L170 100 L108 108 L100 170 L92 108 L30 100 L92 92Z" fill="#f6d77b"/>
      <path d="M100 70 L104 96 L130 100 L104 104 L100 130 L96 104 L70 100 L96 96Z" fill="#fff3c4" transform="rotate(45 100 100)"/>
    </svg>`;

    // --- Colinas ---
    const colinas = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 400" preserveAspectRatio="none">
      <path d="M0 210 C200 150 400 190 600 160 S1000 140 1200 180 S1500 160 1600 150 L1600 400 L0 400Z" fill="#2b1f3f"/>
      <path d="M0 290 C250 240 500 280 800 260 S1300 230 1600 270 L1600 400 L0 400Z" fill="#20162b"/>
      <path d="M0 360 C300 330 600 352 900 342 S1400 322 1600 336 L1600 400 L0 400Z" fill="#150c13"/>
    </svg>`;
    return { ciudad: url(ciudad), pastores: url(pastores), estrella: url(estrella), colinas: url(colinas) };
  }
  const F = fondoBelen();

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
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background:
      ${F.estrella} right 12% top 7% / 130px 130px no-repeat,
      ${F.pastores} right bottom / auto clamp(200px, 46vh, 440px) no-repeat,
      ${F.ciudad} left bottom / auto clamp(230px, 56vh, 520px) no-repeat,
      ${F.colinas} center bottom / 100% clamp(160px, 36vh, 380px) no-repeat;
  }
  .acceso-tarjeta { position: relative; z-index: 1; box-shadow: 0 20px 60px rgba(0,0,0,.45) !important; }

  .nav-felicitacion { position: relative; margin: 0 auto 1.2rem; border-radius: 12px; overflow: hidden; text-align: center; color: #fff;
    box-shadow: 0 6px 18px rgba(23, 12, 18, .3); animation: navEntra .8s ease-out both; }
  .nav-felicitacion .texto { padding: .55rem 1rem .75rem; background: linear-gradient(180deg, #160c12, #571520); }
  .nav-felicitacion .titulo {
    font-family: "Cormorant Garamond", Georgia, serif; font-weight: 700; font-size: 1.75rem; line-height: 1.1;
    background: linear-gradient(90deg, #f6d77b, #e8b739, #fff3c4, #e8b739, #f6d77b); background-size: 200% auto;
    -webkit-background-clip: text; background-clip: text; color: transparent; animation: navDorado 4s linear infinite;
  }
  .nav-felicitacion .sub { font-size: .9rem; color: #f3e2d6; }

  .bienvenida::after { background: ${escenaBanner} right bottom / contain no-repeat !important; opacity: .55 !important;
    right: 1.5rem !important; top: auto !important; bottom: 0 !important; transform: none !important; width: 300px !important; height: 92% !important; }
  @media (max-width: 700px) { .bienvenida::after { opacity: .22 !important; width: 220px !important; right: .5rem !important; } }
  .bienvenida .pastilla-navidad { display: inline-flex; align-items: center; gap: .45rem; margin-bottom: .9rem; padding: .35rem .9rem;
    border-radius: 999px; background: rgba(255,255,255,.12); font-family: "Cormorant Garamond", Georgia, serif; font-weight: 700; font-size: 1.3rem; color: #f6d77b; }
  .bienvenida .pastilla-navidad span { animation: navBrilla 2.4s ease-in-out infinite; display: inline-block; }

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
      d.innerHTML = `<div class="texto"><div class="titulo">¡Feliz Navidad!</div><div class="sub">y un próspero ${anioNuevo} lleno de logros</div></div>`;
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

  // ---------- Nieve (10 segundos y se desvanece) ----------
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const DURACION = 10000, DESVANECER = 2000;
  const lienzo = document.createElement("canvas");
  lienzo.id = "nav-nieve";
  document.body.appendChild(lienzo);
  const ctx = lienzo.getContext("2d");
  let ancho, alto, copos = [], inicio = null;
  const nuevo = (arriba) => ({
    x: Math.random() * ancho, y: arriba ? -10 : Math.random() * alto,
    r: 1.2 + Math.random() * 2.6, v: 0.5 + Math.random() * 1.1,
    fase: Math.random() * Math.PI * 2, oro: Math.random() < 0.18,
  });
  function medir() {
    const r = window.devicePixelRatio || 1;
    ancho = window.innerWidth; alto = window.innerHeight;
    lienzo.width = ancho * r; lienzo.height = alto * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    copos = Array.from({ length: Math.round(Math.min(80, ancho / 16)) }, () => nuevo(false));
  }
  function dibujar(t) {
    if (inicio === null) inicio = t;
    const pasado = t - inicio;
    if (pasado >= DURACION) { lienzo.remove(); window.removeEventListener("resize", medir); return; }
    ctx.clearRect(0, 0, ancho, alto);
    ctx.globalAlpha = pasado > DURACION - DESVANECER ? (DURACION - pasado) / DESVANECER : 1;
    for (const c of copos) {
      c.y += c.v; c.fase += 0.012; c.x += Math.sin(c.fase) * 0.35;
      if (c.y > alto + 10) Object.assign(c, nuevo(true));
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.oro ? "rgba(232, 183, 57, .8)" : "rgba(205, 215, 228, .8)";
      ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }
  window.addEventListener("resize", medir);
  medir();
  requestAnimationFrame(dibujar);
})();
