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
  }
]);
