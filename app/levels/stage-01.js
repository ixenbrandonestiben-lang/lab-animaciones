LAB.addLevels([
  {
    "id": 1,
    "stage": 1,
    "title": "La caja que respira",
    "hook": "¿Por qué este cuadrado se teletransporta en vez de moverse? Arréglalo con UNA sola línea.",
    "concept": [
      "Una <b>transición</b> es el viaje entre un estado A y un estado B cuando pasa algo (como pasar el mouse).",
      "Sin <code>transition</code>, el navegador salta de golpe. Con <code>transition</code>, rellena todos los pasos intermedios por ti."
    ],
    "analogy": "Es como pasar de un interruptor de luz (clac: apagado/encendido) a un regulador que sube el brillo poco a poco.",
    "observe": [
      "Pasa el mouse por encima de la caja cyan: crece y gira, pero de golpe.",
      "Quita el mouse: regresa con el mismo salto brusco."
    ],
    "mission": "Agrega la propiedad transition: 0.4s; dentro de .caja para que el movimiento sea suave.",
    "steps": [
      "Busca la regla .caja en el editor de CSS.",
      "Agrega una línea nueva con transition: 0.4s; antes de cerrar la llave }.",
      "Vuelve a pasar el mouse sobre la caja y siente la diferencia."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.caja\\s*\\{[^}]*transition\\s*:\\s*[^;]*(?:\\d|\\.)\\s*m?s",
        "hint": "Agrega transition con un tiempo (por ejemplo transition: 0.4s;) dentro de .caja"
      }
    ],
    "challenges": [
      "Cambia 0.4s por 2s: ahora la caja parece moverse debajo del agua.",
      "Pon 0.08s: se vuelve hiperactiva y nerviosa.",
      "En .caja:hover sube scale(1.25) a scale(1.5) y gira 45deg."
    ],
    "goldenRule": "Siempre pon transition en el estado normal (.caja), nunca solo en :hover, para que también regrese suave.",
    "libs": [],
    "html": "<div class=\"caja\"><span>Tócame</span></div>",
    "css": ".caja {\n  width: 150px;\n  height: 150px;\n  border-radius: 26px;\n  display: grid;\n  place-items: center;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  color: #08121a;\n  background: linear-gradient(135deg, #22d3ee, #38bdf8);\n  box-shadow: 0 12px 35px rgba(34, 211, 238, 0.35);\n  cursor: pointer;\n  /* 👇 Escribe tu transición aquí */\n}\n\n.caja:hover {\n  transform: scale(1.22) rotate(12deg);\n  border-radius: 44px;\n  background: linear-gradient(135deg, #67e8f9, #818cf8);\n  box-shadow: 0 20px 50px rgba(129, 140, 248, 0.5);\n}",
    "js": "",
    "solution": {
      "css": ".caja {\n  width: 150px;\n  height: 150px;\n  border-radius: 26px;\n  display: grid;\n  place-items: center;\n  font-weight: 700;\n  letter-spacing: 0.5px;\n  color: #08121a;\n  background: linear-gradient(135deg, #22d3ee, #38bdf8);\n  box-shadow: 0 12px 35px rgba(34, 211, 238, 0.35);\n  cursor: pointer;\n  transition: 0.4s;\n}\n\n.caja:hover {\n  transform: scale(1.22) rotate(12deg);\n  border-radius: 44px;\n  background: linear-gradient(135deg, #67e8f9, #818cf8);\n  box-shadow: 0 20px 50px rgba(129, 140, 248, 0.5);\n}"
    }
  },
  {
    "id": 2,
    "stage": 1,
    "title": "El tiempo es emoción",
    "hook": "Dos esferas idénticas, el mismo recorrido... ¿puede el tiempo cambiar cómo se sienten?",
    "concept": [
      "En animación, la <b>duración</b> decide la emoción: un cambio de <code>0.12s</code> se siente eléctrico y urgente; uno de <code>2s</code> se siente calmado o pesado.",
      "Puedes escribir el tiempo en segundos (<code>1.5s</code>) o milisegundos (<code>1500ms</code>)."
    ],
    "analogy": "Cerrar una puerta en 0.1s es un portazo furioso; cerrarla en 2s es entrar de puntitas para no despertar a nadie.",
    "observe": [
      "Pasa el mouse por la pista oscura para mover las dos esferas al mismo tiempo.",
      "Ahora mismo ambas cruzan a la misma velocidad nerviosa (0.12s)."
    ],
    "mission": "Cambia la duración de .perezosa a 2s (o cualquier valor de 1s en adelante) para sentir el contraste contra la esfera nerviosa.",
    "steps": [
      "Ubica la regla .perezosa en el CSS.",
      "Cambia transition: 0.12s; por transition: 2s;.",
      "Pasa el mouse por la pista y compara la energía de cada esfera."
    ],
    "checks": [
      {
        "in": "css",
        "re": "\\.perezosa\\s*\\{[^}]*transition\\s*:\\s*[^;]*(?<![0-9.])(?:[1-9]\\d*(?:\\.\\d+)?s|[1-9]\\d{3,}ms)",
        "hint": "En .perezosa cambia la duración de transition a 1s o más (por ejemplo 2s)"
      }
    ],
    "challenges": [
      "Prueba 5s en .perezosa y quita el mouse a mitad de camino: ¡mira cómo da la vuelta sin saltar!",
      "Pon 0.05s en .nerviosa: casi parece un parpadeo."
    ],
    "goldenRule": "Botones y micro-interacciones viven entre 0.15s y 0.35s; movimientos grandes y dramáticos piden más tiempo.",
    "libs": [],
    "html": "<div class=\"pista\">\n  <div class=\"carril\">\n    <span class=\"label\">⚡ Nerviosa (0.12s)</span>\n    <div class=\"bola nerviosa\"></div>\n  </div>\n  <div class=\"carril\">\n    <span class=\"label\">🌙 Perezosa</span>\n    <div class=\"bola perezosa\"></div>\n  </div>\n  <p class=\"tip\">Pasa el mouse por aquí</p>\n</div>",
    "css": ".pista {\n  width: 440px;\n  padding: 26px;\n  border-radius: 22px;\n  background: #181c28;\n  border: 1px solid #2b3248;\n  display: grid;\n  gap: 20px;\n  cursor: pointer;\n}\n\n.carril {\n  display: grid;\n  gap: 8px;\n}\n\n.label {\n  font-size: 13px;\n  color: #94a3b8;\n  font-weight: 600;\n}\n\n.bola {\n  width: 46px;\n  height: 46px;\n  border-radius: 50%;\n}\n\n.nerviosa {\n  background: linear-gradient(135deg, #facc15, #f97316);\n  box-shadow: 0 0 24px rgba(250, 204, 21, 0.45);\n  transition: 0.12s;\n}\n\n.perezosa {\n  background: linear-gradient(135deg, #38bdf8, #a78bfa);\n  box-shadow: 0 0 24px rgba(167, 139, 250, 0.45);\n  transition: 0.12s; /* 👈 Hazla lenta aquí */\n}\n\n.pista:hover .bola {\n  transform: translateX(330px) scale(1.1);\n}\n\n.tip {\n  margin: 4px 0 0;\n  text-align: center;\n  font-size: 12px;\n  color: #64748b;\n}",
    "js": "",
    "solution": {
      "css": ".pista {\n  width: 440px;\n  padding: 26px;\n  border-radius: 22px;\n  background: #181c28;\n  border: 1px solid #2b3248;\n  display: grid;\n  gap: 20px;\n  cursor: pointer;\n}\n\n.carril {\n  display: grid;\n  gap: 8px;\n}\n\n.label {\n  font-size: 13px;\n  color: #94a3b8;\n  font-weight: 600;\n}\n\n.bola {\n  width: 46px;\n  height: 46px;\n  border-radius: 50%;\n}\n\n.nerviosa {\n  background: linear-gradient(135deg, #facc15, #f97316);\n  box-shadow: 0 0 24px rgba(250, 204, 21, 0.45);\n  transition: 0.12s;\n}\n\n.perezosa {\n  background: linear-gradient(135deg, #38bdf8, #a78bfa);\n  box-shadow: 0 0 24px rgba(167, 139, 250, 0.45);\n  transition: 2s;\n}\n\n.pista:hover .bola {\n  transform: translateX(330px) scale(1.1);\n}\n\n.tip {\n  margin: 4px 0 0;\n  text-align: center;\n  font-size: 12px;\n  color: #64748b;\n}"
    }
  }
]);
