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
  }
]);
