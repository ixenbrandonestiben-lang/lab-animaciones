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
  }
]);
