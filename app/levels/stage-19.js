// Etapa 19 · Efectos de Agencia (GSAP Avanzado) — niveles 181-190
LAB.addLevels([
  {
    id: 181,
    stage: 19,
    title: 'Botones con imán',
    hook: '¿Por qué los botones de estudios premiados parecen estirarse hacia tu puntero como si tuvieran gravedad?',
    concept: [
      '<b>gsap.quickTo()</b> crea un atajo ultrarrápido para actualizar una sola propiedad (como <code>x</code> o <code>y</code>) decenas de veces por segundo sin crear animaciones nuevas en cada movimiento.',
      'Calculando qué tan lejos está el cursor del centro del botón en <code>mousemove</code>, lo atraes unos píxeles; en <code>mouseleave</code>, lo devuelves a <code>0</code> con rebote elástico.'
    ],
    analogy: 'Es como colgar un botón de una liga invisible: sigue tu dedo un poquito y al soltarlo vuelve vibrando a su sitio.',
    observe: [
      'Pasa el mouse sobre los tres botones: brillan con CSS, pero están clavados en su lugar.',
      'Cuando conectes <code>gsap.quickTo()</code>, cada botón perseguirá suavemente a tu cursor.'
    ],
    mission: 'Crea animadores <code>xTo</code> e <code>yTo</code> con <code>gsap.quickTo()</code> para cada <code>.btn-iman</code>, muévelos en <code>mousemove</code> y devuélvelos a <code>0</code> en <code>mouseleave</code>.',
    steps: [
      'Dentro del <code>forEach</code>, define <code>const xTo = gsap.quickTo(btn, \'x\', { duration: 0.45, ease: \'power3.out\' });</code> y su equivalente <code>yTo</code>.',
      'En <code>btn.addEventListener(\'mousemove\', (e) => { ... })</code>, mide <code>getBoundingClientRect()</code> y llama a <code>xTo((e.clientX - rect.left - rect.width / 2) * 0.35)</code> y lo mismo en Y.',
      'En <code>btn.addEventListener(\'mouseleave\', () => { xTo(0); yTo(0); })</code>, regresa el botón al centro.'
    ],
    checks: [
      { in: 'js', re: 'gsap\\.quickTo\\s*\\(', hint: 'Usa gsap.quickTo() para crear animadores rápidos en X e Y' },
      { in: 'js', re: 'mousemove', hint: 'Escucha el evento mousemove en cada botón magnético' },
      { in: 'js', re: 'mouseleave', hint: 'Devuelve el botón a 0 cuando ocurra mouseleave' }
    ],
    challenges: [
      'Sube el factor 0.35 a 0.65 para un imán más exagerado y juguetón.',
      'Cambia el ease de salida a "elastic.out(1, 0.35)" para que el botón vibre como gelatina al soltarlo.',
      'Atrae también el texto interno <span> un 20% extra para dar efecto de profundidad 3D.'
    ],
    goldenRule: 'Usa gsap.quickTo() cada vez que una animación siga al puntero en tiempo real.',
    libs: ['gsap'],
    html: `<div class="vitrina">
  <span class="kicker">EFECTO DE AGENCIA · 01</span>
  <h2>Pasa el puntero cerca</h2>
  <div class="fila">
    <button class="btn-iman"><span>Explorar</span></button>
    <button class="btn-iman primario"><span>Contratar</span></button>
    <button class="btn-iman"><span>Demo</span></button>
  </div>
</div>`,
    css: `.vitrina {
  display: grid; gap: 18px; place-items: center; text-align: center;
  padding: 28px;
}
.kicker {
  font-size: 11px; font-weight: 800; letter-spacing: .18em;
  color: #c084fc; background: #c084fc22; padding: 5px 12px; border-radius: 999px;
}
h2 { margin: 0; font-size: 24px; }
.fila { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; margin-top: 8px; }
.btn-iman {
  padding: 15px 28px; border-radius: 999px; cursor: pointer;
  border: 1px solid #3c466b; background: #191f34; color: #e8e8f0;
  font-size: 15px; font-weight: 700;
  transition: border-color .2s, box-shadow .2s;
}
.btn-iman:hover {
  border-color: #c084fc;
  box-shadow: 0 0 24px rgba(192, 132, 252, .35);
}
.btn-iman.primario {
  border: 0; color: #0e101c;
  background: linear-gradient(135deg, #c084fc, #38bdf8);
}`,
    js: `gsap.from('.btn-iman', {
  y: 20,
  opacity: 0,
  stagger: 0.08,
  duration: 0.6,
  ease: 'power3.out'
});

document.querySelectorAll('.btn-iman').forEach((btn) => {
  // Conecta aquí el imán al mover el puntero y regrésalo al salir
});`,
    solution: {
      js: `gsap.from('.btn-iman', {
  y: 20,
  opacity: 0,
  stagger: 0.08,
  duration: 0.6,
  ease: 'power3.out'
});

document.querySelectorAll('.btn-iman').forEach((btn) => {
  const xTo = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
  const yTo = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });

  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.35;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.35;
    xTo(dx);
    yTo(dy);
  });

  btn.addEventListener('mouseleave', () => {
    xTo(0);
    yTo(0);
  });
});`
    }
  },

  {
    id: 182,
    stage: 19,
    title: 'Cinta infinita sin saltos',
    hook: 'Las cintas de marcas que giran sin fin suelen dar un tirón feo al reiniciar. ¿Cómo se logra el bucle invisible?',
    concept: [
      'El truco de un <b>marquee infinito</b> es duplicar el contenido exactamente dos veces dentro de una misma pista (<code>.cinta</code>).',
      'Cuando animas <code>xPercent: -50</code> con <code>ease: \'none\'</code> y <code>repeat: -1</code>, la segunda mitad queda en el píxel exacto donde empezó la primera, así que el reinicio es imperceptible.'
    ],
    analogy: 'Es como una banda caminadora circular: mientras la mitad izquierda sale, la mitad derecha idéntica entra ocupando su lugar exacto.',
    observe: [
      'Las insignias de estudio están alineadas dentro de la franja brillante, pero todavía no avanzan.',
      'Al activar <code>xPercent: -50</code> y pausar al pasar el mouse, tendrás una cinta digna de portada.'
    ],
    mission: 'Anima <code>.cinta</code> con <code>xPercent: -50</code>, <code>repeat: -1</code> y <code>ease: \'none\'</code>, y páusala/reanúdala con <code>mouseenter</code> y <code>mouseleave</code>.',
    steps: [
      'Guarda el tween: <code>const loop = gsap.to(\'.cinta\', { xPercent: -50, duration: 10, ease: \'none\', repeat: -1 });</code>.',
      'En <code>.ventana</code>, agrega <code>mouseenter</code> para llamar a <code>loop.pause()</code> (o bajar <code>timeScale(0)</code>).',
      'En <code>mouseleave</code>, llama a <code>loop.play()</code> (o <code>timeScale(1)</code>).'
    ],
    checks: [
      { in: 'js', re: 'xPercent\\s*:\\s*-50', hint: 'Desplaza exactamente la mitad de la pista con xPercent: -50' },
      { in: 'js', re: 'repeat\\s*:\\s*-1', hint: 'Haz el giro continuo con repeat: -1' },
      { in: 'js', re: '(\\.pause\\s*\\(|timeScale)', hint: 'Pausa la cinta al pasar el mouse con .pause() o timeScale' }
    ],
    challenges: [
      'Usa gsap.to(loop, { timeScale: 0, duration: 0.4 }) en lugar de pause() para un frenado cinematográfico.',
      'Cambia duration: 10 por 4 para modo turbo o 20 para modo elegante.',
      'Invierte el sentido animando desde xPercent: -50 hasta xPercent: 0.'
    ],
    goldenRule: 'Duplica la pista y anima xPercent: -50 con ease: "none" para lograr un bucle infinito sin costuras.',
    libs: ['gsap'],
    html: `<div class="bloque">
  <div class="encabezado">
    <span class="punto"></span>
    <span>PASA EL MOUSE PARA PAUSAR</span>
  </div>
  <div class="ventana">
    <div class="cinta">
      <div class="grupo">
        <span class="pill">⚡ GSAP PRO</span>
        <span class="pill">🎨 MOTION UI</span>
        <span class="pill">🚀 60 FPS</span>
        <span class="pill">💎 PIXEL PERFECT</span>
      </div>
      <div class="grupo" aria-hidden="true">
        <span class="pill">⚡ GSAP PRO</span>
        <span class="pill">🎨 MOTION UI</span>
        <span class="pill">🚀 60 FPS</span>
        <span class="pill">💎 PIXEL PERFECT</span>
      </div>
    </div>
  </div>
</div>`,
    css: `.bloque { width: 540px; display: grid; gap: 16px; }
.encabezado {
  display: flex; align-items: center; gap: 8px; justify-content: center;
  font-size: 11px; font-weight: 800; letter-spacing: .16em; color: #94a3b8;
}
.punto { width: 8px; height: 8px; border-radius: 50%; background: #34d399; }
.ventana {
  overflow: hidden; border-radius: 20px; padding: 18px 0;
  background: linear-gradient(135deg, #171c2f, #121625);
  border: 1px solid #2e385c;
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}
.cinta { display: flex; width: max-content; }
.grupo { display: flex; gap: 14px; padding-right: 14px; }
.pill {
  white-space: nowrap; padding: 10px 18px; border-radius: 999px;
  font-size: 14px; font-weight: 800;
  background: #232a45; border: 1px solid #3c4875; color: #e8e8f0;
}`,
    js: `gsap.to('.punto', { opacity: 0.25, duration: 0.7, repeat: -1, yoyo: true });

// Anima .cinta en bucle continuo y detén la marcha al pasar el puntero`,
    solution: {
      js: `gsap.to('.punto', { opacity: 0.25, duration: 0.7, repeat: -1, yoyo: true });

const loop = gsap.to('.cinta', {
  xPercent: -50,
  duration: 10,
  ease: 'none',
  repeat: -1
});

const ventana = document.querySelector('.ventana');
ventana.addEventListener('mouseenter', () => {
  gsap.to(loop, { timeScale: 0, duration: 0.35 });
});
ventana.addEventListener('mouseleave', () => {
  gsap.to(loop, { timeScale: 1, duration: 0.35 });
});`
    }
  },

  {
    id: 183,
    stage: 19,
    title: 'Pasillo horizontal con scroll',
    hook: 'Bajas la rueda del mouse… y de repente la página entera gira 90° y avanza de lado.',
    concept: [
      'Con <b>ScrollTrigger</b> puedes fijar una galería horizontal en pantalla (<code>pin: true</code>) mientras el usuario sigue bajando normalmente.',
      'El desplazamiento exacto hacia la izquierda se calcula midiendo cuánto sobra la pista respecto al ancho visible: <code>-(pista.scrollWidth - window.innerWidth)</code>.'
    ],
    analogy: 'Es como entrar en un pasillo de museo con rieles: sigues caminando hacia adelante, pero el vagón gira para mostrarte los cuadros de costado.',
    observe: [
      'Haz scroll hacia abajo: ves la tarjeta 01 asomando, pero al bajar simplemente pasas de largo sin recorrer las tarjetas 02, 03 y 04.',
      'Al activar <code>pin: true</code> y <code>scrub: 1</code>, recorrerás todo el pasillo horizontal.'
    ],
    mission: 'Anima <code>.pista</code> en <code>x</code> según su ancho sobrante usando <code>scrollTrigger</code> con <code>pin: true</code> y <code>scrub: 1</code>.',
    steps: [
      'Calcula <code>const pista = document.querySelector(\'.pista\');</code>.',
      'Anima <code>gsap.to(pista, { x: () => -(pista.scrollWidth - window.innerWidth + 48), ease: \'none\', scrollTrigger: { ... } })</code>.',
      'Dentro de <code>scrollTrigger</code>, usa <code>trigger: \'.galeria\'</code>, <code>start: \'top top\'</code>, <code>end: \'+=1200\'</code>, <code>pin: true</code>, <code>scrub: 1</code> y <code>invalidateOnRefresh: true</code>.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*ScrollTrigger', hint: 'Registra ScrollTrigger con gsap.registerPlugin(ScrollTrigger)' },
      { in: 'js', re: 'pin\\s*:\\s*true', hint: 'Fija la sección .galeria en pantalla con pin: true' },
      { in: 'js', re: 'scrub\\s*:\\s*(true|\\d*\\.?\\d+)', hint: 'Ata el avance horizontal al scroll con scrub: 1' }
    ],
    challenges: [
      'Cambia end: "+=1200" por "+=2200" para un paseo más lento y detallado.',
      'Añade un badge arriba que cambie de color usando otro ScrollTrigger.',
      'Inclina ligeramente las tarjetas (-2deg) con CSS para darle look editorial.'
    ],
    goldenRule: 'Resta el ancho de la ventana al scrollWidth de la pista para obtener la distancia exacta de una galería horizontal.',
    libs: ['gsap', 'ScrollTrigger'],
    html: `<section class="intro">
  <span class="tag">GALERÍA LATERAL</span>
  <h2>Desliza hacia abajo</h2>
  <div class="flecha">↓</div>
</section>

<section class="galeria">
  <div class="pista">
    <article class="panel p1"><span>01</span><h3>Concepto</h3></article>
    <article class="panel p2"><span>02</span><h3>Ritmo</h3></article>
    <article class="panel p3"><span>03</span><h3>Detalle</h3></article>
    <article class="panel p4"><span>04</span><h3>Impacto</h3></article>
  </div>
</section>

<section class="outro">
  <h2>Fin del recorrido ✨</h2>
</section>`,
    css: `body { display: block; overflow-x: hidden; }
.intro, .outro {
  height: 360px; display: grid; place-items: center; align-content: center; gap: 10px;
  text-align: center; padding: 24px;
}
.tag {
  font-size: 11px; font-weight: 800; letter-spacing: .16em;
  color: #c084fc; background: #c084fc22; padding: 5px 12px; border-radius: 999px;
}
h2 { margin: 0; font-size: 26px; }
.flecha { font-size: 26px; color: #38bdf8; }
.galeria {
  height: 100vh; display: flex; align-items: center; overflow: hidden;
  padding: 0 24px; border-block: 1px solid #263052;
  background: radial-gradient(circle at center, #18203a, #11131a);
}
.pista { display: flex; gap: 24px; }
.panel {
  flex: 0 0 320px; height: 240px; border-radius: 24px; padding: 24px;
  display: flex; flex-direction: column; justify-content: space-between;
  color: #0b1020; box-shadow: 0 18px 36px rgba(0,0,0,.35);
}
.panel span { font-size: 13px; font-weight: 900; opacity: .75; }
.panel h3 { margin: 0; font-size: 32px; }
.p1 { background: linear-gradient(135deg, #c084fc, #818cf8); }
.p2 { background: linear-gradient(135deg, #38bdf8, #34d399); }
.p3 { background: linear-gradient(135deg, #f472b6, #fb923c); }
.p4 { background: linear-gradient(135deg, #fbbf24, #f87171); }`,
    js: `gsap.registerPlugin(ScrollTrigger);

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

const pista = document.querySelector('.pista');
// Conecta la pista horizontal con ScrollTrigger (pin y scrub)`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger);

gsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });

const pista = document.querySelector('.pista');

gsap.to(pista, {
  x: () => -(pista.scrollWidth - window.innerWidth + 48),
  ease: 'none',
  scrollTrigger: {
    trigger: '.galeria',
    start: 'top top',
    end: '+=1200',
    pin: true,
    scrub: 1,
    invalidateOnRefresh: true
  }
});`
    }
  },

  {
    id: 184,
    stage: 19,
    title: 'Titular que sale de una rendija',
    hook: 'Un fade de opacidad se ve amateur. En cambio, palabras que emergen de una cuchilla invisible gritan estudio de diseño.',
    concept: [
      'Al dividir un texto con <b>SplitText</b>, cada palabra o letra puede tener su propia máscara animada usando <code>clip-path</code>.',
      'Si arrancas en <code>clipPath: \'inset(0 0 100% 0)\'</code> (recortado abajo) con <code>yPercent: 100</code> y animas a <code>inset(0 0 0% 0)</code> y <code>yPercent: 0</code>, el texto nace de una rendija nítida.'
    ],
    analogy: 'Es como subir la cortina de un escaparate justo mientras los actores dan un paso al frente.',
    observe: [
      'Pulsa "Repetir entrada": el titular aparece plano sin recorte ni escalonamiento.',
      'Combina <code>SplitText</code> con <code>clipPath</code> para revelar palabra por palabra.'
    ],
    mission: 'Divide <code>.titular</code> con <code>SplitText</code> en <code>words</code> y anima <code>split.words</code> desde <code>yPercent: 100</code> y <code>clipPath: \'inset(0 0 100% 0)\'</code> hasta quedar visibles.',
    steps: [
      'Crea <code>const split = SplitText.create(\'.titular\', { type: \'words\' });</code>.',
      'Dentro de <code>revelar()</code>, usa <code>gsap.fromTo(split.words, { yPercent: 100, clipPath: \'inset(0 0 100% 0)\' }, { yPercent: 0, clipPath: \'inset(0 0 0% 0)\', duration: 0.75, stagger: 0.08, ease: \'power4.out\' });</code>.',
      'Pulsa "Repetir entrada" para disfrutar el corte.'
    ],
    checks: [
      { in: 'js', re: '(SplitText\\.create|new\\s+SplitText)\\s*\\(', hint: 'Divide .titular con SplitText.create() o new SplitText()' },
      { in: 'js', re: 'clipPath', hint: 'Anima la propiedad clipPath para lograr el efecto de rendija' }
    ],
    challenges: [
      'Cambia type: "words" por "chars" y baja stagger a 0.03 para un revelado letra por letra.',
      'Usa inset(0 100% 0 0) a inset(0 0% 0 0) para abrir el texto de izquierda a derecha.',
      'Agrega un pequeño rotation: 4 en el estado inicial para que cada palabra entre inclinada.'
    ],
    goldenRule: 'SplitText + clipPath convierten cualquier frase normal en una entrada editorial de alto impacto.',
    libs: ['gsap', 'SplitText'],
    html: `<div class="escena">
  <span class="sub">MANIFIESTO CREATIVO</span>
  <h1 class="titular">Diseñamos movimiento que se siente real</h1>
  <button id="replay">↻ Repetir entrada</button>
</div>`,
    css: `.escena {
  max-width: 500px; display: grid; gap: 18px; justify-items: start;
  padding: 28px;
}
.sub {
  font-size: 11px; font-weight: 800; letter-spacing: .2em; color: #38bdf8;
}
.titular {
  margin: 0; font-size: 38px; line-height: 1.12; font-weight: 900;
  color: #f8fafc;
}
button {
  padding: 10px 20px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 700; background: #c084fc; color: #130b20;
}`,
    js: `gsap.registerPlugin(SplitText);

function revelar() {
  gsap.fromTo('.titular', { opacity: 0.2 }, { opacity: 1, duration: 0.4 });
}

revelar();
document.getElementById('replay').addEventListener('click', revelar);`,
    solution: {
      js: `gsap.registerPlugin(SplitText);

const split = SplitText.create('.titular', { type: 'words' });

function revelar() {
  gsap.fromTo(
    split.words,
    { yPercent: 100, clipPath: 'inset(0 0 100% 0)' },
    {
      yPercent: 0,
      clipPath: 'inset(0 0 0% 0)',
      duration: 0.75,
      stagger: 0.08,
      ease: 'power4.out'
    }
  );
}

revelar();
document.getElementById('replay').addEventListener('click', revelar);`
    }
  },

  {
    id: 185,
    stage: 19,
    title: 'De miniatura a pantalla grande',
    hook: 'Haces clic en una tarjeta y se expande a lo ancho ocupando toda la fila… sin ningún salto brusco.',
    concept: [
      '<b>Flip</b> resuelve el mayor dolor de las interfaces dinámicas: pasar de una vista de galería a una vista expandida cuando el layout CSS cambia por completo.',
      'Solo tomas la foto con <code>Flip.getState(\'.carta-proy\')</code>, cambias la clase <code>.activa</code> y dejas que <code>Flip.from(state, { duration: 0.6, ease: \'power3.inOut\' })</code> anime tamaños y posiciones.'
    ],
    analogy: 'Es como transformar un álbum de estampitas en un póster: GSAP estira y acomoda cada pieza por ti en un solo parpadeo.',
    observe: [
      'Haz clic en cualquiera de las 3 tarjetas: salta al modo detalle en una fracción de segundo, sin transición.',
      'Con <code>Flip.getState()</code> y <code>Flip.from()</code>, todas las tarjetas se deslizarán y reacomodarán con elegancia.'
    ],
    mission: 'Registra <code>Flip</code> y envuelve el cambio de la clase <code>.activa</code> entre <code>Flip.getState(\'.carta-proy\')</code> y <code>Flip.from(state, ...)</code>.',
    steps: [
      'Registra el plugin arriba: <code>gsap.registerPlugin(Flip);</code>.',
      'Antes del cambio de clases en <code>alternar(carta)</code>, guarda <code>const state = Flip.getState(\'.carta-proy\');</code>.',
      'Después de actualizar <code>.activa</code>, llama a <code>Flip.from(state, { duration: 0.55, ease: \'power3.inOut\' });</code>.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*Flip', hint: 'Registra Flip con gsap.registerPlugin(Flip)' },
      { in: 'js', re: 'Flip\\.getState\\s*\\(', hint: 'Captura el estado actual con Flip.getState()' },
      { in: 'js', re: 'Flip\\.from\\s*\\(', hint: 'Anima hacia el nuevo layout con Flip.from()' }
    ],
    challenges: [
      'Agrega nested: true o absolute: true dentro de Flip.from() y observa la diferencia.',
      'Agrega stagger: 0.04 para que las tarjetas vecinas se muevan con un micro retraso.',
      'Haz que al hacer clic por segunda vez en la tarjeta activa, todas vuelvan a ser miniaturas.'
    ],
    goldenRule: 'Siempre que cambies clases de layout en CSS Grid o Flex, Flip.getState + Flip.from lo vuelve fluido.',
    libs: ['gsap', 'Flip'],
    html: `<div class="app">
  <p class="ayuda">Haz clic en cualquier proyecto para expandir</p>
  <div class="galeria">
    <article class="carta-proy p1">
      <span class="num">01</span>
      <h3>Nebula OS</h3>
      <p class="detalle">Sistema visual espacial con físicas en tiempo real y tipografía cinética.</p>
    </article>
    <article class="carta-proy p2">
      <span class="num">02</span>
      <h3>Kinetik</h3>
      <p class="detalle">Identidad interactiva para festival electrónico con respuestas al sonido.</p>
    </article>
    <article class="carta-proy p3">
      <span class="num">03</span>
      <h3>Vértigo</h3>
      <p class="detalle">Tienda experimental 3D con transiciones sin recarga y micro-gestos.</p>
    </article>
  </div>
</div>`,
    css: `.app { width: 500px; display: grid; gap: 14px; }
.ayuda { margin: 0; text-align: center; font-size: 12px; color: #94a3b8; }
.galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.carta-proy {
  padding: 18px; border-radius: 18px; cursor: pointer;
  min-height: 120px; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px;
  color: #0b1020; box-shadow: 0 12px 24px rgba(0,0,0,.35);
}
.carta-proy .num { font-size: 11px; font-weight: 900; opacity: .7; }
.carta-proy h3 { margin: 0; font-size: 17px; }
.carta-proy .detalle { margin: 0; font-size: 13px; display: none; line-height: 1.4; }
.carta-proy.activa {
  grid-column: 1 / -1; min-height: 175px; order: -1;
}
.carta-proy.activa h3 { font-size: 26px; }
.carta-proy.activa .detalle { display: block; }
.p1 { background: linear-gradient(135deg, #c084fc, #38bdf8); }
.p2 { background: linear-gradient(135deg, #34d399, #22d3ee); }
.p3 { background: linear-gradient(135deg, #fbbf24, #f472b6); }`,
    js: `const cartas = document.querySelectorAll('.carta-proy');

function alternar(elegida) {
  const yaActiva = elegida.classList.contains('activa');
  cartas.forEach((c) => c.classList.remove('activa'));
  if (!yaActiva) elegida.classList.add('activa');
}

cartas.forEach((c) => c.addEventListener('click', () => alternar(c)));`,
    solution: {
      js: `gsap.registerPlugin(Flip);

const cartas = document.querySelectorAll('.carta-proy');

function alternar(elegida) {
  const state = Flip.getState('.carta-proy');

  const yaActiva = elegida.classList.contains('activa');
  cartas.forEach((c) => c.classList.remove('activa'));
  if (!yaActiva) elegida.classList.add('activa');

  Flip.from(state, {
    duration: 0.55,
    ease: 'power3.inOut',
    stagger: 0.03
  });
}

cartas.forEach((c) => c.addEventListener('click', () => alternar(c)));`
    }
  },

  {
    id: 186,
    stage: 19,
    title: 'Baraja apilable al bajar',
    hook: 'Las tarjetas se quedan pegadas arriba mientras las nuevas las tapan… y las de atrás se encogen con profundidad real.',
    concept: [
      'CSS <code>position: sticky</code> hace que cada tarjeta se quede anclada al llegar arriba, creando una pila natural al hacer scroll.',
      'Cuando sumas <b>ScrollTrigger</b> con <code>scrub: true</code> para achicar ligeramente (<code>scale: 0.9</code>) y oscurecer cada tarjeta cuando entra la siguiente, la pila cobra sensación 3D.'
    ],
    analogy: 'Es como apilar cartas sobre una mesa de cristal vistas desde arriba: conforme pones una encima, las de abajo se hunden un poquito en el fondo.',
    observe: [
      'Baja por la página: las tarjetas ya se apilan con <code>position: sticky</code>, pero quedan planas y del mismo tamaño.',
      'Con <code>ScrollTrigger</code> y <code>scale</code>, cada tarjeta retrocederá al quedar debajo.'
    ],
    mission: 'Recorre las tarjetas <code>.card-pila</code> (excepto la última) y anímalas hacia <code>scale: 0.88</code> y <code>opacity: 0.5</code> usando <code>scrollTrigger</code> con <code>scrub: true</code>.',
    steps: [
      'Obtén el arreglo con <code>const cards = gsap.utils.toArray(\'.card-pila\');</code>.',
      'Para cada tarjeta con índice menor al último, anima <code>gsap.to(card, { scale: 0.88, opacity: 0.5, ease: \'none\', scrollTrigger: { trigger: cards[i + 1], start: \'top 75%\', end: \'top 20%\', scrub: true } })</code>.',
      'Haz scroll arriba y abajo para sentir la profundidad de la baraja.'
    ],
    checks: [
      { in: 'js', re: 'scrollTrigger\\s*:\\s*\\{', hint: 'Conecta cada tarjeta con scrollTrigger: { ... }' },
      { in: 'js', re: 'scrub\\s*:\\s*(true|\\d*\\.?\\d+)', hint: 'Usa scrub: true para sincronizar el retroceso con el scroll' },
      { in: 'js', re: 'scale\\s*:', hint: 'Encoge la tarjeta de atrás con scale (ej. 0.88)' }
    ],
    challenges: [
      'Agrega filter: "blur(2px)" en las tarjetas que quedan debajo para desenfoque de cámara.',
      'Usa rotationX: -6 para inclinar suavemente la tarjeta hacia atrás.',
      'Cambia el color del borde superior de cada tarjeta.'
    ],
    goldenRule: 'position: sticky apila las tarjetas; ScrollTrigger + scale crea la ilusión de profundidad.',
    libs: ['gsap', 'ScrollTrigger'],
    html: `<header class="cabeza">
  <h2>Baja para apilar ↓</h2>
</header>
<section class="mazo">
  <article class="card-pila c1"><span>01</span><h3>Idea</h3><p>Todo gran efecto empieza con una intención clara.</p></article>
  <article class="card-pila c2"><span>02</span><h3>Ritmo</h3><p>La velocidad y el silencio valen tanto como el movimiento.</p></article>
  <article class="card-pila c3"><span>03</span><h3>Capas</h3><p>Cada plano responde al anterior como una escena de cine.</p></article>
  <article class="card-pila c4"><span>04</span><h3>Maestría</h3><p>El detalle invisible es el que el usuario siente.</p></article>
</section>
<footer class="pie">¡Baraja completa! ✨</footer>`,
    css: `body { display: block; padding: 24px; }
.cabeza, .pie {
  height: 180px; display: grid; place-items: center; text-align: center;
}
.cabeza h2 { margin: 0; font-size: 24px; }
.mazo {
  max-width: 440px; margin: 0 auto;
  display: grid; gap: 110px; padding-bottom: 120px;
}
.card-pila {
  position: sticky; top: 36px; height: 220px;
  padding: 26px; border-radius: 24px;
  display: flex; flex-direction: column; justify-content: space-between;
  color: #0b1020; box-shadow: 0 24px 44px rgba(0,0,0,.45);
  transform-origin: center top;
}
.card-pila:nth-child(2) { top: 48px; }
.card-pila:nth-child(3) { top: 60px; }
.card-pila:nth-child(4) { top: 72px; }
.card-pila span { font-size: 12px; font-weight: 900; opacity: .75; }
.card-pila h3 { margin: 0; font-size: 30px; }
.card-pila p { margin: 0; font-size: 14px; font-weight: 600; opacity: .85; }
.c1 { background: linear-gradient(135deg, #c084fc, #818cf8); }
.c2 { background: linear-gradient(135deg, #38bdf8, #22d3ee); }
.c3 { background: linear-gradient(135deg, #34d399, #a3e635); }
.c4 { background: linear-gradient(135deg, #fbbf24, #f472b6); }`,
    js: `gsap.registerPlugin(ScrollTrigger);

const cards = gsap.utils.toArray('.card-pila');
// Encoge cada tarjeta anterior con ScrollTrigger cuando aparezca la siguiente`,
    solution: {
      js: `gsap.registerPlugin(ScrollTrigger);

const cards = gsap.utils.toArray('.card-pila');

cards.forEach((card, i) => {
  if (i === cards.length - 1) return;
  gsap.to(card, {
    scale: 0.88,
    opacity: 0.5,
    ease: 'none',
    scrollTrigger: {
      trigger: cards[i + 1],
      start: 'top 78%',
      end: 'top 22%',
      scrub: true
    }
  });
});`
    }
  },

  {
    id: 187,
    stage: 19,
    title: 'Código hacker descifrado',
    hook: '¿Quieres que un texto parezca descifrarse desde señales cifradas como en una película sci-fi?',
    concept: [
      '<b>ScrambleTextPlugin</b> reemplaza poco a poco caracteres aleatorios hasta revelar la frase final dentro de un solo <code>gsap.to()</code>.',
      'Puedes elegir el diccionario de símbolos (<code>chars: \'01#X@*%\'</code>) y la velocidad de mezcla (<code>speed: 0.5</code>).'
    ],
    analogy: 'Es como girar los cilindros de una caja fuerte digital hasta que cada dígito encaja en su letra correcta.',
    observe: [
      'Pulsa "Descifrar señal": el mensaje cambia de golpe sin efecto de código.',
      'Al conectar <code>ScrambleTextPlugin</code>, verás cada letra resolverse en vivo.'
    ],
    mission: 'Registra <code>ScrambleTextPlugin</code> y anima <code>#mensaje</code> con <code>scrambleText: { text: frase, chars: \'01#X@*%\', speed: 0.5 }</code>.',
    steps: [
      'Registra el plugin arriba: <code>gsap.registerPlugin(ScrambleTextPlugin);</code>.',
      'Dentro de <code>descifrar()</code>, cambia el cambio directo por <code>gsap.to(\'#mensaje\', { duration: 1.3, scrambleText: { text: frase, chars: \'01#X@*%\', speed: 0.5 } });</code>.',
      'Pulsa el botón varias veces para rotar mensajes secretos.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*ScrambleTextPlugin', hint: 'Registra ScrambleTextPlugin con gsap.registerPlugin(ScrambleTextPlugin)' },
      { in: 'js', re: 'scrambleText\\s*:', hint: 'Usa la propiedad scrambleText: { text: ... } dentro de gsap.to()' }
    ],
    challenges: [
      'Prueba chars: "upperCase" o "XO" para cambiar la textura visual del descifrado.',
      'Agrega revealDelay: 0.4 dentro de scrambleText para que primero revuelva todo antes de empezar a fijar letras.',
      'Activa rightToLeft: true para descifrar de derecha a izquierda.'
    ],
    goldenRule: 'ScrambleTextPlugin convierte cambios de texto en descifrados estilo terminal con una sola propiedad.',
    libs: ['gsap', 'ScrambleTextPlugin'],
    html: `<div class="terminal">
  <div class="barra-top">
    <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
    <span class="ruta">canal-seguro://gsap</span>
  </div>
  <p id="mensaje">ESPERANDO SEÑAL...</p>
  <button id="hackear">⚡ Descifrar señal</button>
</div>`,
    css: `.terminal {
  width: 470px; padding: 24px; border-radius: 22px; display: grid; gap: 20px;
  background: #0b101d; border: 1px solid #263354;
  box-shadow: 0 22px 45px rgba(0,0,0,.5);
  font-family: ui-monospace, SFMono-Regular, monospace;
}
.barra-top { display: flex; align-items: center; gap: 8px; }
.dot { width: 10px; height: 10px; border-radius: 50%; }
.r { background: #f87171; } .y { background: #fbbf24; } .g { background: #34d399; }
.ruta { margin-left: auto; font-size: 11px; color: #64748b; }
#mensaje {
  margin: 0; min-height: 58px; display: flex; align-items: center;
  font-size: 20px; font-weight: 800; letter-spacing: .06em; color: #34d399;
}
button {
  justify-self: start; padding: 10px 20px; border: 0; border-radius: 12px;
  cursor: pointer; font-weight: 800; font-family: inherit;
  background: #34d399; color: #061812;
}`,
    js: `const frases = [
  'ACCESO CONCEDIDO // NIVEL 19',
  'PROTOCOLO MOTION ACTIVADO',
  'TRANSMISIÓN 100% OFFLINE'
];
let indice = 0;

function descifrar() {
  const frase = frases[indice % frases.length];
  indice++;
  document.querySelector('#mensaje').textContent = frase;
}

document.getElementById('hackear').addEventListener('click', descifrar);`,
    solution: {
      js: `gsap.registerPlugin(ScrambleTextPlugin);

const frases = [
  'ACCESO CONCEDIDO // NIVEL 19',
  'PROTOCOLO MOTION ACTIVADO',
  'TRANSMISIÓN 100% OFFLINE'
];
let indice = 0;

function descifrar() {
  const frase = frases[indice % frases.length];
  indice++;
  gsap.to('#mensaje', {
    duration: 1.3,
    ease: 'none',
    scrambleText: {
      text: frase,
      chars: '01#X@*%',
      speed: 0.5
    }
  });
}

document.getElementById('hackear').addEventListener('click', descifrar);`
    }
  },

  {
    id: 188,
    stage: 19,
    title: 'La curva secreta de tu marca',
    hook: 'Las grandes marcas no usan curvas genéricas: diseñan su propia aceleración para que todo el sitio se sienta único.',
    concept: [
      '<b>CustomEase</b> te deja inventar cualquier curva de velocidad a partir de un trazo SVG (por ejemplo <code>M0,0 C0.12,0.9 0.22,1.25 1,1</code>).',
      'Una vez que la bautizas con <code>CustomEase.create(\'firma\', \'...\')</code>, puedes usar <code>ease: \'firma\'</code> en todas las animaciones de tu proyecto.'
    ],
    analogy: 'Es como tener la receta secreta del chef: cada botón y cada tarjeta acelera con el mismo sello inconfundible.',
    observe: [
      'Pulsa "Lanzar tarjeta": la cápsula se mueve con un <code>power1.out</code> aburrido y predecible.',
      'Cuando registres <code>CustomEase</code> y apliques <code>ease: \'firma\'</code>, despegará rápido y frenará con carácter.'
    ],
    mission: 'Registra <code>CustomEase</code>, crea la curva <code>\'firma\'</code> con <code>CustomEase.create()</code> y úsala como <code>ease: \'firma\'</code> en la animación.',
    steps: [
      'Registra el plugin: <code>gsap.registerPlugin(CustomEase);</code>.',
      'Crea la curva: <code>CustomEase.create(\'firma\', \'M0,0 C0.12,0.9 0.22,1.25 1,1\');</code>.',
      'En <code>lanzar()</code>, cambia <code>ease: \'power1.out\'</code> por <code>ease: \'firma\'</code>.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*CustomEase', hint: 'Registra CustomEase con gsap.registerPlugin(CustomEase)' },
      { in: 'js', re: 'CustomEase\\.create\\s*\\(', hint: 'Crea tu curva personalizada con CustomEase.create("firma", "...")' },
      { in: 'js', re: 'ease\\s*:\\s*[\'"]firma[\'"]', hint: 'Aplica ease: "firma" dentro de la animación' }
    ],
    challenges: [
      'Prueba una curva con doble rebote: "M0,0 C0.15,1.2 0.35,0.85 0.65,1.08 0.85,0.98 1,1".',
      'Aplica también ease: "firma" a la rotación de la cápsula.',
      'Combina la duración entre 0.6s y 1.4s para sentir cómo cambia la personalidad.'
    ],
    goldenRule: 'CustomEase transforma cualquier curva SVG en la personalidad propia de tu interfaz.',
    libs: ['gsap', 'CustomEase'],
    html: `<div class="estudio">
  <div class="pista">
    <div class="capsula">⚡ FIRMA</div>
  </div>
  <button id="lanzar">▶ Lanzar con curva</button>
</div>`,
    css: `.estudio { width: 480px; display: grid; gap: 20px; place-items: center; }
.pista {
  width: 100%; height: 110px; padding: 16px; border-radius: 22px;
  background: #171c30; border: 1px solid #303b60;
  display: flex; align-items: center;
}
.capsula {
  padding: 16px 24px; border-radius: 16px; font-weight: 900; font-size: 16px;
  color: #0b1020; background: linear-gradient(135deg, #c084fc, #fbbf24);
  box-shadow: 0 0 28px rgba(192,132,252,.45);
}
button {
  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;
  font-weight: 800; background: #e8e8f0; color: #11131a;
}`,
    js: `function lanzar() {
  gsap.fromTo('.capsula',
    { x: 0, scale: 0.9 },
    { x: 300, scale: 1.05, duration: 0.95, ease: 'power1.out' }
  );
}

lanzar();
document.getElementById('lanzar').addEventListener('click', lanzar);`,
    solution: {
      js: `gsap.registerPlugin(CustomEase);

CustomEase.create('firma', 'M0,0 C0.12,0.9 0.22,1.25 1,1');

function lanzar() {
  gsap.fromTo('.capsula',
    { x: 0, scale: 0.9 },
    { x: 300, scale: 1.05, duration: 0.95, ease: 'firma' }
  );
}

lanzar();
document.getElementById('lanzar').addEventListener('click', lanzar);`
    }
  },

  {
    id: 189,
    stage: 19,
    title: 'Slides por gestos con Observer',
    hook: 'Sin barra de scroll, un solo giro de rueda o deslizamiento de dedo salta directo a la siguiente escena.',
    concept: [
      '<b>Observer</b> unifica rueda del mouse, gestos táctiles y arrastre en un solo detector limpio, sin necesidad de hacer la página larguísima.',
      'Con <code>onUp</code> y <code>onDown</code>, decides cuándo avanzar o retroceder de slide y bloqueas dobles saltos mientras dura la transición.'
    ],
    analogy: 'Es como controlar las diapositivas de una presentación deslizando el dedo en el aire: un gesto = una escena completa.',
    observe: [
      'Puedes hacer clic en los puntitos de la derecha para cambiar de escena, pero la rueda del mouse o el swipe no hacen nada.',
      'Con <code>Observer.create()</code>, cualquier gesto cambiará de slide con suavidad.'
    ],
    mission: 'Registra <code>Observer</code> y usa <code>Observer.create()</code> con <code>onUp</code> y <code>onDown</code> para llamar a <code>irA()</code> al usar rueda o gestos táctiles.',
    steps: [
      'Registra el plugin arriba: <code>gsap.registerPlugin(Observer);</code>.',
      'Al final del código, llama a <code>Observer.create({ target: \'.escenario\', type: \'wheel,touch,pointer\', tolerance: 14, preventDefault: true, onDown: () => irA(actual - 1), onUp: () => irA(actual + 1) });</code>.',
      'Gira la rueda o arrastra sobre la tarjeta para navegar las 4 escenas.'
    ],
    checks: [
      { in: 'js', re: 'registerPlugin\\s*\\([^)]*Observer', hint: 'Registra Observer con gsap.registerPlugin(Observer)' },
      { in: 'js', re: 'Observer\\.create\\s*\\(', hint: 'Crea el detector de gestos con Observer.create({ ... })' },
      { in: 'js', re: 'on(Up|Down)', hint: 'Define onUp y onDown para cambiar de slide' }
    ],
    challenges: [
      'Prueba axis invertido intercambiando onUp y onDown si prefieres dirección natural de trackpad.',
      'Añade keyboard support (ArrowDown / ArrowUp) llamando a la misma función irA().',
      'Cambia la animación dentro de irA() para que las escenas también escalen de 0.92 a 1.'
    ],
    goldenRule: 'Observer detecta intención de scroll o swipe en cualquier dispositivo sin depender de barras de desplazamiento.',
    libs: ['gsap', 'Observer'],
    html: `<div class="escenario">
  <div class="slide s1 activa"><span>01 / 04</span><h2>Atmósfera</h2></div>
  <div class="slide s2"><span>02 / 04</span><h2>Pulso</h2></div>
  <div class="slide s3"><span>03 / 04</span><h2>Velocidad</h2></div>
  <div class="slide s4"><span>04 / 04</span><h2>Precisión</h2></div>
  <div class="puntos">
    <button class="punto activo" data-i="0"></button>
    <button class="punto" data-i="1"></button>
    <button class="punto" data-i="2"></button>
    <button class="punto" data-i="3"></button>
  </div>
  <p class="pista">Usa la rueda o arrastra aquí ↕</p>
</div>`,
    css: `.escenario {
  position: relative; width: 480px; height: 320px; border-radius: 26px;
  overflow: hidden; border: 1px solid #303a5e; touch-action: none;
  box-shadow: 0 24px 48px rgba(0,0,0,.45);
}
.slide {
  position: absolute; inset: 0; padding: 30px;
  display: grid; align-content: center; gap: 6px;
  color: #0b1020; opacity: 0; pointer-events: none;
}
.slide.activa { opacity: 1; pointer-events: auto; }
.slide span { font-size: 12px; font-weight: 900; opacity: .75; }
.slide h2 { margin: 0; font-size: 40px; }
.s1 { background: linear-gradient(135deg, #c084fc, #818cf8); }
.s2 { background: linear-gradient(135deg, #38bdf8, #34d399); }
.s3 { background: linear-gradient(135deg, #f472b6, #fb923c); }
.s4 { background: linear-gradient(135deg, #fbbf24, #22d3ee); }
.puntos {
  position: absolute; right: 18px; top: 50%; transform: translateY(-50%);
  display: grid; gap: 8px; z-index: 3;
}
.punto {
  width: 10px; height: 10px; padding: 0; border: 0; border-radius: 999px;
  background: rgba(11,16,32,.35); cursor: pointer; transition: transform .2s;
}
.punto.activo { background: #0b1020; transform: scale(1.4); }
.pista {
  position: absolute; bottom: 12px; left: 24px; margin: 0;
  font-size: 12px; font-weight: 700; color: rgba(11,16,32,.7); z-index: 3;
}`,
    js: `const slides = gsap.utils.toArray('.slide');
const puntos = gsap.utils.toArray('.punto');
let actual = 0;
let animando = false;

function irA(nuevo) {
  if (animando || nuevo < 0 || nuevo >= slides.length || nuevo === actual) return;
  animando = true;
  const anterior = slides[actual];
  const siguiente = slides[nuevo];
  const dir = nuevo > actual ? 1 : -1;

  puntos[actual].classList.remove('activo');
  puntos[nuevo].classList.add('activo');
  actual = nuevo;

  gsap.to(anterior, { yPercent: -30 * dir, opacity: 0, duration: 0.45, ease: 'power2.in' });
  gsap.fromTo(siguiente,
    { yPercent: 35 * dir, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out', onComplete: () => { animando = false; } }
  );
  siguiente.classList.add('activa');
  anterior.classList.remove('activa');
}

puntos.forEach((p) => p.addEventListener('click', () => irA(Number(p.dataset.i))));`,
    solution: {
      js: `gsap.registerPlugin(Observer);

const slides = gsap.utils.toArray('.slide');
const puntos = gsap.utils.toArray('.punto');
let actual = 0;
let animando = false;

function irA(nuevo) {
  if (animando || nuevo < 0 || nuevo >= slides.length || nuevo === actual) return;
  animando = true;
  const anterior = slides[actual];
  const siguiente = slides[nuevo];
  const dir = nuevo > actual ? 1 : -1;

  puntos[actual].classList.remove('activo');
  puntos[nuevo].classList.add('activo');
  actual = nuevo;

  gsap.to(anterior, { yPercent: -30 * dir, opacity: 0, duration: 0.45, ease: 'power2.in' });
  gsap.fromTo(siguiente,
    { yPercent: 35 * dir, opacity: 0 },
    { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out', onComplete: () => { animando = false; } }
  );
  siguiente.classList.add('activa');
  anterior.classList.remove('activa');
}

puntos.forEach((p) => p.addEventListener('click', () => irA(Number(p.dataset.i))));

Observer.create({
  target: '.escenario',
  type: 'wheel,touch,pointer',
  tolerance: 14,
  preventDefault: true,
  onDown: () => irA(actual - 1),
  onUp: () => irA(actual + 1)
});`
    }
  },

  {
    id: 190,
    stage: 19,
    title: 'JEFE: Showcase de agencia',
    hook: 'Lanzamiento de producto real: une tipografía cinética, selector Flip y botón magnético en una sola vitrina.',
    concept: [
      'Un showcase estilo agencia combina tres detalles que el visitante siente al instante: un titular que entra con <b>SplitText</b>, un indicador activo que viaja entre botones con <b>Flip</b> y un botón principal con imán (<b>gsap.quickTo</b>).',
      'Juntos hacen que una ficha de producto parezca una app nativa de lujo.'
    ],
    analogy: 'Es dirigir un comercial interactivo: el título abre el telón, la luz sigue tu elección y el botón de compra te tiende la mano.',
    observe: [
      'El reloj flotante "AURA X1" ya respira suave y puedes cambiar entre sus 3 ediciones, pero el título aparece plano, el aro selector salta en seco y el botón no tiene imán.',
      'Activa los tres poderes de la etapa para completar el showcase.'
    ],
    mission: 'Divide <code>.hero-title</code> con <code>SplitText</code>, anima el viaje del <code>.selector</code> entre ediciones con <code>Flip</code> y haz magnético a <code>.cta-iman</code> con <code>gsap.quickTo</code>.',
    steps: [
      'Anima las letras de <code>.hero-title</code> usando <code>SplitText.create(\'.hero-title\', { type: \'chars\' })</code>.',
      'En el clic de cada <code>.edicion</code>, guarda <code>Flip.getState(\'.selector\')</code>, mueve <code>selector</code> dentro del botón clicado y llama a <code>Flip.from(state, { duration: 0.4, ease: \'power3.out\' })</code>.',
      'Conecta <code>gsap.quickTo</code> en <code>.cta-iman</code> para atraerlo al puntero.'
    ],
    checks: [
      { in: 'js', re: '(SplitText\\.create|new\\s+SplitText)\\s*\\(', hint: 'Usa SplitText para animar .hero-title' },
      { in: 'js', re: 'Flip\\.from\\s*\\(', hint: 'Anima el salto del .selector entre ediciones con Flip.getState() y Flip.from()' },
      { in: 'js', re: 'gsap\\.quickTo\\s*\\(', hint: 'Agrega magnetismo a .cta-iman usando gsap.quickTo()' }
    ],
    challenges: [
      'Haz que el fondo de .producto cambie de degradado según la edición elegida.',
      'Anima un pequeño rebote en .producto cada vez que cambies de edición.',
      'Agrega clipPath en los chars de SplitText para una entrada aún más editorial.'
    ],
    goldenRule: 'Los mejores sitios de agencia no usan un truco gigante: suman micro-detalles coordinados con precisión.',
    libs: ['gsap', 'SplitText', 'Flip'],
    html: `<div class="showcase">
  <div class="producto">⌚</div>
  <span class="badge">EDICIÓN LIMITADA</span>
  <h1 class="hero-title">AURA X1</h1>
  <div class="ediciones">
    <button class="edicion activa" data-color="#c084fc">Nebula<span class="selector"></span></button>
    <button class="edicion" data-color="#38bdf8">Glaciar</button>
    <button class="edicion" data-color="#fbbf24">Solar</button>
  </div>
  <button class="cta-iman">Reservar ahora →</button>
</div>`,
    css: `.showcase {
  width: 460px; padding: 28px; border-radius: 26px;
  display: grid; gap: 16px; place-items: center; text-align: center;
  background: radial-gradient(circle at 50% 0%, #231b3d, #131726 70%);
  border: 1px solid #323c62; box-shadow: 0 24px 50px rgba(0,0,0,.45);
}
.producto {
  width: 92px; height: 92px; border-radius: 26px; font-size: 46px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, #c084fc, #38bdf8);
  box-shadow: 0 0 34px rgba(192,132,252,.45);
}
.badge {
  font-size: 10px; font-weight: 900; letter-spacing: .2em;
  color: #c084fc;
}
.hero-title { margin: 0; font-size: 38px; font-weight: 900; letter-spacing: .04em; }
.ediciones { display: flex; gap: 10px; background: #0e1220; padding: 6px; border-radius: 999px; }
.edicion {
  position: relative; padding: 8px 16px; border: 0; border-radius: 999px;
  background: transparent; color: #cbd5e1; font-weight: 700; cursor: pointer;
}
.edicion span.selector {
  position: absolute; inset: 0; border-radius: 999px;
  border: 2px solid #c084fc; pointer-events: none;
}
.cta-iman {
  margin-top: 6px; padding: 14px 28px; border: 0; border-radius: 999px;
  font-size: 15px; font-weight: 800; cursor: pointer;
  background: #e8e8f0; color: #11131a;
}`,
    js: `gsap.registerPlugin(SplitText, Flip);

gsap.to('.producto', { y: -8, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

const selector = document.querySelector('.selector');
document.querySelectorAll('.edicion').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.appendChild(selector);
    gsap.to('.producto', { boxShadow: \`0 0 36px \${btn.dataset.color}88\`, duration: 0.4 });
  });
});`,
    solution: {
      js: `gsap.registerPlugin(SplitText, Flip);

gsap.to('.producto', { y: -8, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

const split = SplitText.create('.hero-title', { type: 'chars' });
gsap.from(split.chars, {
  y: 28,
  opacity: 0,
  stagger: 0.05,
  duration: 0.65,
  ease: 'back.out(1.8)'
});

const selector = document.querySelector('.selector');
document.querySelectorAll('.edicion').forEach((btn) => {
  btn.addEventListener('click', () => {
    const state = Flip.getState(selector);
    btn.appendChild(selector);
    Flip.from(state, { duration: 0.4, ease: 'power3.out' });
    gsap.to('.producto', { boxShadow: \`0 0 36px \${btn.dataset.color}88\`, duration: 0.4 });
  });
});

const cta = document.querySelector('.cta-iman');
const xTo = gsap.quickTo(cta, 'x', { duration: 0.4, ease: 'power3.out' });
const yTo = gsap.quickTo(cta, 'y', { duration: 0.4, ease: 'power3.out' });

cta.addEventListener('mousemove', (e) => {
  const r = cta.getBoundingClientRect();
  xTo((e.clientX - r.left - r.width / 2) * 0.35);
  yTo((e.clientY - r.top - r.height / 2) * 0.35);
});
cta.addEventListener('mouseleave', () => {
  xTo(0);
  yTo(0);
});`
    }
  }
]);
