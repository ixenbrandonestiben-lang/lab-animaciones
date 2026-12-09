LAB.addLevels([
  {
    "id": 41,
    "stage": 5,
    "title": "El primer reflejo: click + estilo",
    "hook": "¿Puedes encender un reactor nuclear con una sola línea de JavaScript?",
    "concept": [
      "Hasta ahora solo usabas <code>:hover</code>. Pero CSS no sabe si hiciste clic en otro botón ni qué pasó antes.",
      "<b>JavaScript es el cerebro</b>: busca un elemento con <code>document.querySelector()</code>, escucha un <code>click</code> y le cambia el <code>.style</code>. CSS solo hace la transición suave."
    ],
    "analogy": "JavaScript es tu dedo apretando el interruptor; CSS es la lámpara que se enciende poco a poco.",
    "observe": [
      "Mira el núcleo dorado latiendo suavemente en el centro.",
      "Haz clic en el botón \"⚡ Sobrecargar\": todavía no pasa nada porque el cable de JS no está conectado."
    ],
    "mission": "Conecta el botón con <code>addEventListener(\"click\", ...)</code> para que al hacer clic cambie el <code>transform</code> y el <code>background</code> de <code>.nucleo</code>.",
    "steps": [
      "El código ya tiene seleccionados <code>btn</code> y <code>nucleo</code> con <code>querySelector</code>.",
      "Agrega <code>btn.addEventListener('click', () => { ... })</code>.",
      "Dentro, cambia <code>nucleo.style.transform = 'scale(1.35) rotate(180deg)'</code> y <code>nucleo.style.background = '#22d3ee'</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"`]click['\"`]",
        "hint": "Escucha el evento click con addEventListener(\"click\", ...)"
      },
      {
        "in": "js",
        "re": "\\.style\\.(transform|background|boxShadow|filter)\\s*=",
        "hint": "Modifica una propiedad en nucleo.style (como transform o background)"
      }
    ],
    "challenges": [
      "Cambia también <code>nucleo.style.boxShadow</code> por un resplandor gigante cian.",
      "Haz que el texto del botón cambie a <code>\"⚡ ¡ACTIVO!\"</code> usando <code>btn.textContent</code>.",
      "Agrega un segundo clic que lo devuelva al tamaño original con una variable booleana."
    ],
    "goldenRule": "JavaScript decide CUÁNDO ocurre el cambio; CSS decide CÓMO de suave se ve.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"nucleo\">⚡</div>\n  <button class=\"btn\">⚡ Sobrecargar</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 28px;\n}\n.nucleo {\n  width: 110px;\n  height: 110px;\n  border-radius: 28px;\n  display: grid;\n  place-items: center;\n  font-size: 42px;\n  background: linear-gradient(135deg, #fbbf24, #f97316);\n  box-shadow: 0 0 32px rgba(251, 191, 36, 0.45);\n  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1),\n              background 0.4s ease,\n              box-shadow 0.4s ease;\n}\n.btn {\n  padding: 12px 24px;\n  border: 0;\n  border-radius: 999px;\n  background: #fbbf24;\n  color: #11131a;\n  font-weight: 800;\n  font-size: 15px;\n  cursor: pointer;\n  transition: transform 0.15s ease;\n}\n.btn:active {\n  transform: scale(0.94);\n}",
    "js": "const nucleo = document.querySelector('.nucleo');\nconst btn = document.querySelector('.btn');\n\n// Conecta aquí el click del botón para transformar .nucleo\n",
    "solution": {
      "js": "const nucleo = document.querySelector('.nucleo');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  nucleo.style.transform = 'scale(1.35) rotate(180deg)';\n  nucleo.style.background = 'linear-gradient(135deg, #22d3ee, #6366f1)';\n  nucleo.style.boxShadow = '0 0 55px rgba(34, 211, 238, 0.85)';\n  btn.textContent = '⚡ ¡SOBRECARGADO!';\n});"
    }
  },
  {
    "id": 42,
    "stage": 5,
    "title": "Dispara el cohete: classList.add",
    "hook": "¿Por qué escribir 5 líneas de .style cuando una sola clase lo hace todo?",
    "concept": [
      "Cambiar estilos uno por uno en JS ensucia el código muy rápido.",
      "El truco profesional: diseñas el estado final en CSS dentro de una clase (como <code>.despegar</code>) y desde JS solo la pegas con <code>classList.add()</code>."
    ],
    "analogy": "En vez de vestir a un actor prenda por prenda en escena, le pones el disfraz completo de un solo golpe.",
    "observe": [
      "Mira la pestaña CSS: la clase <code>.cohete.despegar</code> ya existe y tiene toda la animación preparada.",
      "Haz clic en \"🚀 Despegar\": la consola avisa, pero el cohete sigue en tierra."
    ],
    "mission": "Dentro del evento <code>click</code>, agrega la clase <code>despegar</code> al cohete usando <code>cohete.classList.add(\"despegar\")</code>.",
    "steps": [
      "Ubica el <code>btn.addEventListener('click', ...)</code> en el archivo JS.",
      "Escribe <code>cohete.classList.add('despegar')</code> dentro de las llaves.",
      "Presiona el botón y mira el despegue."
    ],
    "checks": [
      {
        "in": "js",
        "re": "classList\\.add\\s*\\(\\s*['\"`]despegar['\"`]\\s*\\)",
        "hint": "Agrega la clase \"despegar\" con cohete.classList.add(\"despegar\")"
      }
    ],
    "challenges": [
      "Agrega también la clase <code>encendida</code> a <code>.plataforma</code> para que brille el fuego al despegar.",
      "Cambia la curva en CSS por <code>cubic-bezier(0.55, 0.06, 0.68, 0.19)</code> para que acelere como un cohete real.",
      "Agrega un botón \"Aterrizar\" que use <code>classList.remove(\"despegar\")</code>."
    ],
    "goldenRule": "Deja los estilos en CSS y usa JS solo para poner o quitar clases.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"cielo\">\n    <div class=\"cohete\">🚀</div>\n    <div class=\"plataforma\"></div>\n  </div>\n  <button class=\"btn\">🚀 Despegar</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 20px;\n}\n.cielo {\n  width: 280px;\n  height: 280px;\n  border-radius: 24px;\n  background: radial-gradient(circle at 50% 85%, #1e293b, #0b0e17 75%);\n  border: 1px solid #2a3148;\n  position: relative;\n  overflow: hidden;\n  display: grid;\n  place-items: end center;\n  padding-bottom: 24px;\n}\n.cohete {\n  font-size: 56px;\n  transform: translateY(0) rotate(-45deg);\n  transition: transform 1.1s cubic-bezier(0.5, 0, 0.75, 0),\n              filter 0.4s ease;\n  z-index: 2;\n}\n.cohete.despegar {\n  transform: translateY(-290px) rotate(-45deg) scale(1.15);\n  filter: drop-shadow(0 18px 16px #fb923c);\n}\n.plataforma {\n  position: absolute;\n  bottom: 14px;\n  width: 110px;\n  height: 10px;\n  border-radius: 999px;\n  background: #334155;\n  transition: background 0.3s, box-shadow 0.3s;\n}\n.plataforma.encendida {\n  background: #fbbf24;\n  box-shadow: 0 0 28px #fb923c;\n}\n.btn {\n  padding: 12px 24px;\n  border: 0;\n  border-radius: 999px;\n  background: #fbbf24;\n  color: #11131a;\n  font-weight: 800;\n  cursor: pointer;\n}",
    "js": "const cohete = document.querySelector('.cohete');\nconst plataforma = document.querySelector('.plataforma');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  console.log('Motores listos...');\n  // Agrega aquí la clase \"despegar\" al cohete\n});",
    "solution": {
      "js": "const cohete = document.querySelector('.cohete');\nconst plataforma = document.querySelector('.plataforma');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  cohete.classList.add('despegar');\n  plataforma.classList.add('encendida');\n  btn.textContent = '✨ En órbita';\n});"
    }
  },
  {
    "id": 43,
    "stage": 5,
    "title": "Ida y vuelta: classList.toggle",
    "hook": "Haz clic en la tarjeta: se voltea una vez… ¿y por qué ya no regresa?",
    "concept": [
      "<code>classList.add()</code> solo pone la clase una vez. Si vuelves a hacer clic, la clase ya está ahí y no pasa nada.",
      "<code>classList.toggle()</code> es un interruptor inteligente: si la clase no existe la pone; si ya existe, la quita."
    ],
    "analogy": "Como el botón de un bolígrafo: un clic saca la punta, otro clic la guarda.",
    "observe": [
      "Haz clic en la tarjeta dorada para revelar el código secreto.",
      "Vuelve a hacer clic: está atascada en el reverso porque el código usa <code>add</code>."
    ],
    "mission": "Cambia <code>classList.add(\"volteada\")</code> por <code>classList.toggle(\"volteada\")</code> para que la tarjeta gire 180° ida y vuelta en cada clic.",
    "steps": [
      "Mira la línea dentro del <code>click</code> en JS.",
      "Reemplaza <code>add</code> por <code>toggle</code>.",
      "Haz varios clics seguidos sobre la tarjeta para comprobarlo."
    ],
    "checks": [
      {
        "in": "js",
        "re": "classList\\.toggle\\s*\\(\\s*['\"`]volteada['\"`]\\s*\\)",
        "hint": "Usa tarjeta.classList.toggle(\"volteada\") en lugar de add"
      }
    ],
    "challenges": [
      "Cambia <code>rotateY(180deg)</code> en CSS por <code>rotateX(180deg)</code> para voltearla en vertical.",
      "Agrega un contador de vueltas en el reverso cada vez que se gira.",
      "Haz que también gire cuando presionas la tecla Espacio."
    ],
    "goldenRule": "Siempre que algo tenga estado abierto/cerrado o encendido/apagado, usa classList.toggle.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"tarjeta\">\n    <div class=\"cara frente\">\n      <span class=\"badge\">TOCA PARA VOLTEAR</span>\n      <strong>❓</strong>\n      <small>Tarjeta Secreta</small>\n    </div>\n    <div class=\"cara reverso\">\n      <span class=\"badge\">DESBLOQUEADO</span>\n      <strong>🏆</strong>\n      <small>CLAVE: LAB-43</small>\n    </div>\n  </div>\n</div>",
    "css": ".escena {\n  perspective: 900px;\n}\n.tarjeta {\n  width: 210px;\n  height: 280px;\n  position: relative;\n  transform-style: preserve-3d;\n  transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);\n  cursor: pointer;\n}\n.tarjeta.volteada {\n  transform: rotateY(180deg);\n}\n.cara {\n  position: absolute;\n  inset: 0;\n  border-radius: 22px;\n  backface-visibility: hidden;\n  display: grid;\n  place-items: center;\n  align-content: center;\n  gap: 14px;\n  padding: 20px;\n  border: 2px solid rgba(255, 255, 255, 0.14);\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);\n}\n.frente {\n  background: linear-gradient(145deg, #1e293b, #0f172a);\n}\n.reverso {\n  background: linear-gradient(145deg, #fbbf24, #ea580c);\n  color: #11131a;\n  transform: rotateY(180deg);\n}\n.cara strong {\n  font-size: 62px;\n}\n.badge {\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.1em;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.12);\n}\n.reverso .badge {\n  background: rgba(17, 19, 26, 0.18);\n}",
    "js": "const tarjeta = document.querySelector('.tarjeta');\n\ntarjeta.addEventListener('click', () => {\n  // Esto solo funciona una vez... cámbialo por toggle\n  tarjeta.classList.add('volteada');\n});",
    "solution": {
      "js": "const tarjeta = document.querySelector('.tarjeta');\n\ntarjeta.addEventListener('click', () => {\n  tarjeta.classList.toggle('volteada');\n});"
    }
  },
  {
    "id": 44,
    "stage": 5,
    "title": "Controla al héroe con el teclado",
    "hook": "¿Cuántas líneas hacen falta para convertir una web en un videojuego?",
    "concept": [
      "Con <code>window.addEventListener(\"keydown\", e => ...)</code> tu página siente cada tecla que presionas.",
      "<code>e.key</code> te dice exactamente cuál tecla fue: <code>\"ArrowRight\"</code>, <code>\"ArrowLeft\"</code>, <code>\"ArrowUp\"</code> o <code>\"ArrowDown\"</code>. Solo sumas o restas a <code>x</code> e <code>y</code>."
    ],
    "analogy": "Es el control de una consola: cada flecha manda una orden de pasos al personaje.",
    "observe": [
      "Mira la arena espacial: puedes hacer clic en el botón \"Paso →\" para ver cómo se mueve el robot.",
      "Ahora presiona las flechas de tu teclado: todavía no obedecen."
    ],
    "mission": "Agrega <code>window.addEventListener(\"keydown\", ...)</code> para mover al personaje con las flechas (<code>ArrowRight</code>, <code>ArrowLeft</code>, <code>ArrowUp</code>, <code>ArrowDown</code>) llamando a <code>dibujar()</code>.",
    "steps": [
      "Haz clic dentro de la vista previa antes de probar el teclado (para darle foco).",
      "Escucha <code>keydown</code> en <code>window</code>.",
      "Si <code>e.key === \"ArrowRight\"</code> suma <code>paso</code> a <code>x</code> (y lo mismo para las demás flechas), luego llama a <code>dibujar()</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"`]keydown['\"`]",
        "hint": "Escucha el teclado con window.addEventListener(\"keydown\", ...)"
      },
      {
        "in": "js",
        "re": "Arrow(Right|Left|Up|Down)",
        "hint": "Comprueba e.key con las flechas (ej. \"ArrowRight\", \"ArrowUp\")"
      }
    ],
    "challenges": [
      "Agrega límites con <code>Math.max</code> y <code>Math.min</code> para que el robot no se salga de la arena.",
      "Haz que la tecla <code>\" \"</code> (Espacio) le dé un salto con <code>scale(1.4)</code>.",
      "Voltea al robot horizontalmente (<code>scaleX(-1)</code>) cuando camina hacia la izquierda."
    ],
    "goldenRule": "Guarda la posición en variables (x, y) y actualiza el transform cada vez que cambien.",
    "libs": [],
    "html": "<div class=\"arena\" tabindex=\"0\">\n  <div class=\"hud\">Haz clic aquí y usa las flechas ⬆️⬇️⬅️➡️</div>\n  <div class=\"heroe\">🤖</div>\n  <button class=\"demo-btn\">Paso →</button>\n</div>",
    "css": ".arena {\n  width: 460px;\n  height: 320px;\n  border-radius: 20px;\n  position: relative;\n  overflow: hidden;\n  outline: none;\n  background:\n    linear-gradient(rgba(251, 191, 36, 0.07) 1px, transparent 1px) 0 0 / 32px 32px,\n    linear-gradient(90deg, rgba(251, 191, 36, 0.07) 1px, transparent 1px) 0 0 / 32px 32px,\n    #0b0e17;\n  border: 2px solid #2a3148;\n  display: grid;\n  place-items: center;\n}\n.arena:focus {\n  border-color: #fbbf24;\n  box-shadow: 0 0 24px rgba(251, 191, 36, 0.2);\n}\n.hud {\n  position: absolute;\n  top: 12px;\n  font-size: 12px;\n  color: #94a3b8;\n  background: rgba(15, 23, 42, 0.8);\n  padding: 5px 12px;\n  border-radius: 999px;\n}\n.heroe {\n  font-size: 46px;\n  filter: drop-shadow(0 0 14px rgba(251, 191, 36, 0.6));\n  transition: transform 0.14s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.demo-btn {\n  position: absolute;\n  bottom: 12px;\n  right: 12px;\n  padding: 7px 14px;\n  border: 0;\n  border-radius: 10px;\n  background: #fbbf24;\n  color: #11131a;\n  font-weight: 800;\n  cursor: pointer;\n}",
    "js": "const arena = document.querySelector('.arena');\nconst heroe = document.querySelector('.heroe');\nconst demoBtn = document.querySelector('.demo-btn');\n\nlet x = 0;\nlet y = 0;\nconst paso = 32;\n\nfunction dibujar() {\n  heroe.style.transform = `translate(${x}px, ${y}px)`;\n}\n\narena.addEventListener('click', () => arena.focus());\ndemoBtn.addEventListener('click', () => {\n  x = x > 140 ? -140 : x + paso;\n  dibujar();\n});\n\n// Escucha aquí el teclado en window para mover al héroe con las flechas\n",
    "solution": {
      "js": "const arena = document.querySelector('.arena');\nconst heroe = document.querySelector('.heroe');\nconst demoBtn = document.querySelector('.demo-btn');\n\nlet x = 0;\nlet y = 0;\nconst paso = 32;\n\nfunction dibujar() {\n  x = Math.max(-190, Math.min(190, x));\n  y = Math.max(-110, Math.min(110, y));\n  heroe.style.transform = `translate(${x}px, ${y}px)`;\n}\n\narena.addEventListener('click', () => arena.focus());\ndemoBtn.addEventListener('click', () => {\n  x += paso;\n  dibujar();\n});\n\nwindow.addEventListener('keydown', (e) => {\n  if (e.key === 'ArrowRight') x += paso;\n  else if (e.key === 'ArrowLeft') x -= paso;\n  else if (e.key === 'ArrowUp') y -= paso;\n  else if (e.key === 'ArrowDown') y += paso;\n  else return;\n  e.preventDefault();\n  dibujar();\n});"
    }
  },
  {
    "id": 45,
    "stage": 5,
    "title": "Encadenar escenas: transitionend",
    "hook": "¿Cómo sabes el instante EXACTO en que terminó una animación sin adivinar milisegundos?",
    "concept": [
      "Adivinar tiempos con <code>setTimeout</code> falla en cuanto cambias la duración en CSS.",
      "El navegador te avisa solo: el evento <code>transitionend</code> (y <code>animationend</code> para keyframes) se dispara justo cuando termina el movimiento."
    ],
    "analogy": "Es una carrera de relevos: el segundo corredor sale justo cuando le entregan el bastón, no mirando el reloj.",
    "observe": [
      "Haz clic en \"🔓 Abrir cápsula\". La compuerta se desliza y el texto dice \"Abriendo...\".",
      "Fíjate que el tesoro nunca aparece porque nadie está avisando cuándo terminó de abrirse."
    ],
    "mission": "Escucha <code>transitionend</code> en <code>compuerta</code> para agregar la clase <code>visible</code> a <code>premio</code> justo al terminar.",
    "steps": [
      "Agrega <code>compuerta.addEventListener('transitionend', () => { ... })</code>.",
      "Dentro, escribe <code>premio.classList.add('visible')</code>.",
      "Opcional: cambia <code>estado.textContent = \"¡Tesoro revelado!\"</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"`](transitionend|animationend)['\"`]",
        "hint": "Escucha transitionend (o animationend) con addEventListener"
      },
      {
        "in": "js",
        "re": "premio\\.classList\\.add\\s*\\(\\s*['\"`]visible['\"`]\\s*\\)",
        "hint": "Agrega la clase \"visible\" a premio cuando termine la transición"
      }
    ],
    "challenges": [
      "Cambia la duración de <code>.compuerta</code> en CSS a <code>1.8s</code>: ¡el premio sigue saliendo en el instante exacto!",
      "Haz que al volver a pulsar el botón se cierre todo y se reinicie el texto.",
      "Agrega una tercera fase: cuando <code>premio</code> termine su transición, cambia el color del borde de la cápsula."
    ],
    "goldenRule": "No adivines cuándo termina una transición: escucha transitionend y deja que el navegador te avise.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"capsula\">\n    <div class=\"premio\">💎</div>\n    <div class=\"compuerta\">🔒</div>\n  </div>\n  <p class=\"estado\">Cápsula sellada</p>\n  <button class=\"btn\">🔓 Abrir cápsula</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 16px;\n}\n.capsula {\n  width: 170px;\n  height: 170px;\n  border-radius: 26px;\n  background: radial-gradient(circle, #1e293b, #0b0e17);\n  border: 2px solid #334155;\n  position: relative;\n  overflow: hidden;\n  display: grid;\n  place-items: center;\n}\n.compuerta {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(135deg, #334155, #1e293b);\n  display: grid;\n  place-items: center;\n  font-size: 46px;\n  transition: transform 0.85s cubic-bezier(0.7, 0, 0.3, 1);\n}\n.compuerta.abierta {\n  transform: translateY(-100%);\n}\n.premio {\n  font-size: 64px;\n  opacity: 0;\n  transform: scale(0.3) rotate(-30deg);\n  transition: transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s;\n}\n.premio.visible {\n  opacity: 1;\n  transform: scale(1) rotate(0deg);\n  filter: drop-shadow(0 0 24px #38bdf8);\n}\n.estado {\n  margin: 0;\n  font-size: 14px;\n  color: #fbbf24;\n  font-weight: 600;\n}\n.btn {\n  padding: 11px 22px;\n  border: 0;\n  border-radius: 999px;\n  background: #fbbf24;\n  color: #11131a;\n  font-weight: 800;\n  cursor: pointer;\n}",
    "js": "const compuerta = document.querySelector('.compuerta');\nconst premio = document.querySelector('.premio');\nconst estado = document.querySelector('.estado');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  estado.textContent = 'Abriendo compuerta...';\n  compuerta.classList.add('abierta');\n});\n\n// Escucha 'transitionend' en compuerta para mostrar el premio\n",
    "solution": {
      "js": "const compuerta = document.querySelector('.compuerta');\nconst premio = document.querySelector('.premio');\nconst estado = document.querySelector('.estado');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  estado.textContent = 'Abriendo compuerta...';\n  compuerta.classList.add('abierta');\n});\n\ncompuerta.addEventListener('transitionend', () => {\n  premio.classList.add('visible');\n  estado.textContent = '¡Tesoro revelado!';\n});"
    }
  },
  {
    "id": 46,
    "stage": 5,
    "title": "El truco del reflow: reiniciar animación",
    "hook": "¿Por qué tu animación funciona la primera vez… y luego muere para siempre?",
    "concept": [
      "Si quitas y pones una clase en dos líneas seguidas, el navegador es \"demasiado listo\": las agrupa y piensa que nunca cambió nada.",
      "El truco secreto es leer <code>void elemento.offsetWidth;</code> en medio. Eso obliga al navegador a recalcular la pantalla (<b>reflow</b>) y reiniciar la animación desde cero."
    ],
    "analogy": "Es como parpadear entre dos fotos: si no cierras los ojos un instante, no notas el corte.",
    "observe": [
      "Haz clic en \"💥 Golpear escudo\": el primer golpe se sacude brutal.",
      "Haz clic una segunda y tercera vez: el contador sube, pero el escudo ni se inmuta."
    ],
    "mission": "Antes de volver a agregar <code>golpe</code>, quítala con <code>escudo.classList.remove(\"golpe\")</code> y fuerza el reflow leyendo <code>void escudo.offsetWidth;</code>.",
    "steps": [
      "Dentro del <code>click</code>, antes de <code>classList.add('golpe')</code>, escribe <code>escudo.classList.remove('golpe')</code>.",
      "Justo en la línea siguiente escribe <code>void escudo.offsetWidth;</code>.",
      "Haz 5 clics seguidos rápido y disfruta el impacto repetible."
    ],
    "checks": [
      {
        "in": "js",
        "re": "classList\\.remove\\s*\\(\\s*['\"`]golpe['\"`]\\s*\\)",
        "hint": "Quita primero la clase \"golpe\" con escudo.classList.remove(\"golpe\")"
      },
      {
        "in": "js",
        "re": "offsetWidth|offsetHeight|getBoundingClientRect\\s*\\(",
        "hint": "Fuerza el reflow leyendo escudo.offsetWidth entre remove y add"
      }
    ],
    "challenges": [
      "Prueba comentar la línea de <code>offsetWidth</code> y verifica que vuelve a romperse.",
      "Haz que cada golpe muestre \"+100\" saltando o cambie el color del borde.",
      "Cambia la duración de <code>@keyframes sacudir</code> a <code>0.22s</code> para combos ultrarrápidos."
    ],
    "goldenRule": "Quitar clase + leer offsetWidth + poner clase = animación CSS reiniciable infinitas veces.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"escudo\">🛡️</div>\n  <div class=\"cuenta\">Golpes: <b>0</b></div>\n  <button class=\"btn\">💥 Golpear escudo</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 18px;\n}\n.escudo {\n  width: 120px;\n  height: 120px;\n  border-radius: 30px;\n  background: linear-gradient(145deg, #1e293b, #0f172a);\n  border: 3px solid #fbbf24;\n  display: grid;\n  place-items: center;\n  font-size: 56px;\n  box-shadow: 0 0 30px rgba(251, 191, 36, 0.25);\n}\n.escudo.golpe {\n  animation: sacudir 0.4s ease;\n}\n@keyframes sacudir {\n  0%   { transform: translateX(0) scale(1); border-color: #ef4444; box-shadow: 0 0 42px #ef4444; }\n  20%  { transform: translateX(-16px) rotate(-10deg) scale(0.92); }\n  45%  { transform: translateX(14px) rotate(8deg) scale(1.06); }\n  70%  { transform: translateX(-8px) rotate(-4deg); }\n  100% { transform: translateX(0) rotate(0) scale(1); }\n}\n.cuenta {\n  font-size: 14px;\n  color: #94a3b8;\n}\n.cuenta b {\n  color: #fbbf24;\n}\n.btn {\n  padding: 12px 24px;\n  border: 0;\n  border-radius: 999px;\n  background: #ef4444;\n  color: #fff;\n  font-weight: 800;\n  cursor: pointer;\n}",
    "js": "const escudo = document.querySelector('.escudo');\nconst num = document.querySelector('.cuenta b');\nconst btn = document.querySelector('.btn');\nlet golpes = 0;\n\nbtn.addEventListener('click', () => {\n  golpes++;\n  num.textContent = golpes;\n  // Quita 'golpe' y fuerza reflow antes de volver a agregarla\n  escudo.classList.add('golpe');\n});",
    "solution": {
      "js": "const escudo = document.querySelector('.escudo');\nconst num = document.querySelector('.cuenta b');\nconst btn = document.querySelector('.btn');\nlet golpes = 0;\n\nbtn.addEventListener('click', () => {\n  golpes++;\n  num.textContent = golpes;\n  escudo.classList.remove('golpe');\n  void escudo.offsetWidth;\n  escudo.classList.add('golpe');\n});"
    }
  },
  {
    "id": 47,
    "stage": 5,
    "title": "Puente directo: variables CSS desde JS",
    "hook": "¿Y si un deslizador pudiera controlar el color y tamaño de toda una escena en tiempo real?",
    "concept": [
      "Las variables CSS (como <code>--hue</code>) no son fijas: JavaScript puede actualizarlas al instante con <code>elemento.style.setProperty(\"--hue\", valor)</code>.",
      "Así un solo dato de JS puede mover colores, sombras, bordes y rotaciones en CSS sin tocar ninguna clase."
    ],
    "analogy": "Es una mesa de mezclas de DJ: mueves una perilla en JS y todos los instrumentos en CSS responden juntos.",
    "observe": [
      "Arrastra el deslizador de abajo: el número en grados cambia en vivo.",
      "El anillo de plasma aún no cambia de color porque falta enviar el valor a la variable <code>--hue</code>."
    ],
    "mission": "Dentro del evento <code>input</code> del slider, actualiza la variable CSS <code>--hue</code> usando <code>reactor.style.setProperty(\"--hue\", slider.value)</code>.",
    "steps": [
      "Busca <code>slider.addEventListener('input', ...)</code> en el JS.",
      "Agrega <code>reactor.style.setProperty('--hue', slider.value)</code>.",
      "Desliza de 0° a 360° y observa cómo cambian color, brillo y rotación."
    ],
    "checks": [
      {
        "in": "js",
        "re": "style\\.setProperty\\s*\\(\\s*['\"`]--hue['\"`]",
        "hint": "Usa .style.setProperty(\"--hue\", slider.value) dentro del evento input"
      }
    ],
    "challenges": [
      "Usa <code>--hue</code> también para rotar el anillo en CSS: <code>transform: rotate(calc(var(--hue) * 1deg))</code>.",
      "Agrega un segundo slider para controlar <code>--tamano</code> entre 0.6 y 1.5.",
      "Haz un botón \"🎲 Aleatorio\" que ponga un número al azar entre 0 y 360."
    ],
    "goldenRule": "style.setProperty(\"--var\", valor) es el cable de alta velocidad entre JavaScript y CSS.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"reactor\">\n    <div class=\"anillo\"></div>\n    <span class=\"valor\">45°</span>\n  </div>\n  <input class=\"slider\" type=\"range\" min=\"0\" max=\"360\" value=\"45\">\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 28px;\n}\n.reactor {\n  --hue: 45;\n  width: 170px;\n  height: 170px;\n  border-radius: 50%;\n  position: relative;\n  display: grid;\n  place-items: center;\n  background: radial-gradient(circle, hsla(var(--hue), 95%, 60%, 0.25), #0b0e17 70%);\n  box-shadow: 0 0 45px hsla(var(--hue), 95%, 55%, 0.45);\n}\n.anillo {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  border: 6px solid transparent;\n  border-top-color: hsl(var(--hue), 95%, 60%);\n  border-right-color: hsl(calc(var(--hue) + 40), 95%, 60%);\n  transform: rotate(calc(var(--hue) * 1deg));\n}\n.valor {\n  font-size: 28px;\n  font-weight: 800;\n  color: hsl(var(--hue), 95%, 72%);\n}\n.slider {\n  width: 240px;\n  accent-color: #fbbf24;\n  cursor: pointer;\n}",
    "js": "const reactor = document.querySelector('.reactor');\nconst valor = document.querySelector('.valor');\nconst slider = document.querySelector('.slider');\n\nslider.addEventListener('input', () => {\n  valor.textContent = slider.value + '°';\n  // Actualiza aquí la variable CSS --hue en reactor\n});",
    "solution": {
      "js": "const reactor = document.querySelector('.reactor');\nconst valor = document.querySelector('.valor');\nconst slider = document.querySelector('.slider');\n\nslider.addEventListener('input', () => {\n  valor.textContent = slider.value + '°';\n  reactor.style.setProperty('--hue', slider.value);\n});"
    }
  },
  {
    "id": 48,
    "stage": 5,
    "title": "Efecto ola: cascada con setTimeout",
    "hook": "¿Por qué 6 bloques saltando juntos aburren, pero con 90 ms de diferencia hipnotizan?",
    "concept": [
      "Cuando recorres varios elementos con <code>forEach((ficha, i) => ...)</code>, la variable <code>i</code> es su número de turno: 0, 1, 2, 3, 4, 5.",
      "Si multiplicas ese turno por unos milisegundos dentro de <code>setTimeout(..., i * 90)</code>, creas una <b>cascada</b> automática sin escribir tiempos a mano."
    ],
    "analogy": "Es la ola en un estadio: cada persona se levanta un instante después que la de al lado.",
    "observe": [
      "Haz clic en \"🌊 Lanzar ola\": las 6 fichas saltan en bloque exactamente al mismo tiempo.",
      "Se siente rígido y robótico porque todavía no tienen retraso escalonado."
    ],
    "mission": "Envuelve el salto de cada ficha en un <code>setTimeout</code> cuyo tiempo sea <code>i * 90</code> milisegundos.",
    "steps": [
      "Dentro del <code>fichas.forEach((ficha, i) => { ... })</code>, envuelve el código del salto en <code>setTimeout(() => { ... }, i * 90)</code>.",
      "Pulsa \"🌊 Lanzar ola\" y mira cómo viaja el movimiento de izquierda a derecha."
    ],
    "checks": [
      {
        "in": "js",
        "re": "setTimeout\\s*\\([\\s\\S]*i\\s*\\*\\s*\\d+|setTimeout\\s*\\([\\s\\S]*\\d+\\s*\\*\\s*i",
        "hint": "Envuelve el salto en un setTimeout cuyo retraso multiplique el índice i (ej. i * 90)"
      }
    ],
    "challenges": [
      "Invierte la ola usando <code>(fichas.length - 1 - i) * 90</code> para que viaje de derecha a izquierda.",
      "Cambia <code>90</code> por <code>40</code> (ola veloz) y por <code>200</code> (ola lenta).",
      "Haz que la ola salga desde el centro hacia los lados usando <code>Math.abs(i - 2.5) * 110</code>."
    ],
    "goldenRule": "Multiplicar el índice i por unos pocos milisegundos convierte un bloque aburrido en coreografía.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"fila\">\n    <div class=\"ficha\">1</div>\n    <div class=\"ficha\">2</div>\n    <div class=\"ficha\">3</div>\n    <div class=\"ficha\">4</div>\n    <div class=\"ficha\">5</div>\n    <div class=\"ficha\">6</div>\n  </div>\n  <button class=\"btn\">🌊 Lanzar ola</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 32px;\n}\n.fila {\n  display: flex;\n  gap: 12px;\n}\n.ficha {\n  width: 56px;\n  height: 76px;\n  border-radius: 14px;\n  background: linear-gradient(160deg, #fbbf24, #f97316);\n  color: #11131a;\n  font-size: 22px;\n  font-weight: 900;\n  display: grid;\n  place-items: center;\n  box-shadow: 0 10px 24px rgba(251, 191, 36, 0.25);\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s;\n}\n.ficha.salto {\n  transform: translateY(-48px) scale(1.12);\n  background: linear-gradient(160deg, #22d3ee, #6366f1);\n  color: #fff;\n}\n.btn {\n  padding: 12px 24px;\n  border: 0;\n  border-radius: 999px;\n  background: #fbbf24;\n  color: #11131a;\n  font-weight: 800;\n  cursor: pointer;\n}",
    "js": "const fichas = document.querySelectorAll('.ficha');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  fichas.forEach((ficha, i) => {\n    // Retrasa cada ficha multiplicando su turno por milisegundos para crear la ola\n    ficha.classList.add('salto');\n    setTimeout(() => ficha.classList.remove('salto'), 360);\n  });\n});",
    "solution": {
      "js": "const fichas = document.querySelectorAll('.ficha');\nconst btn = document.querySelector('.btn');\n\nbtn.addEventListener('click', () => {\n  fichas.forEach((ficha, i) => {\n    setTimeout(() => {\n      ficha.classList.add('salto');\n      setTimeout(() => ficha.classList.remove('salto'), 360);\n    }, i * 90);\n  });\n});"
    }
  },
  {
    "id": 49,
    "stage": 5,
    "title": "Animar directo en JS: element.animate()",
    "hook": "¿Sabías que los navegadores traen su propio motor de animación en JS sin instalar nada?",
    "concept": [
      "La <b>Web Animations API</b> te permite animar cualquier elemento llamando a <code>elemento.animate(keyframes, opciones)</code>.",
      "Le pasas una lista de pasos (como un <code>@keyframes</code> en JS) y un objeto con <code>duration</code> y <code>easing</code>. Además, ¡se reinicia sola en cada clic sin reflow!"
    ],
    "analogy": "Es como tener @keyframes de bolsillo directamente dentro de JavaScript.",
    "observe": [
      "Mira la estrella neón flotando en el centro.",
      "Haz clic en \"✨ Impulso\": el contador aumenta, pero falta llamar a <code>estrella.animate(...)</code>."
    ],
    "mission": "Dentro del <code>click</code>, llama a <code>estrella.animate([...], { duration: 750, easing: \"cubic-bezier(0.34, 1.56, 0.64, 1)\" })</code> con al menos 2 keyframes de <code>transform</code>.",
    "steps": [
      "Dentro del <code>btn.addEventListener('click', ...)</code> escribe <code>estrella.animate([ ... ], { duration: 750 })</code>.",
      "En el array de keyframes pon el inicio, un punto medio (por ejemplo subir y girar 180°) y el regreso.",
      "Haz varios clics seguidos y nota que nunca se traba."
    ],
    "checks": [
      {
        "in": "js",
        "re": "\\.animate\\s*\\(\\s*\\[",
        "hint": "Llama a estrella.animate([...], { ... }) pasando un array de keyframes"
      },
      {
        "in": "js",
        "re": "duration\\s*:\\s*\\d+",
        "hint": "Define la duración en milisegundos dentro de las opciones (ej. duration: 750)"
      }
    ],
    "challenges": [
      "Agrega <code>iterations: 2</code> en las opciones para que haga doble pirueta.",
      "Anima también <code>filter: \"hue-rotate(180deg)\"</code> en el keyframe del medio.",
      "Guarda <code>const anim = estrella.animate(...)</code> y cambia su velocidad con <code>anim.playbackRate = 2</code>."
    ],
    "goldenRule": "element.animate() te da el poder de @keyframes con el control total de JavaScript.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"estrella\">⭐</div>\n  <small class=\"info\">Impulsos: <b>0</b></small>\n  <button class=\"btn\">✨ Impulso</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 20px;\n}\n.estrella {\n  width: 110px;\n  height: 110px;\n  border-radius: 50%;\n  background: radial-gradient(circle, rgba(251, 191, 36, 0.3), rgba(251, 191, 36, 0.04));\n  border: 2px solid rgba(251, 191, 36, 0.5);\n  display: grid;\n  place-items: center;\n  font-size: 52px;\n  box-shadow: 0 0 36px rgba(251, 191, 36, 0.35);\n}\n.info {\n  color: #94a3b8;\n  font-size: 13px;\n}\n.info b {\n  color: #fbbf24;\n}\n.btn {\n  padding: 12px 24px;\n  border: 0;\n  border-radius: 999px;\n  background: #fbbf24;\n  color: #11131a;\n  font-weight: 800;\n  cursor: pointer;\n}",
    "js": "const estrella = document.querySelector('.estrella');\nconst contador = document.querySelector('.info b');\nconst btn = document.querySelector('.btn');\nlet n = 0;\n\nbtn.addEventListener('click', () => {\n  n++;\n  contador.textContent = n;\n  // Anima aquí la estrella con la Web Animations API\n});",
    "solution": {
      "js": "const estrella = document.querySelector('.estrella');\nconst contador = document.querySelector('.info b');\nconst btn = document.querySelector('.btn');\nlet n = 0;\n\nbtn.addEventListener('click', () => {\n  n++;\n  contador.textContent = n;\n  estrella.animate([\n    { transform: 'translateY(0) rotate(0deg) scale(1)' },\n    { transform: 'translateY(-70px) rotate(180deg) scale(1.35)', offset: 0.45 },\n    { transform: 'translateY(0) rotate(360deg) scale(1)' }\n  ], {\n    duration: 750,\n    easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'\n  });\n});"
    }
  }
]);
