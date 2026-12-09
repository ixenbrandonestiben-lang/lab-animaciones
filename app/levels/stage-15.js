// Etapa 15 · Fábrica de Juegos (Juegos 2D en JS) — niveles 141-150
LAB.addLevels([
  {
    id: 141,
    stage: 15,
    title: 'Bucle de juego con deltaTime',
    hook: '¿Por qué un juego sin deltaTime corre al doble de velocidad en un monitor de 120 Hz?',
    concept: [
      '<code>requestAnimationFrame(loop)</code> llama a tu función en cada refresco de pantalla y le entrega el reloj actual en milisegundos (<code>ahora</code>).',
      'Si restas el cuadro anterior y divides entre <code>1000</code>, obtienes <b>deltaTime</b> (<code>dt</code>): los segundos reales que pasaron. Multiplicar <code>velocidad * dt</code> hace que tu nave recorra los mismos píxeles por segundo en cualquier monitor.'
    ],
    analogy: 'Es como medir un viaje en kilómetros por hora en lugar de pasos por segundo: aunque alguien dé pasos más rápidos, ambos llegan igual.',
    observe: [
      'Mira las dos naves en la pista: la azul de arriba usa <code>dt</code> y avanza a 200 píxeles por segundo exactos.',
      'La roja de abajo suma píxeles fijos por cuadro, por eso su velocidad depende de los Hz de tu pantalla.'
    ],
    mission: 'Calcula <code>const dt = Math.min((ahora - ultimo) / 1000, 0.05)</code> dentro de <code>loop(ahora)</code> y mueve la nave roja usando <code>naveRoja.vel * dt</code>.',
    steps: [
      'Al inicio de <code>loop(ahora)</code>, escribe <code>const dt = Math.min((ahora - ultimo) / 1000, 0.05);</code>.',
      'Cambia la línea de la nave roja a <code>naveRoja.x += naveRoja.vel * dt;</code> para que iguale a la azul.'
    ],
    checks: [
      { in: 'js', re: '(const|let)\\s+dt\\s*=', hint: 'Calcula const dt = Math.min((ahora - ultimo) / 1000, 0.05) al inicio de loop(ahora)' },
      { in: 'js', re: 'naveRoja\\.vel\\s*\\*\\s*dt', hint: 'Multiplica naveRoja.vel * dt para mover la nave roja a velocidad constante' }
    ],
    challenges: [
      'Sube <code>naveRoja.vel</code> a <code>320</code> para que rebase a la azul como un cohete.',
      'Muestra los FPS en pantalla calculando <code>Math.round(1 / dt)</code>.'
    ],
    goldenRule: 'Multiplica siempre velocidad * deltaTime para que tu juego corra igual en 60 Hz y 144 Hz.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>⚡ Motor 2D</span>
    <span class="fps">dt: -- ms</span>
  </div>
  <canvas id="juego" width="520" height="280"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 13px;
  font-weight: 700;
}
.fps {
  color: #38bdf8;
}
canvas {
  background: radial-gradient(circle at 50% 40%, #1a1f33, #0b0e17);
  border: 1px solid #2c354f;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const fpsText = document.querySelector('.fps');

const naveAzul = { x: 40, y: 80, vel: 200, color: '#38bdf8' };
const naveRoja = { x: 40, y: 185, vel: 200, color: '#ef4444' };

let ultimo = performance.now();

function dibujarNave(n, etiqueta) {
  ctx.save();
  ctx.shadowBlur = 18;
  ctx.shadowColor = n.color;
  ctx.fillStyle = n.color;
  ctx.beginPath();
  ctx.moveTo(n.x + 34, n.y + 14);
  ctx.lineTo(n.x, n.y);
  ctx.lineTo(n.x + 8, n.y + 14);
  ctx.lineTo(n.x, n.y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '12px system-ui';
  ctx.fillText(etiqueta, n.x, n.y - 8);
  ctx.restore();
}

function loop(ahora) {
  // TU TURNO: calcula el tiempo transcurrido en segundos
  const deltaSeg = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;

  naveAzul.x += naveAzul.vel * deltaSeg;
  // TU TURNO: multiplica la velocidad de la nave roja por ese tiempo
  naveRoja.x += 2.2;

  if (naveAzul.x > canvas.width) naveAzul.x = -40;
  if (naveRoja.x > canvas.width) naveRoja.x = -40;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Líneas de pista
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.lineTo(canvas.width, 140);
  ctx.stroke();
  ctx.setLineDash([]);

  dibujarNave(naveAzul, 'Con deltaTime (200 px/s)');
  dibujarNave(naveRoja, 'Sin deltaTime');
  fpsText.textContent = 'dt: ' + Math.round(deltaSeg * 1000) + ' ms';

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const fpsText = document.querySelector('.fps');

const naveAzul = { x: 40, y: 80, vel: 200, color: '#38bdf8' };
const naveRoja = { x: 40, y: 185, vel: 200, color: '#ef4444' };

let ultimo = performance.now();

function dibujarNave(n, etiqueta) {
  ctx.save();
  ctx.shadowBlur = 18;
  ctx.shadowColor = n.color;
  ctx.fillStyle = n.color;
  ctx.beginPath();
  ctx.moveTo(n.x + 34, n.y + 14);
  ctx.lineTo(n.x, n.y);
  ctx.lineTo(n.x + 8, n.y + 14);
  ctx.lineTo(n.x, n.y + 28);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '12px system-ui';
  ctx.fillText(etiqueta, n.x, n.y - 8);
  ctx.restore();
}

function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;

  naveAzul.x += naveAzul.vel * dt;
  naveRoja.x += naveRoja.vel * dt;

  if (naveAzul.x > canvas.width) naveAzul.x = -40;
  if (naveRoja.x > canvas.width) naveRoja.x = -40;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.lineTo(canvas.width, 140);
  ctx.stroke();
  ctx.setLineDash([]);

  dibujarNave(naveAzul, 'Con deltaTime (200 px/s)');
  dibujarNave(naveRoja, 'Con deltaTime (200 px/s)');
  fpsText.textContent = 'dt: ' + Math.round(dt * 1000) + ' ms';

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);`
    }
  },

  {
    id: 142,
    stage: 15,
    title: 'Movimiento fluido con teclas mantenidas',
    hook: '¿Por qué mover un personaje directo en keydown se siente trabado como escribir aaaaaaaa?',
    concept: [
      'Si mueves la nave dentro de <code>keydown</code>, el teclado espera un instante antes de repetir la tecla y no acepta dos teclas a la vez.',
      'El secreto de todo juego 2D es guardar qué teclas están apretadas en un objeto <code>const teclas = {}</code> (<code>true</code> en <code>keydown</code>, <code>false</code> en <code>keyup</code>) y leerlas 60 veces por segundo en el bucle.'
    ],
    analogy: 'Es como un tablero de interruptores: keydown enciende el foco de esa tecla, keyup lo apaga, y el motor mira qué focos están encendidos.',
    observe: [
      'Haz clic en el lienzo y presiona las flechas o WASD: los indicadores del HUD esperan tus teclas.',
      'El dron neón flota en el centro, pero todavía no responde porque falta conectar <code>teclas</code>.'
    ],
    mission: 'Escucha <code>keydown</code> y <code>keyup</code> para guardar <code>teclas[e.key]</code> y mueve el dron leyendo <code>teclas[...]</code> en <code>actualizar(dt)</code>.',
    steps: [
      'En <code>window.addEventListener(\'keydown\', ...)</code> guarda <code>teclas[e.key] = true;</code>.',
      'En <code>window.addEventListener(\'keyup\', ...)</code> guarda <code>teclas[e.key] = false;</code>.',
      'En <code>actualizar(dt)</code>, mueve <code>dron.x</code> y <code>dron.y</code> cuando <code>teclas[\'ArrowRight\']</code>, <code>teclas[\'ArrowLeft\']</code>, <code>teclas[\'ArrowUp\']</code> o <code>teclas[\'ArrowDown\']</code> sean verdaderas.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]keydown[\'"`]', hint: 'Escucha keydown para poner teclas[e.key] = true' },
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]keyup[\'"`]', hint: 'Escucha keyup para poner teclas[e.key] = false' },
      { in: 'js', re: 'teclas\\s*\\[', hint: 'Comprueba teclas[...] dentro de actualizar(dt) para mover el dron' }
    ],
    challenges: [
      'Añade soporte para <code>W A S D</code> además de las flechas.',
      'Inclina un poco el dron hacia el lado al que vuela usando <code>ctx.rotate(...)</code>.'
    ],
    goldenRule: 'Los eventos solo anotan qué tecla está abajo; el bucle del juego es quien mueve al personaje.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>🎮 Haz clic en la arena y usa Flechas / WASD</span>
    <span class="pos">x: 260, y: 150</span>
  </div>
  <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 12px;
  font-weight: 700;
}
.pos {
  color: #2dd4bf;
}
canvas {
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}
canvas:focus {
  border-color: #ef4444;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const posEl = document.querySelector('.pos');

const teclas = {};
const dron = { x: 260, y: 150, radio: 18, vel: 240 };

// TU TURNO: escucha cuando se presiona y suelta cada tecla para actualizar el objeto

function actualizar(dt) {
  // TU TURNO: mueve el dron en las 4 direcciones según las teclas activas

  dron.x = Math.max(24, Math.min(canvas.width - 24, dron.x));
  dron.y = Math.max(24, Math.min(canvas.height - 24, dron.y));
}

function dibujar(tiempo) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cuadrícula táctica
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  const pulso = Math.sin(tiempo / 180) * 3;
  ctx.save();
  ctx.shadowBlur = 22;
  ctx.shadowColor = '#ef4444';
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(dron.x, dron.y + pulso, dron.radio, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(dron.x, dron.y + pulso, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  posEl.textContent = 'x: ' + Math.round(dron.x) + ', y: ' + Math.round(dron.y);
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar(ahora);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const posEl = document.querySelector('.pos');

const teclas = {};
const dron = { x: 260, y: 150, radio: 18, vel: 240 };

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});

window.addEventListener('keyup', (e) => {
  teclas[e.key] = false;
});

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a'] || teclas['A']) dron.x -= dron.vel * dt;
  if (teclas['ArrowRight'] || teclas['d'] || teclas['D']) dron.x += dron.vel * dt;
  if (teclas['ArrowUp'] || teclas['w'] || teclas['W']) dron.y -= dron.vel * dt;
  if (teclas['ArrowDown'] || teclas['s'] || teclas['S']) dron.y += dron.vel * dt;

  dron.x = Math.max(24, Math.min(canvas.width - 24, dron.x));
  dron.y = Math.max(24, Math.min(canvas.height - 24, dron.y));
}

function dibujar(tiempo) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  for (let x = 0; x < canvas.width; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += 40) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }

  const pulso = Math.sin(tiempo / 180) * 3;
  ctx.save();
  ctx.shadowBlur = 22;
  ctx.shadowColor = '#ef4444';
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(dron.x, dron.y + pulso, dron.radio, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(dron.x, dron.y + pulso, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  posEl.textContent = 'x: ' + Math.round(dron.x) + ', y: ' + Math.round(dron.y);
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar(ahora);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 143,
    stage: 15,
    title: 'Detectar choques reales: colisiones AABB',
    hook: '¿Cómo sabe tu juego si dos cajas acaban de chocarse en el espacio?',
    concept: [
      'El método clásico de videojuegos 2D se llama <b>AABB</b> (cajas alineadas a los ejes).',
      'Dos rectángulos <code>a</code> y <code>b</code> se tocan solo si se cruzan en los dos ejes: <code>a.x &lt; b.x + b.w && a.x + a.w &gt; b.x</code> y lo mismo para <code>y</code> y <code>h</code>.'
    ],
    analogy: 'Imagina dos hojas sobre una mesa: se enciman si el borde izquierdo de una está antes del derecho de la otra (en ancho y en alto).',
    observe: [
      'Mueve tu bloque cian con las flechas o espera a que la gema dorada pase encima.',
      'Por ahora se atraviesan como fantasmas y el marcador de gemas sigue en 0.'
    ],
    mission: 'Completa la función <code>hayChoque(a, b)</code> devolviendo la comparación AABB de sus cuatro lados.',
    steps: [
      'Abre <code>function hayChoque(a, b)</code> y reemplaza <code>return false;</code>.',
      'Escribe: <code>return a.x &lt; b.x + b.w && a.x + a.w &gt; b.x && a.y &lt; b.y + b.h && a.y + a.h &gt; b.y;</code>.'
    ],
    checks: [
      { in: 'js', re: 'a\\.x\\s*<\\s*b\\.x\\s*\\+\\s*b\\.w', hint: 'Verifica en X: a.x < b.x + b.w && a.x + a.w > b.x' },
      { in: 'js', re: 'a\\.y\\s*<\\s*b\\.y\\s*\\+\\s*b\\.h', hint: 'Verifica en Y: a.y < b.y + b.h && a.y + a.h > b.y' }
    ],
    challenges: [
      'Haz que la gema sea más pequeña (<code>w: 18, h: 18</code>) para aumentar la dificultad.',
      'Haz que el jugador crezca 2 píxeles cada vez que recoge una gema.'
    ],
    goldenRule: 'Dos cajas chocan si y solo si se cruzan horizontalmente Y verticalmente al mismo tiempo.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>💎 Atrapa el núcleo dorado (Flechas / WASD)</span>
    <span class="puntos">Gemas: 0</span>
  </div>
  <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 12px;
  font-weight: 700;
}
.puntos {
  color: #fbbf24;
}
canvas {
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const puntosEl = document.querySelector('.puntos');

const teclas = {};
const jugador = { x: 240, y: 130, w: 38, h: 38 };
const gema = { x: 80, y: 135, w: 28, h: 28, vx: 150, vy: 110 };
let puntos = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  // TU TURNO: devuelve true si las cajas a y b se superponen (AABB)
  return false;
}

function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;

  const vel = 240;
  if (teclas['ArrowLeft'] || teclas['a']) jugador.x -= vel * dt;
  if (teclas['ArrowRight'] || teclas['d']) jugador.x += vel * dt;
  if (teclas['ArrowUp'] || teclas['w']) jugador.y -= vel * dt;
  if (teclas['ArrowDown'] || teclas['s']) jugador.y += vel * dt;
  jugador.x = Math.max(0, Math.min(canvas.width - jugador.w, jugador.x));
  jugador.y = Math.max(0, Math.min(canvas.height - jugador.h, jugador.y));

  gema.x += gema.vx * dt;
  gema.y += gema.vy * dt;
  if (gema.x < 0 || gema.x + gema.w > canvas.width) gema.vx *= -1;
  if (gema.y < 0 || gema.y + gema.h > canvas.height) gema.vy *= -1;

  if (hayChoque(jugador, gema)) {
    puntos++;
    puntosEl.textContent = 'Gemas: ' + puntos;
    gema.x = Math.random() * (canvas.width - gema.w);
    gema.y = Math.random() * (canvas.height - gema.h);
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.shadowBlur = 18;
  ctx.shadowColor = '#fbbf24';
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(gema.x, gema.y, gema.w, gema.h);

  ctx.shadowColor = '#38bdf8';
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(jugador.x, jugador.y, jugador.w, jugador.h);
  ctx.restore();

  requestAnimationFrame(loop);
}

let ultimo = performance.now();
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const puntosEl = document.querySelector('.puntos');

const teclas = {};
const jugador = { x: 240, y: 130, w: 38, h: 38 };
const gema = { x: 80, y: 135, w: 28, h: 28, vx: 150, vy: 110 };
let puntos = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;

  const vel = 240;
  if (teclas['ArrowLeft'] || teclas['a']) jugador.x -= vel * dt;
  if (teclas['ArrowRight'] || teclas['d']) jugador.x += vel * dt;
  if (teclas['ArrowUp'] || teclas['w']) jugador.y -= vel * dt;
  if (teclas['ArrowDown'] || teclas['s']) jugador.y += vel * dt;
  jugador.x = Math.max(0, Math.min(canvas.width - jugador.w, jugador.x));
  jugador.y = Math.max(0, Math.min(canvas.height - jugador.h, jugador.y));

  gema.x += gema.vx * dt;
  gema.y += gema.vy * dt;
  if (gema.x < 0 || gema.x + gema.w > canvas.width) gema.vx *= -1;
  if (gema.y < 0 || gema.y + gema.h > canvas.height) gema.vy *= -1;

  if (hayChoque(jugador, gema)) {
    puntos++;
    puntosEl.textContent = 'Gemas: ' + puntos;
    gema.x = Math.random() * (canvas.width - gema.w);
    gema.y = Math.random() * (canvas.height - gema.h);
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.shadowBlur = 18;
  ctx.shadowColor = '#fbbf24';
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(gema.x, gema.y, gema.w, gema.h);

  ctx.shadowColor = '#38bdf8';
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(jugador.x, jugador.y, jugador.w, jugador.h);
  ctx.restore();

  requestAnimationFrame(loop);
}

let ultimo = performance.now();
requestAnimationFrame(loop);`
    }
  },

  {
    id: 144,
    stage: 15,
    title: 'Salto con gravedad y detección de suelo',
    hook: '¿Cómo logras que un héroe salte con peso real y no salga volando por el techo?',
    concept: [
      'Para saltar como en Mario o Celeste necesitas una velocidad vertical (<code>vy</code>) y una fuerza constante que jala hacia abajo: la <b>gravedad</b> (<code>vy += gravedad * dt</code>).',
      'Al tocar el piso (<code>y + h &gt;= sueloY</code>), detienes la caída y enciendes <code>enSuelo = true</code> para permitir otro salto.'
    ],
    analogy: 'Lanzar una pelota hacia arriba es darle un empujón negativo; la gravedad se encarga sola de frenarla y regresarla al piso.',
    observe: [
      'Puedes caminar a izquierda y derecha sobre la plataforma neón.',
      'Pulsa Espacio o Flecha Arriba: el personaje todavía no salta porque no tiene gravedad ni suelo programados.'
    ],
    mission: 'Aplica <code>jugador.vy += gravedad * dt</code>, detecta el piso fijando <code>jugador.enSuelo = true</code> y salta solo cuando esté en el suelo.',
    steps: [
      'En <code>actualizar(dt)</code>, suma gravedad: <code>jugador.vy += gravedad * dt;</code> y mueve <code>jugador.y += jugador.vy * dt;</code>.',
      'Si <code>jugador.y + jugador.h &gt;= sueloY</code>, ajusta <code>jugador.y = sueloY - jugador.h; jugador.vy = 0; jugador.enSuelo = true;</code>.',
      'Al presionar salto: <code>if ((teclas[\' \'] || teclas[\'ArrowUp\']) && jugador.enSuelo) { jugador.vy = -520; jugador.enSuelo = false; }</code>.'
    ],
    checks: [
      { in: 'js', re: 'vy\\s*\\+=\\s*gravedad\\s*\\*\\s*dt', hint: 'Aplica gravedad en cada cuadro: jugador.vy += gravedad * dt' },
      { in: 'js', re: 'enSuelo\\s*=\\s*true', hint: 'Marca jugador.enSuelo = true cuando toque sueloY' },
      { in: 'js', re: 'enSuelo[\\s\\S]*vy\\s*=', hint: 'Impulsa jugador.vy = -520 solo cuando jugador.enSuelo sea true' }
    ],
    challenges: [
      'Sube la gravedad a <code>2000</code> para un salto más seco y rápido.',
      'Haz un "doble salto" llevando un contador de <code>saltosRestantes = 2</code>.'
    ],
    goldenRule: 'Salto realista = impulso negativo instantáneo + gravedad positiva continua + freno en el suelo.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>🦘 Usa ← → para moverte y Espacio / ↑ para saltar</span>
    <span class="estado">EN SUELO</span>
  </div>
  <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 12px;
  font-weight: 700;
}
.estado {
  color: #2dd4bf;
}
canvas {
  background: linear-gradient(180deg, #0b0e17 0%, #171c2e 100%);
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const estadoEl = document.querySelector('.estado');

const teclas = {};
const sueloY = 245;
const gravedad = 1400;
const jugador = { x: 80, y: sueloY - 40, w: 34, h: 40, vy: 0, enSuelo: true };

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) jugador.x -= 230 * dt;
  if (teclas['ArrowRight'] || teclas['d']) jugador.x += 230 * dt;
  jugador.x = Math.max(10, Math.min(canvas.width - jugador.w - 10, jugador.x));

  // TU TURNO: permite saltar si jugador.enSuelo, aplica gravedad * dt y detén en sueloY
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Plataforma del suelo
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, sueloY, canvas.width, canvas.height - sueloY);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(0, sueloY, canvas.width, 4);

  // Héroe
  ctx.save();
  ctx.shadowBlur = 16;
  ctx.shadowColor = '#38bdf8';
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(jugador.x, jugador.y, jugador.w, jugador.h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(jugador.x + 8, jugador.y + 10, 6, 6);
  ctx.fillRect(jugador.x + 20, jugador.y + 10, 6, 6);
  ctx.restore();

  estadoEl.textContent = jugador.enSuelo ? 'EN SUELO' : 'EN EL AIRE';
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const estadoEl = document.querySelector('.estado');

const teclas = {};
const sueloY = 245;
const gravedad = 1400;
const jugador = { x: 80, y: sueloY - 40, w: 34, h: 40, vy: 0, enSuelo: true };

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) jugador.x -= 230 * dt;
  if (teclas['ArrowRight'] || teclas['d']) jugador.x += 230 * dt;
  jugador.x = Math.max(10, Math.min(canvas.width - jugador.w - 10, jugador.x));

  if ((teclas[' '] || teclas['ArrowUp'] || teclas['w']) && jugador.enSuelo) {
    jugador.vy = -540;
    jugador.enSuelo = false;
  }

  jugador.vy += gravedad * dt;
  jugador.y += jugador.vy * dt;

  if (jugador.y + jugador.h >= sueloY) {
    jugador.y = sueloY - jugador.h;
    jugador.vy = 0;
    jugador.enSuelo = true;
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, sueloY, canvas.width, canvas.height - sueloY);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(0, sueloY, canvas.width, 4);

  ctx.save();
  ctx.shadowBlur = 16;
  ctx.shadowColor = '#38bdf8';
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(jugador.x, jugador.y, jugador.w, jugador.h);
  ctx.fillStyle = '#fff';
  ctx.fillRect(jugador.x + 8, jugador.y + 10, 6, 6);
  ctx.fillRect(jugador.x + 20, jugador.y + 10, 6, 6);
  ctx.restore();

  estadoEl.textContent = jugador.enSuelo ? 'EN SUELO' : 'EN EL AIRE';
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 145,
    stage: 15,
    title: 'Disparar proyectiles con barra espaciadora',
    hook: '¿Cómo lanzas decenas de láseres independientes sin que salgan pegados en una sola línea?',
    concept: [
      'Cada disparo es un objeto nuevo dentro de un arreglo: <code>balas.push({ x, y, vy: -520 })</code>.',
      'Para evitar disparar 60 balas por segundo, usamos un temporizador de enfriamiento llamado <b>cooldown</b> que baja con <code>dt</code> antes de permitir el siguiente disparo.'
    ],
    analogy: 'Es como recargar un lanzador de dardos: guardas cada dardo volando en una lista y esperas 0.18 segundos entre tiro y tiro.',
    observe: [
      'Mueve la nave de izquierda a derecha con las flechas o A/D.',
      'Presiona la barra espaciadora: todavía no salen láseres ni sube el contador de balas activas.'
    ],
    mission: 'Usa un <code>cooldown</code> para disparar con Espacio añadiendo proyectiles con <code>balas.push(...)</code> y muévelos hacia arriba en cada cuadro.',
    steps: [
      'Resta tiempo al reloj: <code>cooldown -= dt;</code>.',
      'Si <code>teclas[\' \'] && cooldown <= 0</code>, haz <code>balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 12, w: 4, h: 14 })</code> y reinicia <code>cooldown = 0.18;</code>.',
      'Recorre <code>balas</code> restando <code>540 * dt</code> a su <code>y</code> y elimina las que salgan por arriba.'
    ],
    checks: [
      { in: 'js', re: 'balas\\.push\\s*\\(', hint: 'Crea proyectiles en la lista usando balas.push({ ... })' },
      { in: 'js', re: 'cooldown', hint: 'Controla el ritmo de disparo con una variable cooldown' }
    ],
    challenges: [
      'Haz disparo doble empujando dos balas a la vez desde las dos alas de la nave.',
      'Reduce el <code>cooldown</code> a <code>0.07</code> para activar modo ametralladora.'
    ],
    goldenRule: 'Disparar = balas.push() con cooldown + mover todas las balas + borrar las que salen de pantalla.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>🚀 Mueve con ← → y dispara con Espacio</span>
    <span class="activas">Balas en pantalla: 0</span>
  </div>
  <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 12px;
  font-weight: 700;
}
.activas {
  color: #38bdf8;
}
canvas {
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const activasEl = document.querySelector('.activas');

const teclas = {};
const nave = { x: 240, y: 245, w: 40, h: 30 };
const balas = [];
let tiempoRecarga = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  // TU TURNO: agrega disparos con barra espaciadora y control de cadencia
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Balas láser
  ctx.save();
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#2dd4bf';
  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));
  ctx.restore();

  // Nave del jugador
  ctx.save();
  ctx.shadowBlur = 16;
  ctx.shadowColor = '#38bdf8';
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(nave.x + nave.w / 2, nave.y);
  ctx.lineTo(nave.x + nave.w, nave.y + nave.h);
  ctx.lineTo(nave.x, nave.y + nave.h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  activasEl.textContent = 'Balas en pantalla: ' + balas.length;
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const activasEl = document.querySelector('.activas');

const teclas = {};
const nave = { x: 240, y: 245, w: 40, h: 30 };
const balas = [];
let cooldown = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 12, w: 4, h: 14 });
    cooldown = 0.18;
  }

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 540 * dt;
    if (balas[i].y < -20) balas.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#2dd4bf';
  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));
  ctx.restore();

  ctx.save();
  ctx.shadowBlur = 16;
  ctx.shadowColor = '#38bdf8';
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(nave.x + nave.w / 2, nave.y);
  ctx.lineTo(nave.x + nave.w, nave.y + nave.h);
  ctx.lineTo(nave.x, nave.y + nave.h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  activasEl.textContent = 'Balas en pantalla: ' + balas.length;
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 146,
    stage: 15,
    title: 'Oleadas de enemigos que persiguen o bajan',
    hook: '¿Cómo haces que aparezcan naves enemigas sin parar desde lo alto del espacio?',
    concept: [
      'Un generador de oleadas (<b>Spawner</b>) usa un temporizador <code>spawnTimer</code> que resta <code>dt</code> cada cuadro.',
      'Cuando llega a <code>0</code>, creas un enemigo nuevo arriba de la pantalla con <code>enemigos.push(...)</code> y reinicias el reloj.'
    ],
    analogy: 'Es como una fábrica en la cima de la pantalla: cada segundo suelta un nuevo invasor con posición aleatoria.',
    observe: [
      'Tu nave ya se mueve y dispara láseres hacia arriba.',
      'Hay un único invasor rojo quieto en el centro, pero todavía no caen oleadas nuevas.'
    ],
    mission: 'Usa <code>spawnTimer</code> para crear invasores con <code>enemigos.push(...)</code>, haz que bajen cada cuadro y destrúyelos al chocar con tus balas.',
    steps: [
      'Resta <code>spawnTimer -= dt;</code>. Cuando <code>spawnTimer <= 0</code>, haz <code>enemigos.push({ x: Math.random() * 480, y: -30, w: 30, h: 28, vy: 115 })</code> y reinicia <code>spawnTimer = 0.85;</code>.',
      'Mueve cada enemigo hacia abajo sumando <code>e.vy * dt</code> a <code>e.y</code>.',
      'Si una bala toca un enemigo usando <code>hayChoque(b, e)</code>, elimina ambos y suma puntos.'
    ],
    checks: [
      { in: 'js', re: 'enemigos\\.push\\s*\\(', hint: 'Agrega enemigos nuevos con enemigos.push({ ... })' },
      { in: 'js', re: 'spawnTimer', hint: 'Usa una variable spawnTimer para controlar cada cuánto nace un enemigo' }
    ],
    challenges: [
      'Haz que los enemigos persigan levemente tu posición X usando <code>e.x += Math.sign(nave.x - e.x) * 45 * dt;</code>.',
      'Reduce <code>spawnTimer</code> poco a poco conforme suben tus puntos.'
    ],
    goldenRule: 'Un spawner solo necesita un arreglo, un temporizador regresivo y eliminar lo que sale de pantalla.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>👾 Destruye la oleada (← → y Espacio)</span>
    <span class="puntos">Bajas: 0</span>
  </div>
  <canvas id="juego" width="520" height="310" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 12px;
  font-weight: 700;
}
.puntos {
  color: #ef4444;
}
canvas {
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const puntosEl = document.querySelector('.puntos');

const teclas = {};
const nave = { x: 240, y: 260, w: 38, h: 28 };
const balas = [];
const enemigos = [{ x: 245, y: 70, w: 30, h: 28, vy: 0 }];
let cooldown = 0;
let bajas = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 10, w: 4, h: 14 });
    cooldown = 0.18;
  }

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 540 * dt;
    if (balas[i].y < -20) balas.splice(i, 1);
  }

  // TU TURNO: genera oleadas periódicas de invasores que bajen y choquen con las balas
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));

  ctx.save();
  ctx.shadowBlur = 14;
  ctx.shadowColor = '#ef4444';
  ctx.fillStyle = '#ef4444';
  enemigos.forEach((e) => ctx.fillRect(e.x, e.y, e.w, e.h));
  ctx.restore();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(nave.x + nave.w / 2, nave.y);
  ctx.lineTo(nave.x + nave.w, nave.y + nave.h);
  ctx.lineTo(nave.x, nave.y + nave.h);
  ctx.closePath();
  ctx.fill();

  puntosEl.textContent = 'Bajas: ' + bajas;
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const puntosEl = document.querySelector('.puntos');

const teclas = {};
const nave = { x: 240, y: 260, w: 38, h: 28 };
const balas = [];
const enemigos = [];
let cooldown = 0;
let spawnTimer = 0.4;
let bajas = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 10, w: 4, h: 14 });
    cooldown = 0.18;
  }

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    enemigos.push({
      x: Math.random() * (canvas.width - 32),
      y: -30,
      w: 30,
      h: 28,
      vy: 110 + Math.random() * 60
    });
    spawnTimer = 0.8;
  }

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 540 * dt;
    if (balas[i].y < -20) balas.splice(i, 1);
  }

  for (let i = enemigos.length - 1; i >= 0; i--) {
    const e = enemigos[i];
    e.y += e.vy * dt;
    if (e.y > canvas.height + 30) {
      enemigos.splice(i, 1);
      continue;
    }
    for (let j = balas.length - 1; j >= 0; j--) {
      if (hayChoque(balas[j], e)) {
        balas.splice(j, 1);
        enemigos.splice(i, 1);
        bajas++;
        break;
      }
    }
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));

  ctx.save();
  ctx.shadowBlur = 14;
  ctx.shadowColor = '#ef4444';
  ctx.fillStyle = '#ef4444';
  enemigos.forEach((e) => ctx.fillRect(e.x, e.y, e.w, e.h));
  ctx.restore();

  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(nave.x + nave.w / 2, nave.y);
  ctx.lineTo(nave.x + nave.w, nave.y + nave.h);
  ctx.lineTo(nave.x, nave.y + nave.h);
  ctx.closePath();
  ctx.fill();

  puntosEl.textContent = 'Bajas: ' + bajas;
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 147,
    stage: 15,
    title: 'Golpe con sacudida de cámara y corazones',
    hook: '¿Por qué en los juegos de acción sientes el golpe en el estómago cuando te tocan?',
    concept: [
      'El truco estrella se llama <b>Screen Shake</b>: guardas el lienzo con <code>ctx.save()</code>, lo mueves unos píxeles al azar con <code>ctx.translate(...)</code> mientras <code>shake &gt; 0</code> y luego restauras con <code>ctx.restore()</code>.',
      'Al mismo tiempo restas 1 a <code>vidas</code> y das un breve escudo de invulnerabilidad para que un solo choque no borre los 3 corazones de golpe.'
    ],
    analogy: 'Es como golpear una cámara de cine por medio segundo: todo el mundo tiembla sin mover a los actores de sus coordenadas reales.',
    observe: [
      'Mueve la nave o espera a que caigan los meteoros rojos sobre ella.',
      'Aunque chocan, los 3 corazones ❤️❤️❤️ nunca bajan y la pantalla ni se inmuta.'
    ],
    mission: 'Al chocar con un meteoro, resta <code>vidas--</code>, activa <code>shake = 16</code> y sacude la cámara usando <code>ctx.translate(...)</code> dentro de <code>dibujar()</code>.',
    steps: [
      'Cuando <code>hayChoque(nave, m)</code> y <code>invul &lt;= 0</code>, escribe <code>vidas--; invul = 1; shake = 16;</code>.',
      'En <code>dibujar()</code>, antes de pintar, haz <code>ctx.save();</code> y si <code>shake &gt; 0.3</code>, aplica <code>ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);</code>.',
      'Al final de <code>dibujar()</code>, llama a <code>ctx.restore();</code> y reduce <code>shake *= 0.88;</code>.'
    ],
    checks: [
      { in: 'js', re: 'vidas\\s*(--|-=\\s*1)', hint: 'Resta una vida al chocar con un meteoro (vidas--)' },
      { in: 'js', re: 'shake\\s*=\\s*[1-9]', hint: 'Activa la intensidad del temblor asignando shake = 16 al recibir daño' },
      { in: 'js', re: 'ctx\\.translate\\s*\\(', hint: 'Sacude la vista llamando a ctx.translate(...) cuando shake > 0' }
    ],
    challenges: [
      'Pinta un destello rojo transparente sobre todo el canvas mientras <code>invul &gt; 0.7</code>.',
      'Haz que la nave parpadee mientras es invulnerable usando <code>Math.floor(invul * 15) % 2</code>.'
    ],
    goldenRule: 'Screen Shake = ctx.save(), ctx.translate(azar * shake), dibujar mundo, ctx.restore() y apagar shake poco a poco.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span class="vidas">❤️❤️❤️</span>
    <span>☄️ Esquiva (o prueba recibir un golpe)</span>
  </div>
  <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 13px;
  font-weight: 700;
}
canvas {
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const vidasEl = document.querySelector('.vidas');

const teclas = {};
const nave = { x: 240, y: 245, w: 36, h: 30 };
const meteoros = [];
let vidas = 3;
let invul = 0;
let shake = 0;
let spawn = 0.2;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 260 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 260 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  if (invul > 0) invul -= dt;
  shake *= 0.88;

  spawn -= dt;
  if (spawn <= 0) {
    meteoros.push({ x: Math.random() * (canvas.width - 28), y: -30, w: 28, h: 28, vy: 170 });
    spawn = 0.55;
  }

  for (let i = meteoros.length - 1; i >= 0; i--) {
    const m = meteoros[i];
    m.y += m.vy * dt;
    if (hayChoque(nave, m) && invul <= 0 && vidas > 0) {
      meteoros.splice(i, 1);
      // TU TURNO: resta vidas, da invulnerabilidad y enciende shake
      continue;
    }
    if (m.y > canvas.height + 30) meteoros.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // TU TURNO: aplica la sacudida de cámara antes de pintar el mundo y restaura al final
  ctx.fillStyle = '#ef4444';
  meteoros.forEach((m) => ctx.fillRect(m.x, m.y, m.w, m.h));

  ctx.fillStyle = invul > 0 ? '#fbbf24' : '#38bdf8';
  ctx.fillRect(nave.x, nave.y, nave.w, nave.h);

  vidasEl.textContent = vidas > 0 ? '❤️'.repeat(vidas) : '💀 Sin vidas';
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const vidasEl = document.querySelector('.vidas');

const teclas = {};
const nave = { x: 240, y: 245, w: 36, h: 30 };
const meteoros = [];
let vidas = 3;
let invul = 0;
let shake = 0;
let spawn = 0.2;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 260 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 260 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  if (invul > 0) invul -= dt;
  shake *= 0.88;

  spawn -= dt;
  if (spawn <= 0) {
    meteoros.push({ x: Math.random() * (canvas.width - 28), y: -30, w: 28, h: 28, vy: 170 });
    spawn = 0.55;
  }

  for (let i = meteoros.length - 1; i >= 0; i--) {
    const m = meteoros[i];
    m.y += m.vy * dt;
    if (hayChoque(nave, m) && invul <= 0 && vidas > 0) {
      meteoros.splice(i, 1);
      vidas--;
      invul = 1.0;
      shake = 16;
      continue;
    }
    if (m.y > canvas.height + 30) meteoros.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (shake > 0.4) {
    ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  }

  ctx.fillStyle = '#ef4444';
  meteoros.forEach((m) => ctx.fillRect(m.x, m.y, m.w, m.h));

  ctx.fillStyle = invul > 0 ? '#fbbf24' : '#38bdf8';
  ctx.fillRect(nave.x, nave.y, nave.w, nave.h);

  ctx.restore();

  vidasEl.textContent = vidas > 0 ? '❤️'.repeat(vidas) : '💀 Sin vidas';
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 148,
    stage: 15,
    title: 'Explosión de chispas cuando un disparo acierta',
    hook: '¿Por qué un enemigo que desaparece sin chispas parece un error visual en lugar de una victoria?',
    concept: [
      'Cada vez que una bala acierta, creamos de 15 a 20 <b>partículas</b> en ese punto con velocidad aleatoria hacia todas direcciones.',
      'Cada chispa nace con <code>vida: 1</code> y se desvanece suavemente bajando <code>ctx.globalAlpha = p.vida</code> hasta morir.'
    ],
    analogy: 'Es como romper una piñata luminosa: al chocar salen pedazos volando en círculo que se apagan poco a poco.',
    observe: [
      'Mueve la nave y dispara contra los drones blancos que patrullan arriba.',
      'Cuando aciertas el dron desaparece seco, sin fuegos artificiales.'
    ],
    mission: 'Completa <code>crearExplosion(x, y, color)</code> usando <code>particulas.push(...)</code> y dibújalas desvaneciéndose con <code>ctx.globalAlpha</code>.',
    steps: [
      'En <code>crearExplosion(x, y, color)</code>, haz un bucle de 18 vueltas que empuje partículas a <code>particulas.push({ x, y, vx, vy, vida: 1, color })</code>.',
      'En <code>actualizar(dt)</code>, mueve cada chispa y réstale <code>p.vida -= dt * 2.2</code> (elimínala si llega a 0).',
      'En <code>dibujar()</code>, aplica <code>ctx.globalAlpha = Math.max(0, p.vida)</code> antes de pintar cada chispa y vuelve a <code>1</code> al terminar.'
    ],
    checks: [
      { in: 'js', re: 'particulas\\.push\\s*\\(', hint: 'Agrega las chispas al arreglo con particulas.push({ ... })' },
      { in: 'js', re: 'globalAlpha', hint: 'Usa ctx.globalAlpha = p.vida para desvanecer las chispas poco a poco' }
    ],
    challenges: [
      'Aumenta a <code>35</code> chispas y agrega gravedad ligera (<code>p.vy += 260 * dt</code>) para que caigan como lluvia.',
      'Mezcla colores <code>#fbbf24</code> y <code>#ef4444</code> en cada explosión.'
    ],
    goldenRule: 'Para explosiones con jugo, lanza chispas en ángulo aleatorio y apágalas con globalAlpha.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span>💥 Dispara a los drones con Espacio</span>
    <span class="pts">Puntos: 0</span>
  </div>
  <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 12px;
  font-weight: 700;
}
.pts {
  color: #fbbf24;
}
canvas {
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const ptsEl = document.querySelector('.pts');

const teclas = {};
const nave = { x: 240, y: 252, w: 36, h: 28 };
const balas = [];
const particulas = [];
const dianas = [
  { x: 90, y: 60, w: 34, h: 26, vx: 120 },
  { x: 260, y: 105, w: 34, h: 26, vx: -150 },
  { x: 390, y: 55, w: 34, h: 26, vx: 135 }
];
let cooldown = 0;
let puntos = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function crearExplosion(x, y, color) {
  // TU TURNO: empuja 18 chispas a particulas con ángulo y velocidad aleatorios
}

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 10, w: 4, h: 14 });
    cooldown = 0.2;
  }

  dianas.forEach((d) => {
    d.x += d.vx * dt;
    if (d.x < 10 || d.x + d.w > canvas.width - 10) d.vx *= -1;
  });

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 540 * dt;
    if (balas[i].y < -20) { balas.splice(i, 1); continue; }
    for (let j = 0; j < dianas.length; j++) {
      const d = dianas[j];
      if (hayChoque(balas[i], d)) {
        crearExplosion(d.x + d.w / 2, d.y + d.h / 2, '#fbbf24');
        balas.splice(i, 1);
        d.x = Math.random() * (canvas.width - 60) + 15;
        puntos += 100;
        ptsEl.textContent = 'Puntos: ' + puntos;
        break;
      }
    }
  }

  for (let i = particulas.length - 1; i >= 0; i--) {
    const p = particulas[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vida -= dt * 2.2;
    if (p.vida <= 0) particulas.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));

  ctx.fillStyle = '#f8fafc';
  dianas.forEach((d) => ctx.fillRect(d.x, d.y, d.w, d.h));

  // TU TURNO: pinta cada chispa desvaneciendo su transparencia según su vida restante

  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(nave.x, nave.y, nave.w, nave.h);
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const ptsEl = document.querySelector('.pts');

const teclas = {};
const nave = { x: 240, y: 252, w: 36, h: 28 };
const balas = [];
const particulas = [];
const dianas = [
  { x: 90, y: 60, w: 34, h: 26, vx: 120 },
  { x: 260, y: 105, w: 34, h: 26, vx: -150 },
  { x: 390, y: 55, w: 34, h: 26, vx: 135 }
];
let cooldown = 0;
let puntos = 0;

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function crearExplosion(x, y, color) {
  for (let i = 0; i < 18; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 80 + Math.random() * 180;
    particulas.push({
      x,
      y,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      vida: 1,
      color
    });
  }
}

function actualizar(dt) {
  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 10, w: 4, h: 14 });
    cooldown = 0.2;
  }

  dianas.forEach((d) => {
    d.x += d.vx * dt;
    if (d.x < 10 || d.x + d.w > canvas.width - 10) d.vx *= -1;
  });

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 540 * dt;
    if (balas[i].y < -20) { balas.splice(i, 1); continue; }
    for (let j = 0; j < dianas.length; j++) {
      const d = dianas[j];
      if (hayChoque(balas[i], d)) {
        crearExplosion(d.x + d.w / 2, d.y + d.h / 2, '#fbbf24');
        balas.splice(i, 1);
        d.x = Math.random() * (canvas.width - 60) + 15;
        puntos += 100;
        ptsEl.textContent = 'Puntos: ' + puntos;
        break;
      }
    }
  }

  for (let i = particulas.length - 1; i >= 0; i--) {
    const p = particulas[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vida -= dt * 2.2;
    if (p.vida <= 0) particulas.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));

  ctx.fillStyle = '#f8fafc';
  dianas.forEach((d) => ctx.fillRect(d.x, d.y, d.w, d.h));

  particulas.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.vida);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 2, p.y - 2, 5, 5);
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(nave.x, nave.y, nave.w, nave.h);
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 149,
    stage: 15,
    title: 'Pantallas de Game Over y Reintentar sin recargar',
    hook: '¿Por qué los juegos profesionales nunca recargan la página al perder?',
    concept: [
      'Un juego bien construido usa estados: <code>estado = "jugando"</code> o <code>estado = "gameover"</code>.',
      'Al perder todas las vidas muestras la pantalla final, y al pulsar <b>Reintentar</b> una función <code>reiniciarJuego()</code> limpia arreglos, devuelve las vidas a 3 y oculta el cartel en un milisegundo.'
    ],
    analogy: 'Es como volver a acomodar las fichas en el tablero después de una partida, en vez de tirar la mesa entera.',
    observe: [
      'Caen meteoros rojos veloces; quédate quieto para perder tus 2 vidas o esquívalos para sumar puntos.',
      'Cuando llegas a 0 vidas, el juego sigue en negativo y nunca aparece el botón Reintentar.'
    ],
    mission: 'Cambia <code>estado = "gameover"</code> cuando <code>vidas <= 0</code> para mostrar la pantalla final y conecta <code>reiniciarJuego()</code> al botón Reintentar.',
    steps: [
      'Cuando <code>vidas <= 0</code>, cambia <code>estado = \'gameover\';</code> y muestra el cartel con <code>overlay.classList.add(\'visible\');</code>.',
      'Crea <code>function reiniciarJuego()</code> que restaure <code>vidas = 2</code>, <code>puntos = 0</code>, limpie <code>meteoros.length = 0</code>, quite <code>.visible</code> y ponga <code>estado = \'jugando\'</code>.',
      'Conecta el botón: <code>btnReintentar.addEventListener(\'click\', reiniciarJuego);</code>.'
    ],
    checks: [
      { in: 'js', re: 'estado\\s*=\\s*[\'"`]gameover[\'"`]', hint: 'Cambia estado = "gameover" cuando vidas llegue a 0' },
      { in: 'js', re: 'function\\s+reiniciarJuego|const\\s+reiniciarJuego', hint: 'Define la función reiniciarJuego() para resetear variables y limpiar enemigos' },
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]click[\'"`][\\s\\S]*reiniciarJuego', hint: 'Conecta btnReintentar con addEventListener("click", reiniciarJuego)' }
    ],
    challenges: [
      'Guarda un récord máximo (<code>mejorPuntaje</code>) y muéstralo en la pantalla de Game Over.',
      'Permite reiniciar también presionando la tecla <code>R</code> cuando estés en Game Over.'
    ],
    goldenRule: 'Reiniciar sin recargar es solo resetear tus variables, vaciar los arreglos y volver al estado jugando.',
    libs: [],
    html: `<div class="marco">
  <div class="hud">
    <span class="vidas">❤️❤️</span>
    <span class="pts">Tiempo: 0</span>
  </div>
  <div class="escenario">
    <canvas id="juego" width="520" height="300" tabindex="0"></canvas>
    <div class="overlay">
      <h2>💀 GAME OVER</h2>
      <p class="resumen">Sobreviviste 0 puntos</p>
      <button class="btn-reintentar">🔄 Reintentar</button>
    </div>
  </div>
</div>`,
    css: `.marco {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 13px;
  font-weight: 700;
}
.escenario {
  position: relative;
}
canvas {
  display: block;
  background: #0b0e17;
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}
.overlay {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: rgba(9, 11, 18, 0.84);
  backdrop-filter: blur(5px);
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 10px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.overlay.visible {
  opacity: 1;
  pointer-events: auto;
}
.overlay h2 {
  margin: 0;
  color: #ef4444;
  font-size: 28px;
}
.overlay p {
  margin: 0 0 6px;
  color: #cbd5e1;
  font-size: 14px;
}
.btn-reintentar {
  padding: 11px 22px;
  border: 0;
  border-radius: 12px;
  background: #ef4444;
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const vidasEl = document.querySelector('.vidas');
const ptsEl = document.querySelector('.pts');
const overlay = document.querySelector('.overlay');
const resumen = document.querySelector('.resumen');
const btnReintentar = document.querySelector('.btn-reintentar');

const teclas = {};
const nave = { x: 242, y: 248, w: 36, h: 28 };
const meteoros = [];
let vidas = 2;
let puntos = 0;
let spawn = 0.2;
let estado = 'jugando';

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

// TU TURNO: crea reiniciarJuego() y conéctala al clic de btnReintentar

function actualizar(dt) {
  if (estado !== 'jugando') return;

  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 270 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 270 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  puntos += dt * 10;
  spawn -= dt;
  if (spawn <= 0) {
    meteoros.push({ x: Math.random() * (canvas.width - 30), y: -30, w: 30, h: 30, vy: 210 });
    spawn = 0.42;
  }

  for (let i = meteoros.length - 1; i >= 0; i--) {
    const m = meteoros[i];
    m.y += m.vy * dt;
    if (hayChoque(nave, m)) {
      meteoros.splice(i, 1);
      vidas--;
      // TU TURNO: si te quedas sin vidas, pasa al estado final y muestra el cartel
      continue;
    }
    if (m.y > canvas.height + 30) meteoros.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ef4444';
  meteoros.forEach((m) => ctx.fillRect(m.x, m.y, m.w, m.h));
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(nave.x, nave.y, nave.w, nave.h);

  vidasEl.textContent = vidas > 0 ? '❤️'.repeat(vidas) : '💀 0';
  ptsEl.textContent = 'Puntos: ' + Math.floor(puntos);
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const vidasEl = document.querySelector('.vidas');
const ptsEl = document.querySelector('.pts');
const overlay = document.querySelector('.overlay');
const resumen = document.querySelector('.resumen');
const btnReintentar = document.querySelector('.btn-reintentar');

const teclas = {};
const nave = { x: 242, y: 248, w: 36, h: 28 };
const meteoros = [];
let vidas = 2;
let puntos = 0;
let spawn = 0.2;
let estado = 'jugando';

window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function reiniciarJuego() {
  vidas = 2;
  puntos = 0;
  meteoros.length = 0;
  nave.x = 242;
  estado = 'jugando';
  overlay.classList.remove('visible');
}

btnReintentar.addEventListener('click', reiniciarJuego);

function actualizar(dt) {
  if (estado !== 'jugando') return;

  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 270 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 270 * dt;
  nave.x = Math.max(10, Math.min(canvas.width - nave.w - 10, nave.x));

  puntos += dt * 10;
  spawn -= dt;
  if (spawn <= 0) {
    meteoros.push({ x: Math.random() * (canvas.width - 30), y: -30, w: 30, h: 30, vy: 210 });
    spawn = 0.42;
  }

  for (let i = meteoros.length - 1; i >= 0; i--) {
    const m = meteoros[i];
    m.y += m.vy * dt;
    if (hayChoque(nave, m)) {
      meteoros.splice(i, 1);
      vidas--;
      if (vidas <= 0) {
        estado = 'gameover';
        resumen.textContent = 'Sobreviviste ' + Math.floor(puntos) + ' puntos';
        overlay.classList.add('visible');
      }
      continue;
    }
    if (m.y > canvas.height + 30) meteoros.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ef4444';
  meteoros.forEach((m) => ctx.fillRect(m.x, m.y, m.w, m.h));
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(nave.x, nave.y, nave.w, nave.h);

  vidasEl.textContent = vidas > 0 ? '❤️'.repeat(vidas) : '💀 0';
  ptsEl.textContent = 'Puntos: ' + Math.floor(puntos);
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  },

  {
    id: 150,
    stage: 15,
    title: 'JEFE: Mini-juego espacial completo',
    hook: '¡Jefe final de etapa! ¿Listo para terminar tu propio arcade espacial jugable desde cero?',
    concept: [
      'Aquí se juntan las 9 piezas de la Fábrica de Juegos: <code>deltaTime</code>, teclas mantenidas, disparos, oleadas enemigas, colisiones AABB, partículas, sacudida de cámara y pantalla de Game Over.',
      'El motor de estrellas, el movimiento de tu nave, los disparos y las oleadas ya rugen en pantalla; solo falta conectar los impactos para que el juego sea 100% real.'
    ],
    analogy: 'Es como ensamblar el último chip de una máquina arcade: cuando conectes los choques y explosiones, cobra vida completa.',
    observe: [
      'Haz clic en el lienzo, vuela con WASD o Flechas y dispara láseres con Espacio.',
      'Por ahora los disparos atraviesan a los invasores y los invasores tampoco dañan tu nave.'
    ],
    mission: 'Conecta los choques con <code>hayChoque(...)</code>: destruye enemigos lanzando <code>crearExplosion(...)</code>, resta vidas con sacudida al chocar contigo y activa <code>estado = "gameover"</code> al llegar a 0 vidas.',
    steps: [
      'Cuando una bala choque con un enemigo usando <code>hayChoque(balas[j], e)</code>, borra ambos, suma <code>puntos += 100</code> y llama a <code>crearExplosion(e.x + 15, e.y + 15, \'#fbbf24\')</code>.',
      'Cuando un enemigo choque con <code>nave</code> usando <code>hayChoque(nave, e)</code> (y <code>invul <= 0</code>), resta <code>vidas--</code>, activa <code>shake = 16; invul = 1;</code> y si <code>vidas <= 0</code> cambia <code>estado = \'gameover\'</code> y muestra <code>overlay</code>.',
      'Asegúrate de conectar <code>reiniciarJuego()</code> al botón <code>"🔄 Jugar de nuevo"</code>.'
    ],
    checks: [
      { in: 'js', re: 'a\\.x\\s*<\\s*b\\.x\\s*\\+\\s*b\\.w', hint: 'Implementa hayChoque(a, b) con la fórmula AABB y úsala para detectar impactos' },
      { in: 'js', re: 'actualizar\\s*\\(dt\\)[\\s\\S]*crearExplosion\\s*\\(', hint: 'Llama a crearExplosion(...) dentro de actualizar(dt) cuando destruyas un enemigo' },
      { in: 'js', re: 'estado\\s*=\\s*[\'"`]gameover[\'"`]', hint: 'Cambia estado = "gameover" cuando vidas llegue a 0' }
    ],
    challenges: [
      'Acelera la oleada conforme crece el puntaje reduciendo el tiempo de spawn.',
      'Agrega un disparo triple cuando superes los <code>1000</code> puntos.'
    ],
    goldenRule: 'Un juego completo es un bucle limpio: leer entrada, actualizar física, resolver choques, pintar y manejar Game Over.',
    libs: [],
    html: `<div class="arcade">
  <div class="hud">
    <span class="vidas">❤️❤️❤️</span>
    <span class="controles">← → ↑ ↓ + Espacio</span>
    <span class="pts">Puntos: 0</span>
  </div>
  <div class="escenario">
    <canvas id="juego" width="520" height="320" tabindex="0"></canvas>
    <div class="overlay">
      <h2>💥 MISIÓN TERMINADA</h2>
      <p class="resumen">Puntaje final: 0</p>
      <button class="btn-reintentar">🔄 Jugar de nuevo</button>
    </div>
  </div>
</div>`,
    css: `.arcade {
  display: grid;
  gap: 8px;
}
.hud {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 14px;
  border-radius: 10px;
  background: #171b27;
  border: 1px solid #2b334a;
  font-size: 13px;
  font-weight: 700;
}
.controles {
  font-size: 11px;
  color: #94a3b8;
}
.pts {
  color: #fbbf24;
}
.escenario {
  position: relative;
}
canvas {
  display: block;
  background: radial-gradient(circle at 50% 30%, #14192c, #090b12);
  border: 1px solid #2c354f;
  border-radius: 16px;
  outline: none;
  max-width: 100%;
}
canvas:focus {
  border-color: #ef4444;
}
.overlay {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: rgba(9, 11, 18, 0.86);
  backdrop-filter: blur(5px);
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 10px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.overlay.visible {
  opacity: 1;
  pointer-events: auto;
}
.overlay h2 {
  margin: 0;
  color: #ef4444;
  font-size: 26px;
}
.overlay p {
  margin: 0 0 6px;
  color: #cbd5e1;
}
.btn-reintentar {
  padding: 11px 24px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #ef4444, #f97316);
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const vidasEl = document.querySelector('.vidas');
const ptsEl = document.querySelector('.pts');
const overlay = document.querySelector('.overlay');
const resumen = document.querySelector('.resumen');
const btnReintentar = document.querySelector('.btn-reintentar');

const teclas = {};
const estrellas = Array.from({ length: 45 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vel: 35 + Math.random() * 65
}));

const nave = { x: 242, y: 268, w: 36, h: 28 };
const balas = [];
const enemigos = [];
const particulas = [];
let vidas = 3;
let puntos = 0;
let cooldown = 0;
let spawnTimer = 0.5;
let invul = 0;
let shake = 0;
let estado = 'jugando';

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function crearExplosion(x, y, color) {
  for (let i = 0; i < 18; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 70 + Math.random() * 190;
    particulas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: 1, color });
  }
}

function reiniciarJuego() {
  vidas = 3;
  puntos = 0;
  invul = 0;
  shake = 0;
  balas.length = 0;
  enemigos.length = 0;
  particulas.length = 0;
  nave.x = 242;
  nave.y = 268;
  estado = 'jugando';
  overlay.classList.remove('visible');
}

btnReintentar.addEventListener('click', reiniciarJuego);

// TU TURNO: escribe la función hayChoque(a, b) para detectar colisiones AABB

function actualizar(dt) {
  estrellas.forEach((s) => {
    s.y += s.vel * dt;
    if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
  });

  if (estado !== 'jugando') return;

  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  if (teclas['ArrowUp'] || teclas['w']) nave.y -= 220 * dt;
  if (teclas['ArrowDown'] || teclas['s']) nave.y += 220 * dt;
  nave.x = Math.max(8, Math.min(canvas.width - nave.w - 8, nave.x));
  nave.y = Math.max(40, Math.min(canvas.height - nave.h - 8, nave.y));

  if (invul > 0) invul -= dt;
  shake *= 0.88;

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 12, w: 4, h: 14 });
    cooldown = 0.16;
  }

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    enemigos.push({
      x: Math.random() * (canvas.width - 30),
      y: -30,
      w: 30,
      h: 28,
      vy: 110 + Math.random() * 75
    });
    spawnTimer = 0.7;
  }

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 550 * dt;
    if (balas[i].y < -20) balas.splice(i, 1);
  }

  for (let i = enemigos.length - 1; i >= 0; i--) {
    const e = enemigos[i];
    e.y += e.vy * dt;
    if (e.y > canvas.height + 30) { enemigos.splice(i, 1); continue; }

    // TU TURNO: resuelve aquí los impactos bala-enemigo y enemigo-nave
  }

  for (let i = particulas.length - 1; i >= 0; i--) {
    const p = particulas[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vida -= dt * 2.2;
    if (p.vida <= 0) particulas.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (shake > 0.4) {
    ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  }

  ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
  estrellas.forEach((s) => ctx.fillRect(s.x, s.y, 2, 2));

  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));

  ctx.save();
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#ef4444';
  ctx.fillStyle = '#ef4444';
  enemigos.forEach((e) => ctx.fillRect(e.x, e.y, e.w, e.h));
  ctx.restore();

  particulas.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.vida);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  });
  ctx.globalAlpha = 1;

  if (invul <= 0 || Math.floor(invul * 16) % 2 === 0) {
    ctx.save();
    ctx.shadowBlur = 16;
    ctx.shadowColor = '#38bdf8';
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(nave.x + nave.w / 2, nave.y);
    ctx.lineTo(nave.x + nave.w, nave.y + nave.h);
    ctx.lineTo(nave.x, nave.y + nave.h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();

  vidasEl.textContent = vidas > 0 ? '❤️'.repeat(vidas) : '💀 0';
  ptsEl.textContent = 'Puntos: ' + puntos;
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`,
    solution: {
      js: `const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const vidasEl = document.querySelector('.vidas');
const ptsEl = document.querySelector('.pts');
const overlay = document.querySelector('.overlay');
const resumen = document.querySelector('.resumen');
const btnReintentar = document.querySelector('.btn-reintentar');

const teclas = {};
const estrellas = Array.from({ length: 45 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vel: 35 + Math.random() * 65
}));

const nave = { x: 242, y: 268, w: 36, h: 28 };
const balas = [];
const enemigos = [];
const particulas = [];
let vidas = 3;
let puntos = 0;
let cooldown = 0;
let spawnTimer = 0.5;
let invul = 0;
let shake = 0;
let estado = 'jugando';

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
  teclas[e.key] = true;
});
window.addEventListener('keyup', (e) => { teclas[e.key] = false; });

function hayChoque(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function crearExplosion(x, y, color) {
  for (let i = 0; i < 18; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 70 + Math.random() * 190;
    particulas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: 1, color });
  }
}

function reiniciarJuego() {
  vidas = 3;
  puntos = 0;
  invul = 0;
  shake = 0;
  balas.length = 0;
  enemigos.length = 0;
  particulas.length = 0;
  nave.x = 242;
  nave.y = 268;
  estado = 'jugando';
  overlay.classList.remove('visible');
}

btnReintentar.addEventListener('click', reiniciarJuego);

function actualizar(dt) {
  estrellas.forEach((s) => {
    s.y += s.vel * dt;
    if (s.y > canvas.height) { s.y = 0; s.x = Math.random() * canvas.width; }
  });

  if (estado !== 'jugando') return;

  if (teclas['ArrowLeft'] || teclas['a']) nave.x -= 280 * dt;
  if (teclas['ArrowRight'] || teclas['d']) nave.x += 280 * dt;
  if (teclas['ArrowUp'] || teclas['w']) nave.y -= 220 * dt;
  if (teclas['ArrowDown'] || teclas['s']) nave.y += 220 * dt;
  nave.x = Math.max(8, Math.min(canvas.width - nave.w - 8, nave.x));
  nave.y = Math.max(40, Math.min(canvas.height - nave.h - 8, nave.y));

  if (invul > 0) invul -= dt;
  shake *= 0.88;

  cooldown -= dt;
  if (teclas[' '] && cooldown <= 0) {
    balas.push({ x: nave.x + nave.w / 2 - 2, y: nave.y - 12, w: 4, h: 14 });
    cooldown = 0.16;
  }

  spawnTimer -= dt;
  if (spawnTimer <= 0) {
    enemigos.push({
      x: Math.random() * (canvas.width - 30),
      y: -30,
      w: 30,
      h: 28,
      vy: 110 + Math.random() * 75
    });
    spawnTimer = 0.7;
  }

  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].y -= 550 * dt;
    if (balas[i].y < -20) balas.splice(i, 1);
  }

  for (let i = enemigos.length - 1; i >= 0; i--) {
    const e = enemigos[i];
    e.y += e.vy * dt;
    if (e.y > canvas.height + 30) { enemigos.splice(i, 1); continue; }

    let destruido = false;
    for (let j = balas.length - 1; j >= 0; j--) {
      if (hayChoque(balas[j], e)) {
        crearExplosion(e.x + e.w / 2, e.y + e.h / 2, '#fbbf24');
        balas.splice(j, 1);
        enemigos.splice(i, 1);
        puntos += 100;
        destruido = true;
        break;
      }
    }
    if (destruido) continue;

    if (invul <= 0 && hayChoque(nave, e)) {
      crearExplosion(nave.x + nave.w / 2, nave.y + nave.h / 2, '#ef4444');
      enemigos.splice(i, 1);
      vidas--;
      invul = 1.0;
      shake = 16;
      if (vidas <= 0) {
        estado = 'gameover';
        resumen.textContent = 'Puntaje final: ' + puntos;
        overlay.classList.add('visible');
      }
    }
  }

  for (let i = particulas.length - 1; i >= 0; i--) {
    const p = particulas[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vida -= dt * 2.2;
    if (p.vida <= 0) particulas.splice(i, 1);
  }
}

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  if (shake > 0.4) {
    ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  }

  ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
  estrellas.forEach((s) => ctx.fillRect(s.x, s.y, 2, 2));

  ctx.fillStyle = '#2dd4bf';
  balas.forEach((b) => ctx.fillRect(b.x, b.y, b.w, b.h));

  ctx.save();
  ctx.shadowBlur = 12;
  ctx.shadowColor = '#ef4444';
  ctx.fillStyle = '#ef4444';
  enemigos.forEach((e) => ctx.fillRect(e.x, e.y, e.w, e.h));
  ctx.restore();

  particulas.forEach((p) => {
    ctx.globalAlpha = Math.max(0, p.vida);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
  });
  ctx.globalAlpha = 1;

  if (invul <= 0 || Math.floor(invul * 16) % 2 === 0) {
    ctx.save();
    ctx.shadowBlur = 16;
    ctx.shadowColor = '#38bdf8';
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(nave.x + nave.w / 2, nave.y);
    ctx.lineTo(nave.x + nave.w, nave.y + nave.h);
    ctx.lineTo(nave.x, nave.y + nave.h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();

  vidasEl.textContent = vidas > 0 ? '❤️'.repeat(vidas) : '💀 0';
  ptsEl.textContent = 'Puntos: ' + puntos;
}

let ultimo = performance.now();
function loop(ahora) {
  const dt = Math.min((ahora - ultimo) / 1000, 0.05);
  ultimo = ahora;
  actualizar(dt);
  dibujar();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);`
    }
  }
]);
