/* Subtítulos incrustados: con un archivo .vtt aparte no se verían al abrir la guía sin internet */
const SUBTITULOS = [[0.4, 4.99, "Estos dos cables se ven iguales. Uno funciona y el otro no."], [5.04, 8.45, "Vas a hacer uno que funcione, en seis pasos."], [9.4, 12.53, "Primero, seguridad: ponte las gafas."], [12.58, 16.95, "Y corta siempre alejando la cuchilla de tu cuerpo."], [17.9, 21.66, "Uno. Retira unos tres centímetros de cubierta."], [21.7, 26.95, "Si la cuchilla marca un hilo, corta la punta y empieza de nuevo."], [27.9, 32.72, "Dos. Separa los cuatro pares y destrenza solo la punta."], [32.77, 37.95, "El trenzado protege los datos: cuanto más conserves, mejor."], [38.9, 42.87, "Tres. Ordena de izquierda a derecha."], [42.92, 47.44, "Uno, rayado naranja. Dos, sólido naranja."], [47.49, 51.91, "Tres, rayado verde. Cuatro, sólido azul."], [51.96, 56.26, "Cinco, rayado azul. Seis, sólido verde."], [56.31, 60.95, "Siete, rayado marrón. Ocho, sólido marrón."], [61.9, 67.37, "Cuatro. Corta los ocho hilos rectos, a trece milímetros como máximo."], [67.42, 70.45, "Todas las puntas deben quedar iguales."], [71.4, 76.0, "Cinco. Con los contactos hacia ti, empuja hasta el fondo."], [76.05, 81.95, "Mira dos cosas: los ocho hilos tocan la punta y la cubierta queda dentro."], [82.9, 87.15, "Seis. Aprieta la ponchadora hasta el final."], [87.2, 91.95, "Haz el otro extremo con el mismo orden de hilos."], [92.9, 100.4, "Ahora prueba. Las luces deben encender del uno al ocho, en el mismo orden a los dos lados."], [100.44, 105.26, "Eso comprueba la conexión, pero no certifica la velocidad."], [105.31, 109.45, "¿Algo falló? Anota qué luz viste: esa es tu pista."]];
/* Transcripción del vídeo (sale de _fuente/guion.json) */
const TRANSCRIPCION = [
 [
  "Tu primer cable T568B",
  "Estos dos cables se ven iguales. Uno funciona y el otro no. Vas a hacer uno que funcione, en seis pasos."
 ],
 [
  "Antes de empezar",
  "Primero, seguridad: ponte las gafas. Y corta siempre alejando la cuchilla de tu cuerpo."
 ],
 [
  "1. Pela",
  "Uno. Retira unos tres centímetros de cubierta. Si la cuchilla marca un hilo, corta la punta y empieza de nuevo."
 ],
 [
  "2. Separa",
  "Dos. Separa los cuatro pares y destrenza solo la punta. El trenzado protege los datos: cuanto más conserves, mejor."
 ],
 [
  "3. Ordena",
  "Tres. Ordena de izquierda a derecha. Uno, rayado naranja. Dos, sólido naranja. Tres, rayado verde. Cuatro, sólido azul. Cinco, rayado azul. Seis, sólido verde. Siete, rayado marrón. Ocho, sólido marrón."
 ],
 [
  "4. Corta recto",
  "Cuatro. Corta los ocho hilos rectos, a trece milímetros como máximo. Todas las puntas deben quedar iguales."
 ],
 [
  "5. Inserta",
  "Cinco. Con los contactos hacia ti, empuja hasta el fondo. Mira dos cosas: los ocho hilos tocan la punta y la cubierta queda dentro."
 ],
 [
  "6. Poncha",
  "Seis. Aprieta la ponchadora hasta el final. Haz el otro extremo con el mismo orden de hilos."
 ],
 [
  "Verifica",
  "Ahora prueba. Las luces deben encender del uno al ocho, en el mismo orden a los dos lados. Eso comprueba la conexión, pero no certifica la velocidad. ¿Algo falló? Anota qué luz viste: esa es tu pista."
 ]
];
(() => {
const $ = s => document.querySelector(s), G = (k, d) => { try { return JSON.parse(localStorage.getItem('t568b-' + k)) ?? d } catch { return d } }, S = (k, v) => { try { localStorage.setItem('t568b-' + k, JSON.stringify(v)) } catch {} };
/* Pasos */
const PASOS = [
 ['pelar', 'Pela la cubierta', 'Retira unos 3 cm de cubierta. Gira el pelacables sin apretar.', 'Ningún hilo está marcado ni cortado. Si lo está, corta la punta y empieza de nuevo.', 'Cable con tres centímetros de cubierta retirada y cuatro pares trenzados a la vista.'],
 ['separar', 'Separa los pares', 'Abre los cuatro pares y destrenza solo la punta, lo justo para ordenar los hilos.', 'Los pares siguen trenzados cerca de la cubierta. El trenzado reduce la interferencia.', 'Cuatro pares trenzados junto a la cubierta y destrenzados solo en la punta.'],
 ['ordenar', 'Ordena los ocho hilos', 'Coloca los hilos de izquierda a derecha, del pin 1 al pin 8. Di en voz alta el patrón y el color mientras tu pareja comprueba.', 'El verde va separado: rayado en el pin 3 y sólido en el pin 6. Es fácil equivocarse aquí.', 'Orden T568B del pin 1 al 8: rayado naranja, sólido naranja, rayado verde, sólido azul, rayado azul, sólido verde, rayado marrón, sólido marrón.'],
 ['cortar', 'Corta recto', 'Junta los hilos, estíralos y corta todas las puntas a la vez. Usa la regla.', 'Las ocho puntas están iguales y el tramo sin trenzar mide 13 mm o menos.', 'Ocho hilos cortados rectos a un máximo de 13 milímetros de la cubierta.'],
 ['insertar', 'Inserta en el conector', 'Contactos hacia ti, punta arriba y cable abajo. Empuja hasta el fondo.', 'Los ocho hilos tocan la punta y la cubierta queda dentro del conector.', 'Conector con los ocho hilos hasta el fondo y la cubierta dentro.', 'Punto de control: enséñaselo a tu instructor antes de ponchar. El paso siguiente no se puede deshacer.'],
 ['ponchar', 'Poncha y repite', 'Aprieta la ponchadora hasta el final. Después haz el otro extremo con el mismo orden.', 'Tira con suavidad del cable: la cubierta no se mueve.', 'Corte lateral del conector: el contacto atraviesa el hilo y la cuña sujeta la cubierta.']
];
const hechos = G('pasos', {});
$('#pasos').innerHTML = PASOS.map(([e, t, d, r, alt, c], i) => `<li><div class="lamina">${Cable.svg(e, e === 'ponchar' || e === 'insertar' ? 1 : .95, alt)}</div><div><div class="num" aria-hidden="true">${i + 1}</div><h3>${t}</h3><p>${d}</p>${c ? `<p class="control">${c}</p>` : ''}<label class="rev"><input type="checkbox" data-i="${i}" ${hechos[i] ? 'checked' : ''}><span><strong>Revisa:</strong> ${r}</span></label></div></li>`).join('');
$('#pasos').addEventListener('change', e => { hechos[e.target.dataset.i] = e.target.checked; S('pasos', hechos) });
$('#gris').addEventListener('change', e => $('#pasos').classList.toggle('singris', e.target.checked));
/* Inspección */
document.querySelectorAll('.foto').forEach(f => f.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const ok = [...f.querySelectorAll('.ops button')].indexOf(b) == f.dataset.ok;
  f.querySelectorAll('.ops button').forEach(x => x.className = ''); b.className = ok ? 'bien' : 'mal'; f.querySelector('.resp').textContent = b.dataset.f; }));
/* Banco de fallas */
const m = o => Cable.recto.map((v, i) => o[i + 1] ?? v);
const OPC = ['Hilo abierto', 'Cortocircuito', 'Par invertido', 'Pares cruzados', 'Ninguna: el cable está bien'];
const CASOS = [
 { n: 'A', q: 'El hilo del pin 4 no llegó a la punta del conector.', ok: 0, m: m({ 4: [] }), v: 'La luz 4 no enciende en el remoto. Las demás están bien.', c: 'Hilo abierto: no hay contacto. Puede ser un hilo corto, cortado al pelar o un ponchado incompleto.', h: 'Corta ese extremo y pónchalo de nuevo. Revisa el paso 5.' },
 { n: 'B', q: 'Una viruta de cobre toca los contactos de los pines 3 y 6.', ok: 1, m: m({ 3: [3, 6], 6: [3, 6] }), v: 'Las luces 3 y 6 encienden juntas.', c: 'Cortocircuito: dos hilos se tocan. Suele deberse a restos de cobre o a un conector dañado.', h: 'Cambia el conector y limpia la mesa antes de ponchar.' },
 { n: 'C', q: 'En un extremo, alguien cambió de lugar el rayado verde y el verde.', ok: 2, m: m({ 3: [6], 6: [3] }), v: 'Cuando el principal marca 3, el remoto marca 6. Y al revés.', c: 'Par invertido: los dos hilos del mismo par están cambiados en un extremo.', h: 'Compara los dos extremos y repite el que no cumple T568B.' },
 { n: 'D', q: 'Un extremo se hizo con T568A y el otro con T568B.', ok: 3, m: m({ 1: [3], 2: [6], 3: [1], 6: [2] }), v: 'El 1 enciende el 3, el 2 enciende el 6, y al contrario.', c: 'Pares cruzados: el par naranja y el verde cambiaron de sitio porque se mezclaron las dos normas.', h: 'Elige una sola norma. En este taller, T568B en los dos extremos.' },
 { n: 'E', q: 'Los hilos se colocaron pareja por pareja (naranjas, verdes, azules, marrones), igual en los dos extremos.', ok: 4, m: m({}), v: 'Todo enciende del 1 al 8. El probador dice que está bien.', c: 'Es una trampa: el cable falla. Es un par dividido. Los pines 3 y 6 deben ser del mismo par, pero aquí uno es verde y el otro azul. Hay contacto, pero no protección contra la interferencia.', h: 'El probador básico no lo detecta. Solo lo ven tus ojos, al revisar el orden, o un equipo que mida diafonía.', split: true }
];
let k = 0, reloj = 0;
$('.pestanas').innerHTML = CASOS.map((c, i) => `<button data-k="${i}">Cable ${c.n}</button>`).join('');
const pinta = p => $('#prob').innerHTML = `<svg viewBox="0 0 960 760" role="img" aria-label="Probador de cable con dos columnas de ocho luces">${Cable.E.probador(p, CASOS[k].m)}</svg>`;
function abre(i) {
  k = i; clearInterval(reloj); pinta(0); const c = CASOS[k];
  document.querySelectorAll('.pestanas button').forEach((b, j) => b.setAttribute('aria-pressed', j === k));
  $('#caso').innerHTML = `<h3>Cable ${c.n}</h3><p>${c.q}</p>${c.split ? `<svg viewBox="0 0 480 120" role="img" aria-label="Orden equivocado: naranjas, verdes, azules y marrones, pareja por pareja">${['naranja', 'verde', 'azul', 'marron'].map((z, j) => [0, 1].map(r => { const x = 60 + (j * 2 + r) * 52; return Cable.hilo(`M${x} 4 V78`, z, !r, 24) + Cable.T(x, 112, j * 2 + r + 1, 26, { a: 'middle', w: 700 }) }).join('')).join('')}</svg>` : ''}<p><strong>Predice:</strong> ¿qué luces cambiarán? Dilo a tu pareja antes de probar.</p><p><button class="boton" id="probar">Probar el cable</button></p><div id="sig" aria-live="polite"></div>`;
  $('#probar').onclick = prueba;
}
function prueba() {
  clearInterval(reloj); let p = 0; const b = $('#probar'); b.textContent = 'Probando…';
  reloj = setInterval(() => { p++; if (p > 8) { clearInterval(reloj); pinta(0); b.textContent = 'Probar otra vez'; if (!$('#sig').innerHTML) pregunta(); return } pinta(p) }, 750); p = 1; pinta(1);
}
function pregunta() {
  const c = CASOS[k]; $('#sig').innerHTML = `<p><strong>Observa:</strong> ¿qué falla indican las luces?</p><div class="ops">${OPC.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div><div id="exp"></div>`;
  $('#sig .ops').onclick = e => { const b = e.target.closest('button'); if (!b) return; const ok = +b.dataset.i === c.ok; $('#sig').querySelectorAll('.ops button').forEach(x => x.className = ''); b.className = ok && !c.split ? 'bien' : 'mal';
    $('#exp').innerHTML = ok || c.split ? `<dl><dt>Lo que viste</dt><dd>${c.v}</dd><dt>Explica</dt><dd>${c.c}</dd><dt>Qué hacer</dt><dd>${c.h}</dd></dl>` : '<p>Aún no. Prueba otra vez y compara el número que enciende a cada lado.</p>'; };
}
$('.pestanas').onclick = e => { const b = e.target.closest('button'); if (b) abre(+b.dataset.k) }; abre(0);
/* Bitácora */
let bit = G('bitacora', [['', '', '', ''], ['', '', '', '']]); const CAB = ['Cable', 'Qué luces vi', 'Causa probable', 'Qué corregí'];
const dib = () => $('#bita').innerHTML = bit.map((f, i) => `<tr>${f.map((v, j) => `<td><textarea data-i="${i}" data-j="${j}" aria-label="${CAB[j]}, fila ${i + 1}"></textarea></td>`).join('')}</tr>`).join('');
const llena = () => document.querySelectorAll('#bita textarea').forEach(t => t.value = bit[t.dataset.i][t.dataset.j]); dib(); llena();
$('#bita').addEventListener('input', e => { const t = e.target; bit[t.dataset.i][t.dataset.j] = t.value; S('bitacora', bit) });
$('#mas').onclick = () => { bit.push(['', '', '', '']); S('bitacora', bit); dib(); llena() }; $('#imp').onclick = () => print();
/* Subtítulos */
const pista = $('video').addTextTrack('captions', 'Español', 'es'); SUBTITULOS.forEach(([a, b, t]) => pista.addCue(new VTTCue(a, b, t))); pista.mode = 'showing';
/* Transcripción y etapa activa */
$('#trans').innerHTML = TRANSCRIPCION.map(([t, v]) => `<p><strong>${t}.</strong> ${v}</p>`).join('');
const en = [...document.querySelectorAll('.etapas a')];
const ob = new IntersectionObserver(x => x.forEach(e => { if (e.isIntersecting) en.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)) }), { rootMargin: '-30% 0px -65%' }); en.forEach(a => ob.observe(document.querySelector(a.hash)));
})();
