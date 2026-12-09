LAB.addLevels([
  {
    "id": 11,
    "stage": 2,
    "title": "Teletransportación suave",
    "hook": "¿Cómo mover una tarjeta sin empujar ni despeinar nada de lo que tiene alrededor?",
    "concept": [
      "<code>transform: translate(X, Y)</code> desliza un elemento en horizontal (X) y vertical (Y) sin alterar el espacio que ocupa en la página.",
      "Valores negativos suben (<code>translateY(-14px)</code>) o van a la izquierda; positivos bajan o van a la derecha."
    ],
    "analogy": "Es como levantar una ficha de ajedrez del tablero: su casilla sigue ahí, pero la ficha flota donde tú quieras.",
    "observe": [
      "Pasa el mouse sobre la notificación: el borde violeta brilla, pero la tarjeta sigue pegada al suelo.",
      "La sombra ya está lista para acompañar el efecto de levitación."
    ],
    "mission": "En .toast:hover agrega transform: translateY(-14px); (o translate con X e Y) para que la tarjeta levite.",
    "steps": [
      "Busca la regla .toast:hover en el CSS.",
      "Agrega transform: translateY(-14px); dentro de .toast:hover.",
      "Pasa el mouse y mira cómo flota suavemente sobre su sombra."
    ],
    "checks": [
      {
        "in": "css",
        "re": ":hover\\s*\\{[^}]*transform\\s*:[^;]*translate(?:X|Y)?\\s*\\(",
        "hint": "En .toast:hover agrega transform con translate(), translateX() o translateY()"
      }
    ],
    "challenges": [
      "Prueba translate(18px, -14px): ahora despega en diagonal.",
      "Usa porcentajes como translateY(-50%): se mueve exactamente la mitad de su propia altura."
    ],
    "goldenRule": "Para mover elementos con fluidez usa siempre translate(), nunca margin o top/left: es mucho más rápido para el navegador.",
    "libs": [],
    "html": "<div class=\"toast\">\n  <div class=\"icono\">⚡</div>\n  <div>\n    <strong>Nuevo logro desbloqueado</strong>\n    <p>Maestro del movimiento en el eje Y</p>\n  </div>\n</div>",
    "css": ".toast {\n  width: 340px;\n  padding: 20px 22px;\n  border-radius: 20px;\n  background: linear-gradient(145deg, #1d1b33, #151726);\n  border: 1px solid #3b3663;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  cursor: pointer;\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.3s ease;\n}\n\n.toast:hover {\n  border-color: #a78bfa;\n  box-shadow: 0 26px 45px rgba(167, 139, 250, 0.28);\n  /* 👇 Hazla flotar hacia arriba aquí */\n}\n\n.icono {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  background: linear-gradient(135deg, #a78bfa, #ec4899);\n  display: grid;\n  place-items: center;\n  font-size: 22px;\n}\n\nstrong { display: block; font-size: 15px; margin-bottom: 3px; }\np { margin: 0; font-size: 13px; color: #94a3b8; }",
    "js": "",
    "solution": {
      "css": ".toast {\n  width: 340px;\n  padding: 20px 22px;\n  border-radius: 20px;\n  background: linear-gradient(145deg, #1d1b33, #151726);\n  border: 1px solid #3b3663;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  cursor: pointer;\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.3s ease;\n}\n\n.toast:hover {\n  border-color: #a78bfa;\n  box-shadow: 0 26px 45px rgba(167, 139, 250, 0.28);\n  transform: translateY(-14px);\n}\n\n.icono {\n  width: 48px;\n  height: 48px;\n  border-radius: 14px;\n  background: linear-gradient(135deg, #a78bfa, #ec4899);\n  display: grid;\n  place-items: center;\n  font-size: 22px;\n}\n\nstrong { display: block; font-size: 15px; margin-bottom: 3px; }\np { margin: 0; font-size: 13px; color: #94a3b8; }"
    }
  },
  {
    "id": 12,
    "stage": 2,
    "title": "Zoom sin romper nada",
    "hook": "Agranda una insignia frente a tus ojos sin empujar ni un milímetro a sus vecinas.",
    "concept": [
      "<code>transform: scale(1.25)</code> multiplica el tamaño visual del elemento: <code>1</code> es normal, mayor que <code>1</code> agranda y menor que <code>1</code> encoge.",
      "A diferencia de cambiar <code>width</code> o <code>height</code>, <code>scale</code> no mueve a los elementos de al lado."
    ],
    "analogy": "Es acercar una lupa sobre una estampilla: la ves gigante, pero las demás estampillas de la mesa ni se enteran.",
    "observe": [
      "Pasa el mouse sobre cada una de las 3 medallas: hoy solo cambia el color del borde.",
      "Fíjate en la distancia entre ellas: cuando apliques scale, las vecinas se quedarán quietas."
    ],
    "mission": "En .badge:hover agrega transform: scale(1.25); (cualquier número mayor a 1) para hacer zoom limpio.",
    "steps": [
      "Ubica .badge:hover en el editor CSS.",
      "Agrega transform: scale(1.25); dentro de .badge:hover.",
      "Pasa el mouse de una medalla a otra y disfruta el efecto lupa."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.badge:hover\\s*\\{[^}]*transform\\s*:[^;]*scale(?:X|Y)?\\s*\\(\\s*(?:1\\.[0-9]*[1-9]|[2-9])",
        "hint": "En .badge:hover usa transform: scale(...) con un número mayor que 1 (por ejemplo 1.25)"
      }
    ],
    "challenges": [
      "Prueba scale(1.3, 0.85): se aplasta a lo ancho como un personaje de dibujos animados.",
      "Prueba scale(-1, 1): ¡voltea el ícono como un espejo!"
    ],
    "goldenRule": "Usa scale() para zoom y énfasis: nunca empuja el layout y corre a 60 cuadros por segundo.",
    "libs": [],
    "html": "<div class=\"fila\">\n  <div class=\"badge\">🔥</div>\n  <div class=\"badge\">💎</div>\n  <div class=\"badge\">👾</div>\n</div>",
    "css": ".fila {\n  display: flex;\n  gap: 24px;\n}\n\n.badge {\n  width: 92px;\n  height: 92px;\n  border-radius: 24px;\n  background: linear-gradient(145deg, #221f3b, #151726);\n  border: 2px solid #3b3663;\n  display: grid;\n  place-items: center;\n  font-size: 38px;\n  cursor: pointer;\n  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.4);\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s ease, box-shadow 0.3s ease;\n}\n\n.badge:hover {\n  border-color: #c084fc;\n  box-shadow: 0 18px 40px rgba(192, 132, 252, 0.4);\n  /* 👇 Haz zoom a la insignia aquí */\n}",
    "js": "",
    "solution": {
      "css": ".fila {\n  display: flex;\n  gap: 24px;\n}\n\n.badge {\n  width: 92px;\n  height: 92px;\n  border-radius: 24px;\n  background: linear-gradient(145deg, #221f3b, #151726);\n  border: 2px solid #3b3663;\n  display: grid;\n  place-items: center;\n  font-size: 38px;\n  cursor: pointer;\n  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.4);\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s ease, box-shadow 0.3s ease;\n}\n\n.badge:hover {\n  border-color: #c084fc;\n  box-shadow: 0 18px 40px rgba(192, 132, 252, 0.4);\n  transform: scale(1.25);\n}"
    }
  },
  {
    "id": 13,
    "stage": 2,
    "title": "El poder del giro",
    "hook": "Este vinilo neón está listo para sonar, pero necesita que lo pongas a girar.",
    "concept": [
      "<code>transform: rotate(360deg)</code> gira un elemento como las agujas del reloj (números negativos giran al revés).",
      "También puedes escribir vueltas completas con <code>turn</code>: <code>1turn</code> es igual a <code>360deg</code> y <code>0.5turn</code> es media vuelta."
    ],
    "analogy": "Es un tocadiscos: 90deg es un cuarto de vuelta, 180deg lo pone cabeza abajo y 1turn da la vuelta completa.",
    "observe": [
      "Pasa el mouse sobre el disco: el aro exterior brilla, pero los surcos y el sello siguen quietos.",
      "Fíjate en la marca blanca del sello: te ayudará a notar claramente cuántas vueltas da."
    ],
    "mission": "En .disco:hover agrega transform: rotate(360deg); (o 1turn) para hacer girar el vinilo.",
    "steps": [
      "Encuentra .disco:hover en el CSS.",
      "Agrega transform: rotate(360deg); dentro de las llaves.",
      "Pasa el mouse y mira cómo da una vuelta completa; quítalo para verlo rebobinar."
    ],
    "checks": [
      {
        "in": "css",
        "re": ":hover\\s*\\{[^}]*transform\\s*:[^;]*rotate\\s*\\(\\s*-?(?:[1-9]\\d*|0\\.\\d*[1-9])\\s*(?:deg|turn|rad)",
        "hint": "En .disco:hover agrega transform: rotate(...) con un ángulo distinto de 0 (ej. 360deg o 1turn)"
      }
    ],
    "challenges": [
      "Cambia 360deg por 3turn: ¡arranca como turbina!",
      "Prueba -180deg para verlo girar al revés."
    ],
    "goldenRule": "Usa deg para ángulos precisos (15deg, 90deg) y turn cuando pienses en vueltas completas (1turn, 2turn).",
    "libs": [],
    "html": "<div class=\"disco\">\n  <div class=\"sello\">\n    <span class=\"marca\"></span>\n    <span class=\"agujero\"></span>\n  </div>\n</div>",
    "css": ".disco {\n  width: 190px;\n  height: 190px;\n  border-radius: 50%;\n  background: repeating-radial-gradient(\n    circle,\n    #181825 0px,\n    #181825 5px,\n    #25253a 6px,\n    #181825 8px\n  );\n  border: 3px solid #3b3663;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;\n}\n\n.disco:hover {\n  border-color: #a78bfa;\n  box-shadow: 0 0 42px rgba(167, 139, 250, 0.45);\n  /* 👇 Pon a girar el disco aquí */\n}\n\n.sello {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #a78bfa, #f472b6);\n  display: grid;\n  place-items: center;\n}\n\n.marca {\n  position: absolute;\n  top: 8px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #fff;\n}\n\n.agujero {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: #11131a;\n}",
    "js": "",
    "solution": {
      "css": ".disco {\n  width: 190px;\n  height: 190px;\n  border-radius: 50%;\n  background: repeating-radial-gradient(\n    circle,\n    #181825 0px,\n    #181825 5px,\n    #25253a 6px,\n    #181825 8px\n  );\n  border: 3px solid #3b3663;\n  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;\n}\n\n.disco:hover {\n  border-color: #a78bfa;\n  box-shadow: 0 0 42px rgba(167, 139, 250, 0.45);\n  transform: rotate(360deg);\n}\n\n.sello {\n  position: relative;\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #a78bfa, #f472b6);\n  display: grid;\n  place-items: center;\n}\n\n.marca {\n  position: absolute;\n  top: 8px;\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: #fff;\n}\n\n.agujero {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: #11131a;\n}"
    }
  },
  {
    "id": 14,
    "stage": 2,
    "title": "Velocidad inclinada",
    "hook": "¿Por qué los logos deportivos y de carreras siempre están inclinados? Porque skew grita velocidad.",
    "concept": [
      "<code>transform: skewX(-16deg)</code> inclina un rectángulo empujando su parte superior hacia un lado y la inferior hacia el otro, convirtiéndolo en un paralelogramo.",
      "También existe <code>skewY()</code> para inclinar en vertical y <code>skew(X, Y)</code> para ambos ejes."
    ],
    "analogy": "Es como empujar de costado una pila de cartas: las cartas siguen rectas, pero la pila entera se inclina hacia adelante.",
    "observe": [
      "Pasa el mouse sobre el cartel TURBO MODE: se ilumina, pero sigue demasiado cuadrado y quieto.",
      "Cuando lo inclines, parecerá que acaba de arrancar a toda velocidad."
    ],
    "mission": "En .etiqueta:hover inclina el cartel usando transform: skewX(-16deg); (o skew / skewY).",
    "steps": [
      "Encuentra .etiqueta:hover en el editor CSS.",
      "Agrega transform: skewX(-16deg); dentro de la regla.",
      "Pasa el mouse sobre la placa y siente el efecto cómic/deportivo."
    ],
    "checks": [
      {
        "in": "css",
        "re": ":hover\\s*\\{[^}]*transform\\s*:[^;]*skew(?:X|Y)?\\s*\\(",
        "hint": "En .etiqueta:hover agrega transform con skewX(), skewY() o skew()"
      }
    ],
    "challenges": [
      "Combina skewX(-16deg) con scale(1.08) en la misma línea de transform.",
      "Prueba skewY(8deg) para crear un letrero estilo cómic inclinado hacia arriba."
    ],
    "goldenRule": "Un skewX sutil (-10deg a -18deg) transmite velocidad y energía; si te pasas de 30deg el texto cuesta leerlo.",
    "libs": [],
    "html": "<div class=\"etiqueta\">⚡ TURBO MODE</div>",
    "css": ".etiqueta {\n  padding: 20px 44px;\n  border-radius: 14px;\n  font-size: 24px;\n  font-weight: 900;\n  letter-spacing: 2px;\n  color: #fff;\n  background: linear-gradient(135deg, #8b5cf6, #ec4899);\n  box-shadow: 0 14px 34px rgba(139, 92, 246, 0.4);\n  cursor: pointer;\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;\n}\n\n.etiqueta:hover {\n  box-shadow: 0 18px 44px rgba(236, 72, 153, 0.55);\n  /* 👇 Inclina el cartel aquí */\n}",
    "js": "",
    "solution": {
      "css": ".etiqueta {\n  padding: 20px 44px;\n  border-radius: 14px;\n  font-size: 24px;\n  font-weight: 900;\n  letter-spacing: 2px;\n  color: #fff;\n  background: linear-gradient(135deg, #8b5cf6, #ec4899);\n  box-shadow: 0 14px 34px rgba(139, 92, 246, 0.4);\n  cursor: pointer;\n  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;\n}\n\n.etiqueta:hover {\n  box-shadow: 0 18px 44px rgba(236, 72, 153, 0.55);\n  transform: skewX(-16deg);\n}"
    }
  },
  {
    "id": 15,
    "stage": 2,
    "title": "La bisagra secreta",
    "hook": "Esta puerta gira desde el centro como un molino loco. Mueve su bisagra al borde izquierdo.",
    "concept": [
      "Por defecto, todo gira y escala desde su <b>centro exacto</b> (<code>50% 50%</code>).",
      "<code>transform-origin</code> mueve ese punto de apoyo donde tú quieras: <code>left center</code>, <code>top right</code>, <code>bottom</code> o coordenadas como <code>0 50%</code>."
    ],
    "analogy": "Es poner la chincheta en una esquina de una hoja en vez de clavarla en el medio: al girarla se abre como una puerta.",
    "observe": [
      "Pasa el mouse sobre el marco oscuro: la puerta gira, pero rota sobre su propio centro y se sale del marco.",
      "Mira la pequeña bisagra brillante a la izquierda: ahí debería estar el eje de giro."
    ],
    "mission": "Agrega transform-origin: left center; (o left / 0 50%) dentro de .puerta para que abra desde su borde izquierdo.",
    "steps": [
      "Busca la regla .puerta en el CSS.",
      "Agrega transform-origin: left center; dentro de .puerta.",
      "Vuelve a pasar el mouse sobre el marco y mira cómo ahora gira sobre la bisagra."
    ],
    "checks": [
      {
        "in": "css",
        "re": "transform-origin\\s*:\\s*(?:left|0(?:px|%)?)",
        "hint": "Agrega transform-origin: left center; (o left) dentro de .puerta"
      }
    ],
    "challenges": [
      "Cambia left center por right center: ahora abre hacia el otro lado.",
      "Prueba bottom left y gira -25deg: parece una tarjeta cayendo por su esquina."
    ],
    "goldenRule": "Antes de rotar o escalar algo que \"nace\" de un borde (puertas, agujas de reloj, menús), fija su transform-origin.",
    "libs": [],
    "html": "<div class=\"marco\">\n  <div class=\"puerta\">\n    <span class=\"bisagra\"></span>\n    <span class=\"manija\"></span>\n  </div>\n</div>",
    "css": ".marco {\n  width: 150px;\n  height: 210px;\n  padding: 10px;\n  border-radius: 18px;\n  background: #0d1018;\n  border: 2px dashed #475569;\n  cursor: pointer;\n}\n\n.puerta {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  border-radius: 12px;\n  background: linear-gradient(155deg, #a78bfa, #6366f1);\n  box-shadow: 0 14px 30px rgba(99, 102, 241, 0.4);\n  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n  /* 👇 Coloca el punto de bisagra en el borde izquierdo */\n}\n\n.marco:hover .puerta {\n  transform: rotate(-42deg);\n}\n\n.bisagra {\n  position: absolute;\n  left: -4px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 8px;\n  height: 36px;\n  border-radius: 99px;\n  background: #facc15;\n}\n\n.manija {\n  position: absolute;\n  right: 16px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: #fef08a;\n  box-shadow: 0 0 12px rgba(254, 240, 138, 0.8);\n}",
    "js": "",
    "solution": {
      "css": ".marco {\n  width: 150px;\n  height: 210px;\n  padding: 10px;\n  border-radius: 18px;\n  background: #0d1018;\n  border: 2px dashed #475569;\n  cursor: pointer;\n}\n\n.puerta {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  border-radius: 12px;\n  background: linear-gradient(155deg, #a78bfa, #6366f1);\n  box-shadow: 0 14px 30px rgba(99, 102, 241, 0.4);\n  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);\n  transform-origin: left center;\n}\n\n.marco:hover .puerta {\n  transform: rotate(-42deg);\n}\n\n.bisagra {\n  position: absolute;\n  left: -4px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 8px;\n  height: 36px;\n  border-radius: 99px;\n  background: #facc15;\n}\n\n.manija {\n  position: absolute;\n  right: 16px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: #fef08a;\n  box-shadow: 0 0 12px rgba(254, 240, 138, 0.8);\n}"
    }
  },
  {
    "id": 16,
    "stage": 2,
    "title": "El orden sí altera el producto",
    "hook": "Mismo giro, misma distancia... ¿cómo pueden dos naves terminar en lugares completamente distintos?",
    "concept": [
      "En <code>transform</code> puedes encadenar funciones separadas por espacio, pero <b>el orden importa muchísimo</b>.",
      "<code>translateX(120px) rotate(45deg)</code> avanza recto y luego gira en su sitio. <code>rotate(45deg) translateX(120px)</code> gira primero y avanza en diagonal."
    ],
    "analogy": "No es lo mismo caminar 5 pasos al frente y voltear a la derecha, que voltear a la derecha primero y caminar 5 pasos.",
    "observe": [
      "Pasa el mouse sobre el radar: ambas naves (A y B) hacen exactamente el mismo recorrido horizontal.",
      "Observa qué pasará cuando la nave B gire ANTES de avanzar."
    ],
    "mission": "En .radar:hover .nave-b invierte el orden para escribir primero rotate(45deg) y después translateX(120px).",
    "steps": [
      "Localiza .radar:hover .nave-b al final del CSS.",
      "Cambia transform: translateX(120px) rotate(45deg); por transform: rotate(45deg) translateX(120px);.",
      "Pasa el mouse por el radar y mira cómo la nave B sale disparada en diagonal."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.nave-b[^{]*\\{[^}]*transform\\s*:\\s*rotate\\s*\\([^)]+\\)\\s+translate(?:X|Y)?\\s*\\(",
        "hint": "En .radar:hover .nave-b escribe primero rotate(...) y después translateX(...)"
      }
    ],
    "challenges": [
      "Cambia 45deg por -45deg en .nave-b: ahora sale volando hacia arriba.",
      "Agrega scale(1.3) al final de .nave-b para que además crezca al despegar."
    ],
    "goldenRule": "CSS aplica las funciones de transform en cadena: si quieres moverte en línea recta, pon translate antes de rotate.",
    "libs": [],
    "html": "<div class=\"radar\">\n  <div class=\"pista\">\n    <span class=\"etiq\">A · translate → rotate</span>\n    <div class=\"nave nave-a\">➤</div>\n  </div>\n  <div class=\"pista\">\n    <span class=\"etiq\">B · rotate → translate</span>\n    <div class=\"nave nave-b\">➤</div>\n  </div>\n</div>",
    "css": ".radar {\n  width: 440px;\n  height: 260px;\n  padding: 24px 28px;\n  border-radius: 22px;\n  background: #161926;\n  border: 1px solid #2e3450;\n  display: grid;\n  align-content: space-between;\n  cursor: pointer;\n}\n\n.pista {\n  position: relative;\n  height: 80px;\n}\n\n.etiq {\n  display: block;\n  font-size: 12px;\n  font-family: monospace;\n  color: #94a3b8;\n  margin-bottom: 10px;\n}\n\n.nave {\n  width: 46px;\n  height: 46px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  font-size: 20px;\n  color: #fff;\n  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.nave-a {\n  background: linear-gradient(135deg, #22d3ee, #3b82f6);\n}\n\n.nave-b {\n  background: linear-gradient(135deg, #a78bfa, #ec4899);\n}\n\n.radar:hover .nave-a {\n  transform: translateX(120px) rotate(45deg);\n}\n\n.radar:hover .nave-b {\n  transform: translateX(120px) rotate(45deg); /* 👈 Invierte el orden aquí */\n}",
    "js": "",
    "solution": {
      "css": ".radar {\n  width: 440px;\n  height: 260px;\n  padding: 24px 28px;\n  border-radius: 22px;\n  background: #161926;\n  border: 1px solid #2e3450;\n  display: grid;\n  align-content: space-between;\n  cursor: pointer;\n}\n\n.pista {\n  position: relative;\n  height: 80px;\n}\n\n.etiq {\n  display: block;\n  font-size: 12px;\n  font-family: monospace;\n  color: #94a3b8;\n  margin-bottom: 10px;\n}\n\n.nave {\n  width: 46px;\n  height: 46px;\n  border-radius: 12px;\n  display: grid;\n  place-items: center;\n  font-size: 20px;\n  color: #fff;\n  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.nave-a {\n  background: linear-gradient(135deg, #22d3ee, #3b82f6);\n}\n\n.nave-b {\n  background: linear-gradient(135deg, #a78bfa, #ec4899);\n}\n\n.radar:hover .nave-a {\n  transform: translateX(120px) rotate(45deg);\n}\n\n.radar:hover .nave-b {\n  transform: rotate(45deg) translateX(120px);\n}"
    }
  },
  {
    "id": 17,
    "stage": 2,
    "title": "La cámara 3D",
    "hook": "Este panel ya está girando en 3D... pero se ve aplastado como papel. Enciende la cámara con UNA línea.",
    "concept": [
      "<code>rotateX()</code> y <code>rotateY()</code> inclinan un elemento en el espacio 3D, pero sin <b>perspectiva</b> el navegador lo dibuja plano.",
      "<code>perspective: 700px;</code> en el contenedor padre define a qué distancia está tu ojo: números más chicos (<code>300px</code>) exageran el 3D; más grandes (<code>1200px</code>) lo hacen sutil."
    ],
    "analogy": "Es acercar o alejar una cámara fotográfica: muy cerca (250px) todo se deforma dramáticamente como un lente gran angular.",
    "observe": [
      "Pasa el mouse sobre el panel holográfico: se aplasta raro, sin sensación real de profundidad.",
      "Fíjate que .panel ya tiene rotateX(38deg) rotateY(-24deg) en hover; solo falta la cámara en .escena."
    ],
    "mission": "Agrega perspective: 700px; dentro de .escena para activar la profundidad 3D real.",
    "steps": [
      "Encuentra la regla .escena al principio del CSS.",
      "Agrega perspective: 700px; dentro de .escena.",
      "Pasa el mouse sobre el panel y mira cómo ahora sí se inclina hacia el fondo."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.escena\\s*\\{[^}]*perspective\\s*:\\s*\\d+px",
        "hint": "Agrega perspective (por ejemplo perspective: 700px;) dentro de .escena"
      }
    ],
    "challenges": [
      "Baja perspective a 250px: ¡efecto cine IMAX extremo!",
      "Súbelo a 1600px: el 3D se vuelve mucho más elegante y discreto."
    ],
    "goldenRule": "Sin perspective en el padre no hay 3D real; entre 600px y 1000px es el punto dulce para interfaces.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"panel\">\n    <span class=\"chip\">HOLO · 3D</span>\n    <h2>Profundidad</h2>\n    <p>Pasa el mouse para inclinar</p>\n  </div>\n</div>",
    "css": ".escena {\n  cursor: pointer;\n  /* 👇 Enciende la cámara 3D aquí */\n}\n\n.panel {\n  width: 270px;\n  height: 170px;\n  padding: 24px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #6d28d9, #a855f7 55%, #ec4899);\n  box-shadow: 0 22px 48px rgba(139, 92, 246, 0.45);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.escena:hover .panel {\n  transform: rotateX(38deg) rotateY(-24deg);\n}\n\n.chip {\n  align-self: flex-start;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 1.5px;\n  padding: 5px 10px;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.2);\n}\n\nh2 { margin: 0; font-size: 26px; }\np  { margin: 0; font-size: 13px; color: rgba(255, 255, 255, 0.8); }",
    "js": "",
    "solution": {
      "css": ".escena {\n  cursor: pointer;\n  perspective: 700px;\n}\n\n.panel {\n  width: 270px;\n  height: 170px;\n  padding: 24px;\n  border-radius: 24px;\n  background: linear-gradient(135deg, #6d28d9, #a855f7 55%, #ec4899);\n  box-shadow: 0 22px 48px rgba(139, 92, 246, 0.45);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.escena:hover .panel {\n  transform: rotateX(38deg) rotateY(-24deg);\n}\n\n.chip {\n  align-self: flex-start;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 1.5px;\n  padding: 5px 10px;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.2);\n}\n\nh2 { margin: 0; font-size: 26px; }\np  { margin: 0; font-size: 13px; color: rgba(255, 255, 255, 0.8); }"
    }
  },
  {
    "id": 18,
    "stage": 2,
    "title": "La moneda de dos caras",
    "hook": "Una tarjeta con secreto oculto en la espalda. Voltéala 180° en el aire sin que se transparente al revés.",
    "concept": [
      "Para voltear una tarjeta necesitas dos caras pegadas espalda con espalda: el <code>.reverso</code> empieza ya girado con <code>rotateY(180deg)</code>.",
      "<code>backface-visibility: hidden</code> esconde cualquier cara cuando te da la espalda, evitando ver texto invertido como en espejo."
    ],
    "analogy": "Son dos cartas pegadas por detrás: cuando giras la mano, la de adelante desaparece de tu vista y aparece la de atrás.",
    "observe": [
      "Ahora mismo ves el reverso atravesando el frente (¡y al revés!) porque falta backface-visibility: hidden.",
      "Además, al pasar el mouse todavía no gira 180deg en Y."
    ],
    "mission": "Agrega backface-visibility: hidden; en .cara y gira .flip-card con transform: rotateY(180deg); en .escena:hover .flip-card.",
    "steps": [
      "En .cara agrega backface-visibility: hidden;.",
      "En .escena:hover .flip-card agrega transform: rotateY(180deg);.",
      "Pasa el mouse sobre la carta para revelar el mensaje secreto."
    ],
    "checks": [
      {
        "in": "css",
        "re": "backface-visibility\\s*:\\s*hidden",
        "hint": "Agrega backface-visibility: hidden; dentro de .cara"
      },
      {
        "in": "css",
        "re": ":hover[^{]*\\{[^}]*rotateY\\s*\\(\\s*-?180deg\\s*\\)",
        "hint": "En .escena:hover .flip-card gira con transform: rotateY(180deg);"
      }
    ],
    "challenges": [
      "Cambia rotateY(180deg) por rotateX(180deg) tanto en .reverso como en :hover: ahora voltea hacia arriba como un calendario.",
      "Usa cubic-bezier(0.68, -0.4, 0.32, 1.4) en .flip-card para que el giro tenga rebote."
    ],
    "goldenRule": "Toda tarjeta volteable usa el trío mágico: perspective en la escena, preserve-3d en la tarjeta y backface-visibility: hidden en cada cara.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"flip-card\">\n    <div class=\"cara frente\">\n      <span class=\"emoji\">🃏</span>\n      <strong>CARTA MISTERIOSA</strong>\n      <small>Pasa el mouse</small>\n    </div>\n    <div class=\"cara reverso\">\n      <span class=\"emoji\">🏆</span>\n      <strong>¡NIVEL PRO!</strong>\n      <small>Dominas el flip 3D</small>\n    </div>\n  </div>\n</div>",
    "css": ".escena {\n  perspective: 900px;\n  cursor: pointer;\n}\n\n.flip-card {\n  position: relative;\n  width: 220px;\n  height: 280px;\n  transform-style: preserve-3d;\n  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.escena:hover .flip-card {\n  /* 👇 Gira la tarjeta media vuelta en el eje Y */\n}\n\n.cara {\n  position: absolute;\n  inset: 0;\n  border-radius: 24px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);\n  /* 👇 Esconde la cara trasera cuando dé la espalda */\n}\n\n.frente {\n  background: linear-gradient(155deg, #2e1065, #6d28d9);\n  border: 2px solid #a78bfa;\n}\n\n.reverso {\n  background: linear-gradient(155deg, #0f766e, #22d3ee);\n  color: #08121a;\n  transform: rotateY(180deg);\n}\n\n.emoji { font-size: 48px; }\nstrong { font-size: 17px; letter-spacing: 1px; }\nsmall  { opacity: 0.8; }",
    "js": "",
    "solution": {
      "css": ".escena {\n  perspective: 900px;\n  cursor: pointer;\n}\n\n.flip-card {\n  position: relative;\n  width: 220px;\n  height: 280px;\n  transform-style: preserve-3d;\n  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.escena:hover .flip-card {\n  transform: rotateY(180deg);\n}\n\n.cara {\n  position: absolute;\n  inset: 0;\n  border-radius: 24px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);\n  backface-visibility: hidden;\n}\n\n.frente {\n  background: linear-gradient(155deg, #2e1065, #6d28d9);\n  border: 2px solid #a78bfa;\n}\n\n.reverso {\n  background: linear-gradient(155deg, #0f766e, #22d3ee);\n  color: #08121a;\n  transform: rotateY(180deg);\n}\n\n.emoji { font-size: 48px; }\nstrong { font-size: 17px; letter-spacing: 1px; }\nsmall  { opacity: 0.8; }"
    }
  },
  {
    "id": 19,
    "stage": 2,
    "title": "El cubo imposible",
    "hook": "Seis cuadrados planos que al activar el espacio 3D se arman solos en un cubo holográfico real.",
    "concept": [
      "<code>translateZ(65px)</code> empuja un elemento hacia ti (fuera de la pantalla). Así colocas cada cara de un cubo a la mitad de su tamaño desde el centro.",
      "Sin <code>transform-style: preserve-3d</code> en el contenedor <code>.cubo</code>, el navegador aplasta todas las caras como una calcomanía."
    ],
    "analogy": "Es doblar una caja de cartón: translateZ separa las paredes del centro y preserve-3d evita que alguien la pise y la vuelva plana.",
    "observe": [
      "Ahora el cubo se ve aplastado y raro porque .cubo aún no preserva el 3D de sus caras.",
      "Además, la cara .frente todavía está hundida en el centro: le falta avanzar 65px hacia ti."
    ],
    "mission": "Agrega transform-style: preserve-3d; en .cubo y empuja .frente hacia ti con transform: translateZ(65px);.",
    "steps": [
      "En .cubo agrega transform-style: preserve-3d;.",
      "En .frente agrega transform: translateZ(65px);.",
      "Pasa el mouse sobre la escena para girar tu cubo 3D en el aire."
    ],
    "checks": [
      {
        "in": "css",
        "re": "transform-style\\s*:\\s*preserve-3d",
        "hint": "Agrega transform-style: preserve-3d; dentro de .cubo"
      },
      {
        "in": "css",
        "re": "\\.frente\\s*\\{[^}]*translateZ\\s*\\(\\s*[1-9]\\d*px\\s*\\)",
        "hint": "En .frente agrega transform: translateZ(65px);"
      }
    ],
    "challenges": [
      "Sube translateZ(65px) a 95px en todas las caras: ¡el cubo explota y las 6 caras flotan separadas!",
      "En .escena:hover .cubo cambia el ángulo a rotateX(340deg) rotateY(380deg) para una voltereta completa."
    ],
    "goldenRule": "Siempre que un objeto 3D tenga hijos posicionados en profundidad (translateZ), su padre directo necesita transform-style: preserve-3d.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"cubo\">\n    <div class=\"cara frente\">1</div>\n    <div class=\"cara atras\">2</div>\n    <div class=\"cara derecha\">3</div>\n    <div class=\"cara izquierda\">4</div>\n    <div class=\"cara arriba\">5</div>\n    <div class=\"cara abajo\">6</div>\n  </div>\n</div>",
    "css": ".escena {\n  perspective: 800px;\n  padding: 50px;\n  cursor: pointer;\n}\n\n.cubo {\n  position: relative;\n  width: 130px;\n  height: 130px;\n  transform: rotateX(-22deg) rotateY(-30deg);\n  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);\n  /* 👇 1. Activa el espacio 3D para las caras hijas */\n}\n\n.escena:hover .cubo {\n  transform: rotateX(200deg) rotateY(220deg);\n}\n\n.cara {\n  position: absolute;\n  inset: 0;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  font-size: 36px;\n  font-weight: 800;\n  color: #fff;\n  background: rgba(139, 92, 246, 0.32);\n  border: 2px solid #c4b5fd;\n  box-shadow: inset 0 0 24px rgba(167, 139, 250, 0.35);\n}\n\n.frente    { /* 👇 2. Empuja esta cara 65px hacia ti */ }\n.atras     { transform: rotateY(180deg) translateZ(65px); }\n.derecha   { transform: rotateY(90deg)  translateZ(65px); }\n.izquierda { transform: rotateY(-90deg) translateZ(65px); }\n.arriba    { transform: rotateX(90deg)  translateZ(65px); }\n.abajo     { transform: rotateX(-90deg) translateZ(65px); }",
    "js": "",
    "solution": {
      "css": ".escena {\n  perspective: 800px;\n  padding: 50px;\n  cursor: pointer;\n}\n\n.cubo {\n  position: relative;\n  width: 130px;\n  height: 130px;\n  transform: rotateX(-22deg) rotateY(-30deg);\n  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);\n  transform-style: preserve-3d;\n}\n\n.escena:hover .cubo {\n  transform: rotateX(200deg) rotateY(220deg);\n}\n\n.cara {\n  position: absolute;\n  inset: 0;\n  border-radius: 14px;\n  display: grid;\n  place-items: center;\n  font-size: 36px;\n  font-weight: 800;\n  color: #fff;\n  background: rgba(139, 92, 246, 0.32);\n  border: 2px solid #c4b5fd;\n  box-shadow: inset 0 0 24px rgba(167, 139, 250, 0.35);\n}\n\n.frente    { transform: translateZ(65px); }\n.atras     { transform: rotateY(180deg) translateZ(65px); }\n.derecha   { transform: rotateY(90deg)  translateZ(65px); }\n.izquierda { transform: rotateY(-90deg) translateZ(65px); }\n.arriba    { transform: rotateX(90deg)  translateZ(65px); }\n.abajo     { transform: rotateX(-90deg) translateZ(65px); }"
    }
  }
]);
