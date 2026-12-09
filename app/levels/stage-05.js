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
  }
]);
