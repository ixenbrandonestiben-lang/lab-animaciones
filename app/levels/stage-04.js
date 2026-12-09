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
  },
  {
    "id": 36,
    "stage": 4,
    "title": "Neón líquido en SVG",
    "hook": "Los degradados dentro de un SVG también respiran: puedes animar cada color por separado.",
    "concept": [
      "Un <code>&lt;linearGradient&gt;</code> en SVG se compone de paradas <code>&lt;stop&gt;</code>, y cada una tiene una propiedad CSS llamada <code>stop-color</code>.",
      "Si animas <code>stop-color</code> con <code>@keyframes</code>, el degradado fluye como aurora boreal sin gastar casi CPU."
    ],
    "analogy": "Es como tener dos focos de colores apuntando a un cristal mientras alguien gira lentamente sus perillas de tono.",
    "observe": [
      "Mira la insignia holográfica: flota suave, pero su degradado verde-cian está congelado.",
      "En el HTML, las dos paradas del degradado ya tienen las clases <code>.s1</code> y <code>.s2</code>."
    ],
    "mission": "Crea un <code>@keyframes</code> que cambie <code>stop-color</code> y aplícalo a <code>.s1</code> (y si quieres también a <code>.s2</code>) para que el degradado cobre vida.",
    "steps": [
      "Crea <code>@keyframes flujo1 { 0%, 100% { stop-color: #34d399; } 50% { stop-color: #a855f7; } }</code>.",
      "Aplica <code>animation: flujo1 3s ease-in-out infinite;</code> dentro de <code>.s1</code> (y haz otro color para <code>.s2</code>)."
    ],
    "checks": [
      {
        "in": "css",
        "re": "stop-color\\s*:",
        "hint": "Anima la propiedad stop-color dentro de un @keyframes"
      },
      {
        "in": "css",
        "re": "\\.s[12][\\s\\S]*?animation\\s*:",
        "hint": "Aplica animation a .s1 (y/o .s2)"
      }
    ],
    "challenges": [
      "Agrega un tercer color al <code>50%</code> (ej. <code>#f472b6</code>) y acelera la duración a <code>1.8s</code>.",
      "Cambia los atributos <code>x2=\"100%\" y2=\"100%\"</code> en el HTML por <code>x2=\"0%\" y2=\"100%\"</code> para un degradado vertical."
    ],
    "goldenRule": "En SVG, los <stop> de un degradado aceptan stop-color en CSS y se animan con @keyframes.",
    "libs": [],
    "html": "<svg class=\"emblema\" viewBox=\"0 0 200 200\" width=\"210\" height=\"210\">\n  <defs>\n    <linearGradient id=\"neon\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n      <stop class=\"s1\" offset=\"0%\" stop-color=\"#34d399\" />\n      <stop class=\"s2\" offset=\"100%\" stop-color=\"#22d3ee\" />\n    </linearGradient>\n  </defs>\n  <path d=\"M100 18 L172 60 L172 140 L100 182 L28 140 L28 60 Z\" fill=\"url(#neon)\" />\n  <path d=\"M100 48 L146 75 L146 125 L100 152 L54 125 L54 75 Z\" fill=\"#11131a\" opacity=\"0.55\" />\n  <circle cx=\"100\" cy=\"100\" r=\"22\" fill=\"url(#neon)\" />\n</svg>",
    "css": ".emblema {\n  filter: drop-shadow(0 0 28px rgba(52, 211, 153, 0.45));\n  animation: flotar 3s ease-in-out infinite alternate;\n}\n\n.s1 {\n  stop-color: #34d399;\n}\n\n.s2 {\n  stop-color: #22d3ee;\n}\n\n@keyframes flotar {\n  from { transform: translateY(8px); }\n  to   { transform: translateY(-10px); }\n}",
    "js": "",
    "solution": {
      "css": ".emblema {\n  filter: drop-shadow(0 0 28px rgba(52, 211, 153, 0.45));\n  animation: flotar 3s ease-in-out infinite alternate;\n}\n\n.s1 {\n  animation: flujo1 3.2s ease-in-out infinite;\n}\n\n.s2 {\n  animation: flujo2 3.2s ease-in-out infinite;\n}\n\n@keyframes flujo1 {\n  0%, 100% { stop-color: #34d399; }\n  50%      { stop-color: #f472b6; }\n}\n\n@keyframes flujo2 {\n  0%, 100% { stop-color: #22d3ee; }\n  50%      { stop-color: #fbbf24; }\n}\n\n@keyframes flotar {\n  from { transform: translateY(8px); }\n  to   { transform: translateY(-10px); }\n}"
    }
  },
  {
    "id": 37,
    "stage": 4,
    "title": "Anillo de progreso circular",
    "hook": "Los anillos de salud de un smartwatch son solo un círculo SVG y una resta de primaria.",
    "concept": [
      "Si el círculo tiene <code>pathLength=\"100\"</code> y <code>stroke-dasharray: 100</code>, entonces para mostrar un <code>75%</code> solo ocultas lo que sobra: <code>100 - 75 = 25</code>.",
      "Con la variable <code>--pct</code> y <code>stroke-dashoffset: calc(100 - var(--pct))</code>, el anillo se ajusta solo a cualquier porcentaje."
    ],
    "analogy": "Es como una pizza de 100 rebanadas: si quieres mostrar 75%, escondes 100 menos 75.",
    "observe": [
      "Haz clic en los botones <b>25%</b>, <b>75%</b> y <b>100%</b>: el número del centro cambia, pero el anillo verde se queda siempre lleno al 100%.",
      "Fíjate que <code>.progreso</code> ya tiene <code>transition: stroke-dashoffset 0.7s ease;</code> lista."
    ],
    "mission": "Agrega <code>stroke-dashoffset: calc(100 - var(--pct));</code> dentro de <code>.progreso</code> para que el anillo obedezca a los botones.",
    "steps": [
      "Ubica la regla <code>.progreso</code> en el CSS.",
      "Agrega <code>stroke-dashoffset: calc(100 - var(--pct));</code> y haz clic en 25%, 75% y 100%."
    ],
    "checks": [
      {
        "in": "css",
        "re": "stroke-dashoffset\\s*:\\s*calc\\s*\\(",
        "hint": "Agrega stroke-dashoffset: calc(...) dentro de .progreso"
      },
      {
        "in": "css",
        "re": "var\\s*\\(\\s*--pct\\s*\\)",
        "hint": "Usa var(--pct) dentro de calc(100 - var(--pct))"
      }
    ],
    "challenges": [
      "Cambia <code>transition</code> a <code>cubic-bezier(0.34, 1.56, 0.64, 1)</code> para que el anillo rebote al llegar.",
      "Quita <code>transform: rotate(-90deg)</code> en <code>svg</code> para ver desde qué hora arranca realmente un círculo SVG (¡las 3 en punto!)."
    ],
    "goldenRule": "pathLength=\"100\" + stroke-dashoffset: calc(100 - var(--pct)) = anillo de progreso exacto sin fórmulas de π.",
    "libs": [],
    "html": "<div class=\"panel\" id=\"panel\" style=\"--pct: 75\">\n  <div class=\"ring\">\n    <svg viewBox=\"0 0 120 120\" width=\"160\" height=\"160\">\n      <circle class=\"fondo\" cx=\"60\" cy=\"60\" r=\"50\" />\n      <circle class=\"progreso\" pathLength=\"100\" cx=\"60\" cy=\"60\" r=\"50\" />\n    </svg>\n    <span class=\"valor\" id=\"val\">75%</span>\n  </div>\n  <div class=\"botones\">\n    <button data-p=\"25\">25%</button>\n    <button data-p=\"75\">75%</button>\n    <button data-p=\"100\">100%</button>\n  </div>\n</div>",
    "css": ".panel {\n  display: grid;\n  place-items: center;\n  gap: 22px;\n}\n\n.ring {\n  position: relative;\n  display: grid;\n  place-items: center;\n}\n\nsvg {\n  transform: rotate(-90deg);\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.4));\n}\n\n.fondo {\n  fill: none;\n  stroke: #1f2638;\n  stroke-width: 10;\n}\n\n.progreso {\n  fill: none;\n  stroke: #34d399;\n  stroke-width: 10;\n  stroke-linecap: round;\n  stroke-dasharray: 100;\n  transition: stroke-dashoffset 0.7s ease;\n}\n\n.valor {\n  position: absolute;\n  font-size: 30px;\n  font-weight: 800;\n  color: #e8e8f0;\n}\n\n.botones {\n  display: flex;\n  gap: 10px;\n}\n\nbutton {\n  padding: 8px 16px;\n  border: 1px solid #334155;\n  border-radius: 999px;\n  background: #1a2030;\n  color: #e8e8f0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbutton:hover { border-color: #34d399; color: #34d399; }",
    "js": "const panel = document.getElementById('panel');\nconst val = document.getElementById('val');\ndocument.querySelectorAll('button[data-p]').forEach(btn => {\n  btn.onclick = () => {\n    const p = btn.dataset.p;\n    panel.style.setProperty('--pct', p);\n    val.textContent = p + '%';\n  };\n});",
    "solution": {
      "css": ".panel {\n  display: grid;\n  place-items: center;\n  gap: 22px;\n}\n\n.ring {\n  position: relative;\n  display: grid;\n  place-items: center;\n}\n\nsvg {\n  transform: rotate(-90deg);\n  filter: drop-shadow(0 0 18px rgba(52, 211, 153, 0.4));\n}\n\n.fondo {\n  fill: none;\n  stroke: #1f2638;\n  stroke-width: 10;\n}\n\n.progreso {\n  fill: none;\n  stroke: #34d399;\n  stroke-width: 10;\n  stroke-linecap: round;\n  stroke-dasharray: 100;\n  stroke-dashoffset: calc(100 - var(--pct));\n  transition: stroke-dashoffset 0.7s ease;\n}\n\n.valor {\n  position: absolute;\n  font-size: 30px;\n  font-weight: 800;\n  color: #e8e8f0;\n}\n\n.botones {\n  display: flex;\n  gap: 10px;\n}\n\nbutton {\n  padding: 8px 16px;\n  border: 1px solid #334155;\n  border-radius: 999px;\n  background: #1a2030;\n  color: #e8e8f0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbutton:hover { border-color: #34d399; color: #34d399; }"
    }
  },
  {
    "id": 38,
    "stage": 4,
    "title": "Metamorfosis con CSS d: path()",
    "hook": "¿Un círculo que se transforma en estrella con puro CSS, sin una sola línea de JavaScript?",
    "concept": [
      "En navegadores modernos puedes cambiar el contorno de un <code>&lt;path&gt;</code> desde CSS usando <code>d: path(\"...\")</code> y animarlo con <code>transition</code>.",
      "El único requisito: ambas formas deben tener la <b>misma cantidad y tipo de puntos/curvas</b> para que el navegador sepa a dónde mover cada punto."
    ],
    "analogy": "Es como moldear plastilina con 4 dedos: mientras uses los mismos 4 dedos, puedes pasar suavemente de esfera a estrella.",
    "observe": [
      "Pasa el mouse sobre la esfera verde: cambia a color turquesa, pero su silueta sigue siendo redonda.",
      "Mira el CSS: <code>.forma</code> ya tiene <code>transition: d 0.6s ...</code> esperando la nueva forma."
    ],
    "mission": "Agrega <code>d: path(\"...\")</code> dentro de <code>.lienzo:hover .forma</code> usando la ruta de estrella de 4 puntas para ver la metamorfosis.",
    "steps": [
      "Dentro de <code>.lienzo:hover .forma</code>, agrega:",
      "<code>d: path(\"M 50 8 C 58 38 62 42 92 50 C 62 58 58 62 50 92 C 42 62 38 58 8 50 C 38 42 42 38 50 8 Z\");</code>",
      "Pasa el mouse encima y observa cómo la esfera se estira en estrella con rebote."
    ],
    "checks": [
      {
        "in": "css",
        "re": ":hover[\\s\\S]*?d\\s*:\\s*path\\s*\\(",
        "hint": "Agrega d: path(\"...\") dentro de .lienzo:hover .forma"
      }
    ],
    "challenges": [
      "Mueve un par de números de los <code>C</code> (por ejemplo cambia <code>58 38</code> por <code>90 10</code>) para inventar una criatura orgánica.",
      "Anima <code>d: path(...)</code> dentro de un <code>@keyframes</code> infinito para que respire sola."
    ],
    "goldenRule": "CSS anima d: path() suavemente siempre que la forma inicial y final tengan los mismos comandos.",
    "libs": [],
    "html": "<svg class=\"lienzo\" viewBox=\"0 0 100 100\" width=\"210\" height=\"210\">\n  <path class=\"forma\" />\n</svg>",
    "css": ".lienzo {\n  cursor: pointer;\n  filter: drop-shadow(0 0 24px rgba(52, 211, 153, 0.5));\n}\n\n.forma {\n  fill: #34d399;\n  d: path(\"M 50 15 C 72 15 85 28 85 50 C 85 72 72 85 50 85 C 28 85 15 72 15 50 C 15 28 28 15 50 15 Z\");\n  transition: d 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), fill 0.45s ease;\n}\n\n.lienzo:hover .forma {\n  fill: #22d3ee;\n}",
    "js": "",
    "solution": {
      "css": ".lienzo {\n  cursor: pointer;\n  filter: drop-shadow(0 0 24px rgba(52, 211, 153, 0.5));\n}\n\n.forma {\n  fill: #34d399;\n  d: path(\"M 50 15 C 72 15 85 28 85 50 C 85 72 72 85 50 85 C 28 85 15 72 15 50 C 15 28 28 15 50 15 Z\");\n  transition: d 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), fill 0.45s ease;\n}\n\n.lienzo:hover .forma {\n  fill: #22d3ee;\n  d: path(\"M 50 8 C 58 38 62 42 92 50 C 62 58 58 62 50 92 C 42 62 38 58 8 50 C 38 42 42 38 50 8 Z\");\n}"
    }
  },
  {
    "id": 39,
    "stage": 4,
    "title": "Órbita sin CSS ni JS (SMIL)",
    "hook": "SVG tiene su propio motor secreto adentro del HTML: puedes poner un cometa a seguir una curva en 3 líneas.",
    "concept": [
      "<b>SMIL</b> son etiquetas de animación que viven dentro del propio SVG: <code>&lt;animate&gt;</code> cambia un atributo (como el radio <code>r</code>) y <code>&lt;animateMotion&gt;</code> hace que un objeto viaje sobre un camino.",
      "Solo conectas <code>&lt;mpath href=\"#ruta\" /&gt;</code> y el elemento sigue la pista automáticamente."
    ],
    "analogy": "Es como poner un carrito sobre las vías de un tren: tú dibujas la vía una vez y el tren la recorre solo.",
    "observe": [
      "Mira la pista en forma de infinito (<code>#ruta</code>) y la bolita luminosa en la esquina superior izquierda.",
      "La bolita ya late gracias a <code>&lt;animate attributeName=\"r\" ... /&gt;</code>, pero todavía no está montada en la pista."
    ],
    "mission": "Agrega <code>&lt;animateMotion dur=\"3s\" repeatCount=\"indefinite\"&gt;&lt;mpath href=\"#ruta\" /&gt;&lt;/animateMotion&gt;</code> dentro del círculo <code>.cometa</code> en el HTML.",
    "steps": [
      "En el HTML, busca la etiqueta <code>&lt;circle class=\"cometa\" ...&gt;</code>.",
      "Justo debajo de <code>&lt;animate ... /&gt;</code>, agrega <code>&lt;animateMotion dur=\"3s\" repeatCount=\"indefinite\"&gt;&lt;mpath href=\"#ruta\" /&gt;&lt;/animateMotion&gt;</code>."
    ],
    "checks": [
      {
        "in": "html",
        "re": "<animateMotion\\b",
        "hint": "Agrega la etiqueta <animateMotion> dentro del círculo .cometa"
      },
      {
        "in": "html",
        "re": "<mpath\\b[^>]*href\\s*=\\s*[\"']#ruta[\"']",
        "hint": "Agrega <mpath href=\"#ruta\" /> dentro de <animateMotion>"
      },
      {
        "in": "html",
        "re": "<animateMotion[^>]*repeatCount\\s*=\\s*[\"']indefinite[\"']",
        "hint": "Pon repeatCount=\"indefinite\" en <animateMotion> para que viaje sin parar"
      }
    ],
    "challenges": [
      "Cambia <code>dur=\"3s\"</code> por <code>dur=\"1.2s\"</code> para modo hipervelocidad.",
      "Duplica el <code>&lt;circle class=\"cometa\"&gt;</code> y agrega <code>begin=\"-1.5s\"</code> en su <code>&lt;animateMotion&gt;</code> para tener dos cometas persiguiéndose."
    ],
    "goldenRule": "Con <animateMotion> + <mpath href=\"#id\"> cualquier pieza SVG sigue una curva sin una línea de CSS ni JS.",
    "libs": [],
    "html": "<svg viewBox=\"0 0 280 150\" width=\"320\" height=\"172\">\n  <path id=\"ruta\" class=\"pista\"\n    d=\"M140 75 C185 15, 255 15, 255 75 C255 135, 185 135, 140 75 C95 15, 25 15, 25 75 C25 135, 95 135, 140 75 Z\" />\n  <circle class=\"cometa\" r=\"8\">\n    <animate attributeName=\"r\" values=\"7;11;7\" dur=\"1s\" repeatCount=\"indefinite\" />\n  </circle>\n</svg>",
    "css": "svg {\n  overflow: visible;\n  filter: drop-shadow(0 0 14px rgba(52, 211, 153, 0.45));\n}\n\n.pista {\n  fill: none;\n  stroke: rgba(52, 211, 153, 0.35);\n  stroke-width: 4;\n  stroke-dasharray: 8 8;\n}\n\n.cometa {\n  fill: #34d399;\n  filter: drop-shadow(0 0 12px #22d3ee);\n}",
    "js": "",
    "solution": {
      "html": "<svg viewBox=\"0 0 280 150\" width=\"320\" height=\"172\">\n  <path id=\"ruta\" class=\"pista\"\n    d=\"M140 75 C185 15, 255 15, 255 75 C255 135, 185 135, 140 75 C95 15, 25 15, 25 75 C25 135, 95 135, 140 75 Z\" />\n  <circle class=\"cometa\" r=\"8\">\n    <animate attributeName=\"r\" values=\"7;11;7\" dur=\"1s\" repeatCount=\"indefinite\" />\n    <animateMotion dur=\"3s\" repeatCount=\"indefinite\">\n      <mpath href=\"#ruta\" />\n    </animateMotion>\n  </circle>\n</svg>"
    }
  }
]);
