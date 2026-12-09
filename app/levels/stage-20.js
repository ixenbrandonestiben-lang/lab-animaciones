// Etapa 20 · Maestría Total (Proyectos Reales) — niveles 191-200
LAB.addLevels([
  {
    id: 191,
    stage: 20,
    title: 'Reloj analógico y digital vivo',
    hook: 'Un reloj digital cualquiera da saltos cada segundo. ¿Puedes hacer que el segundero barra la esfera tan suave como un reloj mecánico de lujo?',
    concept: [
      '<code>new Date()</code> entrega horas, minutos, segundos y hasta <b>milisegundos</b> (<code>getMilliseconds()</code>).',
      'Si sumas <code>ms / 1000</code> a los segundos y actualizas en cada cuadro con <code>requestAnimationFrame()</code>, el segundero gira a 60 cuadros por segundo sin tirones.'
    ],
    analogy: 'No es un reloj de pared que hace "tic-tac" cada segundo: es un reloj suizo cuya aguja se desliza sin parar.',
    observe: [
      'La carátula neón ya tiene las 12 marcas de hora dibujadas, pero todas las manecillas están congeladas arriba y el reloj digital marca <code>00:00:00</code>.',
      'Conéctalo a la hora real de tu computadora con movimiento fluido.'
    ],
    mission: 'Crea <code>actualizarReloj()</code> usando <code>new Date()</code> para rotar las manecillas con <code>rotate(...)</code>, actualizar <code>#digital</code> y repetir el bucle con <code>requestAnimationFrame</code>.',
    steps: [
      'Lee <code>const ahora = new Date();</code> y extrae <code>ms</code>, <code>seg</code>, <code>min</code> y <code>hr</code>.',
      'Calcula los grados: <code>degS = (seg + ms / 1000) * 6</code>, <code>degM = (min + seg / 60) * 6</code> y <code>degH = ((hr % 12) + min / 60) * 30</code>.',
      'Aplica <code>style.transform = \`rotate(\${deg}deg)\`</code> a cada aguja, actualiza <code>#digital.textContent</code> y llama a <code>requestAnimationFrame(actualizarReloj)</code>.'
    ],
    checks: [
      { in: 'js', re: 'new\\s+Date\\s*\\(', hint: 'Obtén la hora del sistema con new Date()' },
      { in: 'js', re: 'requestAnimationFrame\\s*\\(', hint: 'Actualiza a 60 fps usando requestAnimationFrame(actualizarReloj)' },
      { in: 'js', re: 'rotate\\s*\\(', hint: 'Rota las manecillas aplicando transform: rotate(...deg)' }
    ],
    challenges: [
      'Cambia el cálculo del segundero a Math.floor(seg) * 6 para comparar el modo cuarzo clásico contra el modo fluido.',
      'Agrega la fecha actual (día y mes) debajo del reloj digital.',
      'Cambia el color del aro exterior según si es AM o PM.'
    ],
    goldenRule: 'Sumar milisegundos dentro de requestAnimationFrame convierte un reloj común en una pieza de relojería fluida.',
    libs: [],
    html: `<div class="reloj-wrap">
  <div class="esfera" id="esfera">
    <div class="aguja hora" id="hora"></div>
    <div class="aguja minuto" id="minuto"></div>
    <div class="aguja segundo" id="segundo"></div>
    <div class="centro"></div>
  </div>
  <div class="digital" id="digital">00:00:00</div>
</div>`,
    css: `.reloj-wrap { display: grid; gap: 18px; place-items: center; }
.esfera {
  position: relative; width: 240px; height: 240px; border-radius: 50%;
  background: radial-gradient(circle at center, #1b223a, #10131e 72%);
  border: 3px solid #334169;
  box-shadow: 0 0 40px rgba(251, 191, 36, .16), inset 0 0 24px rgba(0,0,0,.6);
}
.marca {
  position: absolute; left: 50%; top: 10px; width: 2px; height: 10px;
  margin-left: -1px; background: #475569; transform-origin: 1px 110px;
}
.marca.mayor { width: 3px; height: 15px; background: #fbbf24; }
.aguja {
  position: absolute; left: 50%; bottom: 50%;
  transform-origin: bottom center; border-radius: 999px;
}
.hora { width: 6px; height: 62px; margin-left: -3px; background: #f8fafc; }
.minuto { width: 4px; height: 86px; margin-left: -2px; background: #38bdf8; }
.segundo { width: 2px; height: 96px; margin-left: -1px; background: #fbbf24; }
.centro {
  position: absolute; left: 50%; top: 50%; width: 14px; height: 14px;
  margin: -7px 0 0 -7px; border-radius: 50%; background: #fbbf24;
  box-shadow: 0 0 12px #fbbf24;
}
.digital {
  padding: 8px 18px; border-radius: 999px;
  background: #171c2e; border: 1px solid #2e385c;
  font-family: ui-monospace, monospace; font-size: 20px; font-weight: 800;
  letter-spacing: .12em; color: #fbbf24;
}`,
    js: `const esfera = document.getElementById('esfera');
for (let i = 0; i < 12; i++) {
  const m = document.createElement('span');
  m.className = 'marca' + (i % 3 === 0 ? ' mayor' : '');
  m.style.transform = \`rotate(\${i * 30}deg)\`;
  esfera.appendChild(m);
}

// Crea actualizarReloj() para mover #hora, #minuto, #segundo y #digital en vivo`,
    solution: {
      js: `const esfera = document.getElementById('esfera');
for (let i = 0; i < 12; i++) {
  const m = document.createElement('span');
  m.className = 'marca' + (i % 3 === 0 ? ' mayor' : '');
  m.style.transform = \`rotate(\${i * 30}deg)\`;
  esfera.appendChild(m);
}

const elHora = document.getElementById('hora');
const elMin = document.getElementById('minuto');
const elSeg = document.getElementById('segundo');
const elDig = document.getElementById('digital');
const pad = (n) => String(n).padStart(2, '0');

function actualizarReloj() {
  const ahora = new Date();
  const ms = ahora.getMilliseconds();
  const s = ahora.getSeconds();
  const m = ahora.getMinutes();
  const h = ahora.getHours();

  elSeg.style.transform = \`rotate(\${(s + ms / 1000) * 6}deg)\`;
  elMin.style.transform = \`rotate(\${(m + s / 60) * 6}deg)\`;
  elHora.style.transform = \`rotate(\${((h % 12) + m / 60) * 30}deg)\`;
  elDig.textContent = \`\${pad(h)}:\${pad(m)}:\${pad(s)}\`;

  requestAnimationFrame(actualizarReloj);
}

actualizarReloj();`
    }
  },

  {
    id: 192,
    stage: 20,
    title: 'Reproductor con ecualizador',
    hook: 'Un reproductor sin ritmo visual es solo una caja triste. Haz que 16 barras bailen al compás y puedas saltar en la barra de tiempo.',
    concept: [
      'En un bucle <code>requestAnimationFrame</code> calculas el tiempo transcurrido (<code>dt</code>): si está reproduciendo, avanza <code>progreso</code> y ondula cada barra con <code>Math.sin()</code>.',
      'Y con <code>getBoundingClientRect()</code> sobre la barra de progreso, conviertes la posición exacta del clic en el segundo correspondiente de la canción.'
    ],
    analogy: 'Es la consola de un DJ: cuando das play las luces suben y bajan al ritmo, y cuando tocas la línea de tiempo saltas justo a ese compás.',
    observe: [
      'Pulsa el botón Play (▶): el icono cambia a pausa, pero las 16 barras del ecualizador siguen planas y la línea de progreso no avanza.',
      'Conecta el bucle de animación y el clic en la barra de tiempo.'
    ],
    mission: 'Crea un bucle <code>requestAnimationFrame</code> que anime el <code>scaleY</code> de cada <code>.barra-eq</code> y avance el progreso cuando esté activo, y usa <code>getBoundingClientRect()</code> en <code>.progreso-fondo</code> para saltar al instante.',
    steps: [
      'En <code>bucle(ahora)</code>, si <code>reproduciendo</code> es true, avanza <code>progreso</code> y anima cada barra con <code>barra.style.transform = \`scaleY(\${valor})\`</code>.',
      'Actualiza el ancho de <code>.progreso-fill</code> (<code>width: pct + \'%\'</code>) y el texto <code>#tiempoActual</code>.',
      'En el clic de <code>.progreso-fondo</code>, calcula <code>(e.clientX - rect.left) / rect.width</code> usando <code>getBoundingClientRect()</code>.'
    ],
    checks: [
      { in: 'js', re: 'requestAnimationFrame\\s*\\(', hint: 'Usa requestAnimationFrame para animar el ecualizador y la barra en cada cuadro' },
      { in: 'js', re: 'scaleY|height', hint: 'Modifica transform scaleY (o height) de cada barra del ecualizador' },
      { in: 'js', re: 'getBoundingClientRect\\s*\\(', hint: 'Usa getBoundingClientRect() en la barra de progreso para buscar con el clic' }
    ],
    challenges: [
      'Haz que el disco .vinilo rote continuamente solo mientras reproduciendo sea true.',
      'Cambia los multiplicadores de Math.sin() para crear ondas más rápidas o más simétricas.',
      'Agrega un botón de siguiente pista que cambie el título y reinicie el progreso a 0.'
    ],
    goldenRule: 'Un reproductor cobra vida sincronizando estado (play/pause), ondas matemáticas y búsqueda por porcentaje.',
    libs: [],
    html: `<div class="player">
  <div class="cabecera">
    <div class="vinilo">💿</div>
    <div>
      <h3>Midnight Synth</h3>
      <p>Lab Sessions · 200</p>
    </div>
  </div>
  <div class="ecualizador" id="eq"></div>
  <div class="tiempos">
    <span id="tiempoActual">00:00</span>
    <span>03:00</span>
  </div>
  <div class="progreso-fondo" id="barraFondo">
    <div class="progreso-fill" id="barraFill"></div>
  </div>
  <div class="controles">
    <button id="playBtn">▶</button>
  </div>
</div>`,
    css: `.player {
  width: 390px; padding: 24px; border-radius: 24px; display: grid; gap: 14px;
  background: linear-gradient(155deg, #1b2138, #111524);
  border: 1px solid #303b63; box-shadow: 0 24px 48px rgba(0,0,0,.45);
}
.cabecera { display: flex; align-items: center; gap: 14px; }
.vinilo {
  width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center;
  font-size: 32px; background: #262f4f;
}
.cabecera h3 { margin: 0; font-size: 18px; }
.cabecera p { margin: 2px 0 0; font-size: 12px; color: #94a3b8; }
.ecualizador {
  height: 76px; display: flex; align-items: flex-end; gap: 6px; padding: 8px 4px;
  background: #0d111e; border-radius: 14px;
}
.barra-eq {
  flex: 1; height: 100%; border-radius: 999px; transform-origin: bottom;
  transform: scaleY(0.15);
  background: linear-gradient(180deg, #fbbf24, #f472b6);
}
.tiempos { display: flex; justify-content: space-between; font-size: 11px; color: #94a3b8; font-family: monospace; }
.progreso-fondo {
  height: 8px; border-radius: 999px; background: #252e4d; cursor: pointer; overflow: hidden;
}
.progreso-fill {
  width: 0%; height: 100%; background: linear-gradient(90deg, #38bdf8, #fbbf24);
}
.controles { display: flex; justify-content: center; margin-top: 4px; }
#playBtn {
  width: 52px; height: 52px; border-radius: 50%; border: 0; cursor: pointer;
  font-size: 18px; background: #fbbf24; color: #11131a; font-weight: 900;
}`,
    js: `const eq = document.getElementById('eq');
const barras = [];
for (let i = 0; i < 16; i++) {
  const b = document.createElement('div');
  b.className = 'barra-eq';
  eq.appendChild(b);
  barras.push(b);
}

const duracion = 180;
let progreso = 28;
let reproduciendo = false;

const playBtn = document.getElementById('playBtn');
const barraFill = document.getElementById('barraFill');
const tiempoActual = document.getElementById('tiempoActual');

function formatear(s) {
  const min = Math.floor(s / 60);
  const seg = Math.floor(s % 60);
  return String(min).padStart(2, '0') + ':' + String(seg).padStart(2, '0');
}

playBtn.addEventListener('click', () => {
  reproduciendo = !reproduciendo;
  playBtn.textContent = reproduciendo ? '⏸' : '▶';
});`,
    solution: {
      js: `const eq = document.getElementById('eq');
const barras = [];
for (let i = 0; i < 16; i++) {
  const b = document.createElement('div');
  b.className = 'barra-eq';
  eq.appendChild(b);
  barras.push(b);
}

const duracion = 180;
let progreso = 28;
let reproduciendo = false;
let ultimo = performance.now();

const playBtn = document.getElementById('playBtn');
const barraFondo = document.getElementById('barraFondo');
const barraFill = document.getElementById('barraFill');
const tiempoActual = document.getElementById('tiempoActual');

function formatear(s) {
  const min = Math.floor(s / 60);
  const seg = Math.floor(s % 60);
  return String(min).padStart(2, '0') + ':' + String(seg).padStart(2, '0');
}

playBtn.addEventListener('click', () => {
  reproduciendo = !reproduciendo;
  playBtn.textContent = reproduciendo ? '⏸' : '▶';
});

barraFondo.addEventListener('click', (e) => {
  const rect = barraFondo.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  progreso = ratio * duracion;
});

function bucle(ahora) {
  const dt = Math.min(0.05, (ahora - ultimo) / 1000);
  ultimo = ahora;

  if (reproduciendo) {
    progreso = (progreso + dt) % duracion;
  }

  barras.forEach((b, i) => {
    const nivel = reproduciendo
      ? 0.25 + 0.7 * Math.abs(Math.sin(ahora * 0.006 + i * 0.65))
      : 0.14;
    b.style.transform = \`scaleY(\${nivel.toFixed(2)})\`;
  });

  barraFill.style.width = \`\${(progreso / duracion) * 100}%\`;
  tiempoActual.textContent = formatear(progreso);
  requestAnimationFrame(bucle);
}

requestAnimationFrame(bucle);`
    }
  },

  {
    id: 193,
    stage: 20,
    title: 'Sistema solar a tu ritmo',
    hook: 'Con dos funciones de trigonometría de colegio —seno y coseno— puedes poner planetas reales en órbita.',
    concept: [
      'Un círculo de radio <code>r</code> alrededor de un centro <code>(cx, cy)</code> tiene coordenadas <code>x = cx + Math.cos(angulo) * r</code> e <code>y = cy + Math.sin(angulo) * r</code>.',
      'Multiplicando la velocidad angular de cada planeta por el valor de un slider, aceleras o frenas el universo en vivo.'
    ],
    analogy: 'Es como girar una piedra atada a una cuerda: el largo de la cuerda es el radio y el ángulo dice en qué punto del círculo va.',
    observe: [
      'El Sol brilla en el centro con 4 órbitas dibujadas, pero los planetas están quietos en fila.',
      'Mueve el slider de velocidad cuando conectes las órbitas con <code>Math.cos</code> y <code>Math.sin</code>.'
    ],
    mission: 'Dentro de un bucle <code>requestAnimationFrame</code>, avanza el ángulo de cada planeta multiplicado por la velocidad del slider y ubícalo usando <code>Math.cos()</code> y <code>Math.sin()</code>.',
    steps: [
      'En <code>orbitar()</code>, lee <code>const factor = Number(slider.value);</code>.',
      'Para cada planeta <code>p</code>, suma <code>p.angulo += p.vel * factor;</code>.',
      'Calcula <code>x = Math.cos(p.angulo) * p.radio</code> e <code>y = Math.sin(p.angulo) * p.radio</code>, y aplícalo con <code>transform: translate(...)</code>.'
    ],
    checks: [
      { in: 'js', re: 'Math\\.cos\\s*\\(', hint: 'Calcula la posición X orbital con Math.cos()' },
      { in: 'js', re: 'Math\\.sin\\s*\\(', hint: 'Calcula la posición Y orbital con Math.sin()' },
      { in: 'js', re: 'requestAnimationFrame\\s*\\(', hint: 'Mantén los planetas orbitando dentro de requestAnimationFrame' }
    ],
    challenges: [
      'Convierte una órbita circular en elipse multiplicando Math.sin(p.angulo) por radio * 0.65.',
      'Agrega una luna pequeña que orbite alrededor de la Tierra.',
      'Muestra el nombre del planeta seleccionado al hacer clic sobre él.'
    ],
    goldenRule: 'cos(angulo) * radio en X y sin(angulo) * radio en Y dibujan cualquier órbita perfecta.',
    libs: [],
    html: `<div class="cosmos">
  <div class="universo">
    <div class="orbita o1"></div>
    <div class="orbita o2"></div>
    <div class="orbita o3"></div>
    <div class="orbita o4"></div>
    <div class="sol"></div>
    <div class="planeta p1" title="Mercurio"></div>
    <div class="planeta p2" title="Venus"></div>
    <div class="planeta p3" title="Tierra"></div>
    <div class="planeta p4" title="Marte"></div>
  </div>
  <label class="control">
    Velocidad: <strong id="velTxt">1.0x</strong>
    <input id="velocidad" type="range" min="0" max="4" step="0.2" value="1">
  </label>
</div>`,
    css: `.cosmos { display: grid; gap: 14px; place-items: center; }
.universo {
  position: relative; width: 340px; height: 340px; border-radius: 50%;
  background: radial-gradient(circle at center, #1b1f3a, #0b0e17 75%);
  border: 1px solid #283152;
}
.sol {
  position: absolute; left: 50%; top: 50%; width: 36px; height: 36px;
  margin: -18px 0 0 -18px; border-radius: 50%;
  background: radial-gradient(circle, #fef08a, #f59e0b);
  box-shadow: 0 0 32px #f59e0b;
}
.orbita {
  position: absolute; left: 50%; top: 50%; border-radius: 50%;
  border: 1px dashed rgba(148,163,184,.25); transform: translate(-50%, -50%);
}
.o1 { width: 92px; height: 92px; }
.o2 { width: 148px; height: 148px; }
.o3 { width: 212px; height: 212px; }
.o4 { width: 280px; height: 280px; }
.planeta {
  position: absolute; left: 50%; top: 50%; border-radius: 50%;
  transform: translate(-50%, -50%);
}
.p1 { width: 10px; height: 10px; margin: -5px 0 0 -5px; background: #cbd5e1; }
.p2 { width: 14px; height: 14px; margin: -7px 0 0 -7px; background: #fbbf24; }
.p3 { width: 16px; height: 16px; margin: -8px 0 0 -8px; background: #38bdf8; box-shadow: 0 0 12px #38bdf8; }
.p4 { width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; background: #f87171; }
.control {
  display: flex; align-items: center; gap: 10px; font-size: 13px; color: #cbd5e1;
}
#velTxt { color: #fbbf24; min-width: 34px; }`,
    js: `const slider = document.getElementById('velocidad');
const velTxt = document.getElementById('velTxt');

const planetas = [
  { el: document.querySelector('.p1'), radio: 46, vel: 0.04, angulo: 0.2 },
  { el: document.querySelector('.p2'), radio: 74, vel: 0.025, angulo: 1.4 },
  { el: document.querySelector('.p3'), radio: 106, vel: 0.017, angulo: 2.6 },
  { el: document.querySelector('.p4'), radio: 140, vel: 0.011, angulo: 4.1 }
];

slider.addEventListener('input', () => {
  velTxt.textContent = Number(slider.value).toFixed(1) + 'x';
});

// Anima cada planeta en órbita con Math.cos, Math.sin y requestAnimationFrame`,
    solution: {
      js: `const slider = document.getElementById('velocidad');
const velTxt = document.getElementById('velTxt');

const planetas = [
  { el: document.querySelector('.p1'), radio: 46, vel: 0.04, angulo: 0.2 },
  { el: document.querySelector('.p2'), radio: 74, vel: 0.025, angulo: 1.4 },
  { el: document.querySelector('.p3'), radio: 106, vel: 0.017, angulo: 2.6 },
  { el: document.querySelector('.p4'), radio: 140, vel: 0.011, angulo: 4.1 }
];

slider.addEventListener('input', () => {
  velTxt.textContent = Number(slider.value).toFixed(1) + 'x';
});

function orbitar() {
  const factor = Number(slider.value);
  planetas.forEach((p) => {
    p.angulo += p.vel * factor;
    const x = Math.cos(p.angulo) * p.radio;
    const y = Math.sin(p.angulo) * p.radio;
    p.el.style.transform = \`translate(\${x.toFixed(2)}px, \${y.toFixed(2)}px)\`;
  });
  requestAnimationFrame(orbitar);
}

orbitar();`
    }
  },

  {
    id: 194,
    stage: 20,
    title: 'Tarjeta 3D con reflejo holográfico',
    hook: 'Inclina tu tarjeta metálica con el mouse y mira cómo un destello arcoíris resbala exactamente donde apunta la luz.',
    concept: [
      'Al normalizar el puntero dentro de la tarjeta de <code>-0.5</code> a <code>+0.5</code> en X e Y, calculas cuánto inclinarla en <code>rotateX()</code> y <code>rotateY()</code> dentro de un espacio con <code>perspective</code>.',
      'Al mismo tiempo guardas el porcentaje del cursor en las variables CSS <code>--mx</code> y <code>--my</code> para mover un <code>radial-gradient</code> brillante encima.'
    ],
    analogy: 'Es sostener una tarjeta coleccionable holográfica bajo una lámpara: conforme la giras en tu mano, cambia el ángulo y brilla el reflejo.',
    observe: [
      'Pasa el mouse por la tarjeta NOVA BLACK: todavía está plana y el brillo no sigue tu puntero.',
      'Conecta <code>mousemove</code> para inclinarla en 3D y mover <code>--mx</code> y <code>--my</code>.'
    ],
    mission: 'Escucha <code>mousemove</code> en <code>.tarjeta</code> para rotarla con <code>rotateX</code> y <code>rotateY</code> y actualizar las variables CSS <code>--mx</code> y <code>--my</code> (y restáurala en <code>mouseleave</code>).',
    steps: [
      'En <code>mousemove</code>, calcula <code>px = (e.clientX - r.left) / r.width</code> y <code>py = (e.clientY - r.top) / r.height</code>.',
      'Aplica <code>tarjeta.style.transform = \`perspective(900px) rotateX(\${(0.5 - py) * 24}deg) rotateY(\${(px - 0.5) * 24}deg)\`</code>.',
      'Actualiza <code>tarjeta.style.setProperty(\'--mx\', \`\${px * 100}%\`)</code> y <code>--my</code>, y devuelve todo a <code>0deg</code> en <code>mouseleave</code>.'
    ],
    checks: [
      { in: 'js', re: 'mousemove', hint: 'Escucha el evento mousemove sobre .tarjeta' },
      { in: 'js', re: 'rotateX\\s*\\(', hint: 'Inclina la tarjeta usando perspective(900px) rotateX(...) rotateY(...)' },
      { in: 'js', re: 'setProperty\\s*\\([\'"]--mx', hint: 'Actualiza las variables --mx y --my con style.setProperty()' }
    ],
    challenges: [
      'Aumenta la inclinación máxima de 24deg a 36deg para un efecto más dramático.',
      'Añade un botón para alternar entre edición Negra y edición Dorada cambiando clases CSS.',
      'Haz que el logo del chip interior flote un poco con translateZ(30px) usando transform-style: preserve-3d.'
    ],
    goldenRule: 'Un par de variables CSS (--mx, --my) más rotateX/rotateY crean el reflejo holográfico perfecto en 10 líneas.',
    libs: [],
    html: `<div class="escena">
  <div class="tarjeta" id="tarjeta">
    <div class="brillo"></div>
    <div class="fila-top">
      <span class="chip"></span>
      <span class="marca">NOVA BLACK</span>
    </div>
    <div class="numero">4829 •••• •••• 9012</div>
    <div class="fila-bot">
      <span>TITULAR LAB</span>
      <span>12/29</span>
    </div>
  </div>
</div>`,
    css: `.escena { perspective: 900px; }
.tarjeta {
  --mx: 50%; --my: 50%;
  position: relative; width: 340px; height: 210px; padding: 24px; border-radius: 22px;
  display: flex; flex-direction: column; justify-content: space-between;
  overflow: hidden; cursor: pointer;
  background: linear-gradient(135deg, #1b2238, #0f1320 65%, #23193d);
  border: 1px solid #3c4874;
  box-shadow: 0 28px 50px rgba(0,0,0,.55);
  transition: transform .15s ease-out;
}
.brillo {
  position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(circle at var(--mx) var(--my), rgba(251,191,36,.35), rgba(56,189,248,.18) 28%, transparent 62%);
  mix-blend-mode: screen;
}
.fila-top, .fila-bot { display: flex; justify-content: space-between; align-items: center; position: relative; }
.chip {
  width: 44px; height: 32px; border-radius: 8px;
  background: linear-gradient(135deg, #fde68a, #f59e0b);
}
.marca { font-size: 12px; font-weight: 900; letter-spacing: .16em; color: #fbbf24; }
.numero {
  position: relative; font-family: ui-monospace, monospace; font-size: 20px;
  letter-spacing: .12em; color: #f8fafc;
}
.fila-bot { font-size: 11px; font-weight: 700; letter-spacing: .12em; color: #94a3b8; }`,
    js: `const tarjeta = document.getElementById('tarjeta');

// Conecta el puntero sobre .tarjeta para inclinarla en 3D y mover el reflejo`,
    solution: {
      js: `const tarjeta = document.getElementById('tarjeta');

tarjeta.addEventListener('mousemove', (e) => {
  const r = tarjeta.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;

  const rx = (0.5 - py) * 24;
  const ry = (px - 0.5) * 24;

  tarjeta.style.transform = \`perspective(900px) rotateX(\${rx.toFixed(2)}deg) rotateY(\${ry.toFixed(2)}deg)\`;
  tarjeta.style.setProperty('--mx', \`\${(px * 100).toFixed(1)}%\`);
  tarjeta.style.setProperty('--my', \`\${(py * 100).toFixed(1)}%\`);
});

tarjeta.addEventListener('mouseleave', () => {
  tarjeta.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  tarjeta.style.setProperty('--mx', '50%');
  tarjeta.style.setProperty('--my', '50%');
});`
    }
  },

  {
    id: 195,
    stage: 20,
    title: 'Dashboard analítico vivo',
    hook: 'Cambias de filtro entre Hoy, Semana y Mes… y cada barra y anillo SVG se reajustan con fluidez en vivo.',
    concept: [
      'Un anillo de progreso SVG usa dos propiedades mágicas: <code>stroke-dasharray</code> (largo total de la circunferencia <code>2 * Math.PI * r</code>) y <code>stroke-dashoffset</code> (cuánto tramo queda oculto).',
      'Gracias a las transiciones CSS sobre <code>stroke-dashoffset</code> y <code>height</code>, solo actualizas los valores desde JavaScript al cambiar de filtro y el navegador anima el resto.'
    ],
    analogy: 'Es el tablero de un auto deportivo: cambias el modo de manejo y todas las agujas e indicadores se deslizan suaves al nuevo valor.',
    observe: [
      'Haz clic en "Semana" o "Mes": el botón activo cambia de color, pero el anillo sigue en 72% y las 5 barras ni se inmutan.',
      'Conecta los datos de cada periodo para animar el anillo SVG y las barras.'
    ],
    mission: 'Al hacer clic en un botón de <code>.filtros</code>, lee <code>dataset.periodo</code>, actualiza <code>strokeDashoffset</code> en <code>#anillo</code> según el porcentaje y cambia <code>style.height</code> de cada <code>.barra</code>.',
    steps: [
      'En el clic de <code>.filtros</code>, toma el botón con <code>e.target.closest(\'.filtro\')</code> y lee <code>const d = DATOS[btn.dataset.periodo];</code>.',
      'Calcula <code>anillo.style.strokeDashoffset = circunferencia * (1 - d.pct / 100);</code> y actualiza <code>#pct.textContent = d.pct + \'%\'</code>.',
      'Recorre <code>barras</code> y asigna <code>b.style.height = d.barras[i] + \'%\'</code>.'
    ],
    checks: [
      { in: 'js', re: 'dataset\\.periodo', hint: 'Lee el periodo elegido con btn.dataset.periodo' },
      { in: 'js', re: 'strokeDashoffset', hint: 'Actualiza anillo.style.strokeDashoffset según el porcentaje' },
      { in: 'js', re: 'style\\.height', hint: 'Cambia style.height de cada .barra con los datos del periodo' }
    ],
    challenges: [
      'Cambia el color del anillo (stroke) según el periodo elegido.',
      'Añade un cuarto periodo "Año" en el objeto DATOS y en el HTML.',
      'Muestra el valor numérico encima de cada barra cuando pases el cursor.'
    ],
    goldenRule: 'CSS transición + strokeDashoffset + height convierten datos estáticos en gráficas vivas.',
    libs: [],
    html: `<div class="dash">
  <div class="top">
    <h3>Métricas</h3>
    <div class="filtros" id="filtros">
      <button class="filtro activo" data-periodo="hoy">Hoy</button>
      <button class="filtro" data-periodo="semana">Semana</button>
      <button class="filtro" data-periodo="mes">Mes</button>
    </div>
  </div>
  <div class="grid-dash">
    <div class="tarjeta-anillo">
      <svg viewBox="0 0 120 120" width="120" height="120">
        <circle cx="60" cy="60" r="48" fill="none" stroke="#232b47" stroke-width="10" />
        <circle id="anillo" cx="60" cy="60" r="48" fill="none" stroke="#fbbf24" stroke-width="10"
          stroke-linecap="round" transform="rotate(-90 60 60)" />
      </svg>
      <div class="centro-pct"><strong id="pct">72%</strong><span>Meta</span></div>
    </div>
    <div class="barras-card">
      <div class="barras">
        <div class="barra" style="height: 45%"></div>
        <div class="barra" style="height: 70%"></div>
        <div class="barra" style="height: 55%"></div>
        <div class="barra" style="height: 85%"></div>
        <div class="barra" style="height: 62%"></div>
      </div>
      <span class="nota" id="totalTxt">1,240 visitas</span>
    </div>
  </div>
</div>`,
    css: `.dash {
  width: 450px; padding: 22px; border-radius: 24px; display: grid; gap: 18px;
  background: #151a2c; border: 1px solid #2b3559;
  box-shadow: 0 24px 48px rgba(0,0,0,.45);
}
.top { display: flex; justify-content: space-between; align-items: center; }
.top h3 { margin: 0; font-size: 18px; }
.filtros { display: flex; gap: 6px; background: #0e1220; padding: 4px; border-radius: 999px; }
.filtro {
  padding: 6px 12px; border: 0; border-radius: 999px; cursor: pointer;
  background: transparent; color: #94a3b8; font-size: 12px; font-weight: 700;
}
.filtro.activo { background: #fbbf24; color: #11131a; }
.grid-dash { display: grid; grid-template-columns: 150px 1fr; gap: 16px; }
.tarjeta-anillo {
  position: relative; display: grid; place-items: center;
  background: #101423; border-radius: 18px; padding: 14px;
}
#anillo { transition: stroke-dashoffset .65s cubic-bezier(.22,1,.36,1); }
.centro-pct { position: absolute; text-align: center; display: grid; }
.centro-pct strong { font-size: 22px; }
.centro-pct span { font-size: 11px; color: #94a3b8; }
.barras-card {
  background: #101423; border-radius: 18px; padding: 16px;
  display: grid; gap: 10px;
}
.barras { height: 110px; display: flex; align-items: flex-end; gap: 10px; }
.barra {
  flex: 1; border-radius: 8px 8px 4px 4px;
  background: linear-gradient(180deg, #38bdf8, #818cf8);
  transition: height .55s cubic-bezier(.22,1,.36,1);
}
.nota { font-size: 12px; font-weight: 700; color: #94a3b8; }`,
    js: `const DATOS = {
  hoy:    { pct: 72, total: '1,240 visitas', barras: [45, 70, 55, 85, 62] },
  semana: { pct: 88, total: '8,910 visitas', barras: [62, 84, 76, 95, 88] },
  mes:    { pct: 54, total: '31,400 visitas', barras: [90, 48, 66, 40, 74] }
};

const anillo = document.getElementById('anillo');
const circunferencia = 2 * Math.PI * 48;
anillo.style.strokeDasharray = circunferencia;
anillo.style.strokeDashoffset = circunferencia * (1 - 0.72);

const filtros = document.getElementById('filtros');
filtros.addEventListener('click', (e) => {
  const btn = e.target.closest('.filtro');
  if (!btn) return;
  filtros.querySelector('.activo').classList.remove('activo');
  btn.classList.add('activo');
  // Actualiza el anillo SVG y las alturas de cada .barra aquí
});`,
    solution: {
      js: `const DATOS = {
  hoy:    { pct: 72, total: '1,240 visitas', barras: [45, 70, 55, 85, 62] },
  semana: { pct: 88, total: '8,910 visitas', barras: [62, 84, 76, 95, 88] },
  mes:    { pct: 54, total: '31,400 visitas', barras: [90, 48, 66, 40, 74] }
};

const anillo = document.getElementById('anillo');
const pct = document.getElementById('pct');
const totalTxt = document.getElementById('totalTxt');
const barras = document.querySelectorAll('.barra');
const circunferencia = 2 * Math.PI * 48;
anillo.style.strokeDasharray = circunferencia;
anillo.style.strokeDashoffset = circunferencia * (1 - 0.72);

const filtros = document.getElementById('filtros');
filtros.addEventListener('click', (e) => {
  const btn = e.target.closest('.filtro');
  if (!btn) return;
  filtros.querySelector('.activo').classList.remove('activo');
  btn.classList.add('activo');

  const d = DATOS[btn.dataset.periodo];
  anillo.style.strokeDashoffset = circunferencia * (1 - d.pct / 100);
  pct.textContent = d.pct + '%';
  totalTxt.textContent = d.total;
  barras.forEach((b, i) => {
    b.style.height = d.barras[i] + '%';
  });
});`
    }
  },

  {
    id: 196,
    stage: 20,
    title: 'Juego de memoria 3D',
    hook: 'Construye el clásico juego de cartas giratorias 3D con bloqueo de turnos, parejas y contador de intentos.',
    concept: [
      'El giro 3D ya vive en el CSS con <code>transform-style: preserve-3d</code> y <code>rotateY(180deg)</code> cuando una carta tiene la clase <code>.volteada</code>.',
      'En JavaScript solo controlas las reglas del juego: guardar dos cartas elegidas, comparar su <code>dataset.emoji</code> y, si no coinciden, usar <code>setTimeout()</code> para voltearlas boca abajo.'
    ],
    analogy: 'Es el árbitro del juego de mesa: solo deja destapar dos cartas por turno y recuerda si hicieron pareja.',
    observe: [
      'El tablero de 8 cartas mezcladas ya está listo en pantalla, pero al hacer clic en una carta no se da la vuelta.',
      'Implementa la lógica de volteo y comparación de parejas.'
    ],
    mission: 'Al hacer clic en una <code>.carta</code>, agrégale la clase <code>volteada</code>, compara <code>dataset.emoji</code> cuando tengas 2 cartas abiertas y usa <code>setTimeout()</code> para ocultarlas si fallan.',
    steps: [
      'En el clic de cada carta, ignora si está <code>bloqueado</code> o ya tiene <code>volteada</code>; luego haz <code>carta.classList.add(\'volteada\')</code> y guárdala en <code>abiertas</code>.',
      'Al llegar a 2 cartas, suma <code>intentos++</code> y actualiza <code>#intentos</code>.',
      'Si <code>a.dataset.emoji === b.dataset.emoji</code>, vacía <code>abiertas</code>; si no, pon <code>bloqueado = true</code> y tras <code>setTimeout(..., 700)</code> quita <code>volteada</code> de ambas.'
    ],
    checks: [
      { in: 'js', re: 'classList\\.add\\s*\\([\'"]volteada[\'"]\\)', hint: 'Voltea la carta agregando la clase "volteada"' },
      { in: 'js', re: 'dataset\\.emoji', hint: 'Compara el símbolo de las dos cartas usando dataset.emoji' },
      { in: 'js', re: 'setTimeout\\s*\\(', hint: 'Usa setTimeout() para esperar ~700ms antes de ocultar un fallo' }
    ],
    challenges: [
      'Muestra un mensaje de "¡Ganaste en X intentos!" cuando todas las cartas tengan la clase volteada.',
      'Agrega una clase .acertada con borde verde brillante al encontrar una pareja.',
      'Amplía el mazo a 12 cartas (6 parejas) ajustando el grid a 4 columnas.'
    ],
    goldenRule: 'Separa el efecto visual (CSS 3D) de las reglas del juego (estado en JS) para código limpio sin enredos.',
    libs: [],
    html: `<div class="juego">
  <div class="barra">
    <span>Intentos: <strong id="intentos">0</strong></span>
    <button id="reiniciar">↻ Reiniciar</button>
  </div>
  <div class="tablero" id="tablero"></div>
</div>`,
    css: `.juego { width: 390px; display: grid; gap: 16px; }
.barra { display: flex; justify-content: space-between; align-items: center; font-size: 14px; }
#intentos { color: #fbbf24; }
#reiniciar {
  padding: 7px 14px; border: 0; border-radius: 999px; cursor: pointer;
  background: #232b47; color: #e8e8f0; font-weight: 700;
}
.tablero { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; perspective: 800px; }
.carta {
  position: relative; height: 88px; cursor: pointer;
  transform-style: preserve-3d; transition: transform .5s cubic-bezier(.22,1,.36,1);
}
.carta.volteada { transform: rotateY(180deg); }
.cara {
  position: absolute; inset: 0; border-radius: 16px;
  display: grid; place-items: center; backface-visibility: hidden;
  border: 1px solid #35416b;
}
.atras {
  background: linear-gradient(135deg, #1f2642, #14192d);
  font-size: 22px; color: #fbbf24; font-weight: 900;
}
.frente {
  background: #242d4f; font-size: 34px; transform: rotateY(180deg);
}`,
    js: `const simbolos = ['🚀', '⚡', '💎', '🔥', '🚀', '⚡', '💎', '🔥'];
const tablero = document.getElementById('tablero');
const elIntentos = document.getElementById('intentos');

let abiertas = [];
let intentos = 0;
let bloqueado = false;

function armarTablero() {
  tablero.innerHTML = '';
  abiertas = [];
  intentos = 0;
  bloqueado = false;
  elIntentos.textContent = '0';

  const mezcla = [...simbolos].sort(() => Math.random() - 0.5);
  mezcla.forEach((emoji) => {
    const c = document.createElement('div');
    c.className = 'carta';
    c.dataset.emoji = emoji;
    c.innerHTML = '<div class="cara atras">?</div><div class="cara frente">' + emoji + '</div>';
    c.addEventListener('click', () => elegir(c));
    tablero.appendChild(c);
  });
}

function elegir(carta) {
  // Voltea la carta, compara parejas y usa setTimeout si no coinciden
}

document.getElementById('reiniciar').addEventListener('click', armarTablero);
armarTablero();`,
    solution: {
      js: `const simbolos = ['🚀', '⚡', '💎', '🔥', '🚀', '⚡', '💎', '🔥'];
const tablero = document.getElementById('tablero');
const elIntentos = document.getElementById('intentos');

let abiertas = [];
let intentos = 0;
let bloqueado = false;

function armarTablero() {
  tablero.innerHTML = '';
  abiertas = [];
  intentos = 0;
  bloqueado = false;
  elIntentos.textContent = '0';

  const mezcla = [...simbolos].sort(() => Math.random() - 0.5);
  mezcla.forEach((emoji) => {
    const c = document.createElement('div');
    c.className = 'carta';
    c.dataset.emoji = emoji;
    c.innerHTML = '<div class="cara atras">?</div><div class="cara frente">' + emoji + '</div>';
    c.addEventListener('click', () => elegir(c));
    tablero.appendChild(c);
  });
}

function elegir(carta) {
  if (bloqueado || carta.classList.contains('volteada')) return;
  carta.classList.add('volteada');
  abiertas.push(carta);

  if (abiertas.length < 2) return;

  intentos++;
  elIntentos.textContent = String(intentos);
  const [a, b] = abiertas;

  if (a.dataset.emoji === b.dataset.emoji) {
    abiertas = [];
  } else {
    bloqueado = true;
    setTimeout(() => {
      a.classList.remove('volteada');
      b.classList.remove('volteada');
      abiertas = [];
      bloqueado = false;
    }, 700);
  }
}

document.getElementById('reiniciar').addEventListener('click', armarTablero);
armarTablero();`
    }
  },

  {
    id: 197,
    stage: 20,
    title: 'Onboarding en 3 pasos',
    hook: 'Las primeras 3 pantallas de una app deciden si el usuario se enamora o la cierra. Haz que cada paso entre con coreografía.',
    concept: [
      'En un <b>onboarding</b>, el mismo contenedor se actualiza con los datos del paso actual, pero cada cambio dispara una micro-entrada con <code>gsap.fromTo()</code>.',
      'Si la dirección es adelante (<code>+1</code>) o atrás (<code>-1</code>), deslizar el texto desde ese lado da una brújula espacial intuitiva.'
    ],
    analogy: 'Es pasar las páginas de un libro ilustrado donde los dibujos saltan hacia arriba cada vez que cambias de hoja.',
    observe: [
      'Pulsa "Siguiente": la tarjeta cambia del paso 1 al 2 y al 3, pero de forma seca y sin vida.',
      'Agrega <code>gsap.fromTo()</code> sobre <code>.ilustracion</code> y el bloque de texto.'
    ],
    mission: 'Usa <code>gsap.fromTo()</code> dentro de <code>mostrarPaso(dir)</code> para animar el rebote de <code>.ilustracion</code> y el deslizamiento de <code>.titulo</code> y <code>.desc</code> según la dirección.',
    steps: [
      'Dentro de <code>mostrarPaso(dir)</code>, anima <code>gsap.fromTo(\'.ilustracion\', { scale: 0.4, rotation: -15 * dir, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: \'back.out(1.8)\' });</code>.',
      'Anima también <code>[\'.titulo\', \'.desc\']</code> desde <code>{ x: 28 * dir, opacity: 0 }</code> hacia <code>{ x: 0, opacity: 1, stagger: 0.06, duration: 0.4 }</code>.',
      'Navega adelante y atrás entre las 3 pantallas.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.fromTo\\s*\\(', hint: 'Usa gsap.fromTo() dentro de mostrarPaso() para animar cada transición' },
      { in: 'js', re: '\\.ilustracion', hint: 'Anima .ilustracion con entrada elástica al cambiar de pantalla' }
    ],
    challenges: [
      'Cambia el color de fondo del círculo .ilustracion según el paso actual.',
      'Haz que el botón "Siguiente" diga "¡Empezar!" en la última pantalla.',
      'Permite hacer clic directamente en los 3 puntitos indicadores para saltar a ese paso.'
    ],
    goldenRule: 'Animar la dirección del desplazamiento (x: 28 * dir) le dice al cerebro si avanza o retrocede.',
    libs: ['gsap'],
    html: `<div class="onboard">
  <div class="ilustracion" id="illo">🎨</div>
  <h2 class="titulo" id="titulo">1. Diseña sin miedo</h2>
  <p class="desc" id="desc">Empieza con formas simples y colores vibrantes sobre lienzo oscuro.</p>
  <div class="puntos" id="puntos">
    <span class="punto activo"></span>
    <span class="punto"></span>
    <span class="punto"></span>
  </div>
  <div class="acciones">
    <button id="prev" disabled>← Atrás</button>
    <button id="next">Siguiente →</button>
  </div>
</div>`,
    css: `.onboard {
  width: 380px; padding: 30px; border-radius: 26px;
  display: grid; gap: 14px; place-items: center; text-align: center;
  background: linear-gradient(155deg, #1a2038, #111524);
  border: 1px solid #303b63; box-shadow: 0 24px 48px rgba(0,0,0,.45);
}
.ilustracion {
  width: 96px; height: 96px; border-radius: 28px; font-size: 46px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, #fbbf24, #f472b6);
  box-shadow: 0 0 32px rgba(251,191,36,.35);
}
.titulo { margin: 4px 0 0; font-size: 22px; }
.desc { margin: 0; min-height: 42px; font-size: 13px; color: #94a3b8; line-height: 1.5; }
.puntos { display: flex; gap: 8px; margin: 4px 0; }
.punto { width: 8px; height: 8px; border-radius: 999px; background: #334155; transition: all .25s; }
.punto.activo { width: 24px; background: #fbbf24; }
.acciones { display: flex; gap: 10px; width: 100%; margin-top: 6px; }
button {
  flex: 1; padding: 11px; border: 0; border-radius: 12px; cursor: pointer;
  font-weight: 800; background: #fbbf24; color: #11131a;
}
button:disabled { opacity: .35; cursor: not-allowed; }
#prev { background: #232b47; color: #e8e8f0; }`,
    js: `const PASOS = [
  { icon: '🎨', titulo: '1. Diseña sin miedo', desc: 'Empieza con formas simples y colores vibrantes sobre lienzo oscuro.' },
  { icon: '⚡', titulo: '2. Dale ritmo real', desc: 'Ajusta aceleraciones, curvas y pausas para que todo se sienta vivo.' },
  { icon: '🚀', titulo: '3. Publica tu obra', desc: 'Comparte experiencias fluidas a 60 fps en cualquier dispositivo.' }
];

let paso = 0;
const illo = document.getElementById('illo');
const elTitulo = document.getElementById('titulo');
const elDesc = document.getElementById('desc');
const puntos = document.querySelectorAll('.punto');
const btnPrev = document.getElementById('prev');
const btnNext = document.getElementById('next');

function mostrarPaso(dir = 1) {
  const p = PASOS[paso];
  illo.textContent = p.icon;
  elTitulo.textContent = p.titulo;
  elDesc.textContent = p.desc;

  puntos.forEach((pt, i) => pt.classList.toggle('activo', i === paso));
  btnPrev.disabled = paso === 0;
  btnNext.disabled = paso === PASOS.length - 1;
}

btnPrev.addEventListener('click', () => { if (paso > 0) { paso--; mostrarPaso(-1); } });
btnNext.addEventListener('click', () => { if (paso < PASOS.length - 1) { paso++; mostrarPaso(1); } });`,
    solution: {
      js: `const PASOS = [
  { icon: '🎨', titulo: '1. Diseña sin miedo', desc: 'Empieza con formas simples y colores vibrantes sobre lienzo oscuro.' },
  { icon: '⚡', titulo: '2. Dale ritmo real', desc: 'Ajusta aceleraciones, curvas y pausas para que todo se sienta vivo.' },
  { icon: '🚀', titulo: '3. Publica tu obra', desc: 'Comparte experiencias fluidas a 60 fps en cualquier dispositivo.' }
];

let paso = 0;
const illo = document.getElementById('illo');
const elTitulo = document.getElementById('titulo');
const elDesc = document.getElementById('desc');
const puntos = document.querySelectorAll('.punto');
const btnPrev = document.getElementById('prev');
const btnNext = document.getElementById('next');

function mostrarPaso(dir = 1) {
  const p = PASOS[paso];
  illo.textContent = p.icon;
  elTitulo.textContent = p.titulo;
  elDesc.textContent = p.desc;

  puntos.forEach((pt, i) => pt.classList.toggle('activo', i === paso));
  btnPrev.disabled = paso === 0;
  btnNext.disabled = paso === PASOS.length - 1;

  gsap.fromTo('.ilustracion',
    { scale: 0.4, rotation: -16 * dir, opacity: 0 },
    { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.8)' }
  );
  gsap.fromTo(['.titulo', '.desc'],
    { x: 26 * dir, opacity: 0 },
    { x: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: 'power3.out' }
  );
}

btnPrev.addEventListener('click', () => { if (paso > 0) { paso--; mostrarPaso(-1); } });
btnNext.addEventListener('click', () => { if (paso < PASOS.length - 1) { paso++; mostrarPaso(1); } });`
    }
  },

  {
    id: 198,
    stage: 20,
    title: 'Laboratorio de partículas Canvas',
    hook: 'Cientos de chispas rebotando con gravedad real y estela luminosa… controladas por tus propios botones.',
    concept: [
      'En <b>Canvas 2D</b>, pintar un velo semitransparente (<code>rgba(17, 19, 26, 0.22)</code>) en lugar de borrar el cuadro entero deja una estela de cometa detrás de cada chispa.',
      'Cada partícula es un objeto simple con posición (<code>x, y</code>), velocidad (<code>vx, vy</code>) y vida (<code>alpha</code>) afectado por la gravedad en cada frame.'
    ],
    analogy: 'Es tu propio laboratorio de fuegos artificiales en pantalla: tú decides la gravedad y el color de la pólvora.',
    observe: [
      'El lienzo negro y los controles de Gravedad y Color están listos, pero hacer clic o pulsar "Lanzar" aún no crea partículas.',
      'Conecta el contexto 2D y el bucle físico.'
    ],
    mission: 'Obtén el contexto con <code>getContext(\'2d\')</code>, crea chispas al hacer clic o pulsar <code>#lanzar</code>, aplícales la gravedad en <code>requestAnimationFrame</code> y dibújalas con <code>ctx.arc()</code>.',
    steps: [
      'Inicializa <code>const ctx = canvas.getContext(\'2d\');</code> y el array <code>const particulas = [];</code>.',
      'Crea <code>explotar(x, y, cantidad)</code> que agregue objetos <code>{ x, y, vx, vy, r, vida, color }</code>.',
      'En <code>animar()</code>, limpia con estela, actualiza posición y <code>vy += gravedad</code>, rebota en el piso, dibuja con <code>ctx.arc()</code> y llama a <code>requestAnimationFrame(animar)</code>.'
    ],
    checks: [
      { in: 'js', re: 'getContext\\s*\\([\'"]2d[\'"]\\)', hint: 'Obtén el contexto 2D del canvas con canvas.getContext("2d")' },
      { in: 'js', re: 'ctx\\.arc\\s*\\(', hint: 'Dibuja cada partícula circular usando ctx.arc()' },
      { in: 'js', re: 'requestAnimationFrame\\s*\\(', hint: 'Actualiza la simulación en bucle con requestAnimationFrame' }
    ],
    challenges: [
      'Haz que mover el mouse mientras mantienes el clic genere un chorro continuo de chispas.',
      'Prueba gravedad negativa (slider desde -0.3) para simular burbujas flotando hacia arriba.',
      'Agrega un botón de limpiar o cambiar el tamaño de las chispas.'
    ],
    goldenRule: 'Objetos pequeños { x, y, vx, vy } + Canvas 2D + requestAnimationFrame = miles de partículas a 60 fps.',
    libs: [],
    html: `<div class="lab">
  <canvas id="canvas" width="480" height="300"></canvas>
  <div class="barra">
    <label>Gravedad: <strong id="gravTxt">0.20</strong>
      <input id="gravedad" type="range" min="-0.2" max="0.6" step="0.05" value="0.2">
    </label>
    <div class="colores" id="colores">
      <button class="c-btn activo" data-color="#fbbf24" style="background:#fbbf24"></button>
      <button class="c-btn" data-color="#38bdf8" style="background:#38bdf8"></button>
      <button class="c-btn" data-color="#f472b6" style="background:#f472b6"></button>
    </div>
    <button id="lanzar">💥 Lanzar</button>
  </div>
</div>`,
    css: `.lab { width: 480px; display: grid; gap: 12px; }
canvas {
  display: block; border-radius: 20px; background: #0d101a;
  border: 1px solid #2b3559; cursor: crosshair;
}
.barra {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  padding: 10px 14px; border-radius: 16px; background: #151a2c; border: 1px solid #2b3559;
  font-size: 12px;
}
.barra label { display: flex; align-items: center; gap: 8px; }
#gravTxt { color: #fbbf24; min-width: 34px; }
.colores { display: flex; gap: 6px; }
.c-btn {
  width: 20px; height: 20px; border-radius: 50%; border: 2px solid transparent; cursor: pointer;
}
.c-btn.activo { border-color: #fff; transform: scale(1.15); }
#lanzar {
  padding: 8px 14px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 800; background: #fbbf24; color: #11131a;
}`,
    js: `const canvas = document.getElementById('canvas');
const slGrav = document.getElementById('gravedad');
const gravTxt = document.getElementById('gravTxt');
let colorActual = '#fbbf24';

slGrav.addEventListener('input', () => {
  gravTxt.textContent = Number(slGrav.value).toFixed(2);
});

document.getElementById('colores').addEventListener('click', (e) => {
  const b = e.target.closest('.c-btn');
  if (!b) return;
  document.querySelector('.c-btn.activo').classList.remove('activo');
  b.classList.add('activo');
  colorActual = b.dataset.color;
});

// Inicia Canvas 2D y la simulación de partículas con física aquí`,
    solution: {
      js: `const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const slGrav = document.getElementById('gravedad');
const gravTxt = document.getElementById('gravTxt');
let colorActual = '#fbbf24';
const particulas = [];

slGrav.addEventListener('input', () => {
  gravTxt.textContent = Number(slGrav.value).toFixed(2);
});

document.getElementById('colores').addEventListener('click', (e) => {
  const b = e.target.closest('.c-btn');
  if (!b) return;
  document.querySelector('.c-btn.activo').classList.remove('activo');
  b.classList.add('activo');
  colorActual = b.dataset.color;
});

function explotar(x, y, n = 36) {
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 1.5 + Math.random() * 5;
    particulas.push({
      x, y,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel - 2,
      r: 2 + Math.random() * 3.5,
      vida: 1,
      color: colorActual
    });
  }
}

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  explotar(e.clientX - r.left, e.clientY - r.top);
});

document.getElementById('lanzar').addEventListener('click', () => {
  explotar(canvas.width / 2, canvas.height * 0.45, 48);
});

function animar() {
  const grav = Number(slGrav.value);
  ctx.fillStyle = 'rgba(13, 16, 26, 0.22)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = particulas.length - 1; i >= 0; i--) {
    const p = particulas[i];
    p.vy += grav;
    p.x += p.vx;
    p.y += p.vy;
    if (p.y > canvas.height - p.r) {
      p.y = canvas.height - p.r;
      p.vy *= -0.7;
    }
    p.vida -= 0.012;
    if (p.vida <= 0) { particulas.splice(i, 1); continue; }

    ctx.globalAlpha = p.vida;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animar);
}

explotar(canvas.width / 2, canvas.height * 0.45, 40);
animar();`
    }
  },

  {
    id: 199,
    stage: 20,
    title: 'Portafolio con tema y entrada GSAP',
    hook: 'Tu carta de presentación en internet: entra como una película dirigida con GSAP y cambia de día a noche en un clic.',
    concept: [
      'Cuando defines colores con variables CSS (<code>--bg</code>, <code>--card</code>, <code>--texto</code>), alternar una sola clase <code>.tema-claro</code> en <code>document.body</code> transforma toda la web suavemente.',
      'Mientras tanto, una <code>gsap.timeline()</code> ordena la entrada: primero la barra superior, luego el bloque hero y al final las tarjetas con <code>stagger</code>.'
    ],
    analogy: 'Es como encender las luces de un escenario por secciones: primero el letrero, después el protagonista y al último los reflectores.',
    observe: [
      'El portafolio está armado y limpio, pero aparece todo de golpe y el botón de sol/luna aún no cambia el tema.',
      'Coreografía la entrada con GSAP y conecta el cambio de tema.'
    ],
    mission: 'Crea una <code>gsap.timeline()</code> para animar <code>.topbar</code>, <code>.hero > *</code> y <code>.proy-card</code> con <code>stagger</code>, y alterna <code>tema-claro</code> en <code>document.body</code> desde <code>#temaBtn</code>.',
    steps: [
      'Crea <code>const tl = gsap.timeline({ defaults: { ease: \'power3.out\', duration: 0.6 } });</code>.',
      'Encadena <code>tl.from(\'.topbar\', { y: -20, opacity: 0 }).from(\'.hero > *\', { y: 24, opacity: 0, stagger: 0.08 }, \'-=0.3\').from(\'.proy-card\', { y: 24, opacity: 0, stagger: 0.1 }, \'-=0.3\');</code>.',
      'En <code>#temaBtn</code>, llama a <code>document.body.classList.toggle(\'tema-claro\')</code> y actualiza el icono.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.timeline\\s*\\(', hint: 'Crea una línea de tiempo con gsap.timeline()' },
      { in: 'js', re: 'stagger\\s*:', hint: 'Usa stagger para escalonar la aparición del hero y las tarjetas' },
      { in: 'js', re: 'classList\\.toggle\\s*\\([\'"]tema-claro[\'"]\\)', hint: 'Alterna la clase tema-claro en document.body al hacer clic en #temaBtn' }
    ],
    challenges: [
      'Conecta un botón de Replay para volver a ejecutar tl.restart().',
      'Agrega un pequeño hover 3D con CSS a cada .proy-card.',
      'Personaliza el nombre y los 3 proyectos con tus propias ideas.'
    ],
    goldenRule: 'Variables CSS para el tema + GSAP Timeline para la entrada = portafolio listo para producción.',
    libs: ['gsap'],
    html: `<div class="portafolio">
  <header class="topbar">
    <span class="logo">✦ ALEX.DEV</span>
    <button id="temaBtn" aria-label="Cambiar tema">🌙</button>
  </header>
  <section class="hero">
    <span class="etiqueta">CREATIVE DEVELOPER</span>
    <h1>Creo interfaces que se sienten vivas</h1>
    <p>Animación web, micro-interacciones y código limpio a 60 fps.</p>
  </section>
  <section class="proyectos">
    <article class="proy-card"><strong>01</strong><span>Orbita UI</span></article>
    <article class="proy-card"><strong>02</strong><span>Pulse Audio</span></article>
    <article class="proy-card"><strong>03</strong><span>Nova Card</span></article>
  </section>
</div>`,
    css: `:root {
  --bg: #11131a; --card: #181e33; --borde: #2d375c; --texto: #f1f5f9; --suave: #94a3b8;
}
body.tema-claro {
  --bg: #f1f5f9; --card: #ffffff; --borde: #cbd5e1; --texto: #0f172a; --suave: #475569;
}
body { background: var(--bg); color: var(--texto); transition: background .35s, color .35s; }
.portafolio { width: 470px; display: grid; gap: 20px; padding: 18px; }
.topbar { display: flex; justify-content: space-between; align-items: center; }
.logo { font-weight: 900; font-size: 13px; letter-spacing: .12em; color: #fbbf24; }
#temaBtn {
  width: 38px; height: 38px; border-radius: 50%; border: 1px solid var(--borde);
  background: var(--card); cursor: pointer; font-size: 16px;
}
.hero { display: grid; gap: 8px; }
.etiqueta { font-size: 11px; font-weight: 800; letter-spacing: .16em; color: #38bdf8; }
.hero h1 { margin: 0; font-size: 28px; line-height: 1.15; }
.hero p { margin: 0; font-size: 13px; color: var(--suave); }
.proyectos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.proy-card {
  padding: 16px; border-radius: 16px; display: grid; gap: 8px;
  background: var(--card); border: 1px solid var(--borde);
  transition: background .35s, border-color .35s, transform .2s;
}
.proy-card:hover { transform: translateY(-4px); }
.proy-card strong { font-size: 12px; color: #fbbf24; }
.proy-card span { font-size: 14px; font-weight: 800; }`,
    js: `const temaBtn = document.getElementById('temaBtn');

temaBtn.addEventListener('click', () => {
  // Alterna la clase tema-claro en document.body
});`,
    solution: {
      js: `const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.6 } });

tl.from('.topbar', { y: -20, opacity: 0 })
  .from('.hero > *', { y: 24, opacity: 0, stagger: 0.08 }, '-=0.3')
  .from('.proy-card', { y: 24, opacity: 0, stagger: 0.1 }, '-=0.3');

const temaBtn = document.getElementById('temaBtn');
temaBtn.addEventListener('click', () => {
  const claro = document.body.classList.toggle('tema-claro');
  temaBtn.textContent = claro ? '☀️' : '🌙';
});`
    }
  },

  {
    id: 200,
    stage: 20,
    title: 'JEFE: Experiencia interactiva final',
    hook: 'Nivel 200 de 200. Partículas en Canvas, SplitText, Timeline y ScrollTrigger juntos en la obra maestra final.',
    concept: [
      'Has recorrido 20 etapas completas. Ahora unes cuatro mundos en una sola experiencia: un cielo estelar animado en <b>Canvas</b>, un titular de apertura con <b>SplitText</b>, un acto central fijado con <b>ScrollTrigger</b> (<code>pin: true</code> + <code>scrub</code>) y un trofeo final.',
      'Cuando completes este jefe final habrás dominado todo el entrenamiento de Lab Animaciones.'
    ],
    analogy: 'Es tu gran estreno en cine IMAX: el fondo respira con estrellas reales mientras tu scroll dirige cada acto de la historia.',
    observe: [
      'El campo de estrellas en Canvas ya brilla vivo detrás de toda la experiencia y el trofeo final espera abajo.',
      'Solo falta despertar el titular con <code>SplitText</code> y fijar el acto central con <code>pin: true</code> y <code>scrub: 1</code>.'
    ],
    mission: 'Divide <code>.hero-titulo</code> con <code>SplitText</code> (animando <code>split.chars</code>) y agrega <code>pin: true</code> y <code>scrub: 1</code> al <code>scrollTrigger</code> de la timeline <code>historia</code>.',
    steps: [
      'Crea <code>const split = SplitText.create(\'.hero-titulo\', { type: \'chars\' });</code> y anima <code>split.chars</code> con <code>stagger: 0.04</code>.',
      'En <code>historia</code>, agrega <code>pin: true</code> y <code>scrub: 1</code> dentro de <code>scrollTrigger</code>.',
      'Desliza de arriba a abajo por toda la experiencia y celebra tu nivel 200.'
    ],
    checks: [
      { in: 'js', re: '(SplitText\\.create|new\\s+SplitText)\\s*\\(', hint: 'Anima .hero-titulo usando SplitText.create() o new SplitText()' },
      { in: 'js', re: 'pin\\s*:\\s*true', hint: 'Fija .acto-historia en pantalla con pin: true' },
      { in: 'js', re: 'scrub\\s*:\\s*(true|\\d*\\.?\\d+)', hint: 'Sincroniza la timeline con el scroll usando scrub: 1' }
    ],
    challenges: [
      'Cambia la cantidad o velocidad de las estrellas en el Canvas de fondo.',
      'Agrega un paso extra a la timeline historia que cambie el tamaño o brillo del núcleo.',
      'Envuelve las animaciones fuertes dentro de gsap.matchMedia() para máxima accesibilidad.'
    ],
    goldenRule: 'Dominar la animación web es saber unir HTML, CSS, Canvas y GSAP al servicio de una historia.',
    libs: ['gsap', 'ScrollTrigger', 'SplitText'],
    html: `<canvas id="estrellas"></canvas>

<section class="hero">
  <span class="kicker">LAB ANIMACIONES · 200 / 200</span>
  <h1 class="hero-titulo">MAESTRÍA TOTAL</h1>
  <p class="lead">Baja para vivir la experiencia completa</p>
  <div class="flecha">↓</div>
</section>

<section class="acto-historia">
  <div class="nucleo">🌟</div>
  <h2 class="frase f1">De tu primera etiqueta HTML...</h2>
  <h2 class="frase f2">...a crear experiencias inolvidables.</h2>
</section>

<section class="cierre">
  <div class="trofeo">👑</div>
  <h2>¡NIVEL 200 COMPLETADO!</h2>
  <p>Ya perteneces al 0.1% que domina la animación web de principio a fin.</p>
</section>`,
    css: `body { display: block; overflow-x: hidden; }
#estrellas { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
section { position: relative; z-index: 1; padding: 28px; text-align: center; }
.hero {
  height: 440px; display: grid; place-items: center; align-content: center; gap: 12px;
}
.kicker {
  font-size: 11px; font-weight: 900; letter-spacing: .2em;
  color: #fbbf24; background: #fbbf2422; padding: 6px 14px; border-radius: 999px;
}
.hero-titulo { margin: 0; font-size: 40px; font-weight: 900; letter-spacing: .04em; }
.lead { margin: 0; color: #94a3b8; font-size: 14px; }
.flecha { font-size: 26px; color: #38bdf8; }
.acto-historia {
  height: 460px; display: grid; place-items: center; align-content: center; gap: 18px;
  background: radial-gradient(circle, rgba(24,35,68,.75), rgba(15,18,29,.85) 75%);
  border-block: 1px solid #2e3b66;
}
.nucleo {
  width: 110px; height: 110px; border-radius: 28px;
  display: grid; place-items: center; font-size: 48px;
  background: linear-gradient(135deg, #fbbf24, #c084fc);
  box-shadow: 0 0 42px rgba(251,191,36,.5);
}
.frase { margin: 0; font-size: 24px; }
.f2 { color: #fbbf24; opacity: 0; }
.cierre {
  height: 420px; display: grid; place-items: center; align-content: center; gap: 10px;
}
.trofeo { font-size: 68px; filter: drop-shadow(0 0 28px #fbbf2499); }
.cierre h2 { margin: 0; font-size: 26px; color: #fbbf24; }
.cierre p { margin: 0; color: #cbd5e1; max-width: 360px; font-size: 14px; }`,
    js: `gsap.registerPlugin(ScrollTrigger, SplitText);

// Fondo vivo de estrellas en Canvas
const canvas = document.getElementById('estrellas');
const ctx = canvas.getContext('2d');
function ajustar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
ajustar();
window.addEventListener('resize', ajustar);

const puntos = Array.from({ length: 55 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 0.8 + Math.random() * 1.8,
  v: 0.15 + Math.random() * 0.45
}));

function cielo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#e2e8f0';
  puntos.forEach((p) => {
    p.y -= p.v;
    if (p.y < -4) p.y = canvas.height + 4;
    ctx.globalAlpha = 0.25 + (p.r / 2.6) * 0.55;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(cielo);
}
cielo();

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

// 1. Divide .hero-titulo con SplitText y anima sus chars

// 2. Agrega pin: true y scrub: 1 al scrollTrigger de esta timeline
const historia = gsap.timeline({
  scrollTrigger: {
    trigger: '.acto-historia',
    start: 'top top',
    end: '+=650'
  }
});
historia
  .to('.nucleo', { rotation: 360, scale: 1.45, borderRadius: '50%' })
  .to('.f1', { opacity: 0, y: -16 }, '<')
  .to('.f2', { opacity: 1, y: -8 });

gsap.from('.trofeo', {
  scale: 0.3,
  rotation: -20,
  opacity: 0,
  duration: 0.9,
  ease: 'elastic.out(1, 0.5)',
  scrollTrigger: { trigger: '.cierre', start: 'top 75%' }
});`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger, SplitText);

const canvas = document.getElementById('estrellas');
const ctx = canvas.getContext('2d');
function ajustar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
ajustar();
window.addEventListener('resize', ajustar);

const puntos = Array.from({ length: 55 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 0.8 + Math.random() * 1.8,
  v: 0.15 + Math.random() * 0.45
}));

function cielo() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#e2e8f0';
  puntos.forEach((p) => {
    p.y -= p.v;
    if (p.y < -4) p.y = canvas.height + 4;
    ctx.globalAlpha = 0.25 + (p.r / 2.6) * 0.55;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(cielo);
}
cielo();

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

const split = SplitText.create('.hero-titulo', { type: 'chars' });
gsap.from(split.chars, {
  y: 44,
  opacity: 0,
  duration: 0.65,
  stagger: 0.04,
  ease: 'back.out(1.8)'
});

const historia = gsap.timeline({
  scrollTrigger: {
    trigger: '.acto-historia',
    start: 'top top',
    end: '+=650',
    scrub: 1,
    pin: true
  }
});
historia
  .to('.nucleo', { rotation: 360, scale: 1.45, borderRadius: '50%' })
  .to('.f1', { opacity: 0, y: -16 }, '<')
  .to('.f2', { opacity: 1, y: -8 });

gsap.from('.trofeo', {
  scale: 0.3,
  rotation: -20,
  opacity: 0,
  duration: 0.9,
  ease: 'elastic.out(1, 0.5)',
  scrollTrigger: { trigger: '.cierre', start: 'top 75%' }
});`
    }
  }
]);
