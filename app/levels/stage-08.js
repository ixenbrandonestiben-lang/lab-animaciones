LAB.addLevels([
  {
    "id": 71,
    "stage": 8,
    "title": "Tu primer hechizo con anime.js",
    "hook": "Acabas de sufrir con matemáticas a mano... ¿y si ahora movieras cosas con 3 líneas?",
    "concept": [
      "<b>anime.js</b> es una librería que hace el trabajo pesado por ti: tú solo le dices <b>qué</b> elemento mover y <b>a dónde</b>.",
      "Su comando base es <code>anime.animate(\".selector\", { x: 220 })</code>. Sin <code>@keyframes</code>, sin <code>requestAnimationFrame</code>."
    ],
    "analogy": "Si JavaScript puro es armar un motor pieza por pieza, anime.js es apretar el botón de piloto automático.",
    "observe": [
      "Mira la cápsula espacial en la pista: su motor brilla, pero todavía no despega.",
      "Arriba ya cargamos <code>anime.js</code> por ti, listo para usarse en el panel JS."
    ],
    "mission": "Usa <code>anime.animate(\".capsula\", { x: 240 })</code> para lanzar la cápsula hasta la meta.",
    "steps": [
      "Escribe <code>anime.animate(\".capsula\", { x: 240 });</code> en el panel JS.",
      "Haz click en el botón <b>Relanzar</b> si quieres volver a ver el despegue."
    ],
    "checks": [
      {
        "in": "js",
        "re": "anime\\.animate\\s*\\(",
        "hint": "Llama a anime.animate(...) para iniciar la animación"
      },
      {
        "in": "js",
        "re": "\\bx\\s*:",
        "hint": "Incluye la propiedad x: 240 dentro del objeto de opciones"
      }
    ],
    "challenges": [
      "Agrega <code>y: -40</code> junto a <code>x: 240</code> para que despegue en diagonal.",
      "Cambia <code>x: 240</code> por <code>x: \"16rem\"</code>: anime.js entiende cualquier unidad CSS."
    ],
    "goldenRule": "anime.animate(objetivo, destino) resume en una línea lo que antes tomaba veinte.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"escena\">\n  <div class=\"pista\">\n    <div class=\"capsula\">🚀</div>\n    <div class=\"meta\">META</div>\n  </div>\n  <button id=\"btn\">Relanzar</button>\n</div>",
    "css": ".escena { display: grid; gap: 18px; place-items: center; }\n.pista {\n  position: relative;\n  width: 360px;\n  height: 90px;\n  background: #171b29;\n  border: 1px solid #2b344f;\n  border-radius: 18px;\n  display: flex;\n  align-items: center;\n  padding: 0 20px;\n}\n.capsula {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  background: linear-gradient(135deg, #60a5fa, #3b82f6);\n  box-shadow: 0 0 24px rgba(96, 165, 250, 0.55);\n  display: grid;\n  place-items: center;\n  font-size: 26px;\n}\n.meta {\n  margin-left: auto;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 2px;\n  color: #60a5fa;\n  border: 1px dashed #60a5fa66;\n  padding: 8px 12px;\n  border-radius: 10px;\n}\nbutton {\n  background: #2563eb;\n  color: #fff;\n  border: none;\n  padding: 8px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n}",
    "js": "function despegar() {\n  // TU TURNO: lanza la cápsula hacia la derecha usando anime.js\n}\n\ndespegar();\ndocument.getElementById('btn').addEventListener('click', despegar);",
    "solution": {
      "js": "function despegar() {\n  anime.animate('.capsula', {\n    x: [0, 240]\n  });\n}\n\ndespegar();\ndocument.getElementById('btn').addEventListener('click', despegar);"
    }
  },
  {
    "id": 72,
    "stage": 8,
    "title": "Movimiento con personalidad propia",
    "hook": "Mover algo de A a B es aburrido. ¿Qué lo hace sentir vivo? Giro, escala y rebote elástico.",
    "concept": [
      "En el mismo objeto puedes mezclar <code>x</code>, <code>y</code>, <code>rotate</code> (ej. <code>\"1turn\"</code>) y <code>scale</code>.",
      "<code>duration</code> controla los milisegundos y <code>ease</code> le da personalidad: prueba <code>\"outElastic(1, .5)\"</code> o <code>\"outBack\"</code>."
    ],
    "analogy": "Sin <code>ease</code> tu objeto camina como robot; con <code>outElastic</code> aterriza como gelatina viva.",
    "observe": [
      "El emblema azul ya se desplaza a la derecha, pero se ve rígido y sin gracia.",
      "Fíjate qué pasa cuando le das más tiempo y una curva con rebote."
    ],
    "mission": "Agrega <code>rotate</code>, <code>scale</code>, <code>duration</code> y <code>ease</code> dentro de <code>anime.animate</code> para darle una entrada espectacular al emblema.",
    "steps": [
      "Dentro del objeto de <code>anime.animate(\".emblema\", { ... })</code>, añade <code>rotate: \"1turn\"</code> y <code>scale: 1.35</code>.",
      "Agrega <code>duration: 1200</code> y <code>ease: \"outElastic(1, .5)\"</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "rotate\\s*:",
        "hint": "Agrega la propiedad rotate (por ejemplo rotate: \"1turn\" o 360)"
      },
      {
        "in": "js",
        "re": "scale\\s*:",
        "hint": "Agrega la propiedad scale (por ejemplo scale: 1.35)"
      },
      {
        "in": "js",
        "re": "ease\\s*:",
        "hint": "Agrega la propiedad ease (por ejemplo ease: \"outElastic(1, .5)\")"
      }
    ],
    "challenges": [
      "Cambia <code>\"outElastic(1, .5)\"</code> por <code>\"outBounce\"</code> para que caiga como pelota.",
      "Añade <code>borderRadius: \"50%\"</code> para que el cuadrado se convierta en círculo durante el vuelo."
    ],
    "goldenRule": "Combinar transformaciones + un buen ease convierte un simple movimiento en carácter.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"escena\">\n  <div class=\"emblema\">★</div>\n  <button id=\"btn\">Repetir</button>\n</div>",
    "css": ".escena { display: grid; gap: 36px; place-items: center; }\n.emblema {\n  width: 74px;\n  height: 74px;\n  border-radius: 18px;\n  background: linear-gradient(135deg, #60a5fa, #a78bfa);\n  box-shadow: 0 14px 34px rgba(96, 165, 250, 0.45);\n  display: grid;\n  place-items: center;\n  font-size: 34px;\n  color: #fff;\n  transform: translateX(-100px);\n}\nbutton {\n  background: #1e293b;\n  color: #93c5fd;\n  border: 1px solid #3b82f688;\n  padding: 8px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n}",
    "js": "function correr() {\n  anime.animate('.emblema', {\n    x: [-100, 100]\n    // TU TURNO: agrega rotate, scale, duration y ease\n  });\n}\n\ncorrer();\ndocument.getElementById('btn').addEventListener('click', correr);",
    "solution": {
      "js": "function correr() {\n  anime.animate('.emblema', {\n    x: [-100, 100],\n    rotate: [0, '1turn'],\n    scale: [0.8, 1.35],\n    duration: 1200,\n    ease: 'outElastic(1, .5)'\n  });\n}\n\ncorrer();\ndocument.getElementById('btn').addEventListener('click', correr);"
    }
  },
  {
    "id": 73,
    "stage": 8,
    "title": "El péndulo infinito",
    "hook": "¿Por qué hacer click en \"Repetir\" si tu animación puede respirar para siempre?",
    "concept": [
      "<code>loop: true</code> hace que la animación se repita sin fin (o pon un número como <code>loop: 3</code>).",
      "Si además añades <code>alternate: true</code>, al llegar al final regresa suavemente hacia atrás en vez de saltar de golpe al inicio."
    ],
    "analogy": "<code>loop</code> solo es teletransportarse al principio; <code>loop + alternate</code> es un columpio que va y vuelve.",
    "observe": [
      "El orbe luminoso hace un solo viaje hacia la derecha y se queda congelado.",
      "Con solo dos propiedades booleanas lo convertimos en un movimiento hipnótico continuo."
    ],
    "mission": "Agrega <code>loop: true</code> y <code>alternate: true</code> dentro de <code>anime.animate</code> para que el orbe oscile sin parar.",
    "steps": [
      "Dentro del objeto de <code>anime.animate(\".orbe\", { ... })</code>, agrega <code>loop: true,</code>.",
      "Justo debajo agrega <code>alternate: true</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "loop\\s*:\\s*true",
        "hint": "Agrega loop: true para repetir infinitamente"
      },
      {
        "in": "js",
        "re": "alternate\\s*:\\s*true",
        "hint": "Agrega alternate: true para que regrese suave en cada vuelta"
      }
    ],
    "challenges": [
      "Agrega <code>loopDelay: 250</code> para que haga una pequeña pausa dramática en cada extremo.",
      "Añade <code>y: [-25, 25]</code> para que flote en diagonal."
    ],
    "goldenRule": "loop repite; alternate elimina el salto brusco y crea movimiento orgánico.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"riel\">\n  <div class=\"orbe\"></div>\n</div>",
    "css": ".riel {\n  width: 340px;\n  height: 12px;\n  border-radius: 99px;\n  background: #1e2538;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.orbe {\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #93c5fd, #3b82f6 65%, #1d4ed8);\n  box-shadow: 0 0 32px rgba(96, 165, 250, 0.75);\n}",
    "js": "anime.animate('.orbe', {\n  x: [-130, 130],\n  scale: [0.85, 1.2],\n  duration: 950,\n  ease: 'inOutSine'\n  // TU TURNO: haz que se repita sin fin y regrese suave en cada vuelta\n});",
    "solution": {
      "js": "anime.animate('.orbe', {\n  x: [-130, 130],\n  scale: [0.85, 1.2],\n  duration: 950,\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true\n});"
    }
  },
  {
    "id": 74,
    "stage": 8,
    "title": "Ola de barras con stagger",
    "hook": "Cuando 8 barras se mueven a la vez parecen un ladrillo. Con un retraso escalonado parecen música.",
    "concept": [
      "<code>anime.stagger(90)</code> calcula automáticamente el retraso de cada elemento: el primero espera 0 ms, el segundo 90 ms, el tercero 180 ms...",
      "Lo colocas en <code>delay: anime.stagger(90)</code> y anime.js crea una ola perfecta sin escribir bucles."
    ],
    "analogy": "Es la \"ola\" en un estadio de fútbol: cada persona se levanta una fracción de segundo después de la anterior.",
    "observe": [
      "Mira las 9 barras de neón: suben y bajan todas pegadas como un solo bloque.",
      "Solo tenemos que cambiar una línea (<code>delay</code>) para que cobren ritmo."
    ],
    "mission": "Cambia <code>delay: 0</code> por <code>delay: anime.stagger(85)</code> para crear una ola fluida en el ecualizador.",
    "steps": [
      "Ubica la línea <code>delay: 0,</code> en el panel JS.",
      "Cámbiala por <code>delay: anime.stagger(85),</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "anime\\.stagger\\s*\\(",
        "hint": "Usa anime.stagger(85) en la propiedad delay"
      }
    ],
    "challenges": [
      "Prueba <code>anime.stagger(85, { from: \"center\" })</code> para que la ola nazca desde la barra del medio.",
      "Usa <code>anime.stagger(85, { from: \"last\" })</code> para invertir la dirección de la ola."
    ],
    "goldenRule": "stagger convierte un grupo aburrido en una coreografía con una sola línea.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"eq\">\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n  <div class=\"barra\"></div>\n</div>",
    "css": ".eq {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  height: 180px;\n}\n.barra {\n  width: 22px;\n  height: 46px;\n  border-radius: 99px;\n  background: linear-gradient(180deg, #38bdf8, #6366f1);\n  box-shadow: 0 0 18px rgba(96, 165, 250, 0.45);\n}",
    "js": "anime.animate('.barra', {\n  scaleY: [1, 3.1],\n  duration: 600,\n  delay: 0, // TU TURNO: reemplaza el 0 por un retraso escalonado\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true\n});",
    "solution": {
      "js": "anime.animate('.barra', {\n  scaleY: [1, 3.1],\n  duration: 600,\n  delay: anime.stagger(85),\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true\n});"
    }
  },
  {
    "id": 75,
    "stage": 8,
    "title": "Onda expansiva en cuadrícula",
    "hook": "¿Y si en vez de una fila, lanzaras una piedra en el centro de un tablero 2D?",
    "concept": [
      "<code>anime.stagger</code> entiende cuadrículas reales si le pasas el tamaño en columnas y filas: <code>{ grid: [7, 5], from: \"center\" }</code>.",
      "Calcula la distancia radial de cada ficha al centro y dispara una onda circular perfecta."
    ],
    "analogy": "Es exactamente como tirar una gota en un estanque tranquilo: los anillos se abren desde el centro hacia los bordes.",
    "observe": [
      "El tablero de 7 columnas por 5 filas ya se anima, pero en fila india de izquierda a derecha.",
      "Mira qué cambia cuando le dices a <code>stagger</code> que es una cuadrícula."
    ],
    "mission": "Pasa las opciones <code>{ grid: [7, 5], from: \"center\" }</code> como segundo argumento de <code>anime.stagger(...)</code>.",
    "steps": [
      "Busca <code>delay: anime.stagger(40),</code> en el panel JS.",
      "Cámbialo por <code>delay: anime.stagger(75, { grid: [7, 5], from: \"center\" }),</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "grid\\s*:\\s*\\[",
        "hint": "Agrega grid: [7, 5] dentro de las opciones de anime.stagger"
      },
      {
        "in": "js",
        "re": "from\\s*:\\s*['\"]center['\"]",
        "hint": "Agrega from: \"center\" para que la onda nazca desde el medio"
      }
    ],
    "challenges": [
      "Cambia <code>from: \"center\"</code> por <code>from: 0</code> (la esquina superior izquierda) o <code>from: 34</code>.",
      "Agrega <code>axis: \"x\"</code> o <code>axis: \"y\"</code> dentro de las opciones de stagger para ver olas rectas."
    ],
    "goldenRule": "Con grid y from: \"center\", cualquier cuadrícula responde como un estanque vivo.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"tablero\" id=\"tablero\"></div>",
    "css": ".tablero {\n  display: grid;\n  grid-template-columns: repeat(7, 34px);\n  gap: 10px;\n}\n.ficha {\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  background: linear-gradient(135deg, #60a5fa, #818cf8);\n  box-shadow: 0 0 12px rgba(96, 165, 250, 0.35);\n}",
    "js": "const tablero = document.getElementById('tablero');\nfor (let i = 0; i < 35; i++) {\n  const div = document.createElement('div');\n  div.className = 'ficha';\n  tablero.appendChild(div);\n}\n\nanime.animate('.ficha', {\n  scale: [1, 0.25, 1],\n  rotate: [0, 90, 0],\n  duration: 900,\n  delay: anime.stagger(40), // TU TURNO: configura la cuadrícula 7x5 desde el centro\n  ease: 'inOutQuad',\n  loop: true\n});",
    "solution": {
      "js": "const tablero = document.getElementById('tablero');\nfor (let i = 0; i < 35; i++) {\n  const div = document.createElement('div');\n  div.className = 'ficha';\n  tablero.appendChild(div);\n}\n\nanime.animate('.ficha', {\n  scale: [1, 0.25, 1],\n  rotate: [0, 90, 0],\n  duration: 900,\n  delay: anime.stagger(75, { grid: [7, 5], from: 'center' }),\n  ease: 'inOutQuad',\n  loop: true\n});"
    }
  },
  {
    "id": 76,
    "stage": 8,
    "title": "Coreografía paso a paso con keyframes",
    "hook": "¿Quieres que un mismo elemento haga 4 acrobacias seguidas sin crear 4 animaciones?",
    "concept": [
      "Con la propiedad <code>keyframes: [ ... ]</code> le das a <code>anime.animate</code> una lista de paradas en orden.",
      "Cada parada es un objeto con sus propios cambios y duración: <code>{ x: 140, duration: 500 }</code>."
    ],
    "analogy": "Es como marcar paradas en un GPS: primero ve a la derecha, luego sube, después gira y al final vuelve a casa.",
    "observe": [
      "La nave solo va y viene en línea recta hacia la derecha.",
      "Vamos a darle un recorrido rectangular acrobático alrededor del radar."
    ],
    "mission": "Reemplaza el movimiento simple por un array <code>keyframes: [ ... ]</code> con al menos 4 paradas para que la nave recorra un circuito completo.",
    "steps": [
      "Dentro de <code>anime.animate(\".nave\", { ... })</code>, reemplaza <code>x: 160</code> por <code>keyframes: [ ... ]</code>.",
      "Escribe 4 paradas: <code>{ x: 140, rotate: 90 }</code>, <code>{ y: 110, rotate: 180 }</code>, <code>{ x: 0, rotate: 270 }</code> y <code>{ y: 0, rotate: 360 }</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "keyframes\\s*:\\s*\\[",
        "hint": "Define una lista keyframes: [ { ... }, { ... } ] dentro de anime.animate"
      }
    ],
    "challenges": [
      "Ponle <code>scale: 1.4</code> en una de las paradas para que haga un salto hacia la cámara.",
      "Dale una <code>duration</code> distinta a cada parada (una lenta y otra turbo)."
    ],
    "goldenRule": "keyframes encadena varias paradas del mismo elemento en un solo bloque limpio.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"radar\">\n  <div class=\"nave\">▲</div>\n</div>",
    "css": ".radar {\n  position: relative;\n  width: 240px;\n  height: 210px;\n  border: 1px dashed #3b82f655;\n  border-radius: 20px;\n  background: radial-gradient(circle, #172038, #0f1320);\n  padding: 24px;\n}\n.nave {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: linear-gradient(135deg, #38bdf8, #3b82f6);\n  box-shadow: 0 0 22px rgba(56, 189, 248, 0.6);\n  display: grid;\n  place-items: center;\n  font-size: 20px;\n  color: #fff;\n}",
    "js": "anime.animate('.nave', {\n  // TU TURNO: reemplaza este destino simple por una lista de paradas acrobáticas\n  x: 140,\n  duration: 1800,\n  ease: 'inOutQuad',\n  loop: true\n});",
    "solution": {
      "js": "anime.animate('.nave', {\n  keyframes: [\n    { x: 145, rotate: 90,  duration: 500 },\n    { y: 115, rotate: 180, duration: 500 },\n    { x: 0,   rotate: 270, duration: 500 },\n    { y: 0,   rotate: 360, duration: 500 }\n  ],\n  ease: 'inOutQuad',\n  loop: true\n});"
    }
  },
  {
    "id": 77,
    "stage": 8,
    "title": "Escenas en fila con Timeline",
    "hook": "Cuando animas 3 cosas distintas a la vez se atropellan. Necesitas un director de escena.",
    "concept": [
      "<code>anime.createTimeline()</code> crea una línea de tiempo donde cada <code>.add(selector, opciones)</code> espera a que termine la anterior.",
      "Puedes pasar un tercer parámetro como <code>\"-=250\"</code> para que una escena empiece 250 ms antes de que acabe la previa y todo fluya sin pausas muertas."
    ],
    "analogy": "Es como una carrera de relevos: el segundo corredor sale justo cuando llega el primero, no todos al mismo tiempo.",
    "observe": [
      "Mira la tarjeta de logro: la medalla, el texto y la barra de progreso aparecen todos atropellados al mismo instante.",
      "Al pasarlos a una timeline, cada pieza tendrá su momento de gloria."
    ],
    "mission": "Crea una línea de tiempo con <code>anime.createTimeline(...)</code> y encadena las tres animaciones (<code>.medalla</code>, <code>.texto</code> y <code>.progreso</code>) usando <code>.add(...)</code>.",
    "steps": [
      "Crea <code>const tl = anime.createTimeline({ defaults: { ease: \"outBack\", duration: 600 } });</code>.",
      "Encadena <code>tl.add(\".medalla\", { scale: [0, 1], rotate: [-180, 0] })</code>.",
      "Encadena <code>.add(\".texto\", { opacity: [0, 1], y: [20, 0] }, \"-=250\")</code> y <code>.add(\".progreso\", { scaleX: [0, 1] }, \"-=200\")</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "anime\\.createTimeline\\s*\\(",
        "hint": "Crea una línea de tiempo con anime.createTimeline(...)"
      },
      {
        "in": "js",
        "re": "\\.add\\s*\\(",
        "hint": "Encadena cada escena usando .add(selector, opciones)"
      }
    ],
    "challenges": [
      "Agrega <code>loop: true, loopDelay: 900</code> dentro de <code>createTimeline({ ... })</code> para que la tarjeta se repita sola.",
      "Cambia <code>\"-=250\"</code> por <code>\"+=300\"</code> para sentir la diferencia entre solapar y pausar."
    ],
    "goldenRule": "Una timeline ordena distintos elementos en secuencia y los solapa con \"-=ms\" para ritmo natural.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"escena\">\n  <div class=\"logro\">\n    <div class=\"medalla\">🏆</div>\n    <div class=\"texto\">\n      <strong>¡NIVEL DESBLOQUEADO!</strong>\n      <small>Maestro de Timelines</small>\n    </div>\n    <div class=\"barra-bg\"><div class=\"progreso\"></div></div>\n  </div>\n  <button id=\"btn\">Repetir intro</button>\n</div>",
    "css": ".escena { display: grid; gap: 20px; place-items: center; }\n.logro {\n  width: 310px;\n  padding: 22px;\n  border-radius: 20px;\n  background: #171c2c;\n  border: 1px solid #2e3b5c;\n  display: grid;\n  gap: 14px;\n  justify-items: center;\n  text-align: center;\n}\n.medalla {\n  width: 66px;\n  height: 66px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #facc15, #f97316);\n  display: grid;\n  place-items: center;\n  font-size: 32px;\n  box-shadow: 0 0 26px rgba(250, 204, 21, 0.45);\n}\n.texto strong { display: block; font-size: 16px; color: #f8fafc; }\n.texto small { color: #93c5fd; font-size: 13px; }\n.barra-bg {\n  width: 100%;\n  height: 10px;\n  background: #0e121f;\n  border-radius: 99px;\n  overflow: hidden;\n}\n.progreso {\n  width: 100%;\n  height: 100%;\n  background: linear-gradient(90deg, #60a5fa, #34d399);\n  transform-origin: left center;\n}\nbutton {\n  background: #2563eb;\n  color: #fff;\n  border: none;\n  padding: 8px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n}",
    "js": "function reproducir() {\n  // TU TURNO: reemplaza estos 3 bloques sueltos por una línea de tiempo encadenada\n  anime.animate('.medalla', { scale: [0, 1], rotate: [-180, 0], duration: 600, ease: 'outBack' });\n  anime.animate('.texto', { opacity: [0, 1], y: [20, 0], duration: 500, ease: 'outQuad' });\n  anime.animate('.progreso', { scaleX: [0, 1], duration: 700, ease: 'outExpo' });\n}\n\nreproducir();\ndocument.getElementById('btn').addEventListener('click', reproducir);",
    "solution": {
      "js": "function reproducir() {\n  anime.createTimeline({\n    defaults: { ease: 'outBack', duration: 600 }\n  })\n    .add('.medalla', { scale: [0, 1], rotate: [-180, 0] })\n    .add('.texto', { opacity: [0, 1], y: [20, 0], ease: 'outQuad' }, '-=250')\n    .add('.progreso', { scaleX: [0, 1], ease: 'outExpo' }, '-=200');\n}\n\nreproducir();\ndocument.getElementById('btn').addEventListener('click', reproducir);"
    }
  },
  {
    "id": 78,
    "stage": 8,
    "title": "Control remoto del tiempo",
    "hook": "¿Y si pudieras pausar, reproducir y rebobinar una animación con el dedo como si fuera un video?",
    "concept": [
      "Cada animación que creas con <code>anime.animate</code> devuelve un objeto controlador con métodos <code>.play()</code>, <code>.pause()</code> y <code>.seek(milisegundos)</code>.",
      "Con un slider HTML (<code>&lt;input type=\"range\"&gt;</code>) multiplicas su porcentaje por <code>anim.duration</code> y viajas a cualquier instante exacto."
    ],
    "analogy": "Es exactamente la barra de tiempo de YouTube: arrastras el punto y la escena salta al milisegundo que elijas.",
    "observe": [
      "El cohete cruza de planeta en planeta en bucle.",
      "Abajo tienes botones de Play, Pausa y una barra deslizante, pero todavía no hacen nada."
    ],
    "mission": "Conecta los botones a <code>anim.play()</code> y <code>anim.pause()</code>, y el evento <code>input</code> del slider a <code>anim.seek(...)</code>.",
    "steps": [
      "Al hacer click en <code>#play</code>, llama a <code>anim.play()</code>.",
      "Al hacer click en <code>#pause</code>, llama a <code>anim.pause()</code>.",
      "En el evento <code>input</code> de <code>#slider</code>, llama a <code>anim.pause()</code> y <code>anim.seek(anim.duration * (slider.value / 100))</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "\\.play\\s*\\(",
        "hint": "Conecta el botón Play usando anim.play()"
      },
      {
        "in": "js",
        "re": "\\.pause\\s*\\(",
        "hint": "Conecta el botón Pausa usando anim.pause()"
      },
      {
        "in": "js",
        "re": "\\.seek\\s*\\(",
        "hint": "Usa anim.seek(...) dentro del evento input del slider"
      }
    ],
    "challenges": [
      "Agrega un botón <b>Reversa</b> que llame a <code>anim.reverse()</code>.",
      "Cambia <code>anim.playbackRate = 2</code> para poner la animación en cámara rápida."
    ],
    "goldenRule": "Guardar el resultado de anime.animate te da control total del tiempo: play, pause y seek.",
    "libs": [
      "anime"
    ],
    "html": "<div class=\"panel\">\n  <div class=\"espacio\">\n    <span class=\"planeta\">🪐</span>\n    <div class=\"cohete\">🛸</div>\n    <span class=\"planeta\">🌍</span>\n  </div>\n  <input id=\"slider\" type=\"range\" min=\"0\" max=\"100\" value=\"0\" />\n  <div class=\"controles\">\n    <button id=\"play\">▶ Play</button>\n    <button id=\"pause\">⏸ Pausa</button>\n  </div>\n</div>",
    "css": ".panel { display: grid; gap: 18px; width: 380px; }\n.espacio {\n  position: relative;\n  height: 110px;\n  border-radius: 18px;\n  background: radial-gradient(circle at 50% 50%, #192138, #0c101b);\n  border: 1px solid #2b3554;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 22px;\n  overflow: hidden;\n}\n.planeta { font-size: 32px; }\n.cohete {\n  position: absolute;\n  left: 56px;\n  font-size: 34px;\n  filter: drop-shadow(0 0 12px #60a5fa);\n}\ninput[type=\"range\"] { width: 100%; accent-color: #60a5fa; cursor: pointer; }\n.controles { display: flex; gap: 10px; justify-content: center; }\nbutton {\n  background: #1e293b;\n  color: #e2e8f0;\n  border: 1px solid #3b82f688;\n  padding: 8px 18px;\n  border-radius: 10px;\n  font-weight: 600;\n  cursor: pointer;\n}\nbutton:hover { background: #2563eb; }",
    "js": "const slider = document.getElementById('slider');\nconst btnPlay = document.getElementById('play');\nconst btnPause = document.getElementById('pause');\n\nconst anim = anime.animate('.cohete', {\n  x: [0, 230],\n  y: [0, -28, 0],\n  rotate: [-15, 15, -15],\n  duration: 2400,\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true,\n  onUpdate: (self) => {\n    slider.value = Math.round(self.progress * 100);\n  }\n});\n\n// TU TURNO: conecta btnPlay, btnPause y slider para controlar el tiempo de anim\n",
    "solution": {
      "js": "const slider = document.getElementById('slider');\nconst btnPlay = document.getElementById('play');\nconst btnPause = document.getElementById('pause');\n\nconst anim = anime.animate('.cohete', {\n  x: [0, 230],\n  y: [0, -28, 0],\n  rotate: [-15, 15, -15],\n  duration: 2400,\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true,\n  onUpdate: (self) => {\n    slider.value = Math.round(self.progress * 100);\n  }\n});\n\nbtnPlay.addEventListener('click', () => anim.play());\nbtnPause.addEventListener('click', () => anim.pause());\nslider.addEventListener('input', () => {\n  anim.pause();\n  anim.seek(anim.duration * (slider.value / 100));\n});"
    }
  },
  {
    "id": 79,
    "stage": 8,
    "title": "Trazos vivos y formas mutantes en SVG",
    "hook": "¿Recuerdas sufrir calculando stroke-dasharray? anime.js lo hace con 2 superpoderes SVG.",
    "concept": [
      "<code>anime.svg.createDrawable(\".trazo\")</code> prepara cualquier línea SVG para dibujarse animando <code>draw: [\"0 0\", \"0 1\"]</code>.",
      "<code>anime.svg.morphTo(\"#destino\")</code> transforma el atributo <code>d</code> de un <code>&lt;path&gt;</code> en otro suavemente, sin importar cuántos puntos tengan."
    ],
    "analogy": "<code>createDrawable</code> es un marcador invisible que dibuja el contorno; <code>morphTo</code> es plastilina líquida que cambia de figura.",
    "observe": [
      "El emblema SVG ya respira con un leve pulso de escala.",
      "Su anillo exterior está fijo y la estrella central nunca cambia de forma (aunque la forma destino ya vive oculta en el SVG)."
    ],
    "mission": "Dibuja el anillo usando <code>anime.svg.createDrawable(\".anillo\")</code> con <code>draw</code>, y transforma <code>#formaA</code> en <code>#formaB</code> con <code>anime.svg.morphTo(\"#formaB\")</code>.",
    "steps": [
      "Llama a <code>anime.animate(anime.svg.createDrawable(\".anillo\"), { draw: [\"0 0\", \"0 1\"], duration: 1600, loop: true, alternate: true, ease: \"inOutSine\" });</code>.",
      "Llama a <code>anime.animate(\"#formaA\", { d: anime.svg.morphTo(\"#formaB\"), duration: 1400, loop: true, alternate: true, ease: \"inOutQuad\" });</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "createDrawable\\s*\\(",
        "hint": "Usa anime.svg.createDrawable(\".anillo\") para animar el trazo SVG"
      },
      {
        "in": "js",
        "re": "morphTo\\s*\\(",
        "hint": "Usa anime.svg.morphTo(\"#formaB\") en la propiedad d de #formaA"
      }
    ],
    "challenges": [
      "Cambia <code>draw: [\"0 0\", \"0 1\"]</code> por <code>draw: [\"0 0.25\", \"0.75 1\"]</code> para que un segmento luminoso recorra el anillo.",
      "Agrega <code>fill: [\"#60a5fa\", \"#f472b6\"]</code> en la animación del morph para que también cambie de color al mutar."
    ],
    "goldenRule": "createDrawable dibuja trazos sin medir longitudes; morphTo funde cualquier path en otro.",
    "libs": [
      "anime"
    ],
    "html": "<svg viewBox=\"0 0 220 220\" width=\"240\" height=\"240\" class=\"emblema\">\n  <circle class=\"anillo\" cx=\"110\" cy=\"110\" r=\"92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"5\" stroke-linecap=\"round\" />\n  <path id=\"formaA\" fill=\"#60a5fa\" d=\"M110 38 L131 82 L180 88 L144 121 L153 170 L110 146 L67 170 L76 121 L40 88 L89 82 Z\" />\n  <path id=\"formaB\" opacity=\"0\" d=\"M110 35 L178 110 L110 185 L42 110 Z\" />\n</svg>",
    "css": ".emblema {\n  filter: drop-shadow(0 0 22px rgba(96, 165, 250, 0.45));\n}",
    "js": "// Pulso suave inicial\nanime.animate('.emblema', {\n  scale: [0.96, 1.04],\n  duration: 1800,\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true\n});\n\n// TU TURNO:\n// 1) Dibuja el contorno .anillo usando el helper SVG de dibujo\n// 2) Transforma #formaA hacia #formaB usando el helper SVG de morfosis\n",
    "solution": {
      "js": "anime.animate('.emblema', {\n  scale: [0.96, 1.04],\n  duration: 1800,\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true\n});\n\nanime.animate(anime.svg.createDrawable('.anillo'), {\n  draw: ['0 0', '0 1'],\n  duration: 1600,\n  ease: 'inOutSine',\n  loop: true,\n  alternate: true\n});\n\nanime.animate('#formaA', {\n  d: anime.svg.morphTo('#formaB'),\n  fill: ['#60a5fa', '#f472b6'],\n  duration: 1400,\n  ease: 'inOutQuad',\n  loop: true,\n  alternate: true\n});"
    }
  }
]);
