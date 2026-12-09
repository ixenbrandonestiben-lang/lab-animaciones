LAB.addLevels([
  {
    "id": 91,
    "stage": 10,
    "title": "Despertar al hacer scroll",
    "hook": "¿Por qué animar una tarjeta que el usuario todavía no ve? Haz que cobre vida justo al aparecer.",
    "concept": [
      "<b>ScrollTrigger</b> es el plugin de GSAP que dispara animaciones cuando un elemento entra en pantalla.",
      "Primero lo registras con <code>gsap.registerPlugin(ScrollTrigger)</code> y luego agregas <code>scrollTrigger: { trigger, start }</code> a tu animación."
    ],
    "analogy": "Es una luz con sensor de movimiento en un pasillo: solo se enciende cuando llegas a ese tramo.",
    "observe": [
      "Haz scroll hacia abajo en la vista previa: la flecha de arriba rebota, pero las 3 tarjetas de abajo ya están quietas.",
      "Con <code>ScrollTrigger</code>, cada tarjeta saltará en escena justo al acercarte."
    ],
    "mission": "Anima cada <code>.tarjeta</code> con <code>scrollTrigger: { trigger: card, start: 'top 85%' }</code> para que aparezcan al bajar.",
    "steps": [
      "Recorre las tarjetas con <code>gsap.utils.toArray('.tarjeta').forEach(card => { ... })</code>.",
      "Dentro, usa <code>gsap.from(card, { y: 40, opacity: 0, duration: 0.7, scrollTrigger: { trigger: card, start: 'top 85%' } })</code>.",
      "Haz scroll arriba y abajo para comprobar el disparo."
    ],
    "checks": [
      {
        "in": "js",
        "re": "registerPlugin\\s*\\([^)]*ScrollTrigger",
        "hint": "Registra el plugin con gsap.registerPlugin(ScrollTrigger)"
      },
      {
        "in": "js",
        "re": "scrollTrigger\\s*:\\s*\\{",
        "hint": "Agrega un objeto scrollTrigger: { ... } a la animación"
      },
      {
        "in": "js",
        "re": "start\\s*:",
        "hint": "Define cuándo arranca con start: \"top 85%\""
      }
    ],
    "challenges": [
      "Agrega toggleActions: \"play none none reverse\" para que se oculten al volver a subir.",
      "Cambia start a \"top 65%\" para disparar más tarde, cuando la tarjeta ya esté bien dentro.",
      "Agrega markers: true temporalmente para ver las líneas guía de ScrollTrigger."
    ],
    "goldenRule": "ScrollTrigger conecta cualquier animación de GSAP con la posición real del scroll.",
    "libs": [
      "gsap",
      "ScrollTrigger"
    ],
    "html": "<section class=\"intro\">\n  <span class=\"tag\">ETAPA 10 · NIVEL LEYENDA</span>\n  <h2>Desliza hacia abajo</h2>\n  <div class=\"flecha\">↓</div>\n</section>\n<section class=\"lista\">\n  <article class=\"tarjeta\"><span>01</span><h3>Sensor de entrada</h3><p>Despierta justo cuando el ojo llega.</p></article>\n  <article class=\"tarjeta\"><span>02</span><h3>Cero cálculos</h3><p>GSAP mide el scroll y la pantalla por ti.</p></article>\n  <article class=\"tarjeta\"><span>03</span><h3>Suave a 60 fps</h3><p>Sin eventos scroll pesados a mano.</p></article>\n</section>",
    "css": "body { display: block; padding: 24px; }\n.intro {\n  height: 380px; display: grid; place-items: center; align-content: center; gap: 10px;\n  text-align: center;\n}\n.tag {\n  font-size: 11px; font-weight: 800; letter-spacing: .16em;\n  color: #e879f9; background: #e879f922; padding: 5px 12px; border-radius: 999px;\n}\n.intro h2 { margin: 0; font-size: 28px; }\n.flecha { font-size: 28px; color: #e879f9; }\n.lista { display: grid; gap: 28px; max-width: 440px; margin: 0 auto 140px; }\n.tarjeta {\n  padding: 22px; border-radius: 20px;\n  background: linear-gradient(145deg, #1b2036, #14182a);\n  border: 1px solid #353f66;\n}\n.tarjeta span { font-size: 12px; font-weight: 800; color: #e879f9; }\n.tarjeta h3 { margin: 6px 0 4px; font-size: 20px; }\n.tarjeta p { margin: 0; font-size: 13px; color: #94a3b8; }",
    "js": "gsap.registerPlugin(ScrollTrigger);\n\ngsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });\n\n// Anima cada .tarjeta con ScrollTrigger al entrar en pantalla",
    "solution": {
      "js": "gsap.registerPlugin(ScrollTrigger);\n\ngsap.to('.flecha', { y: 10, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });\n\ngsap.utils.toArray('.tarjeta').forEach((card) => {\n  gsap.from(card, {\n    y: 44,\n    opacity: 0,\n    duration: 0.7,\n    ease: 'power3.out',\n    scrollTrigger: {\n      trigger: card,\n      start: 'top 85%'\n    }\n  });\n});"
    }
  },
  {
    "id": 92,
    "stage": 10,
    "title": "El dedo controla el tiempo",
    "hook": "¿Y si la animación no corriera con el reloj, sino con la rueda de tu mouse?",
    "concept": [
      "<code>scrub: true</code> ata el progreso de la animación directamente al scroll: si bajas lento, avanza lento; si subes, retrocede.",
      "Si pones un número como <code>scrub: 1</code>, GSAP le añade 1 segundo de inercia sedosa para que se sienta como mantequilla."
    ],
    "analogy": "Es arrastrar la barra de tiempo de un video con el dedo: tú decides la velocidad y la dirección.",
    "observe": [
      "Baja por la página: el cubo neón arranca solo a velocidad fija y ya no te hace caso aunque subas.",
      "Le falta <code>scrub</code> para obedecer tu scroll."
    ],
    "mission": "Agrega <code>scrub: 1</code> (o <code>scrub: true</code>) dentro de <code>scrollTrigger</code> en la animación de <code>.satelite</code>.",
    "steps": [
      "Busca el bloque <code>scrollTrigger: { ... }</code> en la pestaña JS.",
      "Añade la línea <code>scrub: 1</code>.",
      "Baja y sube despacio: mira cómo el satélite y la barra obedecen tu ritmo exacto."
    ],
    "checks": [
      {
        "in": "js",
        "re": "scrub\\s*:\\s*(true|\\d*\\.?\\d+)",
        "hint": "Agrega scrub: 1 o scrub: true dentro de scrollTrigger"
      }
    ],
    "challenges": [
      "Compara scrub: true (instantáneo) contra scrub: 1.5 (súper suave y elástico).",
      "Agrega scale: 1.4 al satélite para que crezca mientras gira.",
      "Anima también .barra con scaleX: 1 y scrub: true para una barra de progreso real."
    ],
    "goldenRule": "scrub convierte el scroll del usuario en el volante directo de tu animación.",
    "libs": [
      "gsap",
      "ScrollTrigger"
    ],
    "html": "<div class=\"barra\"></div>\n<section class=\"bloque\">\n  <h2>Baja despacio ↓</h2>\n  <p>El satélite aún ignora tu velocidad de scroll.</p>\n</section>\n<section class=\"pista\">\n  <div class=\"satelite\">🛰️</div>\n</section>\n<section class=\"bloque\">\n  <h2>¡Meta alcanzada!</h2>\n  <p>Prueba subir y bajar varias veces.</p>\n</section>",
    "css": "body { display: block; }\n.barra {\n  position: fixed; top: 0; left: 0; right: 0; height: 4px;\n  background: linear-gradient(90deg, #22d3ee, #e879f9);\n  transform-origin: left center; transform: scaleX(0.15); z-index: 10;\n}\n.bloque {\n  height: 320px; display: grid; place-items: center; align-content: center;\n  text-align: center; padding: 24px;\n}\n.bloque h2 { margin: 0 0 6px; font-size: 26px; }\n.bloque p { margin: 0; color: #94a3b8; font-size: 14px; }\n.pista {\n  height: 460px; display: flex; align-items: center; padding: 0 40px;\n  background: radial-gradient(circle at center, #1c223c, #11131a);\n  border-block: 1px solid #2a3354;\n}\n.satelite {\n  width: 82px; height: 82px; border-radius: 22px;\n  display: grid; place-items: center; font-size: 38px;\n  background: linear-gradient(135deg, #e879f9, #38bdf8);\n  box-shadow: 0 0 32px rgba(232,121,249,.5);\n}",
    "js": "gsap.registerPlugin(ScrollTrigger);\n\ngsap.to('.satelite', {\n  x: 340,\n  rotation: 360,\n  ease: 'none',\n  scrollTrigger: {\n    trigger: '.pista',\n    start: 'top 75%',\n    end: 'bottom 25%'\n    // Agrega scrub aquí\n  }\n});",
    "solution": {
      "js": "gsap.registerPlugin(ScrollTrigger);\n\ngsap.to('.satelite', {\n  x: 340,\n  rotation: 360,\n  ease: 'none',\n  scrollTrigger: {\n    trigger: '.pista',\n    start: 'top 75%',\n    end: 'bottom 25%',\n    scrub: 1\n  }\n});"
    }
  },
  {
    "id": 93,
    "stage": 10,
    "title": "Escenario congelado",
    "hook": "¿Cómo hacen las webs de Apple para congelar un producto en pantalla mientras todo cambia a tu alrededor?",
    "concept": [
      "<code>pin: true</code> clava una sección en su sitio mientras el usuario sigue haciendo scroll durante la distancia que tú definas (por ejemplo <code>end: \"+=500\"</code>).",
      "Cuando termina la animación de la timeline, la sección se suelta y la página sigue bajando con normalidad."
    ],
    "analogy": "Es como clavar un lienzo en un caballete: pintas toda la escena en el mismo lugar y solo cuando acabas pasas a la siguiente sala.",
    "observe": [
      "Baja despacio: el portal morado se transforma, pero se escapa por arriba de la pantalla antes de que puedas verlo completo.",
      "Necesita <code>pin: true</code> para quedarse fijo frente a ti."
    ],
    "mission": "Agrega <code>pin: true</code> dentro de <code>scrollTrigger</code> para clavar <code>.escenario</code> mientras ocurre toda la transformación.",
    "steps": [
      "Localiza <code>scrollTrigger: { ... }</code> en la timeline de la pestaña JS.",
      "Agrega <code>pin: true</code> debajo de <code>scrub: 1</code>.",
      "Haz scroll hacia abajo y mira cómo la escena queda clavada hasta completar el giro y el zoom."
    ],
    "checks": [
      {
        "in": "js",
        "re": "pin\\s*:\\s*true",
        "hint": "Agrega pin: true dentro de scrollTrigger"
      }
    ],
    "challenges": [
      "Cambia end a \"+=900\" para alargar la historia y hacerla más cinematográfica.",
      "Agrega un paso extra en la timeline que cambie el borde del portal a \"#22d3ee\".",
      "Anima .etiqueta para que aparezca con scale: 1 justo al final de la timeline."
    ],
    "goldenRule": "pin: true + scrub: 1 + timeline es la fórmula secreta del storytelling de scroll.",
    "libs": [
      "gsap",
      "ScrollTrigger"
    ],
    "html": "<section class=\"tapa\">\n  <h2>Baja para fijar el escenario ↓</h2>\n</section>\n<section class=\"escenario\">\n  <div class=\"portal\">\n    <div class=\"nucleo\">🌀</div>\n  </div>\n  <h3 class=\"etiqueta\">PORTAL ABIERTO</h3>\n</section>\n<section class=\"tapa\">\n  <h2>¡Escena liberada!</h2>\n</section>",
    "css": "body { display: block; }\n.tapa {\n  height: 300px; display: grid; place-items: center; text-align: center;\n  color: #94a3b8;\n}\n.escenario {\n  height: 460px; display: grid; place-items: center; align-content: center; gap: 20px;\n  background: radial-gradient(circle, #24193d, #11131a 72%);\n  border-block: 1px solid #3c2a63;\n}\n.portal {\n  width: 130px; height: 130px; border-radius: 32px;\n  display: grid; place-items: center; font-size: 54px;\n  background: linear-gradient(135deg, #e879f9, #6366f1);\n  box-shadow: 0 0 42px rgba(232,121,249,.55);\n}\n.etiqueta {\n  margin: 0; font-size: 22px; letter-spacing: .2em; color: #e879f9; opacity: 0;\n}",
    "js": "gsap.registerPlugin(ScrollTrigger);\n\nconst tl = gsap.timeline({\n  scrollTrigger: {\n    trigger: '.escenario',\n    start: 'top top',\n    end: '+=550',\n    scrub: 1\n    // Fija esta sección en pantalla aquí\n  }\n});\n\ntl.to('.portal', { rotation: 360, scale: 1.5, borderRadius: '50%' })\n  .to('.etiqueta', { opacity: 1, y: -6 });",
    "solution": {
      "js": "gsap.registerPlugin(ScrollTrigger);\n\nconst tl = gsap.timeline({\n  scrollTrigger: {\n    trigger: '.escenario',\n    start: 'top top',\n    end: '+=550',\n    scrub: 1,\n    pin: true\n  }\n});\n\ntl.to('.portal', { rotation: 360, scale: 1.5, borderRadius: '50%' })\n  .to('.etiqueta', { opacity: 1, y: -6 });"
    }
  },
  {
    "id": 94,
    "stage": 10,
    "title": "Romper palabras en chispas",
    "hook": "¿Alguna vez viste un titular donde cada letra salta como si tuviera vida propia? No necesitas escribir 20 spans a mano.",
    "concept": [
      "<b>SplitText</b> parte cualquier texto en letras (<code>chars</code>), palabras (<code>words</code>) o líneas (<code>lines</code>) automáticamente.",
      "Solo llamas a <code>const split = SplitText.create(\".titulo\", { type: \"chars\" })</code> y luego animas <code>split.chars</code> con <code>stagger</code>."
    ],
    "analogy": "Es como desarmar un collar de perlas en un segundo para poder lanzar cada perla por separado.",
    "observe": [
      "Ahora mismo el titular aparece entero como una sola foto plana.",
      "Pulsa \"Repetir\" y nota lo diferente que será cuando cada letra entre por su cuenta."
    ],
    "mission": "Divide <code>.titulo</code> con <code>SplitText.create('.titulo', { type: 'chars' })</code> y anima <code>split.chars</code> con <code>stagger</code>.",
    "steps": [
      "Registra el plugin arriba con <code>gsap.registerPlugin(SplitText)</code>.",
      "Crea <code>const split = SplitText.create('.titulo', { type: 'chars' });</code>.",
      "Anima <code>split.chars</code> con <code>gsap.from(split.chars, { y: 40, opacity: 0, stagger: 0.04, ease: 'back.out(1.8)' })</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "registerPlugin\\s*\\([^)]*SplitText",
        "hint": "Registra SplitText con gsap.registerPlugin(SplitText)"
      },
      {
        "in": "js",
        "re": "(SplitText\\.create|new\\s+SplitText)\\s*\\(",
        "hint": "Usa SplitText.create() o new SplitText() sobre .titulo"
      },
      {
        "in": "js",
        "re": "\\.chars",
        "hint": "Anima las letras usando split.chars"
      }
    ],
    "challenges": [
      "Agrega rotationX: -90 en gsap.from(split.chars, ...) para un giro 3D letra por letra.",
      "Cambia stagger a { each: 0.04, from: \"random\" } para una entrada estilo hacker.",
      "Prueba type: \"words\" y anima split.words para un efecto más sobrio y editorial."
    ],
    "goldenRule": "SplitText convierte cualquier frase plana en decenas de piezas animables en dos líneas.",
    "libs": [
      "gsap",
      "SplitText"
    ],
    "html": "<div class=\"escena\">\n  <span class=\"sub\">TIPOGRAFÍA CINÉTICA</span>\n  <h1 class=\"titulo\">NIVEL LEYENDA</h1>\n  <button id=\"replay\">↻ Repetir letras</button>\n</div>",
    "css": ".escena { display: grid; gap: 18px; place-items: center; text-align: center; }\n.sub { font-size: 11px; letter-spacing: .24em; color: #e879f9; font-weight: 800; }\n.titulo {\n  margin: 0; font-size: 46px; font-weight: 900; letter-spacing: .04em;\n  color: #f8fafc; text-shadow: 0 0 28px rgba(232,121,249,.4);\n}\nbutton {\n  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;\n  font-weight: 700; background: #e879f9; color: #16091f;\n}",
    "js": "gsap.registerPlugin(SplitText);\n\nfunction animar() {\n  // Ahora anima todo el bloque junto. Cámbialo para usar SplitText y animar .chars\n  gsap.fromTo('.titulo', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 });\n}\n\nanimar();\ndocument.getElementById('replay').addEventListener('click', animar);",
    "solution": {
      "js": "gsap.registerPlugin(SplitText);\n\nconst split = SplitText.create('.titulo', { type: 'chars' });\n\nfunction animar() {\n  gsap.fromTo(split.chars,\n    { y: 42, opacity: 0, scale: 0.7 },\n    { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.04, ease: 'back.out(1.8)' }\n  );\n}\n\nanimar();\ndocument.getElementById('replay').addEventListener('click', animar);"
    }
  },
  {
    "id": 95,
    "stage": 10,
    "title": "Agarrar y lanzar con peso",
    "hook": "Arrastrar algo que se frena en seco se siente de plástico. ¿Puedes darle física de mesa de air hockey?",
    "concept": [
      "<b>Draggable</b> permite agarrar y mover cualquier elemento con mouse o dedo dentro de unos límites (<code>bounds</code>).",
      "Si sumas <b>InertiaPlugin</b> y activas <code>inertia: true</code>, al soltar el objeto sigue deslizándose con su propia velocidad y rebota suave en las paredes."
    ],
    "analogy": "Sin inercia es empujar un ladrillo sobre lija; con inercia es lanzar un disco sobre hielo.",
    "observe": [
      "Agarra el disco brillante y lánzalo fuerte: en cuanto sueltas el clic, se clava en seco.",
      "Con <code>InertiaPlugin</code>, el lanzamiento cobrará peso real."
    ],
    "mission": "Registra <code>InertiaPlugin</code> junto a <code>Draggable</code> y añade <code>inertia: true</code> dentro de <code>Draggable.create()</code>.",
    "steps": [
      "Actualiza el registro a <code>gsap.registerPlugin(Draggable, InertiaPlugin);</code>.",
      "Agrega <code>inertia: true</code> en el objeto de opciones de <code>Draggable.create()</code>.",
      "Lanza el disco contra los bordes de la mesa para sentir la física."
    ],
    "checks": [
      {
        "in": "js",
        "re": "InertiaPlugin",
        "hint": "Registra InertiaPlugin con gsap.registerPlugin(Draggable, InertiaPlugin)"
      },
      {
        "in": "js",
        "re": "inertia\\s*:\\s*true",
        "hint": "Activa inertia: true dentro de Draggable.create()"
      }
    ],
    "challenges": [
      "Agrega edgeResistance: 0.85 para que las paredes se sientan más elásticas al chocar.",
      "Agrega type: \"rotation\" en un segundo experimento para crear una ruleta giratoria con inercia.",
      "Añade onDragStart() que agrande el disco a scale: 1.12 y onDragEnd() que lo devuelva a 1."
    ],
    "goldenRule": "Draggable te da el agarre; InertiaPlugin te da el tacto de objeto real.",
    "libs": [
      "gsap",
      "Draggable",
      "InertiaPlugin"
    ],
    "html": "<div class=\"mesa\">\n  <span class=\"ayuda\">Agarra y lanza el disco</span>\n  <div class=\"disco\">🛸</div>\n</div>",
    "css": ".mesa {\n  position: relative; width: 480px; height: 320px; border-radius: 26px;\n  display: grid; place-items: center; overflow: hidden;\n  background: radial-gradient(circle at center, #1c2440, #0f1322);\n  border: 2px solid #35416b; box-shadow: inset 0 0 40px rgba(34,211,238,.12);\n}\n.ayuda {\n  position: absolute; bottom: 14px; font-size: 12px; color: #64748b;\n  pointer-events: none; user-select: none;\n}\n.disco {\n  width: 78px; height: 78px; border-radius: 50%; cursor: grab;\n  display: grid; place-items: center; font-size: 34px; user-select: none;\n  background: linear-gradient(135deg, #e879f9, #22d3ee);\n  box-shadow: 0 0 30px rgba(34,211,238,.55);\n}\n.disco:active { cursor: grabbing; }",
    "js": "gsap.registerPlugin(Draggable);\n\nDraggable.create('.disco', {\n  bounds: '.mesa'\n  // Activa el deslizamiento con peso aquí (y registra el plugin de inercia arriba)\n});",
    "solution": {
      "js": "gsap.registerPlugin(Draggable, InertiaPlugin);\n\nDraggable.create('.disco', {\n  bounds: '.mesa',\n  inertia: true\n});"
    }
  },
  {
    "id": 96,
    "stage": 10,
    "title": "Teletransportación suave",
    "hook": "Cambiar el orden de una cuadrícula CSS suele provocar un salto feo. ¿Cómo lo vuelve fluido Flip?",
    "concept": [
      "<b>Flip</b> hace un truco de tres pasos: toma una \"foto\" de dónde estaba cada caja (<code>Flip.getState</code>), tú cambias el HTML o las clases CSS, y luego <code>Flip.from(state)</code> anima el viaje desde las posiciones viejas hasta las nuevas.",
      "Sirve para reordenar tarjetas, filtrar galerías o pasar un elemento de una cuadrícula a una lista sin calcular un solo pixel."
    ],
    "analogy": "Es como fotografiar las piezas de ajedrez, moverlas en el tablero y pedirle a GSAP que grabe cómo volaron hasta su nueva casilla.",
    "observe": [
      "Pulsa \"Mezclar tarjetas\": las 6 cartas cambian de orden de golpe, teletransportándose.",
      "Con <code>Flip.getState()</code> y <code>Flip.from()</code> se deslizarán cruzándose con estilo."
    ],
    "mission": "Antes de mezclar el DOM, guarda el estado con <code>const state = Flip.getState('.carta')</code> y después anima el cambio con <code>Flip.from(state, { ... })</code>.",
    "steps": [
      "Al inicio de <code>mezclar()</code>, guarda <code>const state = Flip.getState('.carta');</code>.",
      "Deja el bucle que reordena las cartas en el contenedor.",
      "Al final de <code>mezclar()</code>, llama a <code>Flip.from(state, { duration: 0.65, ease: 'power2.inOut', stagger: 0.04 });</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "Flip\\.getState\\s*\\(",
        "hint": "Captura las posiciones iniciales con Flip.getState(\".carta\")"
      },
      {
        "in": "js",
        "re": "Flip\\.from\\s*\\(",
        "hint": "Anima hacia el nuevo layout con Flip.from(state, { ... })"
      }
    ],
    "challenges": [
      "Agrega absolute: true en Flip.from() y mira cómo cambia cuando las tarjetas cambian de tamaño.",
      "Añade un segundo botón que alterne una clase .lista en .grid (1 columna vs 3 columnas) usando el mismo Flip.",
      "Cambia ease a \"back.out(1.2)\" para que cada carta rebote al caer en su nuevo hueco."
    ],
    "goldenRule": "Foto antes (getState) → cambia el DOM/CSS → anima el salto (Flip.from).",
    "libs": [
      "gsap",
      "Flip"
    ],
    "html": "<div class=\"wrap\">\n  <div class=\"grid\">\n    <div class=\"carta c1\">01</div>\n    <div class=\"carta c2\">02</div>\n    <div class=\"carta c3\">03</div>\n    <div class=\"carta c4\">04</div>\n    <div class=\"carta c5\">05</div>\n    <div class=\"carta c6\">06</div>\n  </div>\n  <button id=\"mix\">🔀 Mezclar tarjetas</button>\n</div>",
    "css": ".wrap { display: grid; gap: 22px; place-items: center; }\n.grid { display: grid; grid-template-columns: repeat(3, 108px); gap: 14px; }\n.carta {\n  height: 92px; border-radius: 18px; display: grid; place-items: center;\n  font-size: 26px; font-weight: 900; color: #0b1020;\n  box-shadow: 0 12px 24px rgba(0,0,0,.35);\n}\n.c1 { background: #22d3ee; } .c2 { background: #a78bfa; } .c3 { background: #f472b6; }\n.c4 { background: #34d399; } .c5 { background: #fbbf24; } .c6 { background: #fb923c; }\nbutton {\n  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;\n  font-weight: 700; background: #e8e8f0; color: #11131a;\n}",
    "js": "gsap.registerPlugin(Flip);\nconst grid = document.querySelector('.grid');\n\nfunction mezclar() {\n  // 1. Toma la foto de posiciones antes de mover el DOM\n\n  const cartas = gsap.utils.toArray('.carta');\n  gsap.utils.shuffle(cartas).forEach((c) => grid.appendChild(c));\n\n  // 2. Anima el viaje desde la foto anterior\n}\n\ndocument.getElementById('mix').addEventListener('click', mezclar);",
    "solution": {
      "js": "gsap.registerPlugin(Flip);\nconst grid = document.querySelector('.grid');\n\nfunction mezclar() {\n  const state = Flip.getState('.carta');\n\n  const cartas = gsap.utils.toArray('.carta');\n  gsap.utils.shuffle(cartas).forEach((c) => grid.appendChild(c));\n\n  Flip.from(state, {\n    duration: 0.65,\n    ease: 'power2.inOut',\n    stagger: 0.04\n  });\n}\n\ndocument.getElementById('mix').addEventListener('click', mezclar);"
    }
  },
  {
    "id": 97,
    "stage": 10,
    "title": "Volar sobre rieles invisibles",
    "hook": "Mover algo en línea recta es fácil. ¿Y hacer que un avión siga una montaña rusa girando en cada curva?",
    "concept": [
      "<b>MotionPathPlugin</b> obliga a cualquier elemento HTML o SVG a viajar pegado a un <code>&lt;path&gt;</code> SVG.",
      "Con <code>align: \"#ruta\"</code> lo coloca sobre la línea y con <code>autoRotate: true</code> inclina su nariz automáticamente en cada curva."
    ],
    "analogy": "Es poner un carrito de montaña rusa sobre las vías: tú solo dibujas la vía y él se inclina solo.",
    "observe": [
      "Hay una pista curva brillante dibujada en SVG, pero la nave ignora la curva y cruza en línea recta.",
      "Con <code>motionPath</code> seguirá el circuito exacto."
    ],
    "mission": "Reemplaza el movimiento recto por <code>motionPath: { path: '#ruta', align: '#ruta', alignOrigin: [0.5, 0.5], autoRotate: true }</code>.",
    "steps": [
      "Registra el plugin con <code>gsap.registerPlugin(MotionPathPlugin);</code>.",
      "Dentro de <code>gsap.to('.nave', { ... })</code>, quita <code>x: 360</code>.",
      "Agrega <code>motionPath: { path: '#ruta', align: '#ruta', alignOrigin: [0.5, 0.5], autoRotate: true }</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "motionPath\\s*:\\s*\\{",
        "hint": "Usa la propiedad motionPath: { ... } en gsap.to()"
      },
      {
        "in": "js",
        "re": "autoRotate\\s*:\\s*true",
        "hint": "Activa autoRotate: true para que la nave gire con la curva"
      }
    ],
    "challenges": [
      "Prueba start: 0.15, end: 0.85 dentro de motionPath para volar solo en el tramo central.",
      "Agrega yoyo: true para que la nave haga ida y vuelta por la pista.",
      "Cambia autoRotate: true por autoRotate: 90 si quieres girar la orientación base."
    ],
    "goldenRule": "MotionPathPlugin convierte cualquier trazo SVG en una autopista para tus elementos.",
    "libs": [
      "gsap",
      "MotionPathPlugin"
    ],
    "html": "<div class=\"escena\">\n  <svg viewBox=\"0 0 460 260\" width=\"460\" height=\"260\">\n    <path id=\"ruta\" d=\"M 40,200 C 110,30 220,30 230,130 C 240,230 360,230 420,60\"\n      fill=\"none\" stroke=\"#334155\" stroke-width=\"4\" stroke-dasharray=\"8 8\" />\n  </svg>\n  <div class=\"nave\">➤</div>\n</div>",
    "css": ".escena { position: relative; width: 460px; height: 260px; }\nsvg { display: block; overflow: visible; }\n.nave {\n  position: absolute; top: 0; left: 0;\n  width: 44px; height: 44px; border-radius: 50%;\n  display: grid; place-items: center; font-size: 22px;\n  background: linear-gradient(135deg, #22d3ee, #e879f9);\n  color: #0b1020; box-shadow: 0 0 24px rgba(34,211,238,.65);\n}",
    "js": "gsap.registerPlugin(MotionPathPlugin);\n\ngsap.to('.nave', {\n  x: 360,\n  duration: 3.2,\n  repeat: -1,\n  ease: 'power1.inOut'\n});",
    "solution": {
      "js": "gsap.registerPlugin(MotionPathPlugin);\n\ngsap.to('.nave', {\n  duration: 3.2,\n  repeat: -1,\n  ease: 'power1.inOut',\n  motionPath: {\n    path: '#ruta',\n    align: '#ruta',\n    alignOrigin: [0.5, 0.5],\n    autoRotate: true\n  }\n});"
    }
  },
  {
    "id": 98,
    "stage": 10,
    "title": "Dibujar y mutar vectores",
    "hook": "Antes calculabas stroke-dasharray a mano y rezabas para que coincidieran los puntos. GSAP borra ese dolor.",
    "concept": [
      "<b>DrawSVGPlugin</b> dibuja cualquier línea SVG con una sola propiedad: <code>drawSVG: 0</code> (o <code>\"0% 100%\"</code>), sin medir longitudes.",
      "<b>MorphSVGPlugin</b> transforma un <code>&lt;path&gt;</code> en otro completamente distinto (<code>morphSVG: \"#estrella\"</code>), aunque tengan distinta cantidad de puntos."
    ],
    "analogy": "DrawSVG es un lápiz fantasma que traza el contorno; MorphSVG es plastilina digital que cambia de figura sin cortes.",
    "observe": [
      "El anillo exterior ya se dibuja solo gracias a <code>DrawSVGPlugin</code>.",
      "El rayo del centro sigue quieto: pulsa \"Mutar figura\" cuando conectes <code>MorphSVGPlugin</code>."
    ],
    "mission": "Registra <code>MorphSVGPlugin</code> y usa <code>morphSVG: '#estrella'</code> para transformar <code>#forma</code> en una estrella.",
    "steps": [
      "Registra ambos plugins: <code>gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);</code>.",
      "Dentro de <code>mutar()</code>, anima <code>#forma</code> con <code>gsap.to('#forma', { morphSVG: '#estrella', duration: 0.9, ease: 'elastic.out(1, 0.5)' })</code>.",
      "Pulsa el botón para alternar entre rayo y estrella."
    ],
    "checks": [
      {
        "in": "js",
        "re": "MorphSVGPlugin",
        "hint": "Registra MorphSVGPlugin con gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin)"
      },
      {
        "in": "js",
        "re": "morphSVG\\s*:",
        "hint": "Usa la propiedad morphSVG: \"#estrella\" en gsap.to()"
      }
    ],
    "challenges": [
      "Cambia drawSVG: 0 por drawSVG: \"50% 50%\" para que el anillo se dibuje abriéndose desde arriba.",
      "Anima también fill: \"#fbbf24\" durante el morph para que la estrella brille en dorado.",
      "Prueba morphSVG: { shape: \"#estrella\", type: \"rotational\" } para una mutación más orgánica."
    ],
    "goldenRule": "DrawSVG traza cualquier línea en una línea de código; MorphSVG derrite cualquier forma en otra.",
    "libs": [
      "gsap",
      "DrawSVGPlugin",
      "MorphSVGPlugin"
    ],
    "html": "<div class=\"escena\">\n  <svg viewBox=\"0 0 200 200\" width=\"210\" height=\"210\">\n    <circle id=\"marco\" cx=\"100\" cy=\"100\" r=\"84\" fill=\"none\" stroke=\"#22d3ee\" stroke-width=\"5\" stroke-linecap=\"round\" />\n    <path id=\"forma\" fill=\"#e879f9\" d=\"M112 36 L62 108 L98 108 L86 164 L138 92 L102 92 Z\" />\n    <path id=\"estrella\" visibility=\"hidden\" d=\"M100 34 L119 76 L165 81 L130 112 L140 158 L100 134 L60 158 L70 112 L35 81 L81 76 Z\" />\n  </svg>\n  <button id=\"toggle\">✨ Mutar figura</button>\n</div>",
    "css": ".escena { display: grid; gap: 18px; place-items: center; }\nsvg { filter: drop-shadow(0 0 22px rgba(232,121,249,.35)); }\nbutton {\n  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;\n  font-weight: 700; background: #e879f9; color: #16091f;\n}",
    "js": "gsap.registerPlugin(DrawSVGPlugin);\n\n// El anillo se dibuja solo con DrawSVG\ngsap.from('#marco', { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' });\n\nlet esEstrella = false;\nconst rayoOriginal = document.querySelector('#forma').getAttribute('d');\n\nfunction mutar() {\n  esEstrella = !esEstrella;\n  // Registra el plugin de morfosis arriba y transforma #forma en #estrella aquí\n  gsap.to('#forma', {\n    fill: esEstrella ? '#fbbf24' : '#e879f9',\n    duration: 0.8\n  });\n}\n\ndocument.getElementById('toggle').addEventListener('click', mutar);",
    "solution": {
      "js": "gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin);\n\ngsap.from('#marco', { drawSVG: 0, duration: 1.2, ease: 'power2.inOut' });\n\nlet esEstrella = false;\nconst rayoOriginal = document.querySelector('#forma').getAttribute('d');\n\nfunction mutar() {\n  esEstrella = !esEstrella;\n  gsap.to('#forma', {\n    morphSVG: esEstrella ? '#estrella' : rayoOriginal,\n    fill: esEstrella ? '#fbbf24' : '#e879f9',\n    duration: 0.9,\n    ease: 'elastic.out(1, 0.55)'\n  });\n}\n\ndocument.getElementById('toggle').addEventListener('click', mutar);"
    }
  },
  {
    "id": 99,
    "stage": 10,
    "title": "Animar con respeto y 60 fps",
    "hook": "Una animación que marea a personas sensibles o traba celulares baratos NO es profesional.",
    "concept": [
      "Regla de rendimiento: anima siempre <code>x</code>, <code>y</code>, <code>scale</code> y <code>opacity</code> (corren en la tarjeta gráfica). Evita animar <code>left</code> o <code>top</code> porque obligan al navegador a recalcular toda la página en cada cuadro.",
      "Regla de accesibilidad: usa <code>gsap.matchMedia()</code> con <code>(prefers-reduced-motion: no-preference)</code> para respetar a quien desactivó animaciones en su sistema."
    ],
    "analogy": "Es como poner rampa junto a las escaleras y usar neumáticos buenos: todos llegan cómodos y sin tirones.",
    "observe": [
      "El disco se mueve usando <code>left</code> (propiedad lenta) y sin consultar las preferencias de movimiento del usuario.",
      "Al cambiar <code>left</code> por <code>x</code> y envolverlo en <code>gsap.matchMedia()</code>, el código pasa a nivel producción."
    ],
    "mission": "Envuelve la animación en <code>gsap.matchMedia()</code> comprobando <code>prefers-reduced-motion</code> y cambia <code>left</code> por <code>x</code>.",
    "steps": [
      "Crea <code>const mm = gsap.matchMedia();</code>.",
      "Agrega <code>mm.add('(prefers-reduced-motion: no-preference)', () => { ... });</code>.",
      "Dentro, reemplaza <code>left: 240</code> por <code>x: 240</code> (sin dejar ningún <code>left:</code> en JS)."
    ],
    "checks": [
      {
        "in": "js",
        "re": "gsap\\.matchMedia\\s*\\(",
        "hint": "Usa gsap.matchMedia() para respetar las preferencias del usuario"
      },
      {
        "in": "js",
        "re": "prefers-reduced-motion",
        "hint": "Comprueba la media query prefers-reduced-motion"
      },
      {
        "in": "js",
        "re": "\\bleft\\s*:",
        "not": true,
        "hint": "Reemplaza left: por x: para animar con transform en GPU"
      }
    ],
    "challenges": [
      "Agrega una rama mm.add(\"(prefers-reduced-motion: reduce)\", ...) que solo haga un fade suave de opacity.",
      "Combina pantallas grandes y movimiento: \"(min-width: 500px) and (prefers-reduced-motion: no-preference)\".",
      "Comprueba en el badge cómo el código queda limpio y listo para cualquier proyecto real."
    ],
    "goldenRule": "Anima transform y opacity para 60 fps, y respeta prefers-reduced-motion con gsap.matchMedia().",
    "libs": [
      "gsap"
    ],
    "html": "<div class=\"panel\">\n  <div class=\"pista\">\n    <div class=\"capsula\">⚡ 60 FPS</div>\n  </div>\n  <p class=\"nota\">GPU (x / opacity) + respeto al usuario = nivel pro</p>\n</div>",
    "css": ".panel { display: grid; gap: 18px; place-items: center; }\n.pista {\n  position: relative; width: 420px; height: 96px; padding: 14px;\n  border-radius: 20px; background: #161b2e; border: 1px solid #2f3b61;\n  display: flex; align-items: center;\n}\n.capsula {\n  position: relative; padding: 14px 22px; border-radius: 14px;\n  font-weight: 800; font-size: 15px; color: #09131c;\n  background: linear-gradient(135deg, #34d399, #22d3ee);\n  box-shadow: 0 0 24px rgba(52,211,153,.45);\n}\n.nota { margin: 0; font-size: 13px; color: #94a3b8; }",
    "js": "// Mejora esto: evita mover la posición horizontal con diseño lento y respeta reduced-motion\ngsap.to('.capsula', {\n  left: 240,\n  duration: 1.4,\n  ease: 'sine.inOut',\n  repeat: -1,\n  yoyo: true\n});",
    "solution": {
      "js": "const mm = gsap.matchMedia();\n\nmm.add('(prefers-reduced-motion: no-preference)', () => {\n  gsap.to('.capsula', {\n    x: 240,\n    duration: 1.4,\n    ease: 'sine.inOut',\n    repeat: -1,\n    yoyo: true\n  });\n});\n\nmm.add('(prefers-reduced-motion: reduce)', () => {\n  gsap.from('.capsula', { opacity: 0.4, duration: 0.6 });\n});"
    }
  }
]);
