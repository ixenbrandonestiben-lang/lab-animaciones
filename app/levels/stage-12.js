// Etapa 12 · Física Real (JS puro) — niveles 111-120
LAB.addLevels([
  {
    id: 111,
    stage: 12,
    title: 'Linterna mágica: mousemove + --x/--y',
    hook: '¿Puedes iluminar un cuarto oscuro solo moviendo el mouse?',
    concept: [
      'Cada vez que mueves el cursor, el evento <code>mousemove</code> te entrega sus coordenadas exactas: <code>e.clientX</code> y <code>e.clientY</code>.',
      'Si pasas esos dos números a las variables CSS <code>--x</code> y <code>--y</code>, un <code>radial-gradient</code> en CSS perseguirá tu cursor como una linterna real.'
    ],
    analogy: 'Es una linterna apuntando a la pared: tu mano es el mouse y el círculo de luz son las variables --x y --y.',
    observe: [
      'Mira la escena oscura: hay un foco naranja quieto en el centro.',
      'Mueve el mouse alrededor: la luz todavía no te sigue porque falta escuchar <code>mousemove</code>.'
    ],
    mission: 'Escucha <code>mousemove</code> en <code>window</code> y actualiza <code>--x</code> y <code>--y</code> en <code>luz</code> usando <code>style.setProperty</code>.',
    steps: [
      'Agrega <code>window.addEventListener(\'mousemove\', (e) => { ... })</code>.',
      'Dentro, escribe <code>luz.style.setProperty(\'--x\', e.clientX + \'px\')</code>.',
      'Haz lo mismo con <code>--y</code> usando <code>e.clientY + \'px\'</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]mousemove[\'"`]', hint: 'Escucha el movimiento del mouse con addEventListener("mousemove", ...)' },
      { in: 'js', re: 'setProperty\\s*\\(\\s*[\'"`]--x[\'"`]', hint: 'Actualiza la variable --x con style.setProperty("--x", ...)' },
      { in: 'js', re: 'setProperty\\s*\\(\\s*[\'"`]--y[\'"`]', hint: 'Actualiza la variable --y con style.setProperty("--y", ...)' }
    ],
    challenges: [
      'Cambia el radio del foco en CSS de <code>170px</code> a <code>260px</code> para una linterna gigante.',
      'Cambia el color del foco a cian (<code>rgba(34, 211, 238, 0.35)</code>).',
      'Al hacer clic, aumenta el brillo durante 200ms como un flash de cámara.'
    ],
    goldenRule: 'mousemove + variables CSS (--x, --y) es la forma más rápida de reaccionar al cursor.',
    libs: [],
    html: `<div class="cuarto">
  <div class="texto">
    <span>ETAPA 6 · FÍSICA REAL</span>
    <h2>MUEVE LA LUZ</h2>
    <p>Descubre lo que brilla en la oscuridad</p>
  </div>
  <div class="luz"></div>
</div>`,
    css: `body {
  overflow: hidden;
}
.cuarto {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background:
    radial-gradient(#262d42 1px, transparent 1px) 0 0 / 24px 24px,
    #0b0e17;
}
.texto {
  text-align: center;
  user-select: none;
}
.texto span {
  font-size: 12px;
  letter-spacing: 0.2em;
  color: #fb923c;
  font-weight: 800;
}
.texto h2 {
  margin: 8px 0;
  font-size: 44px;
  letter-spacing: 0.04em;
  color: #f8fafc;
}
.texto p {
  margin: 0;
  color: #64748b;
}
.luz {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    circle 170px at var(--x, 50%) var(--y, 50%),
    rgba(251, 146, 60, 0.32),
    rgba(11, 14, 23, 0.88) 72%
  );
}`,
    js: `const luz = document.querySelector('.luz');

// Escucha 'mousemove' en window y actualiza --x y --y en luz
`,
    solution: {
      js: `const luz = document.querySelector('.luz');

window.addEventListener('mousemove', (e) => {
  luz.style.setProperty('--x', e.clientX + 'px');
  luz.style.setProperty('--y', e.clientY + 'px');
});`
    }
  },

  {
    id: 112,
    stage: 12,
    title: 'El motor de 60 fps: requestAnimationFrame',
    hook: '¿Cómo logran los videojuegos mover todo 60 veces por segundo sin trabarse?',
    concept: [
      '<code>requestAnimationFrame(loop)</code> le pide al navegador: "antes de dibujar el próximo cuadro en pantalla, vuelve a ejecutar mi función <code>loop</code>".',
      'Así creas un <b>bucle infinito sincronizado con tu monitor</b> (normalmente 60 cuadros por segundo), perfecto para física real.'
    ],
    analogy: 'Es un cuaderno de dibujos animados (flipbook): cada frame pasa una hoja y el dibujo se mueve un poquito.',
    observe: [
      'Mira la esquina superior: dice <code>Frame: 1</code> porque <code>loop()</code> solo corrió una vez.',
      'El orbe está congelado esperando que enciendas el motor.'
    ],
    mission: 'Agrega <code>requestAnimationFrame(loop)</code> al final de la función <code>loop</code> para que el orbe se mueva en onda a 60 fps.',
    steps: [
      'Ubica el final de <code>function loop() { ... }</code> en el JS.',
      'Escribe <code>requestAnimationFrame(loop);</code> justo antes de la llave de cierre.',
      'Mira cómo despega el contador de frames y el orbe cobra vida.'
    ],
    checks: [
      { in: 'js', re: 'requestAnimationFrame\\s*\\(\\s*loop\\s*\\)', hint: 'Llama a requestAnimationFrame(loop) dentro de la función loop' }
    ],
    challenges: [
      'Cambia <code>t += 0.05</code> por <code>t += 0.14</code> para acelerar el tiempo.',
      'Cambia el radio <code>130</code> en <code>Math.cos(t) * 130</code> para dibujar una órbita más ancha.',
      'Agrega un botón "Pausa" que detenga o reanude el bucle con una variable <code>corriendo</code>.'
    ],
    goldenRule: 'Toda animación de física en JS vive dentro de un bucle con requestAnimationFrame.',
    libs: [],
    html: `<div class="escena">
  <div class="hud">Frame: <b class="fps">0</b></div>
  <div class="orbe">🔥</div>
</div>`,
    css: `.escena {
  width: 460px;
  height: 300px;
  border-radius: 22px;
  background: radial-gradient(circle, #1e2436, #0b0e17 75%);
  border: 1px solid #2a3148;
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
}
.hud {
  position: absolute;
  top: 14px;
  left: 16px;
  font-size: 13px;
  color: #94a3b8;
  font-family: monospace;
}
.hud b {
  color: #fb923c;
}
.orbe {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: linear-gradient(135deg, #fb923c, #ef4444);
  box-shadow: 0 0 36px rgba(251, 146, 60, 0.7);
  display: grid;
  place-items: center;
  font-size: 30px;
}`,
    js: `const orbe = document.querySelector('.orbe');
const fps = document.querySelector('.fps');

let t = 0;
let frames = 0;

function loop() {
  frames++;
  t += 0.05;
  const x = Math.cos(t) * 140;
  const y = Math.sin(t * 2) * 70;
  orbe.style.transform = \`translate(\${x}px, \${y}px) rotate(\${t * 90}deg)\`;
  fps.textContent = frames;

  // Enciende aquí el bucle de 60 cuadros por segundo
}

loop();`,
    solution: {
      js: `const orbe = document.querySelector('.orbe');
const fps = document.querySelector('.fps');

let t = 0;
let frames = 0;

function loop() {
  frames++;
  t += 0.05;
  const x = Math.cos(t) * 140;
  const y = Math.sin(t * 2) * 70;
  orbe.style.transform = \`translate(\${x}px, \${y}px) rotate(\${t * 90}deg)\`;
  fps.textContent = frames;

  requestAnimationFrame(loop);
}

loop();`
    }
  },

  {
    id: 113,
    stage: 12,
    title: 'Velocidad y rebote en paredes',
    hook: '¡Se escapó la pelota! ¿Cómo la encierras para que rebote como el logo de DVD?',
    concept: [
      'Mover algo con velocidad es sumar <code>x += vx</code> y <code>y += vy</code> en cada frame.',
      'Rebotar es aún más simple: cuando toca una pared, inviertes el signo de la velocidad con <code>vx *= -1</code> (horizontal) o <code>vy *= -1</code> (vertical).'
    ],
    analogy: 'Multiplicar por -1 es dar media vuelta perfecta: si ibas a +4 hacia la derecha, ahora vas a -4 hacia la izquierda.',
    observe: [
      'Mira la pelota naranja en la cancha: avanza en línea recta y atraviesa la pared.',
      'Pulsa "↺ Reiniciar" si se fue lejos para volver a verla salir.'
    ],
    mission: 'Agrega las condiciones de rebote en <code>loop()</code> para invertir <code>vx *= -1</code> al tocar los bordes laterales y <code>vy *= -1</code> al tocar arriba o abajo.',
    steps: [
      'En <code>loop()</code>, revisa si <code>x <= 0 || x >= ancho - size</code> y haz <code>vx *= -1</code>.',
      'Revisa si <code>y <= 0 || y >= alto - size</code> y haz <code>vy *= -1</code>.',
      'Observa cómo queda atrapada rebotando sin parar.'
    ],
    checks: [
      { in: 'js', re: 'vx\\s*(\\*=\\s*-1|=\\s*-\\s*vx)', hint: 'Invierte la velocidad horizontal con vx *= -1 (o vx = -vx) al chocar con los lados' },
      { in: 'js', re: 'vy\\s*(\\*=\\s*-1|=\\s*-\\s*vy)', hint: 'Invierte la velocidad vertical con vy *= -1 (o vy = -vy) al chocar arriba o abajo' }
    ],
    challenges: [
      'Haz que cada vez que rebote cambie el color de la pelota con <code>hsl(...)</code>.',
      'Sube la velocidad inicial a <code>vx = 7, vy = 6</code> para modo turbo.',
      'Aumenta un contador de choques en pantalla cada vez que toca una pared.'
    ],
    goldenRule: 'Posición += velocidad para mover; velocidad *= -1 para rebotar.',
    libs: [],
    html: `<div class="escena">
  <div class="cancha">
    <div class="pelota"></div>
  </div>
  <button class="btn">↺ Reiniciar</button>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 14px;
}
.cancha {
  width: 440px;
  height: 290px;
  border-radius: 18px;
  background: #0b0e17;
  border: 2px solid #fb923c;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 30px rgba(251, 146, 60, 0.15);
}
.pelota {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 32%, #fde047, #fb923c 55%, #ea580c);
  box-shadow: 0 0 24px rgba(251, 146, 60, 0.85);
  position: absolute;
  top: 0;
  left: 0;
}
.btn {
  padding: 9px 18px;
  border: 0;
  border-radius: 999px;
  background: #232a3e;
  color: #e8e8f0;
  font-weight: 700;
  cursor: pointer;
}`,
    js: `const pelota = document.querySelector('.pelota');
const btn = document.querySelector('.btn');

const ancho = 440, alto = 290, size = 38;
let x = 60, y = 60;
let vx = 3.8, vy = 2.9;

btn.addEventListener('click', () => { x = 60; y = 60; });

function loop() {
  x += vx;
  y += vy;

  // Invierte la velocidad horizontal si toca los lados
  // Invierte la velocidad vertical si toca techo o suelo

  pelota.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`,
    solution: {
      js: `const pelota = document.querySelector('.pelota');
const btn = document.querySelector('.btn');

const ancho = 440, alto = 290, size = 38;
let x = 60, y = 60;
let vx = 3.8, vy = 2.9;

btn.addEventListener('click', () => { x = 60; y = 60; });

function loop() {
  x += vx;
  y += vy;

  if (x <= 0 || x >= ancho - size) {
    vx *= -1;
    x = Math.max(0, Math.min(ancho - size, x));
  }
  if (y <= 0 || y >= alto - size) {
    vy *= -1;
    y = Math.max(0, Math.min(alto - size, y));
  }

  pelota.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`
    }
  },

  {
    id: 114,
    stage: 12,
    title: 'Gravedad y pérdida de energía',
    hook: '¿Por qué una pelota real bota cada vez más bajito hasta quedarse quieta?',
    concept: [
      'La <b>gravedad</b> es solo una constante que se suma a la velocidad vertical en cada frame: <code>vy += gravedad</code>. Por eso cae cada vez más rápido.',
      'Cuando choca con el suelo, rebota pero pierde energía multiplicando por <code>-rebote</code> (por ejemplo <code>-0.78</code>), así cada bote es más bajo.'
    ],
    analogy: 'La gravedad empuja hacia abajo sin descansar; el suelo se queda con un 22% de la energía en cada golpe.',
    observe: [
      'Haz clic en cualquier parte de la cancha para soltar la pelota.',
      'Por ahora cae a velocidad constante sin acelerar y se queda pegada al suelo sin rebotar.'
    ],
    mission: 'En <code>loop()</code>, suma la gravedad con <code>vy += gravedad</code> y, al tocar el suelo, rebota perdiendo energía con <code>vy *= -rebote</code>.',
    steps: [
      'Antes de <code>y += vy</code>, escribe <code>vy += gravedad;</code>.',
      'Dentro del <code>if (y >= suelo)</code>, reemplaza <code>vy = 0;</code> por <code>vy *= -rebote;</code>.',
      'Haz clic en lo alto de la cancha y mira cómo bota con peso real.'
    ],
    checks: [
      { in: 'js', re: 'vy\\s*\\+=\\s*gravedad|vy\\s*=\\s*vy\\s*\\+\\s*gravedad', hint: 'Acelera la caída sumando la gravedad en cada frame: vy += gravedad' },
      { in: 'js', re: 'vy\\s*\\*=\\s*-\\s*rebote|vy\\s*=\\s*-\\s*vy\\s*\\*\\s*rebote', hint: 'Al tocar el suelo, invierte vy perdiendo energía: vy *= -rebote' }
    ],
    challenges: [
      'Prueba <code>gravedad = 0.12</code> (gravedad de la Luna 🌙) y luego <code>1.4</code> (Júpiter).',
      'Pon <code>rebote = 0.95</code> para una súper pelota de goma.',
      'Aplasta la pelota ligeramente (<code>scale(1.25, 0.78)</code>) justo en el instante del choque.'
    ],
    goldenRule: 'Gravedad es sumar a la velocidad; perder energía es multiplicar el rebote por menos de 1.',
    libs: [],
    html: `<div class="cancha">
  <div class="hint">Haz clic en cualquier punto para soltarla 🏀</div>
  <div class="pelota"></div>
  <div class="suelo"></div>
</div>`,
    css: `.cancha {
  width: 440px;
  height: 330px;
  border-radius: 20px;
  background: linear-gradient(180deg, #0f172a, #0b0e17);
  border: 1px solid #2a3148;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}
.hint {
  position: absolute;
  top: 12px;
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
  pointer-events: none;
}
.pelota {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fed7aa, #fb923c 55%, #c2410c);
  box-shadow: 0 0 26px rgba(251, 146, 60, 0.6);
  position: absolute;
  top: 0;
  left: 0;
}
.suelo {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 8px;
  background: linear-gradient(90deg, transparent, #fb923c, transparent);
}`,
    js: `const cancha = document.querySelector('.cancha');
const pelota = document.querySelector('.pelota');

const suelo = 330 - 44 - 8;
const gravedad = 0.55;
const rebote = 0.78;

let x = 198, y = 40;
let vy = 2;

cancha.addEventListener('click', (e) => {
  const r = cancha.getBoundingClientRect();
  x = Math.max(0, Math.min(396, e.clientX - r.left - 22));
  y = Math.max(0, Math.min(suelo, e.clientY - r.top - 22));
  vy = 0;
});

function loop() {
  // Suma aquí la gravedad a la velocidad vertical
  y += vy;

  if (y >= suelo) {
    y = suelo;
    // Cambia esto para rebotar perdiendo energía con rebote
    vy = 0;
  }

  pelota.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`,
    solution: {
      js: `const cancha = document.querySelector('.cancha');
const pelota = document.querySelector('.pelota');

const suelo = 330 - 44 - 8;
const gravedad = 0.55;
const rebote = 0.78;

let x = 198, y = 40;
let vy = 0;

cancha.addEventListener('click', (e) => {
  const r = cancha.getBoundingClientRect();
  x = Math.max(0, Math.min(396, e.clientX - r.left - 22));
  y = Math.max(0, Math.min(suelo, e.clientY - r.top - 22));
  vy = 0;
});

function loop() {
  vy += gravedad;
  y += vy;

  if (y >= suelo) {
    y = suelo;
    vy *= -rebote;
    if (Math.abs(vy) < 0.8) vy = 0;
  }

  pelota.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`
    }
  },

  {
    id: 115,
    stage: 12,
    title: 'La fórmula mágica: lerp (suavizado)',
    hook: '¿Cuál es la fórmula de UNA línea que usan todas las webs premiadas para que el cursor se sienta de lujo?',
    concept: [
      '<b>Lerp</b> (interpolación lineal) significa: "en cada frame, acércate un 10% a tu objetivo".',
      'La fórmula es: <code>x += (mouseX - x) * 0.1</code>. Como cada paso es una fracción de lo que falta, arranca rápido y frena como mantequilla.'
    ],
    analogy: 'Si siempre caminas la mitad de la distancia que te falta hacia una puerta, al principio avanzas rápido y al llegar frenas súper suave.',
    observe: [
      'Mueve el mouse por la pantalla: el punto naranja y el aro grande se mueven pegados, rígidos y sin gracia.',
      'Mira en JS las líneas <code>x = mouseX</code> y <code>y = mouseY</code>: eso es teletransportación directa.'
    ],
    mission: 'Cambia <code>x = mouseX</code> y <code>y = mouseY</code> por la fórmula <b>lerp</b>: <code>x += (mouseX - x) * 0.1</code> y <code>y += (mouseY - y) * 0.1</code>.',
    steps: [
      'En <code>loop()</code>, reemplaza <code>x = mouseX;</code> por <code>x += (mouseX - x) * 0.1;</code>.',
      'Reemplaza <code>y = mouseY;</code> por <code>y += (mouseY - y) * 0.1;</code>.',
      'Mueve el mouse en círculos rápidos y siente cómo te persigue el aro.'
    ],
    checks: [
      { in: 'js', re: '\\(\\s*mouseX\\s*-\\s*x\\s*\\)\\s*\\*', hint: 'Usa la fórmula lerp para X: x += (mouseX - x) * 0.1' },
      { in: 'js', re: '\\(\\s*mouseY\\s*-\\s*y\\s*\\)\\s*\\*', hint: 'Usa la fórmula lerp para Y: y += (mouseY - y) * 0.1' }
    ],
    challenges: [
      'Cambia <code>0.1</code> por <code>0.03</code> (súper perezoso) y luego por <code>0.3</code> (muy nervioso).',
      'Agrega un segundo aro con factor <code>0.05</code> para crear una cola de cometa.',
      'Haz que el aro crezca al hacer clic (<code>mousedown</code> / <code>mouseup</code>).'
    ],
    goldenRule: 'actual += (objetivo - actual) * 0.1 convierte cualquier movimiento brusco en seda.',
    libs: [],
    html: `<div class="escena">
  <p>Mueve el mouse por toda la pantalla ✨</p>
  <div class="punto"></div>
  <div class="aro"></div>
</div>`,
    css: `body {
  overflow: hidden;
  cursor: none;
}
.escena {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: radial-gradient(circle, #181e2e, #0b0e17 75%);
}
.escena p {
  color: #64748b;
  font-weight: 600;
  user-select: none;
}
.punto, .aro {
  position: fixed;
  top: 0;
  left: 0;
  border-radius: 50%;
  pointer-events: none;
}
.punto {
  width: 10px;
  height: 10px;
  margin: -5px 0 0 -5px;
  background: #fb923c;
  box-shadow: 0 0 12px #fb923c;
}
.aro {
  width: 48px;
  height: 48px;
  margin: -24px 0 0 -24px;
  border: 2.5px solid #fb923c;
  box-shadow: 0 0 24px rgba(251, 146, 60, 0.45);
}`,
    js: `const punto = document.querySelector('.punto');
const aro = document.querySelector('.aro');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let x = mouseX, y = mouseY;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  punto.style.transform = \`translate(\${mouseX}px, \${mouseY}px)\`;
});

function loop() {
  // Reemplaza estas dos líneas por la fórmula lerp
  x = mouseX;
  y = mouseY;

  aro.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`,
    solution: {
      js: `const punto = document.querySelector('.punto');
const aro = document.querySelector('.aro');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let x = mouseX, y = mouseY;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  punto.style.transform = \`translate(\${mouseX}px, \${mouseY}px)\`;
});

function loop() {
  x += (mouseX - x) * 0.1;
  y += (mouseY - y) * 0.1;

  aro.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`
    }
  },

  {
    id: 116,
    stage: 12,
    title: 'Air-hockey: arrastrar, lanzar y fricción',
    hook: '¿Puedes agarrar este disco, lanzarlo contra las paredes y hacer que frene como en una mesa real?',
    concept: [
      'Los <b>Pointer Events</b> (<code>pointerdown</code>, <code>pointermove</code>, <code>pointerup</code>) funcionan igual con mouse y con pantalla táctil.',
      'Mientras arrastras, guardas cuánto se movió el cursor en <code>vx</code> y <code>vy</code>. Al soltar (<code>pointerup</code>), multiplicas la velocidad por <code>0.96</code> en cada frame: eso es <b>fricción</b>.'
    ],
    analogy: 'Multiplicar por 0.96 cada frame es el roce del aire sobre el disco: lo frena poco a poco hasta detenerse.',
    observe: [
      'Haz clic sobre el disco naranja y muévelo: se agarra bien, pero al soltar el mouse sigue pegado porque falta <code>pointerup</code>.',
      'Además, sin fricción nunca se detendría al lanzarlo.'
    ],
    mission: 'Escucha <code>pointerup</code> en <code>window</code> para soltar el disco (<code>arrastrando = false</code>) y aplica fricción en <code>loop()</code> multiplicando <code>vx *= 0.96</code> y <code>vy *= 0.96</code>.',
    steps: [
      'Agrega <code>window.addEventListener(\'pointerup\', () => { arrastrando = false; })</code>.',
      'En <code>loop()</code>, dentro del bloque <code>if (!arrastrando)</code>, agrega <code>vx *= 0.96;</code> y <code>vy *= 0.96;</code>.',
      'Agarra el disco, dale un tirón rápido y suéltalo contra las paredes.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]pointerup[\'"`]', hint: 'Escucha pointerup para soltar el disco' },
      { in: 'js', re: 'vx\\s*\\*=\\s*0\\.\\d+', hint: 'Aplica fricción en X multiplicando vx por un decimal menor a 1 (ej. vx *= 0.96)' },
      { in: 'js', re: 'vy\\s*\\*=\\s*0\\.\\d+', hint: 'Aplica fricción en Y multiplicando vy por un decimal menor a 1 (ej. vy *= 0.96)' }
    ],
    challenges: [
      'Cambia <code>0.96</code> por <code>0.992</code> para convertir la mesa en hielo resbaloso 🧊.',
      'Cambia <code>0.96</code> por <code>0.85</code> para que parezca arena pesada.',
      'Cambia el color del borde del disco mientras <code>arrastrando</code> sea verdadero.'
    ],
    goldenRule: 'Fricción en programación es simplemente multiplicar la velocidad por 0.95–0.98 en cada frame.',
    libs: [],
    html: `<div class="mesa">
  <div class="hint">Agarra el disco y lánzalo contra las paredes 🏒</div>
  <div class="disco">⚡</div>
</div>`,
    css: `.mesa {
  width: 460px;
  height: 320px;
  border-radius: 22px;
  background: radial-gradient(circle, #171e30, #0b0e17 80%);
  border: 3px solid #2a3350;
  position: relative;
  overflow: hidden;
  touch-action: none;
}
.hint {
  position: absolute;
  top: 12px;
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #64748b;
  pointer-events: none;
  user-select: none;
}
.disco {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fde047, #fb923c 55%, #ea580c);
  box-shadow: 0 0 28px rgba(251, 146, 60, 0.7);
  display: grid;
  place-items: center;
  font-size: 24px;
  position: absolute;
  top: 0;
  left: 0;
  cursor: grab;
  user-select: none;
}
.disco:active {
  cursor: grabbing;
}`,
    js: `const mesa = document.querySelector('.mesa');
const disco = document.querySelector('.disco');

const W = 460, H = 320, S = 64;
let x = 198, y = 128, vx = 0, vy = 0;
let arrastrando = false, lastX = 0, lastY = 0;

disco.addEventListener('pointerdown', (e) => {
  arrastrando = true;
  lastX = e.clientX;
  lastY = e.clientY;
  vx = 0; vy = 0;
});

window.addEventListener('pointermove', (e) => {
  if (!arrastrando) return;
  vx = e.clientX - lastX;
  vy = e.clientY - lastY;
  x += vx;
  y += vy;
  lastX = e.clientX;
  lastY = e.clientY;
});

// Escucha aquí cuando sueltas el botón del mouse para poner arrastrando = false

function loop() {
  if (!arrastrando) {
    x += vx;
    y += vy;
    // Aplica aquí fricción a vx y vy (ej. *= 0.96)

    if (x < 0) { x = 0; vx *= -0.85; }
    if (x > W - S) { x = W - S; vx *= -0.85; }
    if (y < 0) { y = 0; vy *= -0.85; }
    if (y > H - S) { y = H - S; vy *= -0.85; }
  }
  disco.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`,
    solution: {
      js: `const mesa = document.querySelector('.mesa');
const disco = document.querySelector('.disco');

const W = 460, H = 320, S = 64;
let x = 198, y = 128, vx = 0, vy = 0;
let arrastrando = false, lastX = 0, lastY = 0;

disco.addEventListener('pointerdown', (e) => {
  arrastrando = true;
  lastX = e.clientX;
  lastY = e.clientY;
  vx = 0; vy = 0;
});

window.addEventListener('pointermove', (e) => {
  if (!arrastrando) return;
  vx = e.clientX - lastX;
  vy = e.clientY - lastY;
  x += vx;
  y += vy;
  lastX = e.clientX;
  lastY = e.clientY;
});

window.addEventListener('pointerup', () => {
  arrastrando = false;
});

function loop() {
  if (!arrastrando) {
    x += vx;
    y += vy;
    vx *= 0.96;
    vy *= 0.96;

    if (x < 0) { x = 0; vx *= -0.85; }
    if (x > W - S) { x = W - S; vx *= -0.85; }
    if (y < 0) { y = 0; vy *= -0.85; }
    if (y > H - S) { y = H - S; vy *= -0.85; }
  }
  disco.style.transform = \`translate(\${x}px, \${y}px)\`;
  requestAnimationFrame(loop);
}
loop();`
    }
  },

  {
    id: 117,
    stage: 12,
    title: 'Resorte (spring) hecho a mano',
    hook: '¿Por qué los botones de iOS se sienten tan vivos? Porque usan física de resortes.',
    concept: [
      'A diferencia de lerp (que frena sin pasarse), un <b>resorte</b> tiene inercia: se pasa de largo y rebota alrededor del objetivo.',
      'Solo son 3 pasos en cada frame: 1) fuerza = distancia × <code>rigidez</code>, 2) suma la fuerza a la velocidad y multiplícala por <code>amortiguacion</code>, 3) suma la velocidad a la posición.'
    ],
    analogy: 'Imagina una banda elástica atada a un imán: cuanto más la estiras, más fuerte te jala, y al volver oscila un poco antes de calmarse.',
    observe: [
      'Haz clic en cualquier parte de la caja: el punto objetivo cambia y la bola se acerca.',
      'Por ahora se mueve con lerp normal y se frena seca, sin ningún rebote elástico.'
    ],
    mission: 'Reemplaza el lerp en <code>loop()</code> por física de resorte: calcula la fuerza <code>(targetX - x) * rigidez</code>, aplícala a <code>vx</code> con <code>amortiguacion</code>, y actualiza <code>x += vx</code> (y lo mismo para Y).',
    steps: [
      'Calcula <code>vx = (vx + (targetX - x) * rigidez) * amortiguacion;</code>.',
      'Haz lo mismo con <code>vy</code> usando <code>targetY</code> e <code>y</code>.',
      'Actualiza <code>x += vx;</code> y <code>y += vy;</code>, luego haz clic en varios lugares.'
    ],
    checks: [
      { in: 'js', re: '\\(\\s*targetX\\s*-\\s*x\\s*\\)\\s*\\*\\s*rigidez', hint: 'Calcula la fuerza del resorte en X: (targetX - x) * rigidez' },
      { in: 'js', re: 'vx\\s*\\*=\\s*(amortiguacion|0\\.\\d+)|vx\\s*=\\s*\\(\\s*vx\\s*\\+', hint: 'Aplica amortiguación a la velocidad vx para que el resorte se estabilice' }
    ],
    challenges: [
      'Sube <code>amortiguacion</code> a <code>0.94</code> para un resorte súper saltarín.',
      'Sube <code>rigidez</code> a <code>0.25</code> para un elástico tenso y veloz.',
      'Haz que el objetivo siga al mouse en lugar de esperar clics.'
    ],
    goldenRule: 'Un resorte real = fuerza proporcional a la distancia + velocidad con amortiguación.',
    libs: [],
    html: `<div class="caja">
  <div class="hint">Haz clic en cualquier punto para mover el imán 🧲</div>
  <svg class="cuerda" width="460" height="320">
    <line class="linea" x1="230" y1="160" x2="230" y2="160" />
  </svg>
  <div class="iman"></div>
  <div class="bola">🟠</div>
</div>`,
    css: `.caja {
  width: 460px;
  height: 320px;
  border-radius: 22px;
  background: #0b0e17;
  border: 1px solid #2a3148;
  position: relative;
  overflow: hidden;
  cursor: crosshair;
}
.hint {
  position: absolute;
  top: 12px;
  width: 100%;
  text-align: center;
  font-size: 12px;
  color: #64748b;
  pointer-events: none;
  user-select: none;
}
.cuerda {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.linea {
  stroke: #fb923c;
  stroke-width: 2.5;
  stroke-dasharray: 5 5;
  opacity: 0.7;
}
.iman {
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  border: 2px solid #22d3ee;
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}
.bola {
  width: 46px;
  height: 46px;
  margin: -23px 0 0 -23px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fde047, #fb923c 60%, #c2410c);
  box-shadow: 0 0 28px rgba(251, 146, 60, 0.75);
  display: grid;
  place-items: center;
  font-size: 18px;
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}`,
    js: `const caja = document.querySelector('.caja');
const bola = document.querySelector('.bola');
const iman = document.querySelector('.iman');
const linea = document.querySelector('.linea');

let x = 230, y = 160;
let vx = 0, vy = 0;
let targetX = 230, targetY = 160;

const rigidez = 0.08;
const amortiguacion = 0.82;

caja.addEventListener('click', (e) => {
  const r = caja.getBoundingClientRect();
  targetX = e.clientX - r.left;
  targetY = e.clientY - r.top;
});

function loop() {
  // Cambia este lerp por las ecuaciones del resorte (vx, vy, rigidez, amortiguacion)
  x += (targetX - x) * 0.1;
  y += (targetY - y) * 0.1;

  bola.style.transform = \`translate(\${x}px, \${y}px)\`;
  iman.style.transform = \`translate(\${targetX}px, \${targetY}px)\`;
  linea.setAttribute('x1', targetX);
  linea.setAttribute('y1', targetY);
  linea.setAttribute('x2', x);
  linea.setAttribute('y2', y);
  requestAnimationFrame(loop);
}
loop();`,
    solution: {
      js: `const caja = document.querySelector('.caja');
const bola = document.querySelector('.bola');
const iman = document.querySelector('.iman');
const linea = document.querySelector('.linea');

let x = 230, y = 160;
let vx = 0, vy = 0;
let targetX = 230, targetY = 160;

const rigidez = 0.08;
const amortiguacion = 0.82;

caja.addEventListener('click', (e) => {
  const r = caja.getBoundingClientRect();
  targetX = e.clientX - r.left;
  targetY = e.clientY - r.top;
});

function loop() {
  vx = (vx + (targetX - x) * rigidez) * amortiguacion;
  vy = (vy + (targetY - y) * rigidez) * amortiguacion;
  x += vx;
  y += vy;

  bola.style.transform = \`translate(\${x}px, \${y}px)\`;
  iman.style.transform = \`translate(\${targetX}px, \${targetY}px)\`;
  linea.setAttribute('x1', targetX);
  linea.setAttribute('y1', targetY);
  linea.setAttribute('x2', x);
  linea.setAttribute('y2', y);
  requestAnimationFrame(loop);
}
loop();`
    }
  },

  {
    id: 118,
    stage: 12,
    title: 'Barra de progreso de scroll',
    hook: '¿Cómo sabe un artículo exactamente qué porcentaje llevas leído?',
    concept: [
      '<code>window.scrollY</code> te dice cuántos píxeles has bajado. El máximo que puedes bajar es <code>document.documentElement.scrollHeight - window.innerHeight</code>.',
      'Divides uno entre el otro y obtienes un número de <b>0 a 1</b>. Luego se lo pasas a <code>barra.style.transform = \`scaleX(\${progreso})\`</code>.'
    ],
    analogy: 'Es la barra de avance de un video, pero controlada por la rueda de tu mouse.',
    observe: [
      'Haz scroll hacia abajo en la vista previa para recorrer los 5 capítulos.',
      'Mira la línea naranja arriba: está congelada en un pedacito fijo porque no escucha el scroll.'
    ],
    mission: 'Escucha el evento <code>scroll</code> en <code>window</code>, calcula el progreso con <code>window.scrollY</code> y actualiza <code>barra.style.transform</code> usando <code>scaleX(...)</code>.',
    steps: [
      'Agrega <code>window.addEventListener(\'scroll\', () => { ... })</code>.',
      'Calcula <code>const max = document.documentElement.scrollHeight - window.innerHeight;</code> y <code>const p = window.scrollY / max;</code>.',
      'Aplica <code>barra.style.transform = \`scaleX(\${p})\`</code> y actualiza el porcentaje en <code>.pct</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]scroll[\'"`]', hint: 'Escucha el evento scroll en window' },
      { in: 'js', re: 'scrollY', hint: 'Lee window.scrollY para saber cuánto bajaste' },
      { in: 'js', re: 'scaleX|\\.style\\.width', hint: 'Actualiza la barra usando scaleX(...) o style.width' }
    ],
    challenges: [
      'Cambia el color de la barra a verde neón cuando el progreso llegue a 100%.',
      'Usa <code>p</code> para rotar un pequeño ícono cohete en la esquina mientras bajas.',
      'Suaviza la barra con <code>lerp</code> dentro de un <code>requestAnimationFrame</code>.'
    ],
    goldenRule: 'scrollY / (scrollHeight - innerHeight) siempre te da un número limpio entre 0 y 1.',
    libs: [],
    html: `<div class="barra"></div>
<div class="pct">0%</div>
<main class="articulo">
  <section class="bloque"><span>CAPÍTULO 1</span><h2>Desliza hacia abajo ↓</h2><p>Observa cómo la barra superior mide tu viaje.</p></section>
  <section class="bloque"><span>CAPÍTULO 2</span><h2>El scroll es un número</h2><p>Cada giro de la rueda cambia window.scrollY.</p></section>
  <section class="bloque"><span>CAPÍTULO 3</span><h2>De píxeles a porcentaje</h2><p>Dividir entre el recorrido máximo da un valor de 0 a 1.</p></section>
  <section class="bloque"><span>CAPÍTULO 4</span><h2>scaleX es ultra fluido</h2><p>Escalar en X no obliga a recalcular el diseño de la página.</p></section>
  <section class="bloque"><span>CAPÍTULO 5</span><h2>¡Meta alcanzada! 🏁</h2><p>La barra debería estar al 100% justo aquí.</p></section>
</main>`,
    css: `body {
  display: block;
  padding: 28px 20px 60px;
}
.barra {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 6px;
  background: linear-gradient(90deg, #fb923c, #f43f5e, #a855f7);
  transform-origin: left;
  transform: scaleX(0.15);
  z-index: 10;
  box-shadow: 0 0 14px rgba(251, 146, 60, 0.7);
}
.pct {
  position: fixed;
  top: 14px;
  right: 16px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid #334155;
  color: #fb923c;
  font-size: 12px;
  font-weight: 800;
  font-family: monospace;
  z-index: 10;
}
.articulo {
  max-width: 440px;
  margin: 0 auto;
  display: grid;
  gap: 24px;
}
.bloque {
  min-height: 220px;
  padding: 24px;
  border-radius: 20px;
  background: #161b29;
  border: 1px solid #262e45;
  display: grid;
  align-content: center;
  gap: 8px;
}
.bloque span {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: #fb923c;
  font-weight: 800;
}
.bloque h2 {
  margin: 0;
  font-size: 22px;
}
.bloque p {
  margin: 0;
  color: #94a3b8;
  font-size: 14px;
}`,
    js: `const barra = document.querySelector('.barra');
const pct = document.querySelector('.pct');

// Escucha el desplazamiento en window y escala la barra superior según el avance
`,
    solution: {
      js: `const barra = document.querySelector('.barra');
const pct = document.querySelector('.pct');

function actualizar() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progreso = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  barra.style.transform = \`scaleX(\${progreso})\`;
  pct.textContent = Math.round(progreso * 100) + '%';
}

window.addEventListener('scroll', actualizar);
actualizar();`
    }
  },

  {
    id: 119,
    stage: 12,
    title: 'Aparecer al hacer scroll: IntersectionObserver',
    hook: '¿Cómo hacen las páginas modernas para que cada tarjeta aparezca justo cuando entra en tu vista?',
    concept: [
      '<code>IntersectionObserver</code> es un vigilante súper eficiente del navegador: te avisa automáticamente cuando un elemento entra en pantalla.',
      'Solo revisas <code>if (entry.isIntersecting)</code> y le pones la clase <code>.visible</code>. Cero cálculos manuales en el evento scroll.'
    ],
    analogy: 'Es un sensor de movimiento en un pasillo: enciende cada luz justo cuando pasas por delante.',
    observe: [
      'Ves la primera tarjeta arriba y un aviso de bajar.',
      'Haz scroll hacia abajo: las tarjetas 2, 3, 4 y 5 existen, pero siguen invisibles esperando al observador.'
    ],
    mission: 'Crea un <code>new IntersectionObserver(...)</code> que agregue la clase <code>visible</code> cuando <code>entry.isIntersecting</code> sea verdadero, y observa cada tarjeta con <code>observer.observe(card)</code>.',
    steps: [
      'Crea <code>const observer = new IntersectionObserver((entries) => { ... }, { threshold: 0.25 });</code>.',
      'Dentro, recorre <code>entries</code>: si <code>entry.isIntersecting</code>, haz <code>entry.target.classList.add(\'visible\')</code>.',
      'Recorre <code>cards</code> y llama a <code>observer.observe(card)</code>.'
    ],
    checks: [
      { in: 'js', re: 'new\\s+IntersectionObserver\\s*\\(', hint: 'Crea el vigilante con new IntersectionObserver(...)' },
      { in: 'js', re: 'isIntersecting', hint: 'Verifica entry.isIntersecting dentro del callback' },
      { in: 'js', re: '\\.observe\\s*\\(', hint: 'Activa la vigilancia llamando a observer.observe(card) en cada tarjeta' }
    ],
    challenges: [
      'Agrega un <code>else { entry.target.classList.remove("visible"); }</code> para que se oculten al salir y vuelvan a animarse al regresar.',
      'Cambia <code>threshold: 0.25</code> por <code>0.8</code> para que esperen a estar casi completas en pantalla.',
      'Haz que las tarjetas pares entren desde la derecha (<code>translateX(40px)</code>) y las impares desde la izquierda.'
    ],
    goldenRule: 'Para revelar elementos al hacer scroll, usa IntersectionObserver en vez de calcular posiciones a mano.',
    libs: [],
    html: `<main class="lista">
  <div class="intro">
    <span>SCROLL REVEAL</span>
    <h2>Baja para despertar las tarjetas ↓</h2>
  </div>
  <article class="card visible"><b>01</b><h3>⚡ Velocidad</h3><p>Esta primera tarjeta ya está despierta.</p></article>
  <article class="card"><b>02</b><h3>🔥 Gravedad</h3><p>Despertaré cuando el observador me vea.</p></article>
  <article class="card"><b>03</b><h3>🧲 Resortes</h3><p>Física elástica que se siente viva.</p></article>
  <article class="card"><b>04</b><h3>🌊 Fluidez</h3><p>Transiciones limpias a 60 cuadros por segundo.</p></article>
  <article class="card"><b>05</b><h3>🏆 Maestro</h3><p>¡Llegaste al final de la lista!</p></article>
</main>`,
    css: `body {
  display: block;
  padding: 28px 20px 80px;
}
.lista {
  max-width: 420px;
  margin: 0 auto;
  display: grid;
  gap: 28px;
}
.intro {
  text-align: center;
  padding: 20px 0 10px;
}
.intro span {
  font-size: 11px;
  letter-spacing: 0.18em;
  color: #fb923c;
  font-weight: 800;
}
.intro h2 {
  margin: 8px 0 0;
  font-size: 22px;
}
.card {
  padding: 26px;
  border-radius: 20px;
  background: linear-gradient(145deg, #1a2133, #121724);
  border: 1px solid #2a3350;
  opacity: 0;
  transform: translateY(42px) scale(0.95);
  transition: opacity 0.6s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.card.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.card b {
  color: #fb923c;
  font-size: 13px;
}
.card h3 {
  margin: 6px 0;
  font-size: 20px;
}
.card p {
  margin: 0;
  color: #94a3b8;
  font-size: 14px;
}`,
    js: `const cards = document.querySelectorAll('.card');

// Crea aquí el observador de intersección y vigila cada tarjeta
`,
    solution: {
      js: `const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.25 });

cards.forEach((card) => observer.observe(card));`
    }
  },

  {
    id: 120,
    stage: 12,
    title: 'JEFE: Tarjeta 3D holográfica con lerp y brillo',
    hook: 'Jefe de la Etapa 6: haz que esta tarjeta coleccionable se incline en 3D y brille siguiendo tu mouse como mantequilla.',
    concept: [
      'Aquí combinas tus mejores armas de física real: <code>mousemove</code> para medir dónde está el cursor dentro de la tarjeta, variables CSS para el brillo, y <code>requestAnimationFrame</code> + <b>lerp</b> para inclinarla en 3D sin saltos.',
      'Cuando el mouse sale (<code>mouseleave</code>), los ángulos objetivo vuelven a <code>0</code> y la tarjeta regresa sola al reposo.'
    ],
    analogy: 'Es una carta coleccionable holográfica en tu mano: al girarla hacia la luz, el reflejo se desliza suavemente.',
    observe: [
      'Mira la tarjeta dorada-naranja de Nivel 60: ya tiene diseño holográfico y perspectiva 3D.',
      'Pasa el mouse por encima: todavía está quieta esperando que conectes el tilt 3D + brillo + lerp.'
    ],
    mission: 'Escucha <code>mousemove</code> (y <code>mouseleave</code>) en <code>card</code> para actualizar <code>targetRx</code>, <code>targetRy</code> y el brillo <code>--gx/--gy</code>, y anima <code>rotateX</code> y <code>rotateY</code> con lerp dentro de <code>requestAnimationFrame</code>.',
    steps: [
      'En <code>card.addEventListener(\'mousemove\', (e) => ...)</code>, calcula la posición relativa (de -0.5 a 0.5) para definir <code>targetRy = px * 26</code> y <code>targetRx = -py * 26</code>, y actualiza <code>--gx</code> / <code>--gy</code>.',
      'En <code>mouseleave</code>, devuelve <code>targetRx = 0</code> y <code>targetRy = 0</code>.',
      'En <code>loop()</code>, suaviza <code>rx</code> y <code>ry</code> con lerp, aplica <code>rotateX(\${rx}deg) rotateY(\${ry}deg)</code> y llama a <code>requestAnimationFrame(loop)</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]mousemove[\'"`]', hint: 'Escucha mousemove sobre la tarjeta' },
      { in: 'js', re: 'requestAnimationFrame\\s*\\(', hint: 'Usa requestAnimationFrame para suavizar la inclinación a 60 fps' },
      { in: 'js', re: 'rotateX\\s*\\(.*rotateY\\s*\\(|rotateY\\s*\\(.*rotateX\\s*\\(', hint: 'Aplica rotateX(...) y rotateY(...) en el transform de la tarjeta' }
    ],
    challenges: [
      'Sube el ángulo máximo de <code>26</code> a <code>40</code> grados para un efecto 3D extremo.',
      'Cambia el factor lerp de <code>0.12</code> a <code>0.05</code> para sentir que la tarjeta es de metal pesado.',
      'Agrega <code>scale(1.05)</code> mientras el mouse está encima para que parezca flotar hacia ti.'
    ],
    goldenRule: 'Mouse + lerp + rotateX/rotateY + brillo radial = el efecto 3D más deseado de la web.',
    libs: [],
    html: `<div class="escena">
  <div class="card">
    <div class="brillo"></div>
    <span class="tag">EDICIÓN LEGENDARIA</span>
    <div class="icono">🔥</div>
    <h2>FÍSICA PRO</h2>
    <p>Etapa 6 · Nivel 60</p>
  </div>
</div>`,
    css: `.escena {
  perspective: 900px;
}
.card {
  width: 240px;
  height: 320px;
  border-radius: 24px;
  padding: 24px;
  position: relative;
  overflow: hidden;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 10px;
  background: linear-gradient(145deg, #1f2937, #0f172a 60%, #27150c);
  border: 2px solid rgba(251, 146, 60, 0.55);
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.6), 0 0 35px rgba(251, 146, 60, 0.2);
  transform-style: preserve-3d;
  user-select: none;
  cursor: pointer;
}
.brillo {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    circle 150px at var(--gx, 50%) var(--gy, 30%),
    rgba(255, 255, 255, 0.28),
    rgba(251, 146, 60, 0.14) 40%,
    transparent 75%
  );
}
.tag {
  font-size: 10px;
  font-weight: 900;
  letter-spacing: 0.16em;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(251, 146, 60, 0.2);
  color: #fdba74;
}
.icono {
  font-size: 64px;
  filter: drop-shadow(0 12px 18px rgba(251, 146, 60, 0.55));
}
.card h2 {
  margin: 0;
  font-size: 24px;
  letter-spacing: 0.05em;
}
.card p {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}`,
    js: `const card = document.querySelector('.card');
const brillo = document.querySelector('.brillo');

let rx = 0, ry = 0;
let targetRx = 0, targetRy = 0;

// 1. Escucha mousemove y mouseleave en card para actualizar targetRx, targetRy y --gx / --gy
// 2. Crea loop() con lerp + rotateX/rotateY + requestAnimationFrame
`,
    solution: {
      js: `const card = document.querySelector('.card');
const brillo = document.querySelector('.brillo');

let rx = 0, ry = 0;
let targetRx = 0, targetRy = 0;

card.addEventListener('mousemove', (e) => {
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  targetRy = px * 26;
  targetRx = -py * 26;
  brillo.style.setProperty('--gx', ((px + 0.5) * 100) + '%');
  brillo.style.setProperty('--gy', ((py + 0.5) * 100) + '%');
});

card.addEventListener('mouseleave', () => {
  targetRx = 0;
  targetRy = 0;
  brillo.style.setProperty('--gx', '50%');
  brillo.style.setProperty('--gy', '30%');
});

function loop() {
  rx += (targetRx - rx) * 0.12;
  ry += (targetRy - ry) * 0.12;
  card.style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`;
  requestAnimationFrame(loop);
}
loop();`
    }
  }
]);
