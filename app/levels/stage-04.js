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
  }
]);
