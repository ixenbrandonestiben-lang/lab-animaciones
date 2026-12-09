LAB.addLevels([
  {
    "id": 81,
    "stage": 9,
    "title": "El primer golpe de batuta",
    "hook": "¿Puedes mover, girar y agrandar una nave con UNA sola línea de GSAP?",
    "concept": [
      "<b>GSAP</b> es el motor favorito de los estudios profesionales porque anima casi cualquier cosa con fluidez brutal.",
      "<code>gsap.to(elemento, { ... })</code> le dice a un objeto: \"ve desde donde estás ahora hasta este destino\"."
    ],
    "analogy": "Es como dar una orden a un dron: solo le dices el punto de llegada y él calcula todo el vuelo.",
    "observe": [
      "La cápsula neón ya se desliza hacia la derecha al cargar.",
      "Pulsa \"Relanzar\" para ver el viaje de nuevo: le falta girar y crecer en el camino."
    ],
    "mission": "Agrega <code>rotation: 360</code> y <code>scale: 1.25</code> dentro del <code>gsap.to()</code> de <code>.nave</code>.",
    "steps": [
      "Localiza la llamada <code>gsap.to('.nave', { ... })</code> en la pestaña JS.",
      "Añade <code>rotation: 360</code> para que dé una vuelta completa.",
      "Añade <code>scale: 1.25</code> para que crezca al despegar."
    ],
    "checks": [
      {
        "in": "js",
        "re": "gsap\\.to\\s*\\(",
        "hint": "Usa gsap.to() para animar .nave"
      },
      {
        "in": "js",
        "re": "rotat(e|ion)\\s*:\\s*[^,\\s}]+",
        "hint": "Agrega rotation: 360 dentro de gsap.to()"
      },
      {
        "in": "js",
        "re": "scale\\s*:\\s*[^,\\s}]+",
        "hint": "Agrega scale: 1.25 dentro de gsap.to()"
      }
    ],
    "challenges": [
      "Cambia rotation a -720: ¡doble giro en reversa!",
      "Agrega borderRadius: \"50%\" para que se transforme en esfera mientras vuela.",
      "Baja duration a 0.35 para un despegue súper agresivo."
    ],
    "goldenRule": "gsap.to() anima desde el estado actual hasta el estado que tú pidas.",
    "libs": [
      "gsap"
    ],
    "html": "<div class=\"escena\">\n  <div class=\"pista\">\n    <div class=\"nave\">🚀</div>\n  </div>\n  <button id=\"replay\">↻ Relanzar</button>\n</div>",
    "css": ".escena { display: grid; gap: 24px; place-items: center; }\n.pista {\n  width: 440px; height: 120px; padding: 0 28px;\n  border-radius: 20px; display: flex; align-items: center;\n  background: linear-gradient(135deg, #161b2e, #1d2540);\n  border: 1px solid #2e3a5c; box-shadow: inset 0 0 30px rgba(34,211,238,.08);\n}\n.nave {\n  width: 68px; height: 68px; border-radius: 18px;\n  display: grid; place-items: center; font-size: 32px;\n  background: linear-gradient(135deg, #86efac, #22d3ee);\n  box-shadow: 0 0 28px rgba(134,239,172,.45);\n}\nbutton {\n  padding: 10px 22px; border: 0; border-radius: 999px; cursor: pointer;\n  font-weight: 700; background: #86efac; color: #0b1320;\n}\nbutton:hover { filter: brightness(1.1); }",
    "js": "function despegar() {\n  gsap.set('.nave', { clearProps: 'all' });\n  gsap.to('.nave', {\n    x: 290,\n    duration: 1.1,\n    ease: 'power2.out'\n  });\n}\n\ndespegar();\ndocument.getElementById('replay').addEventListener('click', despegar);",
    "solution": {
      "js": "function despegar() {\n  gsap.set('.nave', { clearProps: 'all' });\n  gsap.to('.nave', {\n    x: 290,\n    rotation: 360,\n    scale: 1.25,\n    duration: 1.1,\n    ease: 'power2.out'\n  });\n}\n\ndespegar();\ndocument.getElementById('replay').addEventListener('click', despegar);"
    }
  },
  {
    "id": 82,
    "stage": 9,
    "title": "Llegar desde el futuro",
    "hook": "¿Y si en vez de empujar un objeto, le dices de dónde viene?",
    "concept": [
      "<code>gsap.from()</code> arranca en valores inventados y aterriza en el diseño normal del CSS.",
      "<code>gsap.fromTo(el, inicio, fin)</code> te da control total: tú eliges el punto de partida y el de llegada."
    ],
    "analogy": "Con <code>from</code> le dices al actor \"entra desde la sombra y quédate en tu marca\". Con <code>fromTo</code> le marcas tanto la salida como la meta.",
    "observe": [
      "El título entra desde arriba gracias a <code>gsap.from()</code>.",
      "La tarjeta VIP se queda quieta: todavía no tiene su entrada espectacular."
    ],
    "mission": "Usa <code>gsap.fromTo()</code> para animar <code>.tarjeta</code> desde <code>opacity: 0</code> y <code>scale: 0.5</code> hasta <code>opacity: 1</code> y <code>scale: 1</code>.",
    "steps": [
      "Dentro de <code>entrar()</code>, agrega una llamada <code>gsap.fromTo('.tarjeta', { ... }, { ... })</code>.",
      "En el primer objeto pon <code>opacity: 0, scale: 0.5, y: 40</code>.",
      "En el segundo objeto pon <code>opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.5)'</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "gsap\\.fromTo\\s*\\(",
        "hint": "Usa gsap.fromTo() para animar .tarjeta"
      },
      {
        "in": "js",
        "re": "opacity\\s*:\\s*0",
        "hint": "Empieza con opacity: 0 en el primer objeto de fromTo"
      },
      {
        "in": "js",
        "re": "scale\\s*:\\s*0?\\.\\d+",
        "hint": "Empieza con un scale menor que 1 (por ejemplo scale: 0.5)"
      }
    ],
    "challenges": [
      "Agrega rotation: -12 en el inicio y rotation: 0 en el final para una entrada con estilo.",
      "Cambia el final de .tarjeta a scale: 1.06 para que termine un poco más grande.",
      "Pulsa \"Repetir entrada\" varias veces seguidas y observa cómo fromTo nunca se queda a medias."
    ],
    "goldenRule": "Usa from() para entradas rápidas y fromTo() cuando quieres cero sorpresas en ambos extremos.",
    "libs": [
      "gsap"
    ],
    "html": "<div class=\"escena\">\n  <h2 class=\"titulo\">ACCESO CONCEDIDO</h2>\n  <div class=\"tarjeta\">\n    <span class=\"chip\">VIP · 09</span>\n    <div class=\"nombre\">Pase Galáctico</div>\n    <p>Control total de inicio y destino.</p>\n  </div>\n  <button id=\"replay\">↻ Repetir entrada</button>\n</div>",
    "css": ".escena { display: grid; gap: 18px; place-items: center; text-align: center; }\n.titulo {\n  margin: 0; font-size: 14px; letter-spacing: .28em; color: #86efac;\n}\n.tarjeta {\n  width: 300px; padding: 24px; border-radius: 22px; text-align: left;\n  background: linear-gradient(145deg, #1b2238, #14192b);\n  border: 1px solid #334168; box-shadow: 0 20px 50px rgba(0,0,0,.45);\n}\n.chip {\n  display: inline-block; padding: 4px 10px; border-radius: 999px;\n  font-size: 11px; font-weight: 700; background: #22d3ee22; color: #22d3ee;\n}\n.nombre { font-size: 22px; font-weight: 800; margin: 12px 0 6px; }\n.tarjeta p { margin: 0; font-size: 13px; color: #94a3b8; }\nbutton {\n  padding: 9px 20px; border: 0; border-radius: 999px; cursor: pointer;\n  font-weight: 700; background: #22d3ee; color: #09131c;\n}",
    "js": "function entrar() {\n  gsap.from('.titulo', { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out' });\n  // Anima .tarjeta aquí desde un inicio exacto hasta su destino\n}\n\nentrar();\ndocument.getElementById('replay').addEventListener('click', entrar);",
    "solution": {
      "js": "function entrar() {\n  gsap.from('.titulo', { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out' });\n  gsap.fromTo('.tarjeta',\n    { opacity: 0, scale: 0.5, y: 40 },\n    { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(1.5)' }\n  );\n}\n\nentrar();\ndocument.getElementById('replay').addEventListener('click', entrar);"
    }
  }
]);
