/* Escenas SVG del ponchado T568B. Las usan la página (index.html) y el vídeo (_fuente/video.html).
   El orden de pines se define una sola vez, en PINES. Cada escena recibe p (0 a 1) y devuelve SVG de 960 x 760. */
(function () {
  const INK = '#18211d', MAT = '#dbe1dc', ORO = '#c9992e', ACC = '#c94f0a', GRIS = '#8d9791';
  const COL = { naranja: '#e5710f', verde: '#1f8f45', azul: '#1d63b8', marron: '#7a4a25' };
  const NOM = { naranja: 'naranja', verde: 'verde', azul: 'azul', marron: 'marrón' };
  // T568B visto con los contactos hacia ti, la punta arriba y el cable abajo
  const PINES = [
    { pin: 1, par: 2, c: 'naranja', ray: true }, { pin: 2, par: 2, c: 'naranja', ray: false },
    { pin: 3, par: 3, c: 'verde', ray: true }, { pin: 4, par: 1, c: 'azul', ray: false },
    { pin: 5, par: 1, c: 'azul', ray: true }, { pin: 6, par: 3, c: 'verde', ray: false },
    { pin: 7, par: 4, c: 'marron', ray: true }, { pin: 8, par: 4, c: 'marron', ray: false }
  ];
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = x => { x = cl(x); return x * x * (3 - 2 * x); };
  const seg = (p, a, b) => ease((p - a) / (b - a));
  const T = (x, y, s, size = 26, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" fill="${o.f || INK}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 400}" opacity="${o.op ?? 1}">${s}</text>`;
  const L = (x1, y1, x2, y2, c = INK, w = 3, o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${o}/>`;

  function hilo(d, c, ray, w = 22) {
    const b = `fill="none" stroke-linejoin="round"`;
    return `<path d="${d}" ${b} stroke="${INK}" stroke-width="${w + 5}"/>` + (ray
      ? `<path d="${d}" ${b} stroke="#fff" stroke-width="${w}"/><path d="${d}" ${b} stroke="${COL[c]}" stroke-width="${w * .46}" stroke-dasharray="${w * .95} ${w * .6}"/>`
      : `<path d="${d}" ${b} stroke="${COL[c]}" stroke-width="${w}"/>`);
  }
  // Par trenzado horizontal de x0 a x1; desde xu hasta x1 va destrenzado y se abre
  function par(x0, x1, y, c, xu = x1, abre = 18, w = 15, dy = 0) {
    const amp = w * .62, per = w * 5.2, N = 6;
    const y0 = x => y + dy * ease((x - x0) / (x1 - x0));
    const f = (x, s) => {
      if (x <= xu) return y0(x) + s * amp * Math.cos((x - x0) / per * 2 * Math.PI);
      const base = Math.cos((xu - x0) / per * 2 * Math.PI) * amp, k = ease((x - xu) / Math.max(40, (x1 - xu) * .5));
      return y0(x) + s * (base * (1 - k) + abre * k);
    };
    const pts = (s, a, b) => { let d = ''; for (let x = a; x <= b + .1; x += N) d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${f(x, s).toFixed(1)}`; return d; };
    let o = hilo(pts(1, x0, x1), c, false, w) + hilo(pts(-1, x0, x1), c, true, w);
    for (let a = x0 + per * .5; a < xu - per * .3; a += per) o += hilo(pts(1, a - per * .02, Math.min(a + per * .48, xu)), c, false, w);
    return o;
  }
  const cubierta = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#a9b2ad" stroke="${INK}" stroke-width="4"/><rect x="${x + 4}" y="${y + h * .16}" width="${w - 8}" height="${h * .13}" fill="#fff" opacity=".4"/>`;
  function cota(x1, x2, y, txt, arriba = true, op = 1) {
    return `<g opacity="${op}">${L(x1, y - 16, x1, y + 16, ACC, 4)}${L(x2, y - 16, x2, y + 16, ACC, 4)}${L(x1, y, x2, y, ACC, 4)}${T((x1 + x2) / 2, arriba ? y - 26 : y + 50, txt, 34, { a: 'middle', w: 700, f: ACC })}</g>`;
  }
  // Conector visto por los contactos: punta arriba, cable abajo
  function conector(x, y, w = 400, h = 440, baja = 1) {
    const p = w / 9.4, x0 = x + w / 2 - 3.5 * p; let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#fff" fill-opacity=".34" stroke="${INK}" stroke-width="5"/>`;
    for (let i = 0; i < 8; i++) s += `<rect x="${x0 + i * p - p * .26}" y="${y + 16}" width="${p * .52}" height="92" rx="3" fill="${ORO}" stroke="${INK}" stroke-width="3" opacity="${.55 + .45 * baja}"/>`;
    s += `<rect x="${x + 34}" y="${y + h - 92}" width="${w - 68}" height="30" rx="6" fill="${INK}" fill-opacity=".14" stroke="${INK}" stroke-width="3"/>`;
    return s;
  }
  const E = {};
  E.dos = p => {
    const cab = (y, ok, q) => {
      const plug = x => `<g transform="translate(${x} ${y})"><rect x="0" y="-46" width="130" height="92" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${x < 400 ? 10 : 84}" y="${-38 + i * 10}" width="36" height="6" fill="${ORO}"/>`).join('')}</g>`;
      return cubierta(220, y - 24, 520, 48) + plug(110) + plug(720) + (q > 0 ? `<g opacity="${q}"><rect x="372" y="${y + 42}" width="216" height="54" rx="27" fill="${ok ? '#1b6b38' : ACC}"/>${T(480, y + 79, ok ? 'funciona' : 'falla', 32, { a: 'middle', f: '#fff', w: 700 })}</g>` : '');
    };
    return cab(230, true, seg(p, .45, .6)) + cab(470, false, seg(p, .6, .75));
  };
  E.seguridad = p => {
    const d = seg(p, .35, .85) * 250;
    return `<g transform="translate(480 190)" fill="none" stroke="${INK}" stroke-width="9"><path d="M-210 -46 h170 q16 0 14 18 l-10 62 q-6 36 -44 36 h-62 q-38 0 -46 -36 l-18 -62 q-4 -18 -4 -18z" fill="#fff" fill-opacity=".7"/><path d="M210 -46 h-170 q-16 0 -14 18 l10 62 q6 36 44 36 h62 q38 0 46 -36 l18 -62 q4 -18 4 -18z" fill="#fff" fill-opacity=".7"/><path d="M-26 -22 q26 -22 52 0"/></g>` +
      T(480, 325, 'gafas puestas', 34, { a: 'middle', w: 700 }) +
      cubierta(130, 470, 700, 60) +
      `<g transform="translate(${430 + d} 448)"><path d="M0 0 l70 -70 l34 34 l-70 70z" fill="#eef1ef" stroke="${INK}" stroke-width="5"/><path d="M0 0 l34 34" stroke="${ACC}" stroke-width="8"/></g>` +
      L(250, 600, 700, 600, ACC, 7) + `<path d="M700 600 l-30 -20 v40z" fill="${ACC}"/>` + T(130, 612, 'tú', 36, { w: 700 }) + T(480, 660, 'la cuchilla se aleja del cuerpo', 34, { a: 'middle', w: 700 });
  };
  E.pelar = p => {
    const q = seg(p, .35, .8), x = 470; let s = '';
    [['naranja', 300], ['azul', 348], ['verde', 396], ['marron', 444]].forEach(([c, y], i) => s += par(x - 60, 790, y, c, 790, 0, 15));
    s += cubierta(60, 262, x - 60, 220);
    s += `<g transform="translate(${q * 330} 0)" opacity="${1 - seg(p, .72, .85)}">${cubierta(x, 262, 330, 220)}</g>`;
    const g = seg(p, .05, .3); s += `<g opacity="${1 - seg(p, .35, .45)}" transform="rotate(${g * 24 - 12} ${x} 372)">${L(x, 226, x, 520, ACC, 9)}</g>`;
    return s + cota(x, 800, 200, '3 cm', true, seg(p, .15, .3)) + T(480, 590, 'gira sin apretar: no marques los hilos', 34, { a: 'middle', w: 700, op: seg(p, .3, .45) });
  };
  E.separar = p => {
    const q = seg(p, .2, .7), xu = 790 - q * 190; let s = '';
    [['naranja', -120], ['verde', -40], ['azul', 40], ['marron', 120]].forEach(([c, dy], i) => s += par(300, 790, 372 + (i - 1.5) * 42, c, q > .02 ? xu : 790, 17, 15, dy * q));
    s += cubierta(60, 262, 280, 220);
    s += `<g opacity="${seg(p, .6, .75)}">${L(345, 590, 585, 590, '#1b6b38', 7)}${T(465, 636, 'sigue trenzado', 32, { a: 'middle', w: 700, f: '#1b6b38' })}${L(615, 590, 800, 590, ACC, 7)}${T(708, 636, 'solo la punta', 32, { a: 'middle', w: 700, f: ACC })}</g>`;
    return s;
  };
  const X = i => 480 + (i - 3.5) * 104;
  E.ordenar = (p, ts) => PINES.map((h, i) => {
    const q = ease((p - (ts ? ts[i] : .2 + i * .0957)) / .03), x = X(i); if (q <= 0) return T(x, 570, h.pin, 46, { a: 'middle', w: 700, f: GRIS });
    return `<g opacity="${q}" transform="translate(0 ${(1 - q) * -50})">${hilo(`M${x} 70 V500`, h.c, h.ray, 44)}</g>` + T(x, 570, h.pin, 54, { a: 'middle', w: 700 }) +
      T(x, 612, h.ray ? 'rayado' : 'sólido', 25, { a: 'middle', op: q }) + T(x, 644, NOM[h.c], 25, { a: 'middle', op: q }) + T(x, 680, 'par ' + h.par, 25, { a: 'middle', op: q, w: 700 });
  }).join('');
  E.cortar = p => {
    const c = seg(p, .4, .6), cae = seg(p, .6, .85), y0 = 560, yc = 300, dx = 44; let s = '';
    PINES.forEach((h, i) => { const x = 420 + (i - 3.5) * dx, alto = 120 + [10, 40, 0, 55, 25, 48, 8, 35][i];
      s += hilo(`M${x} ${y0} V${yc}`, h.c, h.ray, 28) + (cae < 1 ? `<g opacity="${1 - cae}" transform="translate(${cae * 130} ${-cae * 40})">${hilo(`M${x} ${yc} V${alto}`, h.c, h.ray, 28)}</g>` : ''); });
    s += cubierta(236, y0 - 6, 368, 170);
    s += L(190, yc, 190 + c * 470, yc, ACC, 7, 'stroke-dasharray="20 12"');
    s += `<g opacity="${seg(p, .1, .25)}">${L(690, yc, 730, yc, ACC, 4)}${L(690, y0 - 6, 730, y0 - 6, ACC, 4)}${L(710, yc, 710, y0 - 6, ACC, 4)}${T(740, 420, 'máximo', 32, { w: 700, f: ACC })}${T(740, 466, '13 mm', 46, { w: 700, f: ACC })}</g>`;
    return s;
  };
  E.insertar = p => {
    const q = seg(p, .15, .65), y = (1 - q) * 230, w = 400, pz = w / 9.4; let s = '<g transform="translate(0 ' + y + ')">';
    PINES.forEach((h, i) => { const x = 400 + (i - 3.5) * pz; s += hilo(`M${x} 112 V420`, h.c, h.ray, 24); });
    s += cubierta(228, 410, 344, 330) + '</g>' + conector(200, 80, w, 440);
    const a = seg(p, .68, .8);
    s += `<g opacity="${a}">${L(600, 118, 690, 118, ACC, 4)}${T(702, 112, 'los 8 hilos', 30, { w: 700 })}${T(702, 148, 'tocan el fondo', 30, { w: 700 })}${L(574, 446, 690, 446, ACC, 4)}${T(702, 440, 'la cubierta', 30, { w: 700 })}${T(702, 476, 'queda dentro', 30, { w: 700 })}</g>`;
    return s + L(112, 560, 112, 250, GRIS, 5) + `<path d="M112 235 l-16 30 h32z" fill="${GRIS}"/>`;
  };
  E.ponchar = p => { // corte lateral
    const q = seg(p, .25, .6); let s = `<path d="M150 250 h520 v210 h-520z" fill="#fff" fill-opacity=".5" stroke="${INK}" stroke-width="5"/>`;
    s += `<path d="M150 470 q230 10 400 92" fill="none" stroke="${INK}" stroke-width="16"/>` + T(230, 590, 'pestaña', 28, { f: INK });
    s += hilo('M172 372 H520', 'naranja', false, 44) + cubierta(500, 316, 420, 112);
    s += `<g transform="translate(0 ${q * 62})"><path d="M190 214 h74 v92 l-12 24 l-12 -24 l-13 24 l-12 -24 l-13 24 l-12 -24z" fill="${ORO}" stroke="${INK}" stroke-width="4"/></g>`;
    s += `<path d="M530 250 h110 v${26 + q * 44} h-70z" fill="#c9d0cc" stroke="${INK}" stroke-width="4"/>`;
    [[227, 1], [585, 1]].forEach(([x]) => s += `<g opacity="${1 - seg(p, .7, .85)}" transform="translate(${x} ${110 + q * 50})">${L(0, 0, 0, 50, ACC, 9)}<path d="M-20 44 h40 l-20 34z" fill="${ACC}"/></g>`);
    const a = seg(p, .68, .8);
    return s + `<g opacity="${a}">${T(227, 150, 'el contacto', 30, { a: 'middle', w: 700 })}${T(227, 186, 'muerde el cobre', 30, { a: 'middle', w: 700 })}${T(600, 150, 'la cuña sujeta', 30, { a: 'middle', w: 700 })}${T(600, 186, 'la cubierta', 30, { a: 'middle', w: 700 })}</g>`;
  };
  /* Probador: mapa[i] = lista de luces que encienden en el remoto cuando el principal enciende i+1 */
  E.probador = (paso, mapa) => {
    const u = (x, tit, on, w) => `<rect x="${x}" y="90" width="${w}" height="560" rx="26" fill="#f4f6f5" stroke="${INK}" stroke-width="5"/>${T(x + w / 2, 142, tit, 28, { a: 'middle', w: 700 })}` +
      [1, 2, 3, 4, 5, 6, 7, 8].map(n => { const y = 190 + (n - 1) * 56, e = on.includes(n); return `<circle cx="${x + w / 2 + 26}" cy="${y}" r="19" fill="${e ? '#35c759' : '#c3cbc6'}" stroke="${INK}" stroke-width="4"/>${e ? `<circle cx="${x + w / 2 + 26}" cy="${y}" r="30" fill="none" stroke="#35c759" stroke-width="5" opacity=".6"/>` : ''}${T(x + w / 2 - 34, y + 12, n, 34, { a: 'middle', w: e ? 700 : 400 })}`; }).join('');
    return `<path d="M330 660 V715 H650 V660" fill="none" stroke="${INK}" stroke-width="20"/><path d="M330 660 V715 H650 V660" fill="none" stroke="#a9b2ad" stroke-width="12"/>` + u(200, 'PRINCIPAL', paso ? [paso] : [], 260) + u(540, 'REMOTO', paso ? mapa[paso - 1] : [], 220);
  };
  const recto = [[1], [2], [3], [4], [5], [6], [7], [8]];
  E.verificar = p => E.probador(p < .08 || p >= .93 ? 0 : 1 + Math.floor((p - .08) / .85 * 16) % 8, recto);
  window.Cable = { E, PINES, COL, NOM, hilo, recto, seg, ease, cl, T, L, MAT, INK, ACC,
    svg: (n, p = 1, alt = '') => `<svg viewBox="0 0 960 760" role="img" aria-label="${alt}">${E[n](p)}</svg>` };
})();
