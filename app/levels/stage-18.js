// Etapa 18 · Nivel Leyenda (GSAP Pro + Proyectos) — niveles 171-180
LAB.addLevels([
  {
    id: 171,
    stage: 18,
    title: 'Despertar al hacer scroll',
    hook: '¿Por qué animar una tarjeta que el usuario todavía no ve? Haz que cobre vida justo al aparecer.',
    concept: [
      '<b>ScrollTrigger</b> es el plugin de GSAP que dispara animaciones cuando un elemento entra en pantalla.',
      'Primero lo registras con <code>gsap.registerPlugin(ScrollTrigger)</code> y luego agregas <code>scrollTrigger: { trigger, start }</code> a tu animación.'
    ],
    analogy: 'Es una luz con sensor de movimiento en un pasillo: solo se enciende cuando llegas a ese tramo.',
    observe: [
      'Haz scroll hacia abajo en la vista previa: la flecha de arriba rebota, pero las 3 tarjetas de abajo ya están quietas.',
      'Con <code>ScrollTrigger</code>, cada tarjeta saltará en escena justo al acercarte.'
    ],
    mission: 'Anima cada <code>.tarjeta</code> con <code>scrollTrigger: { trigger: card, start: \'top 85%\' }</code> para que aparezcan al bajar.',
    steps: [
      'Recorre las tarjetas con <code>gsap.utils.toArray(\'.tarjeta\').forEach(card => { ... })</code>.',
      'Dentro, usa <code>gsap.from(card, { y: 40, opacity: 0, duration: 0.7, scrollTrigger: { trigger: card, start: \'top 85%\' } })</code>.',
      'Haz scroll arriba y abajo para comprobar el disparo.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*ScrollTrigger', hint: 'Registra el plugin con gsap.registerPlugin(ScrollTrigger)' },
      { in: 'js', re: 'scrollTrigger\\s*:\\s*\\{', hint: 'Agrega un objeto scrollTrigger: { ... } a la animación' },
      { in: 'js', re: 'start\\s*:', hint: 'Define cuándo arranca con start: "top 85%"' }
    ],
    challenges: [
      'Agrega toggleActions: "play none none reverse" para que se oculten al volver a subir.',
      'Cambia start a "top 65%" para disparar más tarde, cuando la tarjeta ya esté bien dentro.',
      'Agrega markers: true temporalmente para ver las líneas guía de ScrollTrigger.'
    ],
    goldenRule: 'ScrollTrigger conecta cualquier animación de GSAP con la posición real del scroll.',
    libs: ['gsap', 'ScrollTrigger'],
    html: `<section class="intro">
  <span class="tag">ETAPA 10 · NIVEL LEYENDA</span>
  <h2>Desliza hacia abajo</h2>
  <div class="flecha">↓</div>
</section>
<section class="lista">
  <article class="tarjeta"><span>01</span><h3>Sensor de entrada</h3><p>Despierta justo cuando el ojo llega.</p></article>
  <article class="tarjeta"><span>02</span><h3>Cero cálculos</h3><p>GSAP mide el scroll y la pantalla por ti.</p></article>
  <article class="tarjeta"><span>03</span><h3>Suave a 60 fps</h3><p>Sin eventos scroll pesados a mano.</p></article>
</section>`,
    css: `body { display: block; padding: 24px; }
.intro {
  height: 380px; display: grid; place-items: center; align-content: center; gap: 10px;
  text-align: center;
}
.tag {
  font-size: 11px; font-weight: 800; letter-spacing: .16em;
  color: #e879f9; background: #e879f922; padding: 5px 12px; border-radius: 999px;
}
.intro h2 { margin: 0; font-size: 28px; }
.flecha { font-size: 28px; color: #e879f9; }
.lista { display: grid; gap: 28px; max-width: 440px; margin: 0 auto 140px; }
.tarjeta {
  padding: 22px; border-radius: 20px;
  background: linear-gradient(145deg, #1b2036, #14182a);
  border: 1px solid #353f66;
}
.tarjeta span { font-size: 12px; font-weight: 800; color: #e879f9; }
.tarjeta h3 { margin: 6px 0 4px; font-size: 20px; }
.tarjeta p { margin: 0; font-size: 13px; color: #94a3b8; }`,
    js: `gsap.registerPlugin(ScrollTrigger);

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

// Anima cada .tarjeta con ScrollTrigger al entrar en pantalla`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger);

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

gsap.utils.toArray('.tarjeta').forEach((card) => {
  gsap.from(card, {
    y: 44,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: card,
      start: 'top 85%'
    }
  });
});`
    }
  },

  {
    id: 172,
    stage: 18,
    title: 'El dedo controla el tiempo',
    hook: '¿Y si la animación no corriera con el reloj, sino con la rueda de tu mouse?',
    concept: [
      '<code>scrub: true</code> ata el progreso de la animación directamente al scroll: si bajas lento, avanza lento; si subes, retrocede.',
      'Si pones un número como <code>scrub: 1</code>, GSAP le añade 1 segundo de inercia sedosa para que se sienta como mantequilla.'
    ],
    analogy: 'Es arrastrar la barra de tiempo de un video con el dedo: tú decides la velocidad y la dirección.',
    observe: [
      'Baja por la página: el cubo neón arranca solo a velocidad fija y ya no te hace caso aunque subas.',
      'Le falta <code>scrub</code> para obedecer tu scroll.'
    ],
    mission: 'Agrega <code>scrub: 1</code> (o <code>scrub: true</code>) dentro de <code>scrollTrigger</code> en la animación de <code>.satelite</code>.',
    steps: [
      'Busca el bloque <code>scrollTrigger: { ... }</code> en la pestaña JS.',
      'Añade la línea <code>scrub: 1</code>.',
      'Baja y sube despacio: mira cómo el satélite y la barra obedecen tu ritmo exacto.'
    ],
    checks: [
      { in: 'js', re: 'scrub\\s*:\\s*(true|\\d*\\.?\\d+)', hint: 'Agrega scrub: 1 o scrub: true dentro de scrollTrigger' }
    ],
    challenges: [
      'Compara scrub: true (instantáneo) contra scrub: 1.5 (súper suave y elástico).',
      'Agrega scale: 1.4 al satélite para que crezca mientras gira.',
      'Anima también .barra con scaleX: 1 y scrub: true para una barra de progreso real.'
    ],
    goldenRule: 'scrub convierte el scroll del usuario en el volante directo de tu animación.',
    libs: ['gsap', 'ScrollTrigger'],
    html: `<div class="barra"></div>
<section class="bloque">
  <h2>Baja despacio ↓</h2>
  <p>El satélite aún ignora tu velocidad de scroll.</p>
</section>
<section class="pista">
  <div class="satelite">🛰️</div>
</section>
<section class="bloque">
  <h2>¡Meta alcanzada!</h2>
  <p>Prueba subir y bajar varias veces.</p>
</section>`,
    css: `body { display: block; }
.barra {
  position: fixed; top: 0; left: 0; right: 0; height: 4px;
  background: linear-gradient(90deg, #22d3ee, #e879f9);
  transform-origin: left center; transform: scaleX(0.15); z-index: 10;
}
.bloque {
  height: 320px; display: grid; place-items: center; align-content: center;
  text-align: center; padding: 24px;
}
.bloque h2 { margin: 0 0 6px; font-size: 26px; }
.bloque p { margin: 0; color: #94a3b8; font-size: 14px; }
.pista {
  height: 460px; display: flex; align-items: center; padding: 0 40px;
  background: radial-gradient(circle at center, #1c223c, #11131a);
  border-block: 1px solid #2a3354;
}
.satelite {
  width: 82px; height: 82px; border-radius: 22px;
  display: grid; place-items: center; font-size: 38px;
  background: linear-gradient(135deg, #e879f9, #38bdf8);
  box-shadow: 0 0 32px rgba(232,121,249,.5);
}`,
    js: `gsap.registerPlugin(ScrollTrigger);

gsap.to('.satelite', {
  x: 340,
  rotation: 360,
  ease: 'none',
  scrollTrigger: {
    trigger: '.pista',
    start: 'top 75%',
    end: 'bottom 25%'
    // Agrega scrub aquí
  }
});`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger);

gsap.to('.satelite', {
  x: 340,
  rotation: 360,
  ease: 'none',
  scrollTrigger: {
    trigger: '.pista',
    start: 'top 75%',
    end: 'bottom 25%',
    scrub: 1
  }
});`
    }
  },

  {
    id: 173,
    stage: 18,
    title: 'Escenario congelado',
    hook: '¿Cómo hacen las webs de Apple para congelar un producto en pantalla mientras todo cambia a tu alrededor?',
    concept: [
      '<code>pin: true</code> clava una sección en su sitio mientras el usuario sigue haciendo scroll durante la distancia que tú definas (por ejemplo <code>end: "+=500"</code>).',
      'Cuando termina la animación de la timeline, la sección se suelta y la página sigue bajando con normalidad.'
    ],
    analogy: 'Es como clavar un lienzo en un caballete: pintas toda la escena en el mismo lugar y solo cuando acabas pasas a la siguiente sala.',
    observe: [
      'Baja despacio: el portal morado se transforma, pero se escapa por arriba de la pantalla antes de que puedas verlo completo.',
      'Necesita <code>pin: true</code> para quedarse fijo frente a ti.'
    ],
    mission: 'Agrega <code>pin: true</code> dentro de <code>scrollTrigger</code> para clavar <code>.escenario</code> mientras ocurre toda la transformación.',
    steps: [
      'Localiza <code>scrollTrigger: { ... }</code> en la timeline de la pestaña JS.',
      'Agrega <code>pin: true</code> debajo de <code>scrub: 1</code>.',
      'Haz scroll hacia abajo y mira cómo la escena queda clavada hasta completar el giro y el zoom.'
    ],
    checks: [
      { in: 'js', re: 'pin\\s*:\\s*true', hint: 'Agrega pin: true dentro de scrollTrigger' }
    ],
    challenges: [
      'Cambia end a "+=900" para alargar la historia y hacerla más cinematográfica.',
      'Agrega un paso extra en la timeline que cambie el borde del portal a "#22d3ee".',
      'Anima .etiqueta para que aparezca con scale: 1 justo al final de la timeline.'
    ],
    goldenRule: 'pin: true + scrub: 1 + timeline es la fórmula secreta del storytelling de scroll.',
    libs: ['gsap', 'ScrollTrigger'],
    html: `<section class="tapa">
  <h2>Baja para fijar el escenario ↓</h2>
</section>
<section class="escenario">
  <div class="portal">
    <div class="nucleo">🌀</div>
  </div>
  <h3 class="etiqueta">PORTAL ABIERTO</h3>
</section>
<section class="tapa">
  <h2>¡Escena liberada!</h2>
</section>`,
    css: `body { display: block; }
.tapa {
  height: 300px; display: grid; place-items: center; text-align: center;
  color: #94a3b8;
}
.escenario {
  height: 460px; display: grid; place-items: center; align-content: center; gap: 20px;
  background: radial-gradient(circle, #24193d, #11131a 72%);
  border-block: 1px solid #3c2a63;
}
.portal {
  width: 130px; height: 130px; border-radius: 32px;
  display: grid; place-items: center; font-size: 54px;
  background: linear-gradient(135deg, #e879f9, #6366f1);
  box-shadow: 0 0 42px rgba(232,121,249,.55);
}
.etiqueta {
  margin: 0; font-size: 22px; letter-spacing: .2em; color: #e879f9; opacity: 0;
}`,
    js: `gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.escenario',
    start: 'top top',
    end: '+=550',
    scrub: 1
    // Fija esta sección en pantalla aquí
  }
});

tl.to('.portal', { rotation: 360, scale: 1.5, borderRadius: '50%' })
  .to('.etiqueta', { opacity: 1, y: -6 });`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.escenario',
    start: 'top top',
    end: '+=550',
    scrub: 1,
    pin: true
  }
});

tl.to('.portal', { rotation: 360, scale: 1.5, borderRadius: '50%' })
  .to('.etiqueta', { opacity: 1, y: -6 });`
    }
  },

  {
    id: 174,
    stage: 18,
    title: 'Romper palabras en chispas',
    hook: '¿Alguna vez viste un titular donde cada letra salta como si tuviera vida propia? No necesitas escribir 20 spans a mano.',
    concept: [
      '<b>SplitText</b> parte cualquier texto en letras (<code>chars</code>), palabras (<code>words</code>) o líneas (<code>lines</code>) automáticamente.',
      'Solo llamas a <code>const split = SplitText.create(".titulo", { type: "chars" })</code> y luego animas <code>split.chars</code> con <code>stagger</code>.'
    ],
    analogy: 'Es como desarmar un collar de perlas en un segundo para poder lanzar cada perla por separado.',
    observe: [
      'Ahora mismo el titular aparece entero como una sola foto plana.',
      'Pulsa "Repetir" y nota lo diferente que será cuando cada letra entre por su cuenta.'
    ],
    mission: 'Divide <code>.titulo</code> con <code>SplitText.create(\'.titulo\', { type: \'chars\' })</code> y anima <code>split.chars</code> con <code>stagger</code>.',
    steps: [
      'Registra el plugin arriba con <code>gsap.registerPlugin(SplitText)</code>.',
      'Crea <code>const split = SplitText.create(\'.titulo\', { type: \'chars\' });</code>.',
      'Anima <code>split.chars</code> con <code>gsap.from(split.chars, { y: 40, opacity: 0, stagger: 0.04, ease: \'back.out(1.8)\' })</code>.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*SplitText', hint: 'Registra SplitText con gsap.registerPlugin(SplitText)' },
      { in: 'js', re: '(SplitText\\.create|new\\s+SplitText)\\s*\\(', hint: 'Usa SplitText.create() o new SplitText() sobre .titulo' },
      { in: 'js', re: '\\.chars', hint: 'Anima las letras usando split.chars' }
    ],
    challenges: [
      'Agrega rotationX: -90 en gsap.from(split.chars, ...) para un giro 3D letra por letra.',
      'Cambia stagger a { each: 0.04, from: "random" } para una entrada estilo hacker.',
      'Prueba type: "words" y anima split.words para un efecto más sobrio y editorial.'
    ],
    goldenRule: 'SplitText convierte cualquier frase plana en decenas de piezas animables en dos líneas.',
    libs: ['gsap', 'SplitText'],
    html: `<div class="escena">
  <span class="sub">TIPOGRAFÍA CINÉTICA</span>
  <h1 class="titulo">NIVEL LEYENDA</h1>
  <button id="replay">↻ Repetir letras</button>
</div>`,
    css: `.escena { display: grid; gap: 18px; place-items: center; text-align: center; }
.sub { font-size: 11px; letter-spacing: .24em; color: #e879f9; font-weight: 800; }
.titulo {
  margin: 0; font-size: 46px; font-weight: 900; letter-spacing: .04em;
  color: #f8fafc; text-shadow: 0 0 28px rgba(232,121,249,.4);
}
button {
  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #e879f9; color: #16091f;
}`,
    js: `gsap.registerPlugin(SplitText);

function animar() {
  // Ahora anima todo el bloque junto. Cámbialo para usar SplitText y animar .chars
  gsap.fromTo('.titulo', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });
}

animar();
document.getElementById('replay').addEventListener('click', animar);`,
    solution: {
      js: `gsap.registerPlugin(SplitText);

const split = SplitText.create('.titulo', { type: 'chars' });

function animar() {
  gsap.fromTo(split.chars,
    { y: 42, opacity: 0, scale: 0.7 },
    { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.04, ease: 'back.out(1.8)' }
  );
}

animar();
document.getElementById('replay').addEventListener('click', animar);`
    }
  },

  {
    id: 175,
    stage: 18,
    title: 'Agarrar y lanzar con peso',
    hook: 'Arrastrar algo que se frena en seco se siente de plástico. ¿Puedes darle física de mesa de air hockey?',
    concept: [
      '<b>Draggable</b> permite agarrar y mover cualquier elemento con mouse o dedo dentro de unos límites (<code>bounds</code>).',
      'Si sumas <b>InertiaPlugin</b> y activas <code>inertia: true</code>, al soltar el objeto sigue deslizándose con su propia velocidad y rebota suave en las paredes.'
    ],
    analogy: 'Sin inercia es empujar un ladrillo sobre lija; con inercia es lanzar un disco sobre hielo.',
    observe: [
      'Agarra el disco brillante y lánzalo fuerte: en cuanto sueltas el clic, se clava en seco.',
      'Con <code>InertiaPlugin</code>, el lanzamiento cobrará peso real.'
    ],
    mission: 'Registra <code>InertiaPlugin</code> junto a <code>Draggable</code> y añade <code>inertia: true</code> dentro de <code>Draggable.create()</code>.',
    steps: [
      'Actualiza el registro a <code>gsap.registerPlugin(Draggable, InertiaPlugin);</code>.',
      'Agrega <code>inertia: true</code> en el objeto de opciones de <code>Draggable.create()</code>.',
      'Lanza el disco contra los bordes de la mesa para sentir la física.'
    ],
    checks: [
      { in: 'js', re: 'InertiaPlugin', hint: 'Registra InertiaPlugin con gsap.registerPlugin(Draggable, InertiaPlugin)' },
      { in: 'js', re: 'inertia\\s*:\\s*true', hint: 'Activa inertia: true dentro de Draggable.create()' }
    ],
    challenges: [
      'Agrega edgeResistance: 0.85 para que las paredes se sientan más elásticas al chocar.',
      'Agrega type: "rotation" en un segundo experimento para crear una ruleta giratoria con inercia.',
      'Añade onDragStart() que agrande el disco a scale: 1.12 y onDragEnd() que lo devuelva a 1.'
    ],
    goldenRule: 'Draggable te da el agarre; InertiaPlugin te da el tacto de objeto real.',
    libs: ['gsap', 'Draggable', 'InertiaPlugin'],
    html: `<div class="mesa">
  <span class="ayuda">Agarra y lanza el disco</span>
  <div class="disco">🛸</div>
</div>`,
    css: `.mesa {
  position: relative; width: 480px; height: 320px; border-radius: 26px;
  display: grid; place-items: center; overflow: hidden;
  background: radial-gradient(circle at center, #1c2440, #0f1322);
  border: 2px solid #35416b; box-shadow: inset 0 0 40px rgba(34,211,238,.12);
}
.ayuda {
  position: absolute; bottom: 14px; font-size: 12px; color: #64748b;
  pointer-events: none; user-select: none;
}
.disco {
  width: 78px; height: 78px; border-radius: 50%; cursor: grab;
  display: grid; place-items: center; font-size: 34px; user-select: none;
  background: linear-gradient(135deg, #e879f9, #22d3ee);
  box-shadow: 0 0 30px rgba(34,211,238,.55);
}
.disco:active { cursor: grabbing; }`,
    js: `gsap.registerPlugin(Draggable);

Draggable.create('.disco', {
  bounds: '.mesa'
  // Activa el deslizamiento con peso aquí (y registra el plugin de inercia arriba)
});`,
    solution: {
      js: `gsap.registerPlugin(Draggable, InertiaPlugin);

Draggable.create('.disco', {
  bounds: '.mesa',
  inertia: true
});`
    }
  },

  {
    id: 176,
    stage: 18,
    title: 'Teletransportación suave',
    hook: 'Cambiar el orden de una cuadrícula CSS suele provocar un salto feo. ¿Cómo lo vuelve fluido Flip?',
    concept: [
      '<b>Flip</b> hace un truco de tres pasos: toma una "foto" de dónde estaba cada caja (<code>Flip.getState</code>), tú cambias el HTML o las clases CSS, y luego <code>Flip.from(state)</code> anima el viaje desde las posiciones viejas hasta las nuevas.',
      'Sirve para reordenar tarjetas, filtrar galerías o pasar un elemento de una cuadrícula a una lista sin calcular un solo pixel.'
    ],
    analogy: 'Es como fotografiar las piezas de ajedrez, moverlas en el tablero y pedirle a GSAP que grabe cómo volaron hasta su nueva casilla.',
    observe: [
      'Pulsa "Mezclar tarjetas": las 6 cartas cambian de orden de golpe, teletransportándose.',
      'Con <code>Flip.getState()</code> y <code>Flip.from()</code> se deslizarán cruzándose con estilo.'
    ],
    mission: 'Antes de mezclar el DOM, guarda el estado con <code>const state = Flip.getState(\'.carta\')</code> y después anima el cambio con <code>Flip.from(state, { ... })</code>.',
    steps: [
      'Al inicio de <code>mezclar()</code>, guarda <code>const state = Flip.getState(\'.carta\');</code>.',
      'Deja el bucle que reordena las cartas en el contenedor.',
      'Al final de <code>mezclar()</code>, llama a <code>Flip.from(state, { duration: 0.65, ease: \'power2.inOut\', stagger: 0.04 });</code>.'
    ],
    checks: [
      { in: 'js', re: 'Flip\\.getState\\s*\\(', hint: 'Captura las posiciones iniciales con Flip.getState(".carta")' },
      { in: 'js', re: 'Flip\\.from\\s*\\(', hint: 'Anima hacia el nuevo layout con Flip.from(state, { ... })' }
    ],
    challenges: [
      'Agrega absolute: true en Flip.from() y mira cómo cambia cuando las tarjetas cambian de tamaño.',
      'Añade un segundo botón que alterne una clase .lista en .grid (1 columna vs 3 columnas) usando el mismo Flip.',
      'Cambia ease a "back.out(1.2)" para que cada carta rebote al caer en su nuevo hueco.'
    ],
    goldenRule: 'Foto antes (getState) → cambia el DOM/CSS → anima el salto (Flip.from).',
    libs: ['gsap', 'Flip'],
    html: `<div class="wrap">
  <div class="grid">
    <div class="carta c1">01</div>
    <div class="carta c2">02</div>
    <div class="carta c3">03</div>
    <div class="carta c4">04</div>
    <div class="carta c5">05</div>
    <div class="carta c6">06</div>
  </div>
  <button id="mix">🔀 Mezclar tarjetas</button>
</div>`,
    css: `.wrap { display: grid; gap: 22px; place-items: center; }
.grid { display: grid; grid-template-columns: repeat(3, 108px); gap: 14px; }
.carta {
  height: 92px; border-radius: 18px; display: grid; place-items: center;
  font-size: 26px; font-weight: 900; color: #0b1020;
  box-shadow: 0 12px 24px rgba(0,0,0,.35);
}
.c1 { background: #22d3ee; } .c2 { background: #a78bfa; } .c3 { background: #f472b6; }
.c4 { background: #34d399; } .c5 { background: #fbbf24; } .c6 { background: #fb923c; }
button {
  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #e8e8f0; color: #11131a;
}`,
    js: `gsap.registerPlugin(Flip);
const grid = document.querySelector('.grid');

function mezclar() {
  // 1. Toma la foto de posiciones antes de mover el DOM

  const cartas = gsap.utils.toArray('.carta');
  gsap.utils.shuffle(cartas).forEach((c) => grid.appendChild(c));

  // 2. Anima el viaje desde la foto anterior
}

document.getElementById('mix').addEventListener('click', mezclar);`,
    solution: {
      js: `gsap.registerPlugin(Flip);
const grid = document.querySelector('.grid');

function mezclar() {
  const state = Flip.getState('.carta');

  const cartas = gsap.utils.toArray('.carta');
  gsap.utils.shuffle(cartas).forEach((c) => grid.appendChild(c));

  Flip.from(state, {
    duration: 0.65,
    ease: 'power2.inOut',
    stagger: 0.04
  });
}

document.getElementById('mix').addEventListener('click', mezclar);`
    }
  },

  {
    id: 177,
    stage: 18,
    title: 'Volar sobre rieles invisibles',
    hook: 'Mover algo en línea recta es fácil. ¿Y hacer que un avión siga una montaña rusa girando en cada curva?',
    concept: [
      '<b>MotionPathPlugin</b> obliga a cualquier elemento HTML o SVG a viajar pegado a un <code>&lt;path&gt;</code> SVG.',
      'Con <code>align: "#ruta"</code> lo coloca sobre la línea y con <code>autoRotate: true</code> inclina su nariz automáticamente en cada curva.'
    ],
    analogy: 'Es poner un carrito de montaña rusa sobre las vías: tú solo dibujas la vía y él se inclina solo.',
    observe: [
      'Hay una pista curva brillante dibujada en SVG, pero la nave ignora la curva y cruza en línea recta.',
      'Con <code>motionPath</code> seguirá el circuito exacto.'
    ],
    mission: 'Reemplaza el movimiento recto por <code>motionPath: { path: \'#ruta\', align: \'#ruta\', alignOrigin: [0.5, 0.5], autoRotate: true }</code>.',
    steps: [
      'Registra el plugin con <code>gsap.registerPlugin(MotionPathPlugin);</code>.',
      'Dentro de <code>gsap.to(\'.nave\', { ... })</code>, quita <code>x: 360</code>.',
      'Agrega <code>motionPath: { path: \'#ruta\', align: \'#ruta\', alignOrigin: [0.5, 0.5], autoRotate: true }</code>.'
    ],
    checks: [
      { in: 'js', re: 'motionPath\\s*:\\s*\\{', hint: 'Usa la propiedad motionPath: { ... } en gsap.to()' },
      { in: 'js', re: 'autoRotate\\s*:\\s*true', hint: 'Activa autoRotate: true para que la nave gire con la curva' }
    ],
    challenges: [
      'Prueba start: 0.15, end: 0.85 dentro de motionPath para volar solo en el tramo central.',
      'Agrega yoyo: true para que la nave haga ida y vuelta por la pista.',
      'Cambia autoRotate: true por autoRotate: 90 si quieres girar la orientación base.'
    ],
    goldenRule: 'MotionPathPlugin convierte cualquier trazo SVG en una autopista para tus elementos.',
    libs: ['gsap', 'MotionPathPlugin'],
    html: `<div class="escena">
  <svg viewBox="0 0 460 260" width="460" height="260">
    <path id="ruta" d="M 40,200 C 110,30 220,30 230,130 C 240,230 360,230 420,60"
      fill="none" stroke="#334155" stroke-width="4" stroke-dasharray="8 8" />
  </svg>
  <div class="nave">➤</div>
</div>`,
    css: `.escena { position: relative; width: 460px; height: 260px; }
svg { display: block; overflow: visible; }
.nave {
  position: absolute; top: 0; left: 0;
  width: 44px; height: 44px; border-radius: 50%;
  display: grid; place-items: center; font-size: 22px;
  background: linear-gradient(135deg, #22d3ee, #e879f9);
  color: #0b1020; box-shadow: 0 0 24px rgba(34,211,238,.65);
}`,
    js: `gsap.registerPlugin(MotionPathPlugin);

gsap.to('.nave', {
  x: 360,
  duration: 3.2,
  repeat: -1,
  ease: 'power1.inOut'
});`,
    solution: {
      js: `gsap.registerPlugin(MotionPathPlugin);

gsap.to('.nave', {
  duration: 3.2,
  repeat: -1,
  ease: 'power1.inOut',
  motionPath: {
    path: '#ruta',
    align: '#ruta',
    alignOrigin: [0.5, 0.5],
    autoRotate: true
  }
});`
    }
  },

  {
    id: 178,
    stage: 18,
    title: 'Dibujar y mutar vectores',
    hook: 'Antes calculabas stroke-dasharray a mano y rezabas para que coincidieran los puntos. GSAP borra ese dolor.',
    concept: [
      '<b>DrawSVGPlugin</b> dibuja cualquier línea SVG con una sola propiedad: <code>drawSVG: 0</code> (o <code>"0% 100%"</code>), sin medir longitudes.',
      '<b>MorphSVGPlugin</b> transforma un <code>&lt;path&gt;</code> en otro completamente distinto (<code>morphSVG: "#estrella"</code>), aunque tengan distinta cantidad de puntos.'
    ],
    analogy: 'DrawSVG es un lápiz fantasma que traza el contorno; MorphSVG es plastilina digital que cambia de figura sin cortes.',
    observe: [
      'El anillo exterior ya se dibuja solo gracias a <code>DrawSVGPlugin</code>.',
      'El rayo del centro sigue quieto: pulsa "Mutar figura" cuando conectes <code>MorphSVGPlugin</code>.'
    ],
    mission: 'Registra <code>MorphSVGPlugin</code> y usa <code>morphSVG: \'#estrella\'</code> para transformar <code>#forma</code> en una estrella.',
    steps: [
      'Registra ambos plugins: <code>gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);</code>.',
      'Dentro de <code>mutar()</code>, anima <code>#forma</code> con <code>gsap.to(\'#forma\', { morphSVG: \'#estrella\', duration: 0.9, ease: \'elastic.out(1, 0.5)\' })</code>.',
      'Pulsa el botón para alternar entre rayo y estrella.'
    ],
    checks: [
      { in: 'js', re: 'MorphSVGPlugin', hint: 'Registra MorphSVGPlugin con gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin)' },
      { in: 'js', re: 'morphSVG\\s*:', hint: 'Usa la propiedad morphSVG: "#estrella" en gsap.to()' }
    ],
    challenges: [
      'Cambia drawSVG: 0 por drawSVG: "50% 50%" para que el anillo se dibuje abriéndose desde arriba.',
      'Anima también fill: "#fbbf24" durante el morph para que la estrella brille en dorado.',
      'Prueba morphSVG: { shape: "#estrella", type: "rotational" } para una mutación más orgánica.'
    ],
    goldenRule: 'DrawSVG traza cualquier línea en una línea de código; MorphSVG derrite cualquier forma en otra.',
    libs: ['gsap', 'DrawSVGPlugin', 'MorphSVGPlugin'],
    html: `<div class="escena">
  <svg viewBox="0 0 200 200" width="210" height="210">
    <circle id="marco" cx="100" cy="100" r="84" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round" />
    <path id="forma" fill="#e879f9" d="M112 36 L62 108 L98 108 L86 164 L138 92 L102 92 Z" />
    <path id="estrella" visibility="hidden" d="M100 34 L119 76 L165 81 L130 112 L140 158 L100 134 L60 158 L70 112 L35 81 L81 76 Z" />
  </svg>
  <button id="toggle">✨ Mutar figura</button>
</div>`,
    css: `.escena { display: grid; gap: 18px; place-items: center; }
svg { filter: drop-shadow(0 0 22px rgba(232,121,249,.35)); }
button {
  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #e879f9; color: #16091f;
}`,
    js: `gsap.registerPlugin(DrawSVGPlugin);

// El anillo se dibuja solo con DrawSVG
gsap.from('#marco', { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' });

let esEstrella = false;
const rayoOriginal = document.querySelector('#forma').getAttribute('d');

function mutar() {
  esEstrella = !esEstrella;
  // Registra el plugin de morfosis arriba y transforma #forma en #estrella aquí
  gsap.to('#forma', {
    fill: esEstrella ? '#fbbf24' : '#e879f9',
    duration: 0.8
  });
}

document.getElementById('toggle').addEventListener('click', mutar);`,
    solution: {
      js: `gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);

gsap.from('#marco', { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' });

let esEstrella = false;
const rayoOriginal = document.querySelector('#forma').getAttribute('d');

function mutar() {
  esEstrella = !esEstrella;
  gsap.to('#forma', {
    morphSVG: esEstrella ? '#estrella' : rayoOriginal,
    fill: esEstrella ? '#fbbf24' : '#e879f9',
    duration: 0.9,
    ease: 'elastic.out(1, 0.55)'
  });
}

document.getElementById('toggle').addEventListener('click', mutar);`
    }
  },

  {
    id: 179,
    stage: 18,
    title: 'Animar con respeto y 60 fps',
    hook: 'Una animación que marea a personas sensibles o traba celulares baratos NO es profesional.',
    concept: [
      'Regla de rendimiento: anima siempre <code>x</code>, <code>y</code>, <code>scale</code> y <code>opacity</code> (corren en la tarjeta gráfica). Evita animar <code>left</code> o <code>top</code> porque obligan al navegador a recalcular toda la página en cada cuadro.',
      'Regla de accesibilidad: usa <code>gsap.matchMedia()</code> con <code>(prefers-reduced-motion: no-preference)</code> para respetar a quien desactivó animaciones en su sistema.'
    ],
    analogy: 'Es como poner rampa junto a las escaleras y usar neumáticos buenos: todos llegan cómodos y sin tirones.',
    observe: [
      'El disco se mueve usando <code>left</code> (propiedad lenta) y sin consultar las preferencias de movimiento del usuario.',
      'Al cambiar <code>left</code> por <code>x</code> y envolverlo en <code>gsap.matchMedia()</code>, el código pasa a nivel producción.'
    ],
    mission: 'Envuelve la animación en <code>gsap.matchMedia()</code> comprobando <code>prefers-reduced-motion</code> y cambia <code>left</code> por <code>x</code>.',
    steps: [
      'Crea <code>const mm = gsap.matchMedia();</code>.',
      'Agrega <code>mm.add(\'(prefers-reduced-motion: no-preference)\', () => { ... });</code>.',
      'Dentro, reemplaza <code>left: 240</code> por <code>x: 240</code> (sin dejar ningún <code>left:</code> en JS).'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.matchMedia\\s*\\(', hint: 'Usa gsap.matchMedia() para respetar las preferencias del usuario' },
      { in: 'js', re: 'prefers-reduced-motion', hint: 'Comprueba la media query prefers-reduced-motion' },
      { in: 'js', re: '\\bleft\\s*:', not: true, hint: 'Reemplaza left: por x: para animar con transform en GPU' }
    ],
    challenges: [
      'Agrega una rama mm.add("(prefers-reduced-motion: reduce)", ...) que solo haga un fade suave de opacity.',
      'Combina pantallas grandes y movimiento: "(min-width: 500px) and (prefers-reduced-motion: no-preference)".',
      'Comprueba en el badge cómo el código queda limpio y listo para cualquier proyecto real.'
    ],
    goldenRule: 'Anima transform y opacity para 60 fps, y respeta prefers-reduced-motion con gsap.matchMedia().',
    libs: ['gsap'],
    html: `<div class="panel">
  <div class="pista">
    <div class="capsula">⚡ 60 FPS</div>
  </div>
  <p class="nota">GPU (x / opacity) + respeto al usuario = nivel pro</p>
</div>`,
    css: `.panel { display: grid; gap: 18px; place-items: center; }
.pista {
  position: relative; width: 420px; height: 96px; padding: 14px;
  border-radius: 20px; background: #161b2e; border: 1px solid #2f3b61;
  display: flex; align-items: center;
}
.capsula {
  position: relative; padding: 14px 22px; border-radius: 14px;
  font-weight: 800; font-size: 15px; color: #09131c;
  background: linear-gradient(135deg, #34d399, #22d3ee);
  box-shadow: 0 0 24px rgba(52,211,153,.45);
}
.nota { margin: 0; font-size: 13px; color: #94a3b8; }`,
    js: `// Mejora esto: evita mover la posición horizontal con diseño lento y respeta reduced-motion
gsap.to('.capsula', {
  left: 240,
  duration: 1.4,
  ease: 'sine.inOut',
  repeat: -1,
  yoyo: true
});`,
    solution: {
      js: `const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.to('.capsula', {
    x: 240,
    duration: 1.4,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true
  });
});

mm.add('(prefers-reduced-motion: reduce)', () => {
  gsap.from('.capsula', { opacity: 0.4, duration: 0.6 });
});`
    }
  },

  {
    id: 180,
    stage: 18,
    title: 'JEFE: Scroll story final',
    hook: 'Nivel 100 de 100. Todo lo que aprendiste converge en una sola experiencia interactiva. ¡Haz historia!',
    concept: [
      'Una <b>scroll story</b> profesional une tres actos: un titular de apertura con <code>SplitText</code>, un acto central fijado en pantalla con <code>ScrollTrigger</code> (<code>pin: true</code> + <code>scrub</code>), y un cierre que premia al visitante al llegar al fondo.',
      'Cuando completes este jefe habrás dominado desde tu primera transición CSS hasta el stack real de los estudios web.'
    ],
    analogy: 'No es una página web: es un cortometraje interactivo donde el espectador avanza la historia con su dedo.',
    observe: [
      'El acto 3 del fondo ya reacciona al scroll y las estrellas flotan, pero el titular inicial entra plano y el acto central no se fija al bajar.',
      'Activa <code>SplitText</code> en el hero y <code>pin: true</code> + <code>scrub: 1</code> en el acto central para desbloquear la obra maestra.'
    ],
    mission: 'Divide <code>.hero-titulo</code> con <code>SplitText</code> (animando sus <code>.chars</code>) y agrega <code>pin: true</code> y <code>scrub: 1</code> al <code>ScrollTrigger</code> de <code>.acto-pin</code>.',
    steps: [
      'Usa <code>const split = SplitText.create(\'.hero-titulo\', { type: \'chars\' });</code> y anima <code>split.chars</code> con <code>stagger</code>.',
      'En la timeline <code>historia</code> de <code>.acto-pin</code>, agrega <code>scrub: 1</code> y <code>pin: true</code>.',
      'Recorre tu scroll story de principio a fin y celebra tu nivel 100.'
    ],
    checks: [
      { in: 'js', re: '(SplitText\\.create|new\\s+SplitText)\\s*\\(', hint: 'Usa SplitText.create() o new SplitText() sobre .hero-titulo' },
      { in: 'js', re: 'pin\\s*:\\s*true', hint: 'Agrega pin: true en el scrollTrigger de .acto-pin' },
      { in: 'js', re: 'scrub\\s*:\\s*(true|\\d*\\.?\\d+)', hint: 'Agrega scrub: 1 (o scrub: true) en el scrollTrigger de .acto-pin' }
    ],
    challenges: [
      'Envuelve las animaciones fuertes dentro de gsap.matchMedia() con prefers-reduced-motion.',
      'Añade un tercer paso en la timeline historia que cambie el color de fondo de .acto-pin.',
      'Personaliza el mensaje final con tu propio nombre: ¡te ganaste el título de leyenda!'
    ],
    goldenRule: 'La mejor animación no presume técnica: guía la mirada, cuenta una historia y se siente viva.',
    libs: ['gsap', 'ScrollTrigger', 'SplitText'],
    html: `<section class="hero">
  <span class="kicker">LAB ANIMACIONES · 100 / 100</span>
  <h1 class="hero-titulo">NIVEL LEYENDA</h1>
  <p class="lead">Baja para vivir tu scroll story</p>
  <div class="flecha">↓</div>
</section>

<section class="acto-pin">
  <div class="orbe">✨</div>
  <h2 class="frase f1">De una caja CSS...</h2>
  <h2 class="frase f2">...a dirigir escenas completas.</h2>
</section>

<section class="final">
  <div class="trofeo">🏆</div>
  <h2>¡ENTRENAMIENTO COMPLETADO!</h2>
  <p>Ya tienes el ojo y las herramientas de un animador web pro.</p>
</section>`,
    css: `body { display: block; }
section { padding: 28px; text-align: center; }
.hero {
  height: 440px; display: grid; place-items: center; align-content: center; gap: 12px;
  background: radial-gradient(circle at 50% 20%, #2a1948, #11131a 72%);
}
.kicker {
  font-size: 11px; font-weight: 800; letter-spacing: .2em;
  color: #e879f9; background: #e879f922; padding: 6px 14px; border-radius: 999px;
}
.hero-titulo { margin: 0; font-size: 42px; font-weight: 900; letter-spacing: .04em; }
.lead { margin: 0; color: #94a3b8; font-size: 14px; }
.flecha { font-size: 26px; color: #22d3ee; }

.acto-pin {
  position: relative; height: 460px;
  display: grid; place-items: center; align-content: center; gap: 18px;
  background: radial-gradient(circle, #182344, #0f121d 75%);
  border-block: 1px solid #2e3b66;
}
.orbe {
  width: 110px; height: 110px; border-radius: 28px;
  display: grid; place-items: center; font-size: 46px;
  background: linear-gradient(135deg, #22d3ee, #e879f9);
  box-shadow: 0 0 40px rgba(232,121,249,.55);
}
.frase { margin: 0; font-size: 24px; }
.f2 { color: #86efac; opacity: 0; }

.final {
  height: 420px; display: grid; place-items: center; align-content: center; gap: 10px;
  background: radial-gradient(circle at 50% 60%, #1d2f2b, #11131a 72%);
}
.trofeo { font-size: 64px; filter: drop-shadow(0 0 28px #fbbf2488); }
.final h2 { margin: 0; font-size: 26px; color: #fbbf24; }
.final p { margin: 0; color: #cbd5e1; max-width: 360px; font-size: 14px; }`,
    js: `gsap.registerPlugin(ScrollTrigger, SplitText);

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

// 1. Divide .hero-titulo letra por letra y anima cada letra

// 2. Haz que esta historia obedezca al scroll y quede fija en pantalla
const historia = gsap.timeline({
  scrollTrigger: {
    trigger: '.acto-pin',
    start: 'top top',
    end: '+=650'
  }
});
historia
  .to('.orbe', { rotation: 360, scale: 1.45, borderRadius: '50%' })
  .to('.f1', { opacity: 0, y: -16 }, '<')
  .to('.f2', { opacity: 1, y: -10 });

// Acto 3: premio final al llegar abajo
gsap.from('.trofeo', {
  scale: 0.3,
  rotation: -20,
  opacity: 0,
  duration: 0.9,
  ease: 'elastic.out(1, 0.5)',
  scrollTrigger: { trigger: '.final', start: 'top 75%' }
});`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger, SplitText);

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
    trigger: '.acto-pin',
    start: 'top top',
    end: '+=650',
    scrub: 1,
    pin: true
  }
});
historia
  .to('.orbe', { rotation: 360, scale: 1.45, borderRadius: '50%' })
  .to('.f1', { opacity: 0, y: -16 }, '<')
  .to('.f2', { opacity: 1, y: -10 });

gsap.from('.trofeo', {
  scale: 0.3,
  rotation: -20,
  opacity: 0,
  duration: 0.9,
  ease: 'elastic.out(1, 0.5)',
  scrollTrigger: { trigger: '.final', start: 'top 75%' }
});`
    }
  }
]);
