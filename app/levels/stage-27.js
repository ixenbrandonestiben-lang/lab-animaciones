// Etapa 17 · El Director de Orquesta (GSAP) — niveles 161-170
LAB.addLevels([
  {
    id: 261,
    stage: 27,
    title: 'El primer golpe de batuta',
    hook: '¿Puedes mover, girar y agrandar una nave con UNA sola línea de GSAP?',
    concept: [
      '<b>GSAP</b> es el motor favorito de los estudios profesionales porque anima casi cualquier cosa con fluidez brutal.',
      '<code>gsap.to(elemento, { ... })</code> le dice a un objeto: "ve desde donde estás ahora hasta este destino".'
    ],
    analogy: 'Es como dar una orden a un dron: solo le dices el punto de llegada y él calcula todo el vuelo.',
    observe: [
      'La cápsula neón ya se desliza hacia la derecha al cargar.',
      'Pulsa "Relanzar" para ver el viaje de nuevo: le falta girar y crecer en el camino.'
    ],
    mission: 'Agrega <code>rotation: 360</code> y <code>scale: 1.25</code> dentro del <code>gsap.to()</code> de <code>.nave</code>.',
    steps: [
      'Localiza la llamada <code>gsap.to(\'.nave\', { ... })</code> en la pestaña JS.',
      'Añade <code>rotation: 360</code> para que dé una vuelta completa.',
      'Añade <code>scale: 1.25</code> para que crezca al despegar.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.to\\s*\\(', hint: 'Usa gsap.to() para animar .nave' },
      { in: 'js', re: 'rotat(e|ion)\\s*:\\s*[^,\\s}]+', hint: 'Agrega rotation: 360 dentro de gsap.to()' },
      { in: 'js', re: 'scale\\s*:\\s*[^,\\s}]+', hint: 'Agrega scale: 1.25 dentro de gsap.to()' }
    ],
    challenges: [
      'Cambia rotation a -720: ¡doble giro en reversa!',
      'Agrega borderRadius: "50%" para que se transforme en esfera mientras vuela.',
      'Baja duration a 0.35 para un despegue súper agresivo.'
    ],
    goldenRule: 'gsap.to() anima desde el estado actual hasta el estado que tú pidas.',
    libs: ['gsap'],
    html: `<div class="escena">
  <div class="pista">
    <div class="nave">🚀</div>
  </div>
  <button id="replay">↻ Relanzar</button>
</div>`,
    css: `.escena { display: grid; gap: 24px; place-items: center; }
.pista {
  width: 440px; height: 120px; padding: 0 28px;
  border-radius: 20px; display: flex; align-items: center;
  background: linear-gradient(135deg, #161b2e, #1d2540);
  border: 1px solid #2e3a5c; box-shadow: inset 0 0 30px rgba(34,211,238,.08);
}
.nave {
  width: 68px; height: 68px; border-radius: 18px;
  display: grid; place-items: center; font-size: 32px;
  background: linear-gradient(135deg, #86efac, #22d3ee);
  box-shadow: 0 0 28px rgba(134,239,172,.45);
}
button {
  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #86efac; color: #0b1320;
}
button:hover { filter: brightness(1.1); }`,
    js: `function despegar() {
  gsap.set('.nave', { clearProps: 'all' });
  gsap.to('.nave', {
    x: 290,
    duration: 1.1,
    ease: 'power2.out'
  });
}

despegar();
document.getElementById('replay').addEventListener('click', despegar);`,
    solution: {
      js: `function despegar() {
  gsap.set('.nave', { clearProps: 'all' });
  gsap.to('.nave', {
    x: 290,
    rotation: 360,
    scale: 1.25,
    duration: 1.1,
    ease: 'power2.out'
  });
}

despegar();
document.getElementById('replay').addEventListener('click', despegar);`
    }
  },

  {
    id: 262,
    stage: 27,
    title: 'Llegar desde el futuro',
    hook: '¿Y si en vez de empujar un objeto, le dices de dónde viene?',
    concept: [
      '<code>gsap.from()</code> arranca en valores inventados y aterriza en el diseño normal del CSS.',
      '<code>gsap.fromTo(el, inicio, fin)</code> te da control total: tú eliges el punto de partida y el de llegada.'
    ],
    analogy: 'Con <code>from</code> le dices al actor "entra desde la sombra y quédate en tu marca". Con <code>fromTo</code> le marcas tanto la salida como la meta.',
    observe: [
      'El título entra desde arriba gracias a <code>gsap.from()</code>.',
      'La tarjeta VIP se queda quieta: todavía no tiene su entrada espectacular.'
    ],
    mission: 'Usa <code>gsap.fromTo()</code> para animar <code>.tarjeta</code> desde <code>opacity: 0</code> y <code>scale: 0.5</code> hasta <code>opacity: 1</code> y <code>scale: 1</code>.',
    steps: [
      'Dentro de <code>entrar()</code>, agrega una llamada <code>gsap.fromTo(\'.tarjeta\', { ... }, { ... })</code>.',
      'En el primer objeto pon <code>opacity: 0, scale: 0.5, y: 40</code>.',
      'En el segundo objeto pon <code>opacity: 1, scale: 1, y: 0, duration: 0.9, ease: \'back.out(1.5)\'</code>.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.fromTo\\s*\\(', hint: 'Usa gsap.fromTo() para animar .tarjeta' },
      { in: 'js', re: 'opacity\\s*:\\s*0', hint: 'Empieza con opacity: 0 en el primer objeto de fromTo' },
      { in: 'js', re: 'scale\\s*:\\s*0?\\.\\d+', hint: 'Empieza con un scale menor que 1 (por ejemplo scale: 0.5)' }
    ],
    challenges: [
      'Agrega rotation: -12 en el inicio y rotation: 0 en el final para una entrada con estilo.',
      'Cambia el final de .tarjeta a scale: 1.06 para que termine un poco más grande.',
      'Pulsa "Repetir entrada" varias veces seguidas y observa cómo fromTo nunca se queda a medias.'
    ],
    goldenRule: 'Usa from() para entradas rápidas y fromTo() cuando quieres cero sorpresas en ambos extremos.',
    libs: ['gsap'],
    html: `<div class="escena">
  <h2 class="titulo">ACCESO CONCEDIDO</h2>
  <div class="tarjeta">
    <span class="chip">VIP · 09</span>
    <div class="nombre">Pase Galáctico</div>
    <p>Control total de inicio y destino.</p>
  </div>
  <button id="replay">↻ Repetir entrada</button>
</div>`,
    css: `.escena { display: grid; gap: 18px; place-items: center; text-align: center; }
.titulo {
  margin: 0; font-size: 14px; letter-spacing: .28em; color: #86efac;
}
.tarjeta {
  width: 300px; padding: 24px; border-radius: 22px; text-align: left;
  background: linear-gradient(145deg, #1b2238, #14192b);
  border: 1px solid #334168; box-shadow: 0 20px 50px rgba(0,0,0,.45);
}
.chip {
  display: inline-block; padding: 4px 10px; border-radius: 999px;
  font-size: 11px; font-weight: 700; background: #22d3ee22; color: #22d3ee;
}
.nombre { font-size: 22px; font-weight: 800; margin: 12px 0 6px; }
.tarjeta p { margin: 0; font-size: 13px; color: #94a3b8; }
button {
  padding: 9px 20px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #22d3ee; color: #09131c;
}`,
    js: `function entrar() {
  gsap.from('.titulo', { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out' });
  // Anima .tarjeta aquí desde un inicio exacto hasta su destino
}

entrar();
document.getElementById('replay').addEventListener('click', entrar);`,
    solution: {
      js: `function entrar() {
  gsap.from('.titulo', { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out' });
  gsap.fromTo('.tarjeta',
    { opacity: 0, scale: 0.5, y: 40 },
    { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.5)' }
  );
}

entrar();
document.getElementById('replay').addEventListener('click', entrar);`
    }
  },

  {
    id: 263,
    stage: 27,
    title: 'Muelle, goma y rebote',
    hook: 'Tres fichas recorren la misma distancia... ¿por qué solo una parece viva?',
    concept: [
      'Un <b>ease</b> es la personalidad de la velocidad: cómo acelera y cómo frena un objeto.',
      'GSAP incluye curvas con física increíble de serie: <code>back.out</code> (se pasa un poco y vuelve), <code>elastic.out</code> (banda elástica) y <code>bounce.out</code> (pelota que rebota).'
    ],
    analogy: 'Imagina cerrar tres puertas: una con tope suave, una con resorte de goma y una que rebota contra el marco.',
    observe: [
      'La ficha verde (<code>back.out</code>) se pasa de la meta y regresa con actitud.',
      'Las otras dos van planas y aburridas con <code>none</code>.'
    ],
    mission: 'Cambia el <code>ease</code> de <code>.f2</code> a <code>elastic.out(1, 0.4)</code> y el de <code>.f3</code> a <code>bounce.out</code>.',
    steps: [
      'En el segundo <code>gsap.to(\'.f2\', ...)</code>, reemplaza <code>\'none\'</code> por <code>\'elastic.out(1, 0.4)\'</code>.',
      'En el tercer <code>gsap.to(\'.f3\', ...)</code>, reemplaza <code>\'none\'</code> por <code>\'bounce.out\'</code>.',
      'Pulsa "Correr otra vez" para comparar las tres personalidades.'
    ],
    checks: [
      { in: 'js', re: 'elastic\\.', hint: 'Usa un ease elastic (como elastic.out(1, 0.4)) en .f2' },
      { in: 'js', re: 'bounce\\.', hint: 'Usa un ease bounce (como bounce.out) en .f3' }
    ],
    challenges: [
      'Prueba back.out(3) en .f1: el impulso extra se vuelve caricaturesco.',
      'Cambia elastic.out(1, 0.4) a elastic.out(1.4, 0.25) para un resorte más loco.',
      'Cambia .out por .inOut en cualquiera y mira cómo se siente al despegar.'
    ],
    goldenRule: 'El mismo movimiento con distinto ease cambia por completo la emoción que siente el usuario.',
    libs: ['gsap'],
    html: `<div class="panel">
  <div class="carril"><span>back</span><div class="ficha f1"></div></div>
  <div class="carril"><span>elastic</span><div class="ficha f2"></div></div>
  <div class="carril"><span>bounce</span><div class="ficha f3"></div></div>
  <button id="go">▶ Correr otra vez</button>
</div>`,
    css: `.panel { width: 460px; display: grid; gap: 14px; }
.carril {
  position: relative; height: 56px; padding: 0 14px; border-radius: 14px;
  background: #171c2d; border: 1px solid #29324d;
  display: flex; align-items: center;
}
.carril span {
  position: absolute; right: 16px; font-size: 12px; font-weight: 700;
  color: #64748b; text-transform: uppercase; letter-spacing: .12em;
}
.ficha { width: 38px; height: 38px; border-radius: 12px; }
.f1 { background: #86efac; box-shadow: 0 0 18px #86efac66; }
.f2 { background: #38bdf8; box-shadow: 0 0 18px #38bdf866; }
.f3 { background: #f472b6; box-shadow: 0 0 18px #f472b666; }
button {
  justify-self: center; margin-top: 6px; padding: 10px 22px; border: 0;
  border-radius: 999px; font-weight: 700; cursor: pointer;
  background: #e8e8f0; color: #11131a;
}`,
    js: `function correr() {
  gsap.set('.ficha', { x: 0 });
  gsap.to('.f1', { x: 320, duration: 1.4, ease: 'back.out(1.7)' });
  gsap.to('.f2', { x: 320, duration: 1.4, ease: 'none' });
  gsap.to('.f3', { x: 320, duration: 1.4, ease: 'none' });
}

correr();
document.getElementById('go').addEventListener('click', correr);`,
    solution: {
      js: `function correr() {
  gsap.set('.ficha', { x: 0 });
  gsap.to('.f1', { x: 320, duration: 1.4, ease: 'back.out(1.7)' });
  gsap.to('.f2', { x: 320, duration: 1.4, ease: 'elastic.out(1, 0.4)' });
  gsap.to('.f3', { x: 320, duration: 1.4, ease: 'bounce.out' });
}

correr();
document.getElementById('go').addEventListener('click', correr);`
    }
  },

  {
    id: 264,
    stage: 27,
    title: 'La ola del estadio',
    hook: '¿Por qué 15 bloques saltando a la vez aburren, pero con 0.06s de retraso hipnotizan?',
    concept: [
      '<code>stagger</code> escalona el arranque de varios elementos automáticamente sin escribir bucles ni delays a mano.',
      'Puedes pasar un número simple (<code>stagger: 0.08</code>) o un objeto como <code>{ each: 0.06, from: "center" }</code> para que la ola nazca desde el medio.'
    ],
    analogy: 'Es la ola en un estadio de fútbol: cada persona se levanta una fracción de segundo después de la anterior.',
    observe: [
      'Las 15 fichas saltan en bloque como un ladrillo rígido.',
      'Al añadir <code>stagger</code>, el mismo código se convierte en una coreografía.'
    ],
    mission: 'Agrega la propiedad <code>stagger</code> dentro de <code>gsap.fromTo()</code> para que las fichas salten una tras otra.',
    steps: [
      'Busca el objeto final de <code>gsap.fromTo(\'.cubo\', ...)</code>.',
      'Añade <code>stagger: 0.07</code> (o <code>stagger: { each: 0.06, from: \'center\' }</code>).',
      'Pulsa "Lanzar ola" para disfrutar el efecto dominó.'
    ],
    checks: [
      { in: 'js', re: 'stagger\\s*:', hint: 'Agrega la propiedad stagger dentro de gsap.fromTo()' }
    ],
    challenges: [
      'Usa stagger: { each: 0.06, from: "center", grid: [3, 5] } para una explosión radial 2D.',
      'Prueba from: "edges" para que la ola cierre desde las esquinas hacia el centro.',
      'Agrega rotation: 180 para que cada ficha gire al levantarse.'
    ],
    goldenRule: 'Nunca hagas entrar diez elementos al mismo milisegundo: stagger convierte ruido en ritmo.',
    libs: ['gsap'],
    html: `<div class="wrap">
  <div class="grid">
    <div class="cubo"></div><div class="cubo"></div><div class="cubo"></div><div class="cubo"></div><div class="cubo"></div>
    <div class="cubo"></div><div class="cubo"></div><div class="cubo"></div><div class="cubo"></div><div class="cubo"></div>
    <div class="cubo"></div><div class="cubo"></div><div class="cubo"></div><div class="cubo"></div><div class="cubo"></div>
  </div>
  <button id="ola">🌊 Lanzar ola</button>
</div>`,
    css: `.wrap { display: grid; gap: 24px; place-items: center; }
.grid { display: grid; grid-template-columns: repeat(5, 52px); gap: 12px; }
.cubo {
  width: 52px; height: 52px; border-radius: 14px;
  background: linear-gradient(135deg, #86efac, #38bdf8);
  box-shadow: 0 8px 20px rgba(56,189,248,.28);
}
button {
  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #86efac; color: #09131c;
}`,
    js: `function lanzar() {
  gsap.fromTo('.cubo',
    { scale: 0.2, opacity: 0, y: 24 },
    { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' }
  );
}

lanzar();
document.getElementById('ola').addEventListener('click', lanzar);`,
    solution: {
      js: `function lanzar() {
  gsap.fromTo('.cubo',
    { scale: 0.2, opacity: 0, y: 24 },
    {
      scale: 1,
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'back.out(1.8)',
      stagger: { each: 0.06, from: 'center', grid: [3, 5] }
    }
  );
}

lanzar();
document.getElementById('ola').addEventListener('click', lanzar);`
    }
  },

  {
    id: 265,
    stage: 27,
    title: 'El pulso infinito',
    hook: 'Un núcleo de energía que late una sola vez parece apagado. ¿Lo haces respirar para siempre?',
    concept: [
      '<code>repeat: -1</code> repite la animación sin parar (si pones <code>repeat: 2</code>, se repite 2 veces extra).',
      '<code>yoyo: true</code> hace que en cada vuelta regrese suavemente hacia atrás, en lugar de saltar de golpe al inicio.'
    ],
    analogy: 'Sin <code>yoyo</code> es un disco rayado que vuelve a empezar de golpe; con <code>yoyo</code> es un péndulo que va y viene.',
    observe: [
      'El núcleo brilla y crece una vez... y luego se congela para siempre.',
      'Los anillos esperan a que el latido sea continuo.'
    ],
    mission: 'Agrega <code>repeat: -1</code> y <code>yoyo: true</code> en el <code>gsap.to()</code> del núcleo para que lata sin parar.',
    steps: [
      'Abre la pestaña JS y busca <code>gsap.to(\'.nucleo\', ...)</code>.',
      'Añade <code>repeat: -1</code> para hacerlo infinito.',
      'Añade <code>yoyo: true</code> para que crezca y se encoja con suavidad.'
    ],
    checks: [
      { in: 'js', re: 'repeat\\s*:\\s*-1', hint: 'Agrega repeat: -1 para repetir infinitamente' },
      { in: 'js', re: 'yoyo\\s*:\\s*true', hint: 'Agrega yoyo: true para ir y volver sin saltos' }
    ],
    challenges: [
      'Agrega repeatDelay: 0.25 para dar una micro-pausa entre latidos.',
      'Cambia ease a "sine.inOut" para una respiración más meditativa.',
      'Anima también .aro con scale: 1.5, opacity: 0 y repeat: -1 (sin yoyo) para ondas de radar.'
    ],
    goldenRule: 'repeat: -1 da vida eterna; yoyo: true elimina el salto brusco al reiniciar.',
    libs: ['gsap'],
    html: `<div class="reactor">
  <div class="aro"></div>
  <div class="nucleo">⚡</div>
</div>`,
    css: `.reactor { position: relative; width: 200px; height: 200px; display: grid; place-items: center; }
.aro {
  position: absolute; inset: 22px; border-radius: 50%;
  border: 2px solid #86efac66;
}
.nucleo {
  width: 96px; height: 96px; border-radius: 50%;
  display: grid; place-items: center; font-size: 38px;
  background: radial-gradient(circle at 35% 35%, #bbf7d0, #22c55e 65%, #14532d);
  box-shadow: 0 0 28px rgba(134,239,172,.55);
}`,
    js: `gsap.to('.nucleo', {
  scale: 1.24,
  boxShadow: '0 0 58px rgba(134,239,172,.95)',
  duration: 0.75,
  ease: 'power1.inOut'
});`,
    solution: {
      js: `gsap.to('.nucleo', {
  scale: 1.24,
  boxShadow: '0 0 58px rgba(134,239,172,.95)',
  duration: 0.75,
  ease: 'power1.inOut',
  repeat: -1,
  yoyo: true
});`
    }
  },

  {
    id: 266,
    stage: 27,
    title: 'La escena en cadena',
    hook: '¿Por qué calcular delays a mano cuando puedes dirigir una película entera en orden?',
    concept: [
      '<code>gsap.timeline()</code> es un carril de tiempo donde encadenas animaciones una detrás de otra.',
      'Cuando termina la primera, arranca la segunda automáticamente. Si cambias la duración de una, todo lo demás se ajusta solo.'
    ],
    analogy: 'Es una ficha de dominó tras otra: solo empujas la primera y GSAP se encarga de la secuencia exacta.',
    observe: [
      'Ahora mismo el badge, el título y el botón salen todos atropellados al mismo tiempo.',
      'Pulsa "Repetir" y nota el desorden visual.'
    ],
    mission: 'Crea una <code>gsap.timeline()</code> y encadena las entradas de <code>.paso1</code>, <code>.paso2</code> y <code>.paso3</code> una tras otra.',
    steps: [
      'Crea <code>const tl = gsap.timeline();</code> dentro de <code>reproducir()</code>.',
      'Encadena <code>tl.from(\'.paso1\', ...).from(\'.paso2\', ...).from(\'.paso3\', ...)</code>.',
      'Asegúrate de quitar los <code>gsap.from</code> sueltos para que no choquen.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.timeline\\s*\\(', hint: 'Crea una línea de tiempo con gsap.timeline()' },
      { in: 'js', re: '\\.(to|from|fromTo)\\s*\\([\\s\\S]*\\.(to|from|fromTo)\\s*\\(', hint: 'Encadena al menos dos animaciones en tu timeline' }
    ],
    challenges: [
      'Pasa { defaults: { duration: 0.5, ease: "power3.out" } } a gsap.timeline() para no repetir duration ni ease.',
      'Agrega un cuarto paso que haga vibrar el botón al final con scale: 1.08.',
      'Prueba tl.timeScale(1.8) para acelerar toda la escena sin tocar ninguna duración.'
    ],
    goldenRule: 'Si más de dos cosas ocurren en secuencia, usa gsap.timeline(): nunca más hagas cuentas con delay.',
    libs: ['gsap'],
    html: `<div class="escena">
  <div class="paso1">NIVEL DESBLOQUEADO</div>
  <h1 class="paso2">Director de Orquesta</h1>
  <button class="paso3" id="replay">↻ Repetir escena</button>
</div>`,
    css: `.escena { display: grid; gap: 16px; place-items: center; text-align: center; }
.paso1 {
  padding: 6px 14px; border-radius: 999px; font-size: 12px; font-weight: 800;
  letter-spacing: .16em; background: #86efac22; color: #86efac; border: 1px solid #86efac55;
}
.paso2 { margin: 0; font-size: 36px; line-height: 1.1; }
.paso3 {
  padding: 11px 24px; border: 0; border-radius: 12px; cursor: pointer;
  font-weight: 700; font-size: 15px;
  background: linear-gradient(135deg, #86efac, #22d3ee); color: #09131c;
}`,
    js: `function reproducir() {
  gsap.set(['.paso1', '.paso2', '.paso3'], { clearProps: 'all' });
  // Ahora salen todos a la vez. Encadénalos con una línea de tiempo
  gsap.from('.paso1', { y: -20, opacity: 0, duration: 0.5 });
  gsap.from('.paso2', { scale: 0.7, opacity: 0, duration: 0.6, ease: 'back.out(1.6)' });
  gsap.from('.paso3', { y: 24, opacity: 0, duration: 0.5 });
}

reproducir();
document.getElementById('replay').addEventListener('click', reproducir);`,
    solution: {
      js: `function reproducir() {
  gsap.set(['.paso1', '.paso2', '.paso3'], { clearProps: 'all' });
  const tl = gsap.timeline();
  tl.from('.paso1', { y: -20, opacity: 0, duration: 0.45 })
    .from('.paso2', { scale: 0.7, opacity: 0, duration: 0.55, ease: 'back.out(1.6)' })
    .from('.paso3', { y: 24, opacity: 0, duration: 0.45 });
}

reproducir();
document.getElementById('replay').addEventListener('click', reproducir);`
    }
  },

  {
    id: 267,
    stage: 27,
    title: 'El truco del solape',
    hook: 'Esperar a que cada pieza se detenga por completo hace que tu UI se sienta lenta. ¿Cómo se arregla?',
    concept: [
      'El tercer argumento de <code>tl.to()</code> o <code>tl.from()</code> es la <b>posición en el tiempo</b>.',
      '<code>"-=0.35"</code> arranca 0.35s ANTES de que acabe el paso anterior. <code>"<"</code> arranca a la vez que el paso anterior. Y <code>tl.addLabel("nombre")</code> crea un marcador para saltar o sincronizar.'
    ],
    analogy: 'Es como un buen diálogo de cine: un personaje empieza a hablar justo antes de que el otro termine la última sílaba.',
    observe: [
      'Mira la entrada del anillo, el ícono y el texto: cada uno espera demasiado al anterior.',
      'Con solapes pequeños, la misma escena se vuelve eléctrica.'
    ],
    mission: 'Agrega un marcador con <code>tl.addLabel()</code> y usa un solape como <code>\'-=0.35\'</code> o <code>\'<\'</code> para que los pasos se encabalguen.',
    steps: [
      'Agrega <code>.addLabel(\'climax\')</code> antes del paso del ícono o del texto.',
      'Pasa <code>\'-=0.35\'</code> (o <code>\'<\'</code>) como tercer argumento en al menos un <code>.from()</code>.',
      'Pulsa "Ver ritmo" y compara lo ágil que se siente ahora.'
    ],
    checks: [
      { in: 'js', re: 'addLabel\\s*\\(', hint: 'Agrega una etiqueta con .addLabel("climax") en tu timeline' },
      { in: 'js', re: '[\'"]\\s*(<|-=\\d*\\.?\\d+)\\s*[\'"]', hint: 'Usa "<" o "-=0.35" como parámetro de posición en un paso de la timeline' }
    ],
    challenges: [
      'Pon "<" en el texto para que entre exactamente al mismo tiempo que el ícono.',
      'Usa "climax+=0.15" en el subtítulo para referenciar tu etiqueta por nombre.',
      'Compara "-=0.1" vs "-=0.5" y encuentra el punto exacto donde se siente más profesional.'
    ],
    goldenRule: 'El secreto de las animaciones fluidas es el solape: empieza el siguiente paso antes de que muera el anterior.',
    libs: ['gsap'],
    html: `<div class="stage">
  <div class="emblema">
    <div class="aro"></div>
    <div class="icono">⚡</div>
  </div>
  <h2 class="titulo">MODO TURBO</h2>
  <p class="sub">Sincronizado al milisegundo</p>
  <button id="replay">↻ Ver ritmo</button>
</div>`,
    css: `.stage { display: grid; gap: 12px; place-items: center; text-align: center; }
.emblema { position: relative; width: 110px; height: 110px; display: grid; place-items: center; }
.aro {
  position: absolute; inset: 0; border-radius: 50%;
  border: 4px solid #86efac; box-shadow: 0 0 24px #86efac55;
}
.icono { font-size: 44px; }
.titulo { margin: 4px 0 0; font-size: 28px; letter-spacing: .12em; }
.sub { margin: 0 0 8px; color: #94a3b8; font-size: 14px; }
button {
  padding: 9px 20px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #86efac; color: #09131c;
}`,
    js: `function animar() {
  gsap.set(['.aro', '.icono', '.titulo', '.sub'], { clearProps: 'all' });
  const tl = gsap.timeline({ defaults: { duration: 0.6, ease: 'power3.out' } });
  tl.from('.aro', { scale: 0, rotation: -90, opacity: 0 })
    .from('.icono', { scale: 0, ease: 'back.out(2)' })
    .from('.titulo', { y: 24, opacity: 0 })
    .from('.sub', { y: 16, opacity: 0 });
}

animar();
document.getElementById('replay').addEventListener('click', animar);`,
    solution: {
      js: `function animar() {
  gsap.set(['.aro', '.icono', '.titulo', '.sub'], { clearProps: 'all' });
  const tl = gsap.timeline({ defaults: { duration: 0.6, ease: 'power3.out' } });
  tl.from('.aro', { scale: 0, rotation: -90, opacity: 0 })
    .addLabel('climax')
    .from('.icono', { scale: 0, ease: 'back.out(2)' }, '-=0.35')
    .from('.titulo', { y: 24, opacity: 0 }, '-=0.35')
    .from('.sub', { y: 16, opacity: 0 }, '<');
}

animar();
document.getElementById('replay').addEventListener('click', animar);`
    }
  },

  {
    id: 268,
    stage: 27,
    title: 'Tu propio control remoto',
    hook: 'Una timeline no es un GIF tonto: puedes pausarla, rebobinarla o lanzarla cuando quieras.',
    concept: [
      'Guardar tu timeline en una variable (<code>const tl = gsap.timeline()</code>) te da mandos reales: <code>tl.play()</code>, <code>tl.pause()</code>, <code>tl.reverse()</code> y <code>tl.restart()</code>.',
      'Rebobinar con <code>reverse()</code> reproduce toda la película hacia atrás sin escribir una sola línea extra.'
    ],
    analogy: 'Es el control remoto de un reproductor de video, pero para cualquier elemento de tu página.',
    observe: [
      'La puerta blindada se abre sola al cargar y el botón "Abrir" ya funciona.',
      'Prueba "Pausar" y "Cerrar (reversa)": todavía no hacen nada.'
    ],
    mission: 'Conecta el botón <code>#btnPause</code> a <code>tl.pause()</code> y el botón <code>#btnRev</code> a <code>tl.reverse()</code>.',
    steps: [
      'En el click de <code>#btnPause</code>, llama a <code>tl.pause()</code>.',
      'En el click de <code>#btnRev</code>, llama a <code>tl.reverse()</code>.',
      'Prueba abrir, pausar a mitad de camino y cerrar en reversa.'
    ],
    checks: [
      { in: 'js', re: '\\.pause\\s*\\(\\s*\\)', hint: 'Llama a tl.pause() al hacer click en el botón de pausa' },
      { in: 'js', re: '\\.reverse\\s*\\(\\s*\\)', hint: 'Llama a tl.reverse() al hacer click en el botón de reversa' }
    ],
    challenges: [
      'Agrega tl.timeScale(2) dentro de #btnRev para que cierre el doble de rápido que abre.',
      'Cambia #btnPlay para que haga tl.timeScale(1).play() y siempre abra a velocidad normal.',
      'Añade un botón extra que llame a tl.restart() para empezar siempre desde cero.'
    ],
    goldenRule: 'Una timeline guardada en una variable es interactiva: play, pause y reverse son gratis.',
    libs: ['gsap'],
    html: `<div class="escena">
  <div class="boveda">
    <div class="tesoro">💎</div>
    <div class="puerta izq"></div>
    <div class="puerta der"></div>
  </div>
  <div class="controles">
    <button id="btnPlay">▶ Abrir</button>
    <button id="btnPause">⏸ Pausar</button>
    <button id="btnRev">◀ Cerrar</button>
  </div>
</div>`,
    css: `.escena { display: grid; gap: 22px; place-items: center; }
.boveda {
  position: relative; width: 320px; height: 170px; border-radius: 20px;
  overflow: hidden; display: grid; place-items: center;
  background: radial-gradient(circle, #1e293b, #0f172a);
  border: 2px solid #334155;
}
.tesoro { font-size: 56px; filter: drop-shadow(0 0 24px #38bdf8); }
.puerta {
  position: absolute; top: 0; bottom: 0; width: 50%;
  background: linear-gradient(180deg, #27324d, #182034);
  border: 1px solid #475569;
}
.izq { left: 0; }
.der { right: 0; }
.controles { display: flex; gap: 10px; }
button {
  padding: 10px 16px; border: 0; border-radius: 12px; cursor: pointer;
  font-weight: 700; background: #1e293b; color: #e8e8f0; border: 1px solid #334155;
}
button:hover { border-color: #86efac; color: #86efac; }`,
    js: `const tl = gsap.timeline();
tl.to('.izq', { xPercent: -100, duration: 0.9, ease: 'power2.inOut' })
  .to('.der', { xPercent: 100, duration: 0.9, ease: 'power2.inOut' }, '<')
  .from('.tesoro', { scale: 0.3, rotation: -35, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=0.35');

document.getElementById('btnPlay').addEventListener('click', () => tl.play());
document.getElementById('btnPause').addEventListener('click', () => {
  // Pausa la timeline aquí
});
document.getElementById('btnRev').addEventListener('click', () => {
  // Reproduce la timeline en reversa aquí
});`,
    solution: {
      js: `const tl = gsap.timeline();
tl.to('.izq', { xPercent: -100, duration: 0.9, ease: 'power2.inOut' })
  .to('.der', { xPercent: 100, duration: 0.9, ease: 'power2.inOut' }, '<')
  .from('.tesoro', { scale: 0.3, rotation: -35, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, '-=0.35');

document.getElementById('btnPlay').addEventListener('click', () => tl.play());
document.getElementById('btnPause').addEventListener('click', () => tl.pause());
document.getElementById('btnRev').addEventListener('click', () => tl.reverse());`
    }
  },

  {
    id: 269,
    stage: 27,
    title: 'El imán de 60 fps',
    hook: '¿Qué pasa si creas un gsap.to() nuevo en cada pixel que mueves el mouse? Que el navegador suda. Hay un truco pro.',
    concept: [
      '<code>gsap.quickTo(elemento, propiedad, opciones)</code> prepara una animación ultra rápida que puedes actualizar 60 veces por segundo sin desperdiciar memoria.',
      'Es la herramienta exacta para cursores personalizados, luces magnéticas y elementos que persiguen al puntero.'
    ],
    analogy: 'En vez de contratar un taxi nuevo cada metro que caminas, llevas un chofer listo que solo ajusta el volante.',
    observe: [
      'Mueve el mouse por el recuadro: el punto central te sigue al instante, pero se ve rígido.',
      'El halo brillante está congelado en la esquina esperando a que lo conectes con <code>quickTo</code>.'
    ],
    mission: 'Crea <code>xTo</code> y <code>yTo</code> con <code>gsap.quickTo(\'.halo\', \'x\', ...)</code> y <code>gsap.quickTo(\'.halo\', \'y\', ...)</code>, y llámalos al mover el puntero.',
    steps: [
      'Define <code>const xTo = gsap.quickTo(\'.halo\', \'x\', { duration: 0.45, ease: \'power3\' });</code>.',
      'Define <code>const yTo = gsap.quickTo(\'.halo\', \'y\', { duration: 0.45, ease: \'power3\' });</code>.',
      'Dentro del evento <code>pointermove</code>, llama a <code>xTo(x)</code> y <code>yTo(y)</code>.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.quickTo\\s*\\(', hint: 'Crea funciones rápidas con gsap.quickTo()' },
      { in: 'js', re: 'quickTo\\s*\\([^)]*[\'"]x[\'"]', hint: 'Crea un quickTo para la propiedad "x"' },
      { in: 'js', re: 'quickTo\\s*\\([^)]*[\'"]y[\'"]', hint: 'Crea un quickTo para la propiedad "y"' }
    ],
    challenges: [
      'Sube duration a 1.0 para que el halo sea más perezoso y soñador.',
      'Baja duration a 0.12 para un seguimiento tipo mira láser.',
      'Agrega un click en .arena que haga pulsar .halo con gsap.fromTo(".halo", { scale: 1.6 }, { scale: 1, duration: 0.4 }).'
    ],
    goldenRule: 'Para eventos que disparan sin parar (como mousemove), usa siempre gsap.quickTo().',
    libs: ['gsap'],
    html: `<div class="arena">
  <span class="pista">Mueve el mouse aquí adentro</span>
  <div class="halo"></div>
  <div class="punto"></div>
</div>`,
    css: `.arena {
  position: relative; width: 480px; height: 320px; border-radius: 24px;
  overflow: hidden; cursor: none; display: grid; place-items: center;
  background: radial-gradient(circle at 50% 0%, #1d2642, #111524);
  border: 1px solid #2e3a5c;
}
.pista { color: #64748b; font-size: 14px; pointer-events: none; user-select: none; }
.halo, .punto {
  position: absolute; top: 0; left: 0; pointer-events: none;
  border-radius: 50%; transform: translate(-50%, -50%);
}
.halo {
  width: 72px; height: 72px;
  border: 2px solid #86efac; background: rgba(134,239,172,.14);
  box-shadow: 0 0 32px rgba(134,239,172,.45);
}
.punto {
  width: 12px; height: 12px; background: #22d3ee;
  box-shadow: 0 0 14px #22d3ee;
}`,
    js: `const arena = document.querySelector('.arena');
gsap.set(['.halo', '.punto'], { xPercent: -50, yPercent: -50, x: 240, y: 160 });

// Crea aquí xTo y yTo para mover .halo suavemente en X e Y

arena.addEventListener('pointermove', (e) => {
  const rect = arena.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  gsap.set('.punto', { x, y });
  // Llama a xTo(x) y yTo(y) aquí
});`,
    solution: {
      js: `const arena = document.querySelector('.arena');
gsap.set(['.halo', '.punto'], { xPercent: -50, yPercent: -50, x: 240, y: 160 });

const xTo = gsap.quickTo('.halo', 'x', { duration: 0.45, ease: 'power3' });
const yTo = gsap.quickTo('.halo', 'y', { duration: 0.45, ease: 'power3' });

arena.addEventListener('pointermove', (e) => {
  const rect = arena.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  gsap.set('.punto', { x, y });
  xTo(x);
  yTo(y);
});`
    }
  },

  {
    id: 270,
    stage: 27,
    title: 'JEFE: Hero de landing page',
    hook: 'Tienes 3 segundos para enamorar a un visitante cuando entra a tu web. ¡Dirige toda la entrada!',
    concept: [
      'Un <b>hero animado</b> combina todo lo de esta etapa: una <code>gsap.timeline()</code>, solapes ágiles (<code>-=0.3</code>), <code>stagger</code> en los botones y un bucle suave con <code>repeat: -1, yoyo: true</code> en la pieza flotante.',
      'Así es exactamente como arrancan las páginas de producto que ves en premios de diseño.'
    ],
    analogy: 'Eres el director de la escena inicial de una película: primero el sello, luego el titular, después el botón y el fondo ya respira.',
    observe: [
      'La tarjeta holográfica de la derecha ya flota suavemente en bucle infinito.',
      'El bloque de texto y los botones aparecen de golpe sin coreografía.'
    ],
    mission: 'Crea una <code>gsap.timeline()</code> que anime <code>.badge</code>, <code>.titulo</code>, <code>.desc</code> y <code>.btn</code> (con <code>stagger</code> y al menos un solape como <code>\'-=0.3\'</code> o <code>\'<\'</code>).',
    steps: [
      'Dentro de <code>entrarHero()</code>, crea <code>const tl = gsap.timeline({ defaults: { ease: \'power3.out\' } });</code>.',
      'Anima <code>.badge</code>, <code>.titulo</code> y <code>.desc</code> entrando desde abajo con opacidad 0 y solape <code>\'-=0.3\'</code>.',
      'Anima <code>.btn</code> con <code>stagger: 0.12</code> para que los dos botones entren uno tras otro.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.timeline\\s*\\(', hint: 'Usa gsap.timeline() para coreografiar el hero' },
      { in: 'js', re: 'stagger\\s*:', hint: 'Usa stagger para escalonar la entrada de los botones .btn' },
      { in: 'js', re: '[\'"]\\s*(<|-=\\d*\\.?\\d+)\\s*[\'"]', hint: 'Solapa al menos dos pasos con "-=0.3" o "<"' }
    ],
    challenges: [
      'Haz que .card-demo entre con scale: 0.85 y rotation: 6 antes de ponerse a flotar.',
      'Conecta un gsap.quickTo() en .hero para que .brillo siga suavemente al mouse.',
      'Agrega un botón de "Reproducir en cámara lenta" usando tl.timeScale(0.4).restart().'
    ],
    goldenRule: 'Una gran entrada dura menos de 1.5 segundos: timeline + solape + stagger = nivel estudio.',
    libs: ['gsap'],
    html: `<section class="hero">
  <div class="col">
    <span class="badge">✦ NUEVA TEMPORADA</span>
    <h1 class="titulo">Domina el ritmo de la web</h1>
    <p class="desc">Coordina texto, botones y luz en una sola línea de tiempo sin sudar.</p>
    <div class="acciones">
      <button class="btn primario" id="replay">↻ Ver entrada</button>
      <button class="btn secundario">Explorar</button>
    </div>
  </div>
  <div class="card-demo">
    <div class="brillo"></div>
    <div class="orbe">🎛️</div>
    <span>GSAP · 60 FPS</span>
  </div>
</section>`,
    css: `.hero {
  width: 540px; padding: 28px; border-radius: 26px;
  display: grid; grid-template-columns: 1.25fr 0.9fr; gap: 22px; align-items: center;
  background: linear-gradient(145deg, #161b2e, #101422);
  border: 1px solid #2b3554; box-shadow: 0 24px 60px rgba(0,0,0,.5);
}
.badge {
  display: inline-block; padding: 5px 12px; border-radius: 999px;
  font-size: 11px; font-weight: 800; letter-spacing: .12em;
  background: #86efac22; color: #86efac; border: 1px solid #86efac44;
}
.titulo { margin: 12px 0 8px; font-size: 30px; line-height: 1.08; }
.desc { margin: 0 0 18px; font-size: 13px; line-height: 1.5; color: #94a3b8; }
.acciones { display: flex; gap: 10px; }
.btn {
  padding: 10px 16px; border-radius: 12px; font-weight: 700; font-size: 13px; cursor: pointer;
}
.primario { border: 0; background: #86efac; color: #09131c; }
.secundario { background: transparent; color: #e8e8f0; border: 1px solid #3b476b; }
.card-demo {
  position: relative; height: 220px; border-radius: 20px; overflow: hidden;
  display: grid; place-items: center; align-content: center; gap: 10px;
  background: linear-gradient(160deg, #223052, #151c33);
  border: 1px solid #3c4d7a; font-size: 12px; font-weight: 700; color: #86efac;
}
.orbe { font-size: 52px; filter: drop-shadow(0 0 20px #86efac88); }
.brillo {
  position: absolute; width: 140px; height: 140px; border-radius: 50%;
  background: radial-gradient(circle, #22d3ee44, transparent 70%);
  top: -20px; right: -20px; pointer-events: none;
}`,
    js: `// Flotación continua de la tarjeta (ya activa)
gsap.to('.card-demo', {
  y: -10,
  duration: 2,
  ease: 'sine.inOut',
  repeat: -1,
  yoyo: true
});

function entrarHero() {
  gsap.set(['.badge', '.titulo', '.desc', '.btn'], { clearProps: 'all' });
  // Crea aquí tu línea de tiempo con solape y escalonado en .btn
}

entrarHero();
document.getElementById('replay').addEventListener('click', entrarHero);`,
    solution: {
      js: `gsap.to('.card-demo', {
  y: -10,
  duration: 2,
  ease: 'sine.inOut',
  repeat: -1,
  yoyo: true
});

function entrarHero() {
  gsap.set(['.badge', '.titulo', '.desc', '.btn'], { clearProps: 'all' });
  const tl = gsap.timeline({ defaults: { duration: 0.6, ease: 'power3.out' } });
  tl.from('.badge', { y: 18, opacity: 0 })
    .from('.titulo', { y: 26, opacity: 0 }, '-=0.35')
    .from('.desc', { y: 20, opacity: 0 }, '-=0.35')
    .from('.btn', { y: 18, opacity: 0, stagger: 0.12 }, '-=0.3');
}

entrarHero();
document.getElementById('replay').addEventListener('click', entrarHero);`
    }
  }
]);
