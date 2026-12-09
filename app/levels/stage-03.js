LAB.addLevels([
  {
    "id": 21,
    "stage": 3,
    "title": "El fantasma que flota",
    "hook": "Hasta ahora tus cosas solo se mueven si las tocas. ¿Y si cobran vida solas?",
    "concept": [
      "Con <code>@keyframes</code> escribes el guion de una película cuadro por cuadro (de <code>0%</code> a <code>100%</code>).",
      "Luego le pegas ese guion a un elemento con la propiedad <code>animation</code> y ya tiene motor propio."
    ],
    "analogy": "Es como un juguete de cuerda: defines los pasos una vez y se mueve sin que le pongas el dedo encima.",
    "observe": [
      "Mira al fantasma: brilla y reacciona si le pasas el mouse, pero está quieto en el aire.",
      "Fíjate en la sombra debajo: está esperando a que empiece a levitar."
    ],
    "mission": "Crea un <code>@keyframes flotar</code> que mueva el fantasma arriba y abajo con <code>translateY</code>, y aplícalo a <code>.fantasma</code> con <code>animation</code>.",
    "steps": [
      "Al final del CSS, escribe <code>@keyframes flotar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-22px); } }</code>.",
      "Dentro de <code>.fantasma</code>, agrega <code>animation: flotar 2.4s ease-in-out infinite;</code>."
    ],
    "checks": [
      {
        "in": "css",
        "re": "@keyframes\\s+[\\w-]+",
        "hint": "Define una regla @keyframes con un nombre (ej. @keyframes flotar)"
      },
      {
        "in": "css",
        "re": "animation\\s*:",
        "hint": "Aplica la propiedad animation dentro de .fantasma"
      },
      {
        "in": "css",
        "re": "translateY\\s*\\(",
        "hint": "Usa translateY(...) dentro de tus @keyframes para que suba y baje"
      }
    ],
    "challenges": [
      "Cambia <code>-22px</code> por <code>-45px</code> y agrega un leve <code>rotate(6deg)</code> en el <code>50%</code>.",
      "Anima también <code>.sombra</code> para que se haga más chica cuando el fantasma sube."
    ],
    "goldenRule": "transition reacciona a ti; @keyframes + animation vive solo.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"fantasma\">\n    <div class=\"ojos\"><span></span><span></span></div>\n    <div class=\"cola\"><i></i><i></i><i></i></div>\n  </div>\n  <div class=\"sombra\"></div>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 26px;\n}\n\n.fantasma {\n  position: relative;\n  width: 110px;\n  height: 126px;\n  border-radius: 55px 55px 18px 18px;\n  background: linear-gradient(180deg, #fff 0%, #f9a8d4 100%);\n  box-shadow: 0 0 36px rgba(244, 114, 182, 0.55);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: filter 0.3s;\n}\n\n.fantasma:hover {\n  filter: brightness(1.15);\n}\n\n.ojos {\n  display: flex;\n  gap: 20px;\n  margin-top: -18px;\n}\n\n.ojos span {\n  width: 15px;\n  height: 20px;\n  border-radius: 50%;\n  background: #11131a;\n  box-shadow: inset 3px 3px 0 #fff;\n}\n\n.cola {\n  position: absolute;\n  bottom: -10px;\n  left: 0;\n  right: 0;\n  display: flex;\n  justify-content: space-between;\n}\n\n.cola i {\n  width: 36px;\n  height: 24px;\n  border-radius: 50%;\n  background: #f9a8d4;\n}\n\n.sombra {\n  width: 84px;\n  height: 16px;\n  border-radius: 50%;\n  background: rgba(244, 114, 182, 0.25);\n  filter: blur(4px);\n}",
    "js": "",
    "solution": {
      "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 26px;\n}\n\n.fantasma {\n  position: relative;\n  width: 110px;\n  height: 126px;\n  border-radius: 55px 55px 18px 18px;\n  background: linear-gradient(180deg, #fff 0%, #f9a8d4 100%);\n  box-shadow: 0 0 36px rgba(244, 114, 182, 0.55);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: filter 0.3s;\n  animation: flotar 2.4s ease-in-out infinite;\n}\n\n.fantasma:hover {\n  filter: brightness(1.15);\n}\n\n.ojos {\n  display: flex;\n  gap: 20px;\n  margin-top: -18px;\n}\n\n.ojos span {\n  width: 15px;\n  height: 20px;\n  border-radius: 50%;\n  background: #11131a;\n  box-shadow: inset 3px 3px 0 #fff;\n}\n\n.cola {\n  position: absolute;\n  bottom: -10px;\n  left: 0;\n  right: 0;\n  display: flex;\n  justify-content: space-between;\n}\n\n.cola i {\n  width: 36px;\n  height: 24px;\n  border-radius: 50%;\n  background: #f9a8d4;\n}\n\n.sombra {\n  width: 84px;\n  height: 16px;\n  border-radius: 50%;\n  background: rgba(244, 114, 182, 0.25);\n  filter: blur(4px);\n}\n\n@keyframes flotar {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-22px); }\n}"
    }
  },
  {
    "id": 22,
    "stage": 3,
    "title": "Latido de corazón",
    "hook": "Un corazón real no crece y se encoge aburrido: hace \"¡pum-pum... pausa!\".",
    "concept": [
      "En <code>@keyframes</code> no estás limitado a principio y fin: puedes poner todos los porcentajes que quieras (<code>14%</code>, <code>28%</code>, <code>42%</code>, <code>70%</code>...).",
      "Cada porcentaje es una parada exacta en el tiempo. Así creas ritmos con personalidad."
    ],
    "analogy": "Es como una partitura musical: los porcentajes dicen exactamente en qué golpe suena el tambor y cuándo hay silencio.",
    "observe": [
      "Mira el corazón ahora: solo tiene <code>0%</code> y <code>100%</code>, así que se infla lento y regresa de golpe.",
      "Imagina el ritmo real: golpe rápido, baja un poco, segundo golpe más fuerte y descanso largo."
    ],
    "mission": "Agrega paradas intermedias (como <code>14%</code>, <code>28%</code>, <code>42%</code> y <code>70%</code>) en <code>@keyframes latir</code> para lograr el doble latido con pausa.",
    "steps": [
      "En <code>@keyframes latir</code>, deja <code>0%</code> y <code>100%</code> en <code>scale(1)</code>.",
      "Agrega <code>14% { transform: scale(1.25); }</code> y <code>28% { transform: scale(1); }</code> para el primer golpe.",
      "Agrega <code>42% { transform: scale(1.32); }</code> y <code>70% { transform: scale(1); }</code> para el segundo golpe y el descanso."
    ],
    "checks": [
      {
        "in": "css",
        "re": "(1[0-9]|2[0-9]|3[0-9])%",
        "hint": "Agrega un porcentaje temprano (ej. 14% o 25%) dentro de @keyframes latir"
      },
      {
        "in": "css",
        "re": "(4[0-9]|5[0-9]|6[0-9]|7[0-9])%",
        "hint": "Agrega otro porcentaje intermedio (ej. 42% o 70%) para el segundo golpe y la pausa"
      }
    ],
    "challenges": [
      "Baja la duración de <code>1.3s</code> a <code>0.6s</code>: ¡taquicardia instantánea!",
      "Aumenta el <code>drop-shadow</code> justo en el <code>42%</code> para que brille con cada latido."
    ],
    "goldenRule": "Los porcentajes intermedios convierten un movimiento robótico en un ritmo vivo.",
    "libs": [],
    "html": "<div class=\"monitor\">\n  <div class=\"corazon\"></div>\n  <span class=\"bpm\">72 BPM</span>\n</div>",
    "css": ".monitor {\n  display: grid;\n  place-items: center;\n  gap: 34px;\n}\n\n.corazon {\n  position: relative;\n  width: 84px;\n  height: 84px;\n  background: #f43f5e;\n  transform: rotate(-45deg);\n  filter: drop-shadow(0 0 24px rgba(244, 63, 94, 0.7));\n  animation: latir 1.3s ease-in-out infinite;\n}\n\n.corazon::before,\n.corazon::after {\n  content: '';\n  position: absolute;\n  width: 84px;\n  height: 84px;\n  border-radius: 50%;\n  background: #f43f5e;\n}\n\n.corazon::before { top: -42px; left: 0; }\n.corazon::after  { top: 0; left: 42px; }\n\n.bpm {\n  font-size: 14px;\n  letter-spacing: 3px;\n  color: #fda4af;\n  font-weight: 700;\n}\n\n@keyframes latir {\n  0%   { transform: rotate(-45deg) scale(1); }\n  100% { transform: rotate(-45deg) scale(1.28); }\n}",
    "js": "",
    "solution": {
      "css": ".monitor {\n  display: grid;\n  place-items: center;\n  gap: 34px;\n}\n\n.corazon {\n  position: relative;\n  width: 84px;\n  height: 84px;\n  background: #f43f5e;\n  transform: rotate(-45deg);\n  filter: drop-shadow(0 0 24px rgba(244, 63, 94, 0.7));\n  animation: latir 1.3s ease-in-out infinite;\n}\n\n.corazon::before,\n.corazon::after {\n  content: '';\n  position: absolute;\n  width: 84px;\n  height: 84px;\n  border-radius: 50%;\n  background: #f43f5e;\n}\n\n.corazon::before { top: -42px; left: 0; }\n.corazon::after  { top: 0; left: 42px; }\n\n.bpm {\n  font-size: 14px;\n  letter-spacing: 3px;\n  color: #fda4af;\n  font-weight: 700;\n}\n\n@keyframes latir {\n  0%, 100% { transform: rotate(-45deg) scale(1); }\n  14%      { transform: rotate(-45deg) scale(1.24); }\n  28%      { transform: rotate(-45deg) scale(1); }\n  42%      { transform: rotate(-45deg) scale(1.32); }\n  70%      { transform: rotate(-45deg) scale(1); }\n}"
    }
  },
  {
    "id": 23,
    "stage": 3,
    "title": "Ping-pong sin teletransporte",
    "hook": "¿Ves ese salto feo cuando la esfera llega al final? Arreglémoslo en dos palabras.",
    "concept": [
      "<code>animation-iteration-count</code> decide cuántas veces se repite la animación: un número (como <code>3</code>) o <code>infinite</code> para siempre.",
      "<code>animation-direction: alternate</code> hace que en las vueltas pares se reproduzca al revés: ida y vuelta suave, sin cortar."
    ],
    "analogy": "Sin alternate es un tren que se teletransporta a la estación inicial; con alternate es una pelota de ping-pong.",
    "observe": [
      "Observa la esfera neón: cruza la pista 3 veces, se teletransporta al inicio en cada vuelta y luego se rinde.",
      "Fíjate en lo brusco que se ve el corte al llegar a la derecha."
    ],
    "mission": "Haz que la esfera rebote de lado a lado para siempre usando <code>infinite</code> y <code>alternate</code> en <code>.esfera</code>.",
    "steps": [
      "En <code>.esfera</code>, cambia <code>animation-iteration-count: 3;</code> por <code>infinite</code>.",
      "Agrega <code>animation-direction: alternate;</code> (o escríbelo todo junto en <code>animation</code>)."
    ],
    "checks": [
      {
        "in": "css",
        "re": "infinite",
        "hint": "Cambia el número de repeticiones a infinite"
      },
      {
        "in": "css",
        "re": "alternate",
        "hint": "Agrega alternate para que regrese suavemente de derecha a izquierda"
      }
    ],
    "challenges": [
      "Prueba <code>alternate-reverse</code>: ahora arranca desde la derecha.",
      "Cambia <code>ease-in-out</code> por <code>cubic-bezier(0.68, -0.4, 0.32, 1.4)</code> para que rebote contra los topes."
    ],
    "goldenRule": "infinite mantiene el motor encendido; alternate elimina el salto al volver.",
    "libs": [],
    "html": "<div class=\"pista\">\n  <div class=\"esfera\"></div>\n</div>",
    "css": ".pista {\n  position: relative;\n  width: 320px;\n  height: 54px;\n  padding: 7px;\n  border-radius: 999px;\n  background: #1b1f2e;\n  border: 2px solid #313854;\n  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.6);\n}\n\n.esfera {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #fff, #f472b6 55%, #a855f7);\n  box-shadow: 0 0 22px #f472b6;\n  animation-name: cruzar;\n  animation-duration: 1.1s;\n  animation-timing-function: ease-in-out;\n  animation-iteration-count: 3;\n}\n\n@keyframes cruzar {\n  from { transform: translateX(0); }\n  to   { transform: translateX(266px); }\n}",
    "js": "",
    "solution": {
      "css": ".pista {\n  position: relative;\n  width: 320px;\n  height: 54px;\n  padding: 7px;\n  border-radius: 999px;\n  background: #1b1f2e;\n  border: 2px solid #313854;\n  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.6);\n}\n\n.esfera {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #fff, #f472b6 55%, #a855f7);\n  box-shadow: 0 0 22px #f472b6;\n  animation-name: cruzar;\n  animation-duration: 1.1s;\n  animation-timing-function: ease-in-out;\n  animation-iteration-count: infinite;\n  animation-direction: alternate;\n}\n\n@keyframes cruzar {\n  from { transform: translateX(0); }\n  to   { transform: translateX(266px); }\n}"
    }
  },
  {
    "id": 24,
    "stage": 3,
    "title": "Quedarse en la meta",
    "hook": "La medalla entra triunfal... y al segundo siguiente se cae de vuelta. ¿Por qué?",
    "concept": [
      "Cuando una animación termina, CSS le quita los estilos del <code>@keyframes</code> y el elemento regresa a como estaba antes.",
      "Con <code>animation-fill-mode: forwards</code> le dices: \"cuando llegues al 100%, quédate ahí\"."
    ],
    "analogy": "Es como ponerle freno de mano al estacionarte en una subida: sin él, el auto se desliza hacia atrás.",
    "observe": [
      "Presiona el botón \"Repetir\" y mira cómo la medalla sube y brilla... pero al terminar vuelve a caerse apagada.",
      "Ese \"regreso\" ocurre porque falta <code>fill-mode</code>."
    ],
    "mission": "Agrega <code>animation-fill-mode: forwards;</code> (o <code>forwards</code> en <code>animation</code>) a <code>.medalla</code> para que se quede arriba al terminar.",
    "steps": [
      "Ubica la regla <code>.medalla</code> en el CSS.",
      "Agrega <code>animation-fill-mode: forwards;</code> y pulsa \"Repetir\" para verla quedarse en la cima."
    ],
    "checks": [
      {
        "in": "css",
        "re": "forwards|both",
        "hint": "Agrega forwards (en animation-fill-mode o dentro de animation) para mantener el final"
      }
    ],
    "challenges": [
      "Agrega <code>animation-delay: 0.6s;</code> y cambia <code>forwards</code> por <code>both</code>: ahora también respeta el <code>0%</code> durante la espera.",
      "Añade un giro de <code>rotate(-6deg)</code> a <code>rotate(0deg)</code> en <code>@keyframes aparecer</code>."
    ],
    "goldenRule": "Sin forwards, toda animación de entrada se deshace sola al terminar.",
    "libs": [],
    "html": "<div class=\"wrap\">\n  <div class=\"medalla\" id=\"medalla\">\n    <span class=\"icono\">🏆</span>\n    <strong>¡NIVEL SUPERADO!</strong>\n  </div>\n  <button id=\"btn\">↻ Repetir</button>\n</div>",
    "css": ".wrap {\n  display: grid;\n  place-items: center;\n  gap: 28px;\n}\n\n.medalla {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 18px 28px;\n  border-radius: 18px;\n  background: linear-gradient(135deg, #ec4899, #8b5cf6);\n  box-shadow: 0 14px 36px rgba(236, 72, 153, 0.45);\n  font-size: 18px;\n  opacity: 0.2;\n  transform: translateY(36px) scale(0.85);\n  animation: aparecer 0.9s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.icono { font-size: 28px; }\n\nbutton {\n  padding: 10px 20px;\n  border: 1px solid #3f4663;\n  border-radius: 999px;\n  background: #1b1f2e;\n  color: #e8e8f0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbutton:hover { background: #262c42; }\n\n@keyframes aparecer {\n  from { opacity: 0; transform: translateY(40px) scale(0.8); }\n  to   { opacity: 1; transform: translateY(0) scale(1); }\n}",
    "js": "const m = document.getElementById('medalla');\ndocument.getElementById('btn').onclick = () => {\n  m.style.animation = 'none';\n  m.offsetHeight;\n  m.style.animation = '';\n};",
    "solution": {
      "css": ".wrap {\n  display: grid;\n  place-items: center;\n  gap: 28px;\n}\n\n.medalla {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 18px 28px;\n  border-radius: 18px;\n  background: linear-gradient(135deg, #ec4899, #8b5cf6);\n  box-shadow: 0 14px 36px rgba(236, 72, 153, 0.45);\n  font-size: 18px;\n  opacity: 0.2;\n  transform: translateY(36px) scale(0.85);\n  animation: aparecer 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;\n}\n\n.icono { font-size: 28px; }\n\nbutton {\n  padding: 10px 20px;\n  border: 1px solid #3f4663;\n  border-radius: 999px;\n  background: #1b1f2e;\n  color: #e8e8f0;\n  font-weight: 600;\n  cursor: pointer;\n}\n\nbutton:hover { background: #262c42; }\n\n@keyframes aparecer {\n  from { opacity: 0; transform: translateY(40px) scale(0.8); }\n  to   { opacity: 1; transform: translateY(0) scale(1); }\n}"
    }
  },
  {
    "id": 25,
    "stage": 3,
    "title": "Loader de 3 puntos",
    "hook": "Tres bolitas saltando a la vez aburren. Desfásalas una décima de segundo y nace la magia.",
    "concept": [
      "Con <code>animation-delay</code> haces que cada elemento arranque un poquito después del anterior, creando un efecto ola.",
      "Truco pro: un delay <b>negativo</b> (ej. <code>-0.3s</code>) arranca la animación ya empezada, sin que el usuario espere al principio."
    ],
    "analogy": "Es como la ola en un estadio: todos hacen el mismo salto, pero cada fila espera una fracción de segundo.",
    "observe": [
      "Mira los 3 puntos neón: suben y bajan al mismo tiempo como soldados.",
      "Fíjate que cada punto ya tiene su clase: <code>.p1</code>, <code>.p2</code> y <code>.p3</code>."
    ],
    "mission": "Agrega <code>animation-delay</code> distintos a <code>.p2</code> y <code>.p3</code> (por ejemplo <code>0.15s</code> y <code>0.3s</code>, o negativos) para convertirlos en una ola.",
    "steps": [
      "En <code>.p2</code>, agrega <code>animation-delay: 0.15s;</code> (o <code>-0.3s</code>).",
      "En <code>.p3</code>, agrega <code>animation-delay: 0.3s;</code> (o <code>-0.15s</code>)."
    ],
    "checks": [
      {
        "in": "css",
        "re": "animation-delay\\s*:",
        "hint": "Agrega animation-delay para desfasar los puntos"
      },
      {
        "in": "css",
        "re": "animation-delay\\s*:[^;]+;[\\s\\S]*animation-delay\\s*:",
        "hint": "Usa animation-delay en al menos dos puntos (.p2 y .p3)"
      }
    ],
    "challenges": [
      "Prueba delays negativos: <code>-0.4s</code> en <code>.p1</code>, <code>-0.2s</code> en <code>.p2</code> y <code>0s</code> en <code>.p3</code>. ¡Arranca en movimiento al instante!",
      "Cambia la duración a <code>0.5s</code> para un loader hiperactivo."
    ],
    "goldenRule": "La misma animación con delays escalonados crea ritmo de grupo; con delays negativos arranca sin pausa inicial.",
    "libs": [],
    "html": "<div class=\"loader\">\n  <span class=\"punto p1\"></span>\n  <span class=\"punto p2\"></span>\n  <span class=\"punto p3\"></span>\n</div>",
    "css": ".loader {\n  display: flex;\n  gap: 16px;\n  padding: 22px 34px;\n  border-radius: 999px;\n  background: #1a1e2e;\n  border: 1px solid #2d344e;\n}\n\n.punto {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  animation: saltar 0.8s ease-in-out infinite alternate;\n}\n\n.p1 {\n  background: #f472b6;\n  box-shadow: 0 0 18px #f472b6;\n}\n\n.p2 {\n  background: #a78bfa;\n  box-shadow: 0 0 18px #a78bfa;\n}\n\n.p3 {\n  background: #22d3ee;\n  box-shadow: 0 0 18px #22d3ee;\n}\n\n@keyframes saltar {\n  from { transform: translateY(0) scale(0.9); opacity: 0.55; }\n  to   { transform: translateY(-20px) scale(1.15); opacity: 1; }\n}",
    "js": "",
    "solution": {
      "css": ".loader {\n  display: flex;\n  gap: 16px;\n  padding: 22px 34px;\n  border-radius: 999px;\n  background: #1a1e2e;\n  border: 1px solid #2d344e;\n}\n\n.punto {\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  animation: saltar 0.8s ease-in-out infinite alternate;\n}\n\n.p1 {\n  background: #f472b6;\n  box-shadow: 0 0 18px #f472b6;\n  animation-delay: -0.3s;\n}\n\n.p2 {\n  background: #a78bfa;\n  box-shadow: 0 0 18px #a78bfa;\n  animation-delay: -0.15s;\n}\n\n.p3 {\n  background: #22d3ee;\n  box-shadow: 0 0 18px #22d3ee;\n  animation-delay: 0s;\n}\n\n@keyframes saltar {\n  from { transform: translateY(0) scale(0.9); opacity: 0.55; }\n  to   { transform: translateY(-20px) scale(1.15); opacity: 1; }\n}"
    }
  },
  {
    "id": 26,
    "stage": 3,
    "title": "Máquina de escribir con steps()",
    "hook": "¿Y si en vez de suavizar el movimiento, lo cortamos en saltos exactos?",
    "concept": [
      "Normalmente CSS suaviza todo entre 0% y 100%. Pero <code>steps(N)</code> divide la animación en <b>N saltos secos</b>, sin puntos intermedios.",
      "Es el secreto detrás de textos tipo máquina de escribir, cursores que parpadean y sprites de videojuegos retro."
    ],
    "analogy": "Es la diferencia entre una rampa suave y una escalera: con steps() bajas escalón por escalón.",
    "observe": [
      "Mira la terminal: las letras aparecen cortadas por la mitad como si corrieran una cortina.",
      "La frase <code>> HOLA, CIBERMUNDO</code> tiene exactamente 18 caracteres (contando espacios)."
    ],
    "mission": "Cambia <code>linear</code> por <code>steps(18)</code> en la animación de <code>.texto</code> para que aparezca letra por letra.",
    "steps": [
      "En <code>.texto</code>, busca <code>escribir 2.6s linear infinite alternate</code>.",
      "Reemplaza <code>linear</code> por <code>steps(18)</code> y mira cómo cada letra entra entera."
    ],
    "checks": [
      {
        "in": "css",
        "re": "steps\\s*\\(\\s*\\d+",
        "hint": "Usa steps(18) (u otro número de pasos) en la animación de .texto"
      }
    ],
    "challenges": [
      "Cambia también el cursor (<code>parpadear</code>) para que use <code>steps(2)</code> en vez de <code>ease</code>.",
      "Prueba <code>steps(4)</code> en <code>.texto</code> y mira cómo escribe por bloques de palabras."
    ],
    "goldenRule": "Usa steps(N) cuando quieras saltos discretos en lugar de deslizamiento suave.",
    "libs": [],
    "html": "<div class=\"terminal\">\n  <div class=\"barra\"><i></i><i></i><i></i></div>\n  <div class=\"linea\">\n    <span class=\"texto\">&gt; HOLA, CIBERMUNDO</span>\n  </div>\n</div>",
    "css": ".terminal {\n  width: 340px;\n  border-radius: 14px;\n  background: #0d1017;\n  border: 1px solid #2b324a;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);\n  overflow: hidden;\n}\n\n.barra {\n  display: flex;\n  gap: 8px;\n  padding: 12px 14px;\n  background: #171b26;\n}\n\n.barra i {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #3b425e;\n}\n.barra i:first-child { background: #f43f5e; }\n.barra i:nth-child(2) { background: #fbbf24; }\n.barra i:nth-child(3) { background: #34d399; }\n\n.linea {\n  padding: 26px 20px;\n}\n\n.texto {\n  display: inline-block;\n  font-family: ui-monospace, monospace;\n  font-size: 20px;\n  font-weight: 700;\n  color: #f472b6;\n  white-space: nowrap;\n  overflow: hidden;\n  border-right: 3px solid #22d3ee;\n  width: 0;\n  animation: escribir 2.6s linear infinite alternate;\n}\n\n@keyframes escribir {\n  from { width: 0; }\n  to   { width: 18ch; }\n}",
    "js": "",
    "solution": {
      "css": ".terminal {\n  width: 340px;\n  border-radius: 14px;\n  background: #0d1017;\n  border: 1px solid #2b324a;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);\n  overflow: hidden;\n}\n\n.barra {\n  display: flex;\n  gap: 8px;\n  padding: 12px 14px;\n  background: #171b26;\n}\n\n.barra i {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #3b425e;\n}\n.barra i:first-child { background: #f43f5e; }\n.barra i:nth-child(2) { background: #fbbf24; }\n.barra i:nth-child(3) { background: #34d399; }\n\n.linea {\n  padding: 26px 20px;\n}\n\n.texto {\n  display: inline-block;\n  font-family: ui-monospace, monospace;\n  font-size: 20px;\n  font-weight: 700;\n  color: #f472b6;\n  white-space: nowrap;\n  overflow: hidden;\n  border-right: 3px solid #22d3ee;\n  width: 0;\n  animation: escribir 2.6s steps(18) infinite alternate;\n}\n\n@keyframes escribir {\n  from { width: 0; }\n  to   { width: 18ch; }\n}"
    }
  },
  {
    "id": 27,
    "stage": 3,
    "title": "Dos motores en una pieza",
    "hook": "¿Y si una gema flota lento... mientras su aura cambia de color rápido?",
    "concept": [
      "Un mismo elemento puede correr <b>varias animaciones a la vez</b>: solo sepáralas con una coma dentro de <code>animation</code>.",
      "Regla clave: que cada animación toque propiedades distintas (por ejemplo, una <code>transform</code> y otra <code>filter</code>) para no pelearse."
    ],
    "analogy": "Es como caminar y mascar chicle al mismo tiempo: cada acción lleva su propio ritmo sin estorbarse.",
    "observe": [
      "La gema ya flota suavemente gracias a <code>@keyframes flotar</code>.",
      "Abajo en el CSS ya existe <code>@keyframes aura</code>, pero todavía nadie la está usando."
    ],
    "mission": "Combina <code>flotar</code> y <code>aura</code> en la propiedad <code>animation</code> de <code>.gema</code> separándolas con una coma.",
    "steps": [
      "En <code>.gema</code>, busca la línea <code>animation: flotar 2.4s ease-in-out infinite alternate;</code>.",
      "Antes del punto y coma, agrega <code>, aura 3s linear infinite</code>."
    ],
    "checks": [
      {
        "in": "css",
        "re": "animation\\s*:[^;]*(flotar[^;]*,[^;]*aura|aura[^;]*,[^;]*flotar)",
        "hint": "Combina flotar y aura en animation separadas por coma (,)"
      }
    ],
    "challenges": [
      "Crea una tercera animación <code>@keyframes borde</code> que cambie <code>border-radius</code> y súmala con otra coma.",
      "Pon duraciones que no sean múltiplos (ej. <code>2.3s</code> y <code>3.7s</code>) para que el movimiento nunca se sienta repetitivo."
    ],
    "goldenRule": "Separa animaciones con coma y dales propiedades distintas para sumar movimientos con ritmos independientes.",
    "libs": [],
    "html": "<div class=\"gema\"></div>",
    "css": ".gema {\n  width: 116px;\n  height: 116px;\n  border-radius: 26px;\n  background: linear-gradient(135deg, #f472b6, #a855f7 55%, #22d3ee);\n  box-shadow: 0 0 38px rgba(244, 114, 182, 0.75);\n  animation: flotar 2.4s ease-in-out infinite alternate;\n}\n\n@keyframes flotar {\n  from { transform: translateY(14px) rotate(45deg) scale(0.95); }\n  to   { transform: translateY(-18px) rotate(45deg) scale(1.06); }\n}\n\n@keyframes aura {\n  from { filter: hue-rotate(0deg) brightness(1); }\n  to   { filter: hue-rotate(360deg) brightness(1.2); }\n}",
    "js": "",
    "solution": {
      "css": ".gema {\n  width: 116px;\n  height: 116px;\n  border-radius: 26px;\n  background: linear-gradient(135deg, #f472b6, #a855f7 55%, #22d3ee);\n  box-shadow: 0 0 38px rgba(244, 114, 182, 0.75);\n  animation:\n    flotar 2.4s ease-in-out infinite alternate,\n    aura 3s linear infinite;\n}\n\n@keyframes flotar {\n  from { transform: translateY(14px) rotate(45deg) scale(0.95); }\n  to   { transform: translateY(-18px) rotate(45deg) scale(1.06); }\n}\n\n@keyframes aura {\n  from { filter: hue-rotate(0deg) brightness(1); }\n  to   { filter: hue-rotate(360deg) brightness(1.2); }\n}"
    }
  },
  {
    "id": 28,
    "stage": 3,
    "title": "Congelar el tiempo con hover",
    "hook": "Pon tu mano sobre el vinilo y detenlo justo donde va, sin reiniciar nada.",
    "concept": [
      "<code>animation-play-state</code> es el botón de pausa de CSS: solo tiene dos valores, <code>running</code> y <code>paused</code>.",
      "A diferencia de quitar la animación, pausarla congela el cuadro exacto y continúa desde ahí al soltar."
    ],
    "analogy": "Es como presionar pausa en un video: no te devuelve al minuto 0:00, solo congela la imagen.",
    "observe": [
      "El vinilo neón gira sin parar.",
      "Pasa el mouse encima: brilla un poco más, pero sigue girando sin hacerte caso."
    ],
    "mission": "Agrega <code>animation-play-state: paused;</code> dentro de <code>.vinilo:hover</code> para congelar el disco al pasar el mouse.",
    "steps": [
      "Encuentra la regla <code>.vinilo:hover</code> en el CSS.",
      "Agrega <code>animation-play-state: paused;</code> y prueba pasar y quitar el mouse sobre el disco."
    ],
    "checks": [
      {
        "in": "css",
        "re": ":hover[\\s\\S]*?animation-play-state\\s*:\\s*paused",
        "hint": "Agrega animation-play-state: paused; dentro de .vinilo:hover"
      }
    ],
    "challenges": [
      "Invierte la idea: pon <code>animation-play-state: paused;</code> en <code>.vinilo</code> y <code>running</code> en <code>:hover</code> (solo gira si lo tocas).",
      "Cambia la duración a <code>0.8s</code> para un modo turbo difícil de atrapar."
    ],
    "goldenRule": "animation-play-state: paused congela cualquier animación en su cuadro exacto.",
    "libs": [],
    "html": "<div class=\"toca\">\n  <div class=\"vinilo\">\n    <div class=\"etiqueta\">DJ</div>\n  </div>\n  <p>Pasa el mouse para pausar</p>\n</div>",
    "css": ".toca {\n  display: grid;\n  place-items: center;\n  gap: 18px;\n}\n\n.vinilo {\n  width: 170px;\n  height: 170px;\n  border-radius: 50%;\n  background:\n    radial-gradient(circle, #111 0 28%, transparent 29%),\n    repeating-radial-gradient(circle, #1d2233 0 4px, #121521 4px 8px);\n  border: 3px solid #f472b6;\n  box-shadow: 0 0 30px rgba(244, 114, 182, 0.4);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  animation: girar 3.5s linear infinite;\n}\n\n.vinilo::before {\n  content: '';\n  position: absolute;\n  width: 150px;\n  height: 150px;\n  border-radius: 50%;\n  border-top: 3px solid rgba(34, 211, 238, 0.8);\n  border-right: 3px solid transparent;\n}\n\n.vinilo:hover {\n  box-shadow: 0 0 44px rgba(34, 211, 238, 0.75);\n}\n\n.etiqueta {\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #f472b6, #a855f7);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  color: #11131a;\n  letter-spacing: 1px;\n}\n\np {\n  margin: 0;\n  font-size: 13px;\n  color: #94a3b8;\n}\n\n@keyframes girar {\n  to { transform: rotate(360deg); }\n}",
    "js": "",
    "solution": {
      "css": ".toca {\n  display: grid;\n  place-items: center;\n  gap: 18px;\n}\n\n.vinilo {\n  width: 170px;\n  height: 170px;\n  border-radius: 50%;\n  background:\n    radial-gradient(circle, #111 0 28%, transparent 29%),\n    repeating-radial-gradient(circle, #1d2233 0 4px, #121521 4px 8px);\n  border: 3px solid #f472b6;\n  box-shadow: 0 0 30px rgba(244, 114, 182, 0.4);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  animation: girar 3.5s linear infinite;\n}\n\n.vinilo::before {\n  content: '';\n  position: absolute;\n  width: 150px;\n  height: 150px;\n  border-radius: 50%;\n  border-top: 3px solid rgba(34, 211, 238, 0.8);\n  border-right: 3px solid transparent;\n}\n\n.vinilo:hover {\n  box-shadow: 0 0 44px rgba(34, 211, 238, 0.75);\n  animation-play-state: paused;\n}\n\n.etiqueta {\n  width: 58px;\n  height: 58px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #f472b6, #a855f7);\n  display: grid;\n  place-items: center;\n  font-weight: 800;\n  color: #11131a;\n  letter-spacing: 1px;\n}\n\np {\n  margin: 0;\n  font-size: 13px;\n  color: #94a3b8;\n}\n\n@keyframes girar {\n  to { transform: rotate(360deg); }\n}"
    }
  },
  {
    "id": 29,
    "stage": 3,
    "title": "Ecualizador con --i y calc()",
    "hook": "¿Escribir 8 reglas de delay a mano? Jamás. Una sola fórmula lo hace por ti.",
    "concept": [
      "En el HTML cada barra tiene su número de turno en una variable CSS: <code>style=\"--i:0\"</code>, <code>--i:1</code>, <code>--i:2</code>...",
      "Con <code>calc(var(--i) * 0.1s)</code> CSS multiplica el turno de cada barra automáticamente. ¡Sirve igual para 8 o para 80 elementos!"
    ],
    "analogy": "Es como dar boletos numerados en la fila: con una sola instrucción (\"espera tu número × 1 segundo\") todos saben cuándo salir.",
    "observe": [
      "Mira las 8 barras del ecualizador: suben y bajan todas juntas como un muro plano.",
      "Revisa el HTML: cada <code>&lt;span&gt;</code> ya trae su propio <code>--i</code> del 0 al 7."
    ],
    "mission": "Agrega <code>animation-delay: calc(var(--i) * -0.12s);</code> (o positivo, ej. <code>0.1s</code>) dentro de <code>.barra</code> para convertir el muro en una ola musical.",
    "steps": [
      "Ubica la regla <code>.barra</code> en el CSS.",
      "Agrega <code>animation-delay: calc(var(--i) * -0.12s);</code> y observa cómo las 8 barras cobran ritmo."
    ],
    "checks": [
      {
        "in": "css",
        "re": "animation-delay\\s*:\\s*calc\\s*\\(",
        "hint": "Usa animation-delay: calc(...) dentro de .barra"
      },
      {
        "in": "css",
        "re": "var\\s*\\(\\s*--i\\s*\\)",
        "hint": "Usa var(--i) dentro de calc() para escalonar cada barra"
      }
    ],
    "challenges": [
      "Cambia <code>-0.12s</code> por <code>-0.25s</code> para una onda más abierta.",
      "Usa <code>filter: hue-rotate(calc(var(--i) * 24deg));</code> en <code>.barra</code> para crear un arcoíris automático."
    ],
    "goldenRule": "Una variable --i + calc() reemplaza decenas de reglas repetitivas.",
    "libs": [],
    "html": "<div class=\"eq\">\n  <span class=\"barra\" style=\"--i:0\"></span>\n  <span class=\"barra\" style=\"--i:1\"></span>\n  <span class=\"barra\" style=\"--i:2\"></span>\n  <span class=\"barra\" style=\"--i:3\"></span>\n  <span class=\"barra\" style=\"--i:4\"></span>\n  <span class=\"barra\" style=\"--i:5\"></span>\n  <span class=\"barra\" style=\"--i:6\"></span>\n  <span class=\"barra\" style=\"--i:7\"></span>\n</div>",
    "css": ".eq {\n  display: flex;\n  align-items: flex-end;\n  gap: 10px;\n  height: 150px;\n  padding: 24px 28px;\n  border-radius: 20px;\n  background: #171b28;\n  border: 1px solid #2b324a;\n}\n\n.barra {\n  width: 18px;\n  height: 100%;\n  border-radius: 999px;\n  background: linear-gradient(to top, #f472b6, #a78bfa, #22d3ee);\n  box-shadow: 0 0 14px rgba(244, 114, 182, 0.45);\n  transform-origin: bottom;\n  animation: pulso 0.9s ease-in-out infinite alternate;\n}\n\n@keyframes pulso {\n  from { transform: scaleY(0.18); opacity: 0.6; }\n  to   { transform: scaleY(1); opacity: 1; }\n}",
    "js": "",
    "solution": {
      "css": ".eq {\n  display: flex;\n  align-items: flex-end;\n  gap: 10px;\n  height: 150px;\n  padding: 24px 28px;\n  border-radius: 20px;\n  background: #171b28;\n  border: 1px solid #2b324a;\n}\n\n.barra {\n  width: 18px;\n  height: 100%;\n  border-radius: 999px;\n  background: linear-gradient(to top, #f472b6, #a78bfa, #22d3ee);\n  box-shadow: 0 0 14px rgba(244, 114, 182, 0.45);\n  transform-origin: bottom;\n  animation: pulso 0.9s ease-in-out infinite alternate;\n  animation-delay: calc(var(--i) * -0.12s);\n}\n\n@keyframes pulso {\n  from { transform: scaleY(0.18); opacity: 0.6; }\n  to   { transform: scaleY(1); opacity: 1; }\n}"
    }
  }
]);
