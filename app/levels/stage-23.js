// Etapa 13 · El Lienzo Mágico (Canvas + Partículas) — niveles 121-130
LAB.addLevels([
  {
    id: 221,
    stage: 23,
    title: 'Tu primer planeta en el lienzo',
    hook: '¿Y si en vez de mover cajas HTML, pintaras píxeles directos a 60 fps?',
    concept: [
      'Un <code>&lt;canvas&gt;</code> es una hoja en blanco donde JavaScript dibuja con un pincel llamado <b>contexto 2D</b> (<code>ctx</code>).',
      'Para pintar un círculo abres un trazo con <code>beginPath()</code>, trazas un arco completo con <code>arc(x, y, radio, 0, Math.PI * 2)</code> y lo rellenas con <code>fill()</code>.'
    ],
    analogy: 'Piensa en <code>ctx</code> como un compás con tinta neón: primero apoyas la punta (<code>beginPath</code>), das la vuelta entera (<code>arc</code>) y luego coloreas adentro (<code>fill</code>).',
    observe: [
      'Mira el lienzo espacial: ya tiene estrellas y una estación cuadrada pintadas con <code>fillRect</code>.',
      'El centro está vacío esperando un planeta luminoso.'
    ],
    mission: 'Dibuja un planeta circular en el centro del canvas usando <code>ctx.beginPath()</code>, <code>ctx.arc(...)</code> y <code>ctx.fill()</code>.',
    steps: [
      'Elige un color vivo para el planeta con <code>ctx.fillStyle = "#f87171"</code>.',
      'Abre el trazo con <code>ctx.beginPath()</code> y dibuja el círculo con <code>ctx.arc(260, 175, 58, 0, Math.PI * 2)</code>.',
      'Rellénalo llamando a <code>ctx.fill()</code>.'
    ],
    checks: [
      { in: 'js', re: 'beginPath\\s*\\(', hint: 'Llama a ctx.beginPath() antes de trazar el círculo' },
      { in: 'js', re: 'arc\\s*\\(', hint: 'Usa ctx.arc(x, y, radio, 0, Math.PI * 2) para dibujar el círculo' },
      { in: 'js', re: 'fill\\s*\\(', hint: 'Llama a ctx.fill() para pintar el interior del círculo' }
    ],
    challenges: [
      'Agrega un segundo círculo más pequeño arriba a la derecha como si fuera una luna.',
      'Añade <code>ctx.shadowBlur = 30; ctx.shadowColor = "#f87171";</code> antes de <code>fill()</code> para darle aura neón.'
    ],
    goldenRule: 'En Canvas, un círculo siempre son tres pasos: beginPath, arc y fill.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: radial-gradient(circle at 50% 45%, #1c2238, #0b0d14);
  border: 1px solid #2b324a;
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

// Estrellas de fondo (cuadritos diminutos)
for (let i = 0; i < 65; i++) {
  ctx.fillStyle = i % 3 === 0 ? '#93c5fd' : '#e2e8f0';
  const x = (i * 73) % canvas.width;
  const y = (i * 47) % canvas.height;
  ctx.fillRect(x, y, 2, 2);
}

// Estación espacial cuadrada
ctx.fillStyle = '#38bdf8';
ctx.fillRect(90, 80, 26, 26);

// TU TURNO: pinta el planeta circular en el centro (260, 175)
`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

// Estrellas de fondo (cuadritos diminutos)
for (let i = 0; i < 65; i++) {
  ctx.fillStyle = i % 3 === 0 ? '#93c5fd' : '#e2e8f0';
  const x = (i * 73) % canvas.width;
  const y = (i * 47) % canvas.height;
  ctx.fillRect(x, y, 2, 2);
}

// Estación espacial cuadrada
ctx.fillStyle = '#38bdf8';
ctx.fillRect(90, 80, 26, 26);

// Planeta circular con brillo neón
ctx.shadowBlur = 32;
ctx.shadowColor = '#f87171';
ctx.fillStyle = '#f87171';
ctx.beginPath();
ctx.arc(260, 175, 58, 0, Math.PI * 2);
ctx.fill();`
    }
  },

  {
    id: 222,
    stage: 23,
    title: 'El borrador de 60 fotos por segundo',
    hook: '¿Por qué esta pelota parece un gusano pintando toda la pantalla?',
    concept: [
      'Canvas no "mueve" objetos: pinta tinta encima de lo que ya estaba.',
      'Para crear ilusión de movimiento necesitas borrar el lienzo al inicio de cada cuadro con <code>ctx.clearRect(0, 0, canvas.width, canvas.height)</code>.'
    ],
    analogy: 'Es como una pizarra mágica: si no borras el dibujo anterior antes de pintar el siguiente, todas las fotos se enciman.',
    observe: [
      'Mira la bola neón rebotando: deja un rastro sólido que mancha todo el lienzo.',
      'En cada frame cambiamos <code>x</code> e <code>y</code>, pero nunca limpiamos la pintura vieja.'
    ],
    mission: 'Agrega <code>ctx.clearRect(0, 0, canvas.width, canvas.height)</code> al inicio de la función <code>dibujar()</code> para que la pelota se mueva limpia.',
    steps: [
      'Ubica el comentario <code>// Borra el cuadro anterior aquí</code> dentro de <code>dibujar()</code>.',
      'Escribe <code>ctx.clearRect(0, 0, canvas.width, canvas.height);</code> justo ahí.'
    ],
    checks: [
      { in: 'js', re: 'clearRect\\s*\\(', hint: 'Llama a ctx.clearRect(0, 0, canvas.width, canvas.height) dentro de dibujar()' }
    ],
    challenges: [
      'Sube la velocidad a <code>vx = 7; vy = 5;</code> y mira si sigue viéndose nítida.',
      'Cambia el color de la pelota cada vez que rebote contra una pared.'
    ],
    goldenRule: 'Animar en Canvas es un bucle eterno: borrar, actualizar posición y volver a pintar.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: #0d101b;
  border: 1px solid #2b324a;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

let x = 120, y = 120;
let vx = 4, vy = 3.2;
const radio = 22;

function dibujar() {
  // Borra el cuadro anterior aquí

  x += vx;
  y += vy;
  if (x + radio > canvas.width || x - radio < 0) vx *= -1;
  if (y + radio > canvas.height || y - radio < 0) vy *= -1;

  ctx.shadowBlur = 20;
  ctx.shadowColor = '#fb7185';
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.arc(x, y, radio, 0, Math.PI * 2);
  ctx.fill();

  requestAnimationFrame(dibujar);
}

dibujar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

let x = 120, y = 120;
let vx = 4, vy = 3.2;
const radio = 22;

function dibujar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  x += vx;
  y += vy;
  if (x + radio > canvas.width || x - radio < 0) vx *= -1;
  if (y + radio > canvas.height || y - radio < 0) vy *= -1;

  ctx.shadowBlur = 20;
  ctx.shadowColor = '#fb7185';
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.arc(x, y, radio, 0, Math.PI * 2);
  ctx.fill();

  requestAnimationFrame(dibujar);
}

dibujar();`
    }
  },

  {
    id: 223,
    stage: 23,
    title: 'Enjambre de cien luciérnagas',
    hook: 'Mover 1 punto es fácil. ¿Qué tal mover 80 a la vez sin escribir 80 variables?',
    concept: [
      'En lugar de crear <code>x1, x2, x3...</code>, guardamos cada luciérnaga como un objeto <code>{ x, y, vx, vy, r }</code> dentro de un <b>array</b>.',
      'Con un bucle <code>for</code> creamos decenas en 5 líneas, y en cada frame recorremos la lista para mover y pintar todas.'
    ],
    analogy: 'Un array es una caja de huevos: en vez de cargar un huevo por mano, mueves toda la caja de un solo viaje.',
    observe: [
      'Ahora solo flotan 3 luciérnagas solitarias porque se escribieron a mano.',
      'Fíjate cómo el bucle dentro de <code>animar()</code> ya sabe dibujar todas las que estén en el array <code>bichos</code>.'
    ],
    mission: 'Usa un bucle <code>for</code> y <code>bichos.push(...)</code> para agregar 60 luciérnagas aleatorias al enjambre.',
    steps: [
      'Debajo del array <code>bichos</code>, abre un bucle <code>for (let i = 0; i &lt; 60; i++)</code>.',
      'Dentro, llama a <code>bichos.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 2.5, vy: (Math.random() - 0.5) * 2.5, r: 2 + Math.random() * 4 })</code>.'
    ],
    checks: [
      { in: 'js', re: 'for\\s*\\([^)]*;|Array\\.from', hint: 'Usa un bucle for (let i = 0; i < 60; i++) para generar muchas luciérnagas' },
      { in: 'js', re: '\\.push\\s*\\(', hint: 'Agrega cada luciérnaga nueva al array con bichos.push({...})' }
    ],
    challenges: [
      'Sube el bucle a 250 luciérnagas y comprueba lo suave que sigue corriendo Canvas.',
      'Dale a cada luciérnaga su propia propiedad <code>color</code> elegida al azar entre amarillo, cyan y coral.'
    ],
    goldenRule: 'Un objeto describe a un personaje; un array + un bucle crea un ejército.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: radial-gradient(circle at 50% 80%, #16222a, #090c14);
  border: 1px solid #263147;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

const bichos = [
  { x: 140, y: 120, vx: 1.5, vy: 1.1, r: 4 },
  { x: 260, y: 200, vx: -1.2, vy: 1.4, r: 5 },
  { x: 380, y: 150, vx: 1.1, vy: -1.6, r: 3.5 }
];

// TU TURNO: llena el array con 60 luciérnagas aleatorias usando un bucle

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const b of bichos) {
    b.x += b.vx;
    b.y += b.vy;
    if (b.x < 0 || b.x > canvas.width) b.vx *= -1;
    if (b.y < 0 || b.y > canvas.height) b.vy *= -1;

    ctx.shadowBlur = 14;
    ctx.shadowColor = '#fde047';
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

const bichos = [];
for (let i = 0; i < 60; i++) {
  bichos.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 2.6,
    vy: (Math.random() - 0.5) * 2.6,
    r: 2 + Math.random() * 4
  });
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const b of bichos) {
    b.x += b.vx;
    b.y += b.vy;
    if (b.x < 0 || b.x > canvas.width) b.vx *= -1;
    if (b.y < 0 || b.y > canvas.height) b.vy *= -1;

    ctx.shadowBlur = 14;
    ctx.shadowColor = '#fde047';
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 224,
    stage: 23,
    title: 'Chispas con fecha de caducidad',
    hook: 'Si creas chispas sin parar y nunca mueren, tu navegador explota. ¿Cómo las apagamos con estilo?',
    concept: [
      'Cada partícula nace con <code>vida = 1</code> (100% visible) y en cada frame le restamos un poquito.',
      'Usamos <code>ctx.globalAlpha = p.vida</code> para que se vuelva transparente al envejecer, y sacamos del array las que llegan a <code>0</code>.'
    ],
    analogy: 'Son como las chispas de una bengala: salen brillantes, se apagan despacio en el aire y desaparecen sin dejar basura.',
    observe: [
      'La fuente central dispara chispas hacia arriba con gravedad.',
      'Fíjate que nunca se desvanecen y el contador de partículas sigue subiendo sin control.'
    ],
    mission: 'Haz que cada partícula pierda vida en cada cuadro, aplícala a <code>ctx.globalAlpha</code> y elimina las muertas con <code>filter()</code> o <code>splice()</code>.',
    steps: [
      'Dentro del bucle, resta vida: <code>p.vida -= 0.015;</code>.',
      'Antes de dibujar el círculo, aplica <code>ctx.globalAlpha = Math.max(0, p.vida);</code> (y vuelve a <code>1</code> al terminar).',
      'Al final del bucle, limpia el array: <code>particulas = particulas.filter(p =&gt; p.vida &gt; 0);</code>.'
    ],
    checks: [
      { in: 'js', re: 'globalAlpha', hint: 'Usa ctx.globalAlpha = p.vida para desvanecer cada chispa' },
      { in: 'js', re: '\\.(filter|splice)\\s*\\(', hint: 'Elimina las partículas con vida <= 0 usando .filter() o .splice()' }
    ],
    challenges: [
      'Haz que el radio también se encoja según su vida: <code>p.r * p.vida</code>.',
      'Cambia la gravedad a negativa (<code>p.vy -= 0.05</code>) para convertir la fuente en humo que sube.'
    ],
    goldenRule: 'Toda partícula tiene ciclo de vida: nacer, envejecer, desvanecerse y limpiarse de memoria.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: #0b0e17;
  border: 1px solid #2b324a;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const colores = ['#f87171', '#fb923c', '#facc15', '#38bdf8'];
let particulas = [];

function crearChispa() {
  particulas.push({
    x: canvas.width / 2,
    y: canvas.height - 40,
    vx: (Math.random() - 0.5) * 5,
    vy: -4 - Math.random() * 5,
    r: 3 + Math.random() * 4,
    color: colores[Math.floor(Math.random() * colores.length)],
    vida: 1
  });
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Nacen 3 chispas por frame
  for (let i = 0; i < 3; i++) crearChispa();

  for (const p of particulas) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14; // gravedad

    // TU TURNO: resta vida a cada chispa y aplica transparencia al pincel

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // TU TURNO: elimina las partículas muertas del array

  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px system-ui';
  ctx.fillText('Partículas activas: ' + particulas.length, 16, 26);

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const colores = ['#f87171', '#fb923c', '#facc15', '#38bdf8'];
let particulas = [];

function crearChispa() {
  particulas.push({
    x: canvas.width / 2,
    y: canvas.height - 40,
    vx: (Math.random() - 0.5) * 5,
    vy: -4 - Math.random() * 5,
    r: 3 + Math.random() * 4,
    color: colores[Math.floor(Math.random() * colores.length)],
    vida: 1
  });
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 3; i++) crearChispa();

  for (const p of particulas) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.14;
    p.vida -= 0.015;

    ctx.globalAlpha = Math.max(0, p.vida);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  particulas = particulas.filter(p => p.vida > 0);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '13px system-ui';
  ctx.fillText('Partículas activas: ' + particulas.length, 16, 26);

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 225,
    stage: 23,
    title: 'Bomba de confeti al hacer click',
    hook: 'El lienzo ya sabe explotar... ahora pon el detonador en tu dedo.',
    concept: [
      'Para saber dónde hiciste click <b>dentro</b> del canvas, restas su esquina usando <code>canvas.getBoundingClientRect()</code>.',
      'Con esas coordenadas exactas <code>(x, y)</code> disparas 40 partículas en todas direcciones.'
    ],
    analogy: 'Es como apuntar con un láser sobre un mapa: necesitas saber dónde empieza el mapa para traducir tu dedo a coordenadas exactas.',
    observe: [
      'Cada 2 segundos hay una explosión automática en el centro.',
      'Prueba hacer click en las esquinas: todavía no pasa nada.'
    ],
    mission: 'Escucha el evento <code>click</code> en el canvas, calcula <code>(x, y)</code> con <code>getBoundingClientRect()</code> y llama a <code>explotar(x, y)</code>.',
    steps: [
      'Agrega <code>canvas.addEventListener("click", (e) =&gt; { ... })</code>.',
      'Calcula <code>const rect = canvas.getBoundingClientRect();</code>.',
      'Obtén <code>x = (e.clientX - rect.left) * (canvas.width / rect.width)</code> y lo mismo para <code>y</code>, luego llama <code>explotar(x, y)</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"](click|pointerdown|mousedown)[\'"]', hint: 'Escucha el evento click (o pointerdown) en el canvas' },
      { in: 'js', re: 'getBoundingClientRect\\s*\\(', hint: 'Usa canvas.getBoundingClientRect() para calcular la posición exacta del click' }
    ],
    challenges: [
      'Cambia <code>click</code> por <code>mousemove</code> y dibuja un pincel explosivo al arrastrar.',
      'Multiplica la cantidad de partículas a 100 por click para una fiesta total.'
    ],
    goldenRule: 'Siempre resta getBoundingClientRect() para traducir el mouse de la ventana al canvas.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: #0d101b;
  border: 1px solid #2b324a;
  border-radius: 16px;
  cursor: crosshair;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const paleta = ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#c084fc'];
let chispas = [];

function explotar(x, y) {
  for (let i = 0; i < 45; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 1.5 + Math.random() * 5.5;
    chispas.push({
      x, y,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      r: 2.5 + Math.random() * 3.5,
      color: paleta[Math.floor(Math.random() * paleta.length)],
      vida: 1
    });
  }
}

// Demo automática en el centro
explotar(260, 175);
setInterval(() => explotar(260, 175), 2200);

// TU TURNO: dispara explotar(x, y) donde el usuario haga click

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const c of chispas) {
    c.x += c.vx;
    c.y += c.vy;
    c.vx *= 0.98;
    c.vy = c.vy * 0.98 + 0.12;
    c.vida -= 0.018;

    ctx.globalAlpha = Math.max(0, c.vida);
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  chispas = chispas.filter(c => c.vida > 0);

  ctx.fillStyle = '#64748b';
  ctx.font = '13px system-ui';
  ctx.fillText('Haz click en cualquier punto del lienzo', 16, 26);

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const paleta = ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#c084fc'];
let chispas = [];

function explotar(x, y) {
  for (let i = 0; i < 45; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 1.5 + Math.random() * 5.5;
    chispas.push({
      x, y,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      r: 2.5 + Math.random() * 3.5,
      color: paleta[Math.floor(Math.random() * paleta.length)],
      vida: 1
    });
  }
}

explotar(260, 175);

canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (canvas.width / rect.width);
  const y = (e.clientY - rect.top) * (canvas.height / rect.height);
  explotar(x, y);
});

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const c of chispas) {
    c.x += c.vx;
    c.y += c.vy;
    c.vx *= 0.98;
    c.vy = c.vy * 0.98 + 0.12;
    c.vida -= 0.018;

    ctx.globalAlpha = Math.max(0, c.vida);
    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  chispas = chispas.filter(c => c.vida > 0);

  ctx.fillStyle = '#64748b';
  ctx.font = '13px system-ui';
  ctx.fillText('Haz click en cualquier punto del lienzo', 16, 26);

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 226,
    stage: 23,
    title: 'Estelas de cometa en el cielo',
    hook: '¿Quieres colas luminosas dignas de videojuego con solo 2 líneas de código?',
    concept: [
      '<code>clearRect</code> borra el 100% del cuadro anterior. ¿Y si solo borraras el <b>15%</b>?',
      'Pintar un rectángulo oscuro semitransparente con <code>rgba(11, 14, 23, 0.14)</code> apaga el pasado poco a poco y regala estelas automáticas.'
    ],
    analogy: 'Es como fotografiar autos de noche con la cámara abierta un segundo: las luces dejan cintas brillantes que se van apagando.',
    observe: [
      'Cinco cometas de colores vuelan en curvas suaves por el cielo.',
      'Como usamos <code>clearRect</code>, solo ves bolitas sueltas sin cola.'
    ],
    mission: 'Reemplaza <code>ctx.clearRect(...)</code> por un fondo semitransparente con <code>rgba(...)</code> y <code>ctx.fillRect(0, 0, canvas.width, canvas.height)</code>.',
    steps: [
      'Borra la línea de <code>ctx.clearRect(...)</code>.',
      'En su lugar escribe <code>ctx.fillStyle = "rgba(11, 14, 23, 0.14)";</code>.',
      'Pinta todo el lienzo con <code>ctx.fillRect(0, 0, canvas.width, canvas.height);</code>.'
    ],
    checks: [
      { in: 'js', re: 'clearRect', not: true, hint: 'Quita ctx.clearRect para que no borre la estela de golpe' },
      { in: 'js', re: 'rgba\\s*\\([^)]*,\\s*0?\\.\\d+\\s*\\)', hint: 'Usa un color rgba con opacidad baja, por ejemplo rgba(11, 14, 23, 0.14)' },
      { in: 'js', re: 'fillRect\\s*\\(', hint: 'Pinta el velo semitransparente con ctx.fillRect(0, 0, canvas.width, canvas.height)' }
    ],
    challenges: [
      'Baja la opacidad a <code>0.04</code> para lograr estelas gigantes que casi pintan cuadros abstractos.',
      'Súbela a <code>0.35</code> para colas cortas y rápidas.'
    ],
    goldenRule: 'Un velo semitransparente en cada frame convierte cualquier punto en un cometa.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: #0b0e17;
  border: 1px solid #2b324a;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

const cometas = [
  { a: 0,   vel: 0.035, rx: 190, ry: 110, color: '#f87171', r: 6 },
  { a: 1.3, vel: 0.042, rx: 150, ry: 130, color: '#38bdf8', r: 5 },
  { a: 2.6, vel: -0.03, rx: 210, ry: 85,  color: '#facc15', r: 5.5 },
  { a: 4.1, vel: 0.05,  rx: 120, ry: 120, color: '#c084fc', r: 4.5 },
  { a: 5.2, vel: -0.045,rx: 175, ry: 95,  color: '#34d399', r: 5 }
];

function animar() {
  // Reemplaza clearRect por fillStyle rgba + fillRect
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const c of cometas) {
    c.a += c.vel;
    const x = canvas.width / 2 + Math.cos(c.a) * c.rx;
    const y = canvas.height / 2 + Math.sin(c.a * 1.5) * c.ry;

    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(x, y, c.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

const cometas = [
  { a: 0,   vel: 0.035, rx: 190, ry: 110, color: '#f87171', r: 6 },
  { a: 1.3, vel: 0.042, rx: 150, ry: 130, color: '#38bdf8', r: 5 },
  { a: 2.6, vel: -0.03, rx: 210, ry: 85,  color: '#facc15', r: 5.5 },
  { a: 4.1, vel: 0.05,  rx: 120, ry: 120, color: '#c084fc', r: 4.5 },
  { a: 5.2, vel: -0.045,rx: 175, ry: 95,  color: '#34d399', r: 5 }
];

function animar() {
  ctx.fillStyle = 'rgba(11, 14, 23, 0.14)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (const c of cometas) {
    c.a += c.vel;
    const x = canvas.width / 2 + Math.cos(c.a) * c.rx;
    const y = canvas.height / 2 + Math.sin(c.a * 1.5) * c.ry;

    ctx.fillStyle = c.color;
    ctx.beginPath();
    ctx.arc(x, y, c.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 227,
    stage: 23,
    title: 'El campo de fuerza repulsor',
    hook: '¿Puedes hacer que 90 partículas sientan pánico cuando acercas el cursor?',
    concept: [
      'Para saber qué tan cerca está una partícula del mouse medimos la distancia: <code>const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y)</code>.',
      'Si <code>dist &lt; 90</code>, la empujamos en dirección contraria sumando a su velocidad <code>p.vx</code> y <code>p.vy</code>.'
    ],
    analogy: 'Es como acercar dos imanes con el mismo polo: cuanto más los juntas, más fuerte se empujan.',
    observe: [
      'Mueve el mouse sobre el lienzo: aparece un aro rojo que representa tu campo de fuerza.',
      'Por ahora las bolitas pasan por encima del aro como si no existiera.'
    ],
    mission: 'Calcula la distancia entre cada partícula y el mouse con <code>Math.hypot(dx, dy)</code> y empuja <code>p.vx</code> y <code>p.vy</code> cuando esté a menos de 90 px.',
    steps: [
      'Calcula <code>const dx = p.x - mouse.x; const dy = p.y - mouse.y;</code> y <code>const dist = Math.hypot(dx, dy);</code>.',
      'Si <code>dist &lt; 90 &amp;&amp; dist &gt; 0</code>, calcula <code>const fuerza = (90 - dist) / 90;</code>.',
      'Empuja la partícula: <code>p.vx += (dx / dist) * fuerza * 1.4;</code> y <code>p.vy += (dy / dist) * fuerza * 1.4;</code>.'
    ],
    checks: [
      { in: 'js', re: 'Math\\.(hypot|sqrt)\\s*\\(', hint: 'Calcula la distancia al mouse con Math.hypot(dx, dy) o Math.sqrt(...)' },
      { in: 'js', re: 'p\\.vx\\s*[+-]=', hint: 'Empuja la partícula modificando p.vx cuando esté cerca del mouse' }
    ],
    challenges: [
      'Cambia <code>+=</code> por <code>-=</code> para invertir el imán y convertir el mouse en un agujero negro.',
      'Sube el radio del campo de fuerza de 90 a 150 píxeles.'
    ],
    goldenRule: 'Restar posiciones te da la dirección; Math.hypot te dice la distancia exacta.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: #0b0e17;
  border: 1px solid #2b324a;
  border-radius: 16px;
  cursor: none;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const mouse = { x: -999, y: -999 };

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * (canvas.width / r.width);
  mouse.y = (e.clientY - r.top) * (canvas.height / r.height);
});
canvas.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });

const puntos = Array.from({ length: 90 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 1.6,
  vy: (Math.random() - 0.5) * 1.6,
  r: 3 + Math.random() * 3
}));

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of puntos) {
    // TU TURNO: calcula la distancia al mouse y empuja la partícula si está a menos de 90 px

    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.97;
    p.vy *= 0.97;
    if (Math.abs(p.vx) < 0.35) p.vx = (Math.random() - 0.5) * 1.4;
    if (Math.abs(p.vy) < 0.35) p.vy = (Math.random() - 0.5) * 1.4;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (mouse.x > 0) {
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 90, 0, Math.PI * 2);
    ctx.stroke();
  }

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const mouse = { x: -999, y: -999 };

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * (canvas.width / r.width);
  mouse.y = (e.clientY - r.top) * (canvas.height / r.height);
});
canvas.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });

const puntos = Array.from({ length: 90 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 1.6,
  vy: (Math.random() - 0.5) * 1.6,
  r: 3 + Math.random() * 3
}));

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const p of puntos) {
    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 90 && dist > 0) {
      const fuerza = (90 - dist) / 90;
      p.vx += (dx / dist) * fuerza * 1.6;
      p.vy += (dy / dist) * fuerza * 1.6;
    }

    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.97;
    p.vy *= 0.97;
    if (Math.abs(p.vx) < 0.4) p.vx += (Math.random() - 0.5) * 0.2;
    if (Math.abs(p.vy) < 0.4) p.vy += (Math.random() - 0.5) * 0.2;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (mouse.x > 0) {
    ctx.strokeStyle = 'rgba(248, 113, 113, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mouse.x, mouse.y, 90, 0, Math.PI * 2);
    ctx.stroke();
  }

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 228,
    stage: 23,
    title: 'Red de estrellas conectadas',
    hook: '¿Has visto esos fondos futuristas con puntos que tejen telarañas al acercarse? Se hacen en 10 líneas.',
    concept: [
      'Comparamos cada estrella <code>i</code> con las siguientes <code>j = i + 1</code> usando un doble bucle.',
      'Si la distancia entre ellas es menor a <code>100</code>, trazamos una línea con <code>moveTo</code>, <code>lineTo</code> y <code>stroke</code>.'
    ],
    analogy: 'Es como amigos en una fiesta: cuando dos se acercan lo suficiente, se saludan con un hilo de luz que se borra al alejarse.',
    observe: [
      'Hay 42 estrellas flotando suavemente por el cielo oscuro.',
      'Cuando dos pasan muy cerca, todavía no se conectan entre sí.'
    ],
    mission: 'Conecta los pares de estrellas cercanas (<code>dist &lt; 100</code>) dibujando líneas con <code>ctx.moveTo</code>, <code>ctx.lineTo</code> y <code>ctx.stroke</code>.',
    steps: [
      'Después de mover los puntos, recorre pares con <code>for (let i = 0; i &lt; estrellas.length; i++)</code> y dentro <code>for (let j = i + 1; j &lt; estrellas.length; j++)</code>.',
      'Mide <code>const dist = Math.hypot(a.x - b.x, a.y - b.y)</code>.',
      'Si <code>dist &lt; 100</code>, dibuja: <code>ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();</code>.'
    ],
    checks: [
      { in: 'js', re: 'moveTo\\s*\\(', hint: 'Empieza cada línea en la primera estrella con ctx.moveTo(a.x, a.y)' },
      { in: 'js', re: 'lineTo\\s*\\(', hint: 'Lleva la línea hasta la segunda estrella con ctx.lineTo(b.x, b.y)' },
      { in: 'js', re: 'stroke\\s*\\(', hint: 'Pinta el trazo llamando a ctx.stroke()' }
    ],
    challenges: [
      'Haz que la opacidad de la línea dependa de la distancia: <code>1 - dist / 100</code> para que aparezca suave.',
      'Aumenta la distancia máxima a 140 y mira cómo se forma una red densa.'
    ],
    goldenRule: 'Un doble bucle con j = i + 1 compara todos los pares una sola vez sin repetir trabajo.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: radial-gradient(circle at 50% 50%, #151b2e, #090b12);
  border: 1px solid #2b324a;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

const estrellas = Array.from({ length: 42 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 1.4,
  vy: (Math.random() - 0.5) * 1.4
}));

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const e of estrellas) {
    e.x += e.vx;
    e.y += e.vy;
    if (e.x < 0 || e.x > canvas.width) e.vx *= -1;
    if (e.y < 0 || e.y > canvas.height) e.vy *= -1;
  }

  // TU TURNO: doble bucle para unir estrellas a menos de 100 px con moveTo, lineTo y stroke

  for (const e of estrellas) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(e.x, e.y, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');

const estrellas = Array.from({ length: 42 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 1.4,
  vy: (Math.random() - 0.5) * 1.4
}));

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const e of estrellas) {
    e.x += e.vx;
    e.y += e.vy;
    if (e.x < 0 || e.x > canvas.width) e.vx *= -1;
    if (e.y < 0 || e.y > canvas.height) e.vy *= -1;
  }

  for (let i = 0; i < estrellas.length; i++) {
    for (let j = i + 1; j < estrellas.length; j++) {
      const a = estrellas[i];
      const b = estrellas[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 100) {
        ctx.strokeStyle = \`rgba(248, 113, 113, \${(1 - dist / 100) * 0.8})\`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  for (const e of estrellas) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(e.x, e.y, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 229,
    stage: 23,
    title: 'Órbitas perfectas con seno y coseno',
    hook: '¿Miedo a la trigonometría del colegio? Aquí solo sirve para hacer círculos y olas hipnóticas.',
    concept: [
      '<code>Math.cos(angulo)</code> te da el movimiento horizontal de un círculo y <code>Math.sin(angulo)</code> te da el vertical.',
      'Solo sumas un poquito al ángulo en cada frame y multiplicas por el radio: <code>x = cx + Math.cos(a) * radio</code>.'
    ],
    analogy: 'Imagina la manecilla de un reloj: el ángulo es la hora, <code>cos</code> te dice qué tan a la derecha apunta y <code>sin</code> qué tan arriba o abajo.',
    observe: [
      'El sol brilla en el centro y sus tres anillos de órbita están trazados.',
      'Los tres planetas están congelados en fila a la derecha esperando girar.'
    ],
    mission: 'Usa <code>Math.cos(p.angulo)</code> para la <code>x</code> y <code>Math.sin(p.angulo)</code> para la <code>y</code> de cada planeta para poner el sistema solar en órbita.',
    steps: [
      'Dentro del bucle de <code>planetas</code>, aumenta el ángulo: <code>p.angulo += p.vel;</code>.',
      'Reemplaza <code>const x = cx + p.dist;</code> por <code>const x = cx + Math.cos(p.angulo) * p.dist;</code>.',
      'Reemplaza <code>const y = cy;</code> por <code>const y = cy + Math.sin(p.angulo) * p.dist;</code>.'
    ],
    checks: [
      { in: 'js', re: 'Math\\.cos\\s*\\(', hint: 'Usa Math.cos(p.angulo) para calcular la coordenada x del planeta' },
      { in: 'js', re: 'Math\\.sin\\s*\\(', hint: 'Usa Math.sin(p.angulo) para calcular la coordenada y del planeta' }
    ],
    challenges: [
      'Multiplica <code>p.dist</code> por <code>0.6</code> solo en la <code>y</code> para convertir las órbitas en elipses 3D.',
      'Agrega una luna que orbite alrededor del segundo planeta usando su <code>x</code> e <code>y</code> como centro.'
    ],
    goldenRule: 'coseno mueve en X, seno mueve en Y; juntos dibujan cualquier órbita u onda.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: radial-gradient(circle at 50% 50%, #17152b, #080910);
  border: 1px solid #2b324a;
  border-radius: 16px;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const cx = canvas.width / 2;
const cy = canvas.height / 2;

const planetas = [
  { dist: 65,  r: 8,  vel: 0.035, angulo: 0, color: '#38bdf8' },
  { dist: 110, r: 12, vel: 0.022, angulo: 2, color: '#f87171' },
  { dist: 155, r: 10, vel: 0.014, angulo: 4, color: '#c084fc' }
];

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Sol central
  ctx.shadowBlur = 35;
  ctx.shadowColor = '#facc15';
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  for (const p of planetas) {
    // Anillo guía
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.beginPath();
    ctx.arc(cx, cy, p.dist, 0, Math.PI * 2);
    ctx.stroke();

    // TU TURNO: avanza p.angulo y usa Math.cos y Math.sin
    const x = cx + p.dist;
    const y = cy;

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(x, y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const cx = canvas.width / 2;
const cy = canvas.height / 2;

const planetas = [
  { dist: 65,  r: 8,  vel: 0.035, angulo: 0, color: '#38bdf8' },
  { dist: 110, r: 12, vel: 0.022, angulo: 2, color: '#f87171' },
  { dist: 155, r: 10, vel: 0.014, angulo: 4, color: '#c084fc' }
];

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.shadowBlur = 35;
  ctx.shadowColor = '#facc15';
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  for (const p of planetas) {
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.beginPath();
    ctx.arc(cx, cy, p.dist, 0, Math.PI * 2);
    ctx.stroke();

    p.angulo += p.vel;
    const x = cx + Math.cos(p.angulo) * p.dist;
    const y = cy + Math.sin(p.angulo) * p.dist;

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(x, y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(animar);
}

animar();`
    }
  },

  {
    id: 230,
    stage: 23,
    title: 'JEFE: Show de fuegos artificiales',
    hook: 'Es hora de juntar TODO lo de Canvas en un espectáculo interactivo nocturno.',
    concept: [
      'Un fuego artificial tiene dos fases: un <b>cohete</b> que sube dejando estela y una <b>explosión</b> de 50 chispas en círculo con <code>cos</code> y <code>sin</code>.',
      'El velo <code>rgba</code> crea las colas de luz, la gravedad curva las chispas hacia abajo y <code>globalAlpha</code> las apaga suavemente.'
    ],
    analogy: 'Eres el director pirotécnico: cada click lanza un cohete y tú programaste la física exacta de su estallido.',
    observe: [
      'Los cohetes ya suben desde abajo cada vez que haces click (y automáticamente cada 1.6s).',
      'Al llegar arriba desaparecen en silencio sin estela ni explosión.'
    ],
    mission: 'Completa el show: cambia <code>clearRect</code> por un velo <code>rgba</code> para estelas, crea las chispas radiales con <code>Math.cos</code>/<code>Math.sin</code> dentro de <code>estallar()</code> y desvanécelas con <code>ctx.globalAlpha</code>.',
    steps: [
      'En <code>animar()</code>, sustituye <code>clearRect</code> por <code>ctx.fillStyle = "rgba(9, 11, 20, 0.2)"; ctx.fillRect(0, 0, canvas.width, canvas.height);</code>.',
      'En <code>estallar(x, y, color)</code>, usa un bucle de 50 chispas con ángulo aleatorio y velocidades <code>Math.cos(ang) * vel</code> y <code>Math.sin(ang) * vel</code>.',
      'Al dibujar las chispas, aplica <code>ctx.globalAlpha = Math.max(0, ch.vida)</code> y restablece a <code>1</code> al final.'
    ],
    checks: [
      { in: 'js', re: 'rgba\\s*\\([^)]*,\\s*0?\\.\\d+\\s*\\)', hint: 'Usa fillStyle con rgba semitransparente para dejar estelas luminosas' },
      { in: 'js', re: 'Math\\.cos\\s*\\(', hint: 'Usa Math.cos y Math.sin dentro de estallar() para repartir las chispas en círculo' },
      { in: 'js', re: 'globalAlpha', hint: 'Aplica ctx.globalAlpha para que las chispas se apaguen poco a poco' }
    ],
    challenges: [
      'Haz que cada explosión tenga un segundo anillo interior más lento y de color blanco.',
      'Dispara 3 cohetes seguidos en abanico con un solo click.'
    ],
    goldenRule: 'Cuando combinas arrays, estelas, trigonometría y vida útil, un simple canvas se vuelve cine.',
    libs: [],
    html: `<canvas id="lienzo" width="520" height="350"></canvas>`,
    css: `canvas {
  background: #090b14;
  border: 1px solid #2b324a;
  border-radius: 16px;
  cursor: pointer;
  max-width: 100%;
}`,
    js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const colores = ['#f87171', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#e879f9'];

let cohetes = [];
let chispas = [];

function lanzar(tx, ty) {
  cohetes.push({
    x: tx,
    y: canvas.height,
    ty,
    vy: -7.5,
    color: colores[Math.floor(Math.random() * colores.length)]
  });
}

function estallar(x, y, color) {
  // TU TURNO: agrega 50 chispas en círculo usando Math.cos y Math.sin
}

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (canvas.width / r.width);
  const y = (e.clientY - r.top) * (canvas.height / r.height);
  lanzar(x, y);
});

lanzar(260, 120);
setInterval(() => lanzar(80 + Math.random() * 360, 70 + Math.random() * 130), 1600);

function animar() {
  // TU TURNO: cambia clearRect por un velo rgba semitransparente
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const c of cohetes) {
    c.y += c.vy;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(c.x, c.y, 3, 0, Math.PI * 2);
    ctx.fill();
    if (c.y <= c.ty) {
      c.listo = true;
      estallar(c.x, c.y, c.color);
    }
  }
  cohetes = cohetes.filter(c => !c.listo);

  for (const ch of chispas) {
    ch.x += ch.vx;
    ch.y += ch.vy;
    ch.vx *= 0.97;
    ch.vy = ch.vy * 0.97 + 0.08;
    ch.vida -= 0.016;

    // TU TURNO: desvanece cada chispa según su vida restante
    ctx.fillStyle = ch.color;
    ctx.beginPath();
    ctx.arc(ch.x, ch.y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  chispas = chispas.filter(ch => ch.vida > 0);

  requestAnimationFrame(animar);
}

animar();`,
    solution: {
      js: `const canvas = document.getElementById('lienzo');
const ctx = canvas.getContext('2d');
const colores = ['#f87171', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#e879f9'];

let cohetes = [];
let chispas = [];

function lanzar(tx, ty) {
  cohetes.push({
    x: tx,
    y: canvas.height,
    ty,
    vy: -7.5,
    color: colores[Math.floor(Math.random() * colores.length)]
  });
}

function estallar(x, y, color) {
  for (let i = 0; i < 55; i++) {
    const ang = Math.random() * Math.PI * 2;
    const vel = 1 + Math.random() * 5.2;
    chispas.push({
      x, y,
      vx: Math.cos(ang) * vel,
      vy: Math.sin(ang) * vel,
      color,
      vida: 1
    });
  }
}

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * (canvas.width / r.width);
  const y = (e.clientY - r.top) * (canvas.height / r.height);
  lanzar(x, y);
});

lanzar(260, 120);
setInterval(() => lanzar(80 + Math.random() * 360, 70 + Math.random() * 130), 1600);

function animar() {
  ctx.fillStyle = 'rgba(9, 11, 20, 0.2)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (const c of cohetes) {
    c.y += c.vy;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(c.x, c.y, 3, 0, Math.PI * 2);
    ctx.fill();
    if (c.y <= c.ty) {
      c.listo = true;
      estallar(c.x, c.y, c.color);
    }
  }
  cohetes = cohetes.filter(c => !c.listo);

  for (const ch of chispas) {
    ch.x += ch.vx;
    ch.y += ch.vy;
    ch.vx *= 0.97;
    ch.vy = ch.vy * 0.97 + 0.08;
    ch.vida -= 0.016;

    ctx.globalAlpha = Math.max(0, ch.vida);
    ctx.fillStyle = ch.color;
    ctx.beginPath();
    ctx.arc(ch.x, ch.y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  chispas = chispas.filter(ch => ch.vida > 0);

  requestAnimationFrame(animar);
}

animar();`
    }
  }
]);
