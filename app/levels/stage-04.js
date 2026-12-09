LAB.addLevels([
  {
    "id": 31,
    "stage": 4,
    "title": "Tu primer dibujo vivo (SVG)",
    "hook": "Un SVG no es una foto congelada: es código que CSS puede pintar y animar en vivo.",
    "concept": [
      "En HTML normal pintas con <code>background</code> y <code>border</code>. En <b>SVG</b> (dibujos hechos con código) pintas con <code>fill</code> (relleno) y <code>stroke</code> (contorno).",
      "Lo mejor: puedes ponerles <code>transition</code> y <code>:hover</code> igual que a cualquier caja."
    ],
    "analogy": "Imagina un dibujo para colorear hecho con tinta mágica: cuando acercas el dedo, el borde y el relleno cambian de color solos.",
    "observe": [
      "Pasa el mouse sobre el escudo geométrico: crece un poco, pero sus colores siguen fríos.",
      "Mira el HTML: el escudo es un <code>&lt;polygon&gt;</code> dentro de un <code>&lt;svg&gt;</code>."
    ],
    "mission": "Agrega <code>transition</code> a <code>.escudo</code> y cambia su <code>fill</code> y su <code>stroke</code> dentro de <code>.icono:hover .escudo</code>.",
    "steps": [
      "En <code>.escudo</code>, agrega <code>transition: fill 0.35s ease, stroke 0.35s ease;</code>.",
      "Crea la regla <code>.icono:hover .escudo</code> y dale un nuevo <code>fill</code> (ej. <code>#34d399</code>) y un nuevo <code>stroke</code> (ej. <code>#22d3ee</code>)."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.escudo[\\s\\S]*?transition\\s*:",
        "hint": "Agrega transition a .escudo para que el cambio de color sea suave"
      },
      {
        "in": "css",
        "re": ":hover[\\s\\S]*?fill\\s*:",
        "hint": "Cambia la propiedad fill al pasar el mouse (:hover)"
      },
      {
        "in": "css",
        "re": ":hover[\\s\\S]*?stroke\\s*:",
        "hint": "Cambia la propiedad stroke al pasar el mouse (:hover)"
      }
    ],
    "challenges": [
      "Cambia también <code>stroke-width: 8;</code> en <code>:hover</code> para engrosar el borde al tocarlo.",
      "Anima el <code>fill</code> de <code>.nucleo</code> (el círculo central) al mismo tiempo."
    ],
    "goldenRule": "En SVG, fill es el relleno y stroke es el borde; ambos se animan con CSS normal.",
    "libs": [],
    "html": "<svg class=\"icono\" viewBox=\"0 0 160 160\" width=\"180\" height=\"180\">\n  <polygon class=\"escudo\" points=\"80,14 140,44 128,116 80,146 32,116 20,44\" />\n  <circle class=\"nucleo\" cx=\"80\" cy=\"80\" r=\"20\" />\n</svg>",
    "css": ".icono {\n  cursor: pointer;\n  filter: drop-shadow(0 0 22px rgba(52, 211, 153, 0.35));\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.icono:hover {\n  transform: scale(1.12);\n}\n\n.escudo {\n  fill: #172030;\n  stroke: #34d399;\n  stroke-width: 5;\n  stroke-linejoin: round;\n}\n\n.nucleo {\n  fill: #34d399;\n}",
    "js": "",
    "solution": {
      "css": ".icono {\n  cursor: pointer;\n  filter: drop-shadow(0 0 22px rgba(52, 211, 153, 0.35));\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n\n.icono:hover {\n  transform: scale(1.12);\n}\n\n.escudo {\n  fill: #172030;\n  stroke: #34d399;\n  stroke-width: 5;\n  stroke-linejoin: round;\n  transition: fill 0.35s ease, stroke 0.35s ease;\n}\n\n.icono:hover .escudo {\n  fill: rgba(52, 211, 153, 0.25);\n  stroke: #22d3ee;\n}\n\n.nucleo {\n  fill: #34d399;\n}"
    }
  },
  {
    "id": 32,
    "stage": 4,
    "title": "Mira láser con stroke-dasharray",
    "hook": "Corta una línea sólida en pedazos y tendrás una mira futurista en dos líneas de CSS.",
    "concept": [
      "<code>stroke-dasharray</code> parte cualquier trazo SVG en guiones y huecos. Por ejemplo, <code>stroke-dasharray: 22 14;</code> dibuja 22 unidades de línea y 14 de espacio.",
      "Si cambias esos números en <code>:hover</code> con <code>transition</code>, los segmentos se estiran y se encogen como un escáner."
    ],
    "analogy": "Es como cortar una cinta luminosa con tijeras: el primer número es el largo del trozo y el segundo es el hueco entre trozos.",
    "observe": [
      "Mira la mira futurista: el aro exterior es una línea continua, algo aburrida.",
      "El punto central ya pulsa esperando a que el aro se fragmente."
    ],
    "mission": "Agrega <code>stroke-dasharray</code> a <code>.anillo</code> y cámbialo dentro de <code>.mira:hover .anillo</code> para que la mira se ajuste al pasar el mouse.",
    "steps": [
      "En <code>.anillo</code>, agrega <code>stroke-dasharray: 24 14;</code>.",
      "En <code>.mira:hover .anillo</code>, agrega <code>stroke-dasharray: 64 12;</code> y pasa el mouse encima."
    ],
    "checks": [
      {
        "in": "css",
        "re": "stroke-dasharray\\s*:",
        "hint": "Agrega stroke-dasharray a .anillo para convertir la línea en segmentos"
      },
      {
        "in": "css",
        "re": ":hover[\\s\\S]*?stroke-dasharray\\s*:",
        "hint": "Cambia stroke-dasharray dentro de :hover para animar el efecto de mira"
      }
    ],
    "challenges": [
      "Prueba 3 números seguidos: <code>stroke-dasharray: 30 8 6 8;</code> (patrón código Morse).",
      "Agrega <code>stroke-linecap: round;</code> para que cada segmento tenga puntas redondeadas."
    ],
    "goldenRule": "stroke-dasharray convierte cualquier borde SVG en guiones animables.",
    "libs": [],
    "html": "<svg class=\"mira\" viewBox=\"0 0 180 180\" width=\"200\" height=\"200\">\n  <circle class=\"anillo\" cx=\"90\" cy=\"90\" r=\"68\" />\n  <circle class=\"centro\" cx=\"90\" cy=\"90\" r=\"14\" />\n</svg>",
    "css": ".mira {\n  cursor: pointer;\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.5));\n}\n\n.anillo {\n  fill: none;\n  stroke: #34d399;\n  stroke-width: 7;\n  transition: stroke-dasharray 0.5s ease, stroke 0.4s ease;\n}\n\n.mira:hover .anillo {\n  stroke: #22d3ee;\n}\n\n.centro {\n  fill: #34d399;\n  transform-box: fill-box;\n  transform-origin: center;\n  animation: radar 1.4s ease-in-out infinite alternate;\n}\n\n@keyframes radar {\n  from { transform: scale(0.75); opacity: 0.6; }\n  to   { transform: scale(1.25); opacity: 1; }\n}",
    "js": "",
    "solution": {
      "css": ".mira {\n  cursor: pointer;\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.5));\n}\n\n.anillo {\n  fill: none;\n  stroke: #34d399;\n  stroke-width: 7;\n  stroke-dasharray: 24 14;\n  transition: stroke-dasharray 0.5s ease, stroke 0.4s ease;\n}\n\n.mira:hover .anillo {\n  stroke: #22d3ee;\n  stroke-dasharray: 64 12;\n}\n\n.centro {\n  fill: #34d399;\n  transform-box: fill-box;\n  transform-origin: center;\n  animation: radar 1.4s ease-in-out infinite alternate;\n}\n\n@keyframes radar {\n  from { transform: scale(0.75); opacity: 0.6; }\n  to   { transform: scale(1.25); opacity: 1; }\n}"
    }
  },
  {
    "id": 33,
    "stage": 4,
    "title": "El lápiz fantasma",
    "hook": "Este es el truco más famoso del SVG: hacer que una línea se dibuje sola en pantalla.",
    "concept": [
      "Pon <code>pathLength=\"100\"</code> en el <code>&lt;path&gt;</code> para decirle al navegador que el trazo mide exactamente 100.",
      "Luego usa <code>stroke-dasharray: 100</code> (un guion del tamaño total) y anima <code>stroke-dashoffset</code> de <code>100</code> (oculto) a <code>0</code> (visible)."
    ],
    "analogy": "Es como esconder una cuerda de 100 cm dentro de una manga y jalarla hacia afuera poco a poco.",
    "observe": [
      "Mira el rayo de neón: ya tiene <code>pathLength=\"100\"</code> en el HTML y <code>stroke-dasharray: 100</code> en el CSS.",
      "Como todavía no animamos <code>stroke-dashoffset</code>, el rayo está quieto y completo."
    ],
    "mission": "Crea un <code>@keyframes</code> que anime <code>stroke-dashoffset</code> de <code>100</code> a <code>0</code> y aplícalo a <code>.rayo</code> con <code>animation</code>.",
    "steps": [
      "En <code>.rayo</code>, agrega <code>stroke-dashoffset: 100;</code> y <code>animation: dibujar 2s ease-in-out infinite alternate;</code>.",
      "Al final del CSS, define <code>@keyframes dibujar { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }</code>."
    ],
    "checks": [
      {
        "in": "css",
        "re": "stroke-dashoffset\\s*:",
        "hint": "Usa stroke-dashoffset para ocultar y revelar el trazo"
      },
      {
        "in": "css",
        "re": "@keyframes\\s+[\\w-]+",
        "hint": "Crea un @keyframes que lleve stroke-dashoffset de 100 a 0"
      },
      {
        "in": "css",
        "re": "animation\\s*:",
        "hint": "Aplica la animación a .rayo usando la propiedad animation"
      }
    ],
    "challenges": [
      "Cambia el <code>to</code> a <code>stroke-dashoffset: -100;</code>: el rayo entra por un lado y sale por el otro.",
      "Cambia <code>stroke-dasharray: 100;</code> por <code>stroke-dasharray: 30 70;</code> para un pulso eléctrico que recorre el cable."
    ],
    "goldenRule": "pathLength=\"100\" + stroke-dasharray: 100 + stroke-dashoffset de 100 a 0 = cualquier trazo se dibuja solo.",
    "libs": [],
    "html": "<svg class=\"lienzo\" viewBox=\"0 0 160 180\" width=\"180\" height=\"200\">\n  <path class=\"sombra\" d=\"M95 14 L38 98 L82 98 L64 166 L124 78 L80 78 Z\" />\n  <path class=\"rayo\" pathLength=\"100\" d=\"M95 14 L38 98 L82 98 L64 166 L124 78 L80 78 Z\" />\n</svg>",
    "css": ".lienzo {\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.55));\n}\n\n.sombra {\n  fill: none;\n  stroke: rgba(52, 211, 153, 0.16);\n  stroke-width: 6;\n  stroke-linejoin: round;\n}\n\n.rayo {\n  fill: none;\n  stroke: #34d399;\n  stroke-width: 6;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-dasharray: 100;\n}",
    "js": "",
    "solution": {
      "css": ".lienzo {\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.55));\n}\n\n.sombra {\n  fill: none;\n  stroke: rgba(52, 211, 153, 0.16);\n  stroke-width: 6;\n  stroke-linejoin: round;\n}\n\n.rayo {\n  fill: none;\n  stroke: #34d399;\n  stroke-width: 6;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: 100;\n  animation: dibujar 2s ease-in-out infinite alternate;\n}\n\n@keyframes dibujar {\n  from { stroke-dashoffset: 100; }\n  to   { stroke-dashoffset: 0; }\n}"
    }
  },
  {
    "id": 34,
    "stage": 4,
    "title": "El check de pago aprobado",
    "hook": "Esa palomita verde que te da paz mental cuando pagas en una app: hoy la construyes tú.",
    "concept": [
      "Para dibujar dos piezas en orden, ambas usan el mismo truco (<code>pathLength=\"100\"</code> + <code>stroke-dashoffset</code>), pero la segunda lleva un <b>delay</b>.",
      "Con <code>forwards</code> ambas se quedan dibujadas al terminar, como una firma real."
    ],
    "analogy": "Es como firmar un documento: primero trazas el círculo y medio segundo después pones la palomita adentro.",
    "observe": [
      "Pulsa \"Repetir\": el círculo verde ya se dibuja solo, pero la palomita (<code>.check</code>) aparece desde el principio sin animarse.",
      "Fíjate en <code>@keyframes trazo</code>: ya está listo para reutilizarlo."
    ],
    "mission": "Oculta <code>.check</code> con <code>stroke-dasharray: 100</code> y <code>stroke-dashoffset: 100</code>, y anímalo con <code>trazo</code> usando un retraso (ej. <code>0.5s</code>) y <code>forwards</code>.",
    "steps": [
      "En <code>.check</code>, agrega <code>stroke-dasharray: 100;</code> y <code>stroke-dashoffset: 100;</code>.",
      "Agrega <code>animation: trazo 0.45s ease-out 0.55s forwards;</code> y pulsa \"Repetir\"."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.check[\\s\\S]*?stroke-dasharray\\s*:",
        "hint": "Agrega stroke-dasharray: 100 dentro de .check"
      },
      {
        "in": "css",
        "re": "\\.check[\\s\\S]*?stroke-dashoffset\\s*:",
        "hint": "Agrega stroke-dashoffset: 100 dentro de .check"
      },
      {
        "in": "css",
        "re": "\\.check[\\s\\S]*?animation\\s*:[^;]*forwards",
        "hint": "Anima .check con trazo y forwards para que se quede dibujado"
      }
    ],
    "challenges": [
      "Haz que el círculo y el check se dibujen en <code>0.3s</code> total: ¡sensación instantánea!",
      "Cambia el color del trazo a dorado (<code>#fbbf24</code>) para un sello VIP."
    ],
    "goldenRule": "Reutiliza el mismo @keyframes de trazo y coordina piezas con animation-delay + forwards.",
    "libs": [],
    "html": "<div class=\"caja\">\n  <svg id=\"badge\" viewBox=\"0 0 120 120\" width=\"150\" height=\"150\">\n    <circle class=\"aro\" pathLength=\"100\" cx=\"60\" cy=\"60\" r=\"46\" />\n    <path class=\"check\" pathLength=\"100\" d=\"M36 62 L53 78 L86 44\" />\n  </svg>\n  <button id=\"btn\">↻ Repetir</button>\n</div>",
    "css": ".caja {\n  display: grid;\n  place-items: center;\n  gap: 22px;\n}\n\nsvg {\n  filter: drop-shadow(0 0 22px rgba(52, 211, 153, 0.5));\n}\n\n.aro {\n  fill: rgba(52, 211, 153, 0.08);\n  stroke: #34d399;\n  stroke-width: 6;\n  stroke-linecap: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: 100;\n  animation: trazo 0.6s ease-out forwards;\n}\n\n.check {\n  fill: none;\n  stroke: #6ee7b7;\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n\nbutton {\n  padding: 10px 20px;\n  border: 1px solid #334155;\n  border-radius: 999px;\n  background: #1a2030;\n  color: #e8e8f0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbutton:hover { background: #242d42; }\n\n@keyframes trazo {\n  to { stroke-dashoffset: 0; }\n}",
    "js": "const svg = document.getElementById('badge');\ndocument.getElementById('btn').onclick = () => {\n  svg.querySelectorAll('.aro, .check').forEach(el => {\n    el.style.animation = 'none';\n    el.getBoundingClientRect();\n    el.style.animation = '';\n  });\n};",
    "solution": {
      "css": ".caja {\n  display: grid;\n  place-items: center;\n  gap: 22px;\n}\n\nsvg {\n  filter: drop-shadow(0 0 22px rgba(52, 211, 153, 0.5));\n}\n\n.aro {\n  fill: rgba(52, 211, 153, 0.08);\n  stroke: #34d399;\n  stroke-width: 6;\n  stroke-linecap: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: 100;\n  animation: trazo 0.6s ease-out forwards;\n}\n\n.check {\n  fill: none;\n  stroke: #6ee7b7;\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: 100;\n  animation: trazo 0.45s ease-out 0.55s forwards;\n}\n\nbutton {\n  padding: 10px 20px;\n  border: 1px solid #334155;\n  border-radius: 999px;\n  background: #1a2030;\n  color: #e8e8f0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbutton:hover { background: #242d42; }\n\n@keyframes trazo {\n  to { stroke-dashoffset: 0; }\n}"
    }
  },
  {
    "id": 35,
    "stage": 4,
    "title": "Engranajes que giran en su sitio",
    "hook": "¿Por qué cuando giras una pieza SVG sale volando como un péndulo loco?",
    "concept": [
      "En SVG el eje de giro por defecto NO es el centro de la pieza: es la esquina superior izquierda <code>(0, 0)</code> de todo el lienzo.",
      "El antídoto de oro son dos líneas: <code>transform-box: fill-box;</code> (usa el tamaño de la propia pieza) y <code>transform-origin: center;</code>."
    ],
    "analogy": "Sin fill-box, la rueda gira atada a la esquina de la habitación; con fill-box, gira sobre su propio tornillo central.",
    "observe": [
      "Mira los dos engranajes: se balancean locos saliendo del cuadro en vez de rotar en su lugar.",
      "Ese es el error número 1 al animar SVG, y se arregla en 2 líneas."
    ],
    "mission": "Agrega <code>transform-box: fill-box;</code> y <code>transform-origin: center;</code> a <code>.engrane</code> para que ambos giren sobre su propio centro.",
    "steps": [
      "Ubica la regla <code>.engrane</code> en el CSS.",
      "Agrega <code>transform-box: fill-box;</code> y <code>transform-origin: center;</code>."
    ],
    "checks": [
      {
        "in": "css",
        "re": "transform-box\\s*:\\s*fill-box",
        "hint": "Agrega transform-box: fill-box; dentro de .engrane"
      },
      {
        "in": "css",
        "re": "transform-origin\\s*:\\s*(center|50%\\s+50%)",
        "hint": "Agrega transform-origin: center; dentro de .engrane"
      }
    ],
    "challenges": [
      "Acelera <code>.chico</code> a <code>2.4s</code> para que parezca un reloj mecánico real.",
      "Cambia <code>linear</code> por <code>steps(8)</code> para que avance como un reloj de aguja."
    ],
    "goldenRule": "Siempre que rotes o escales una pieza dentro de un SVG, usa transform-box: fill-box + transform-origin: center.",
    "libs": [],
    "html": "<svg viewBox=\"0 0 260 170\" width=\"300\" height=\"196\">\n  <g class=\"engrane grande\">\n    <circle cx=\"92\" cy=\"88\" r=\"42\" fill=\"none\" stroke=\"#34d399\" stroke-width=\"14\" stroke-dasharray=\"18 15\" />\n    <circle cx=\"92\" cy=\"88\" r=\"24\" fill=\"#172030\" stroke=\"#34d399\" stroke-width=\"5\" />\n    <circle cx=\"92\" cy=\"88\" r=\"8\" fill=\"#34d399\" />\n  </g>\n  <g class=\"engrane chico\">\n    <circle cx=\"176\" cy=\"88\" r=\"28\" fill=\"none\" stroke=\"#22d3ee\" stroke-width=\"12\" stroke-dasharray=\"14 11\" />\n    <circle cx=\"176\" cy=\"88\" r=\"15\" fill=\"#172030\" stroke=\"#22d3ee\" stroke-width=\"4\" />\n    <circle cx=\"176\" cy=\"88\" r=\"5\" fill=\"#22d3ee\" />\n  </g>\n</svg>",
    "css": "svg {\n  background: #161a26;\n  border-radius: 20px;\n  border: 1px solid #2a314a;\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.25));\n}\n\n.engrane {\n  animation: girar 6s linear infinite;\n}\n\n.chico {\n  animation-direction: reverse;\n  animation-duration: 4s;\n}\n\n@keyframes girar {\n  to { transform: rotate(360deg); }\n}",
    "js": "",
    "solution": {
      "css": "svg {\n  background: #161a26;\n  border-radius: 20px;\n  border: 1px solid #2a314a;\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.25));\n}\n\n.engrane {\n  transform-box: fill-box;\n  transform-origin: center;\n  animation: girar 6s linear infinite;\n}\n\n.chico {\n  animation-direction: reverse;\n  animation-duration: 4s;\n}\n\n@keyframes girar {\n  to { transform: rotate(360deg); }\n}"
    }
  }
]);
