LAB.addLevels([
  {
    "id": 51,
    "stage": 6,
    "title": "Linterna mágica: mousemove + --x/--y",
    "hook": "¿Puedes iluminar un cuarto oscuro solo moviendo el mouse?",
    "concept": [
      "Cada vez que mueves el cursor, el evento <code>mousemove</code> te entrega sus coordenadas exactas: <code>e.clientX</code> y <code>e.clientY</code>.",
      "Si pasas esos dos números a las variables CSS <code>--x</code> y <code>--y</code>, un <code>radial-gradient</code> en CSS perseguirá tu cursor como una linterna real."
    ],
    "analogy": "Es una linterna apuntando a la pared: tu mano es el mouse y el círculo de luz son las variables --x y --y.",
    "observe": [
      "Mira la escena oscura: hay un foco naranja quieto en el centro.",
      "Mueve el mouse alrededor: la luz todavía no te sigue porque falta escuchar <code>mousemove</code>."
    ],
    "mission": "Escucha <code>mousemove</code> en <code>window</code> y actualiza <code>--x</code> y <code>--y</code> en <code>luz</code> usando <code>style.setProperty</code>.",
    "steps": [
      "Agrega <code>window.addEventListener('mousemove', (e) => { ... })</code>.",
      "Dentro, escribe <code>luz.style.setProperty('--x', e.clientX + 'px')</code>.",
      "Haz lo mismo con <code>--y</code> usando <code>e.clientY + 'px'</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"`]mousemove['\"`]",
        "hint": "Escucha el movimiento del mouse con addEventListener(\"mousemove\", ...)"
      },
      {
        "in": "js",
        "re": "setProperty\\s*\\(\\s*['\"`]--x['\"`]",
        "hint": "Actualiza la variable --x con style.setProperty(\"--x\", ...)"
      },
      {
        "in": "js",
        "re": "setProperty\\s*\\(\\s*['\"`]--y['\"`]",
        "hint": "Actualiza la variable --y con style.setProperty(\"--y\", ...)"
      }
    ],
    "challenges": [
      "Cambia el radio del foco en CSS de <code>170px</code> a <code>260px</code> para una linterna gigante.",
      "Cambia el color del foco a cian (<code>rgba(34, 211, 238, 0.35)</code>).",
      "Al hacer clic, aumenta el brillo durante 200ms como un flash de cámara."
    ],
    "goldenRule": "mousemove + variables CSS (--x, --y) es la forma más rápida de reaccionar al cursor.",
    "libs": [],
    "html": "<div class=\"cuarto\">\n  <div class=\"texto\">\n    <span>ETAPA 6 · FÍSICA REAL</span>\n    <h2>MUEVE LA LUZ</h2>\n    <p>Descubre lo que brilla en la oscuridad</p>\n  </div>\n  <div class=\"luz\"></div>\n</div>",
    "css": "body {\n  overflow: hidden;\n}\n.cuarto {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background:\n    radial-gradient(#262d42 1px, transparent 1px) 0 0 / 24px 24px,\n    #0b0e17;\n}\n.texto {\n  text-align: center;\n  user-select: none;\n}\n.texto span {\n  font-size: 12px;\n  letter-spacing: 0.2em;\n  color: #fb923c;\n  font-weight: 800;\n}\n.texto h2 {\n  margin: 8px 0;\n  font-size: 44px;\n  letter-spacing: 0.04em;\n  color: #f8fafc;\n}\n.texto p {\n  margin: 0;\n  color: #64748b;\n}\n.luz {\n  position: fixed;\n  inset: 0;\n  pointer-events: none;\n  background: radial-gradient(\n    circle 170px at var(--x, 50%) var(--y, 50%),\n    rgba(251, 146, 60, 0.32),\n    rgba(11, 14, 23, 0.88) 72%\n  );\n}",
    "js": "const luz = document.querySelector('.luz');\n\n// Escucha 'mousemove' en window y actualiza --x y --y en luz\n",
    "solution": {
      "js": "const luz = document.querySelector('.luz');\n\nwindow.addEventListener('mousemove', (e) => {\n  luz.style.setProperty('--x', e.clientX + 'px');\n  luz.style.setProperty('--y', e.clientY + 'px');\n});"
    }
  },
  {
    "id": 52,
    "stage": 6,
    "title": "El motor de 60 fps: requestAnimationFrame",
    "hook": "¿Cómo logran los videojuegos mover todo 60 veces por segundo sin trabarse?",
    "concept": [
      "<code>requestAnimationFrame(loop)</code> le pide al navegador: \"antes de dibujar el próximo cuadro en pantalla, vuelve a ejecutar mi función <code>loop</code>\".",
      "Así creas un <b>bucle infinito sincronizado con tu monitor</b> (normalmente 60 cuadros por segundo), perfecto para física real."
    ],
    "analogy": "Es un cuaderno de dibujos animados (flipbook): cada frame pasa una hoja y el dibujo se mueve un poquito.",
    "observe": [
      "Mira la esquina superior: dice <code>Frame: 1</code> porque <code>loop()</code> solo corrió una vez.",
      "El orbe está congelado esperando que enciendas el motor."
    ],
    "mission": "Agrega <code>requestAnimationFrame(loop)</code> al final de la función <code>loop</code> para que el orbe se mueva en onda a 60 fps.",
    "steps": [
      "Ubica el final de <code>function loop() { ... }</code> en el JS.",
      "Escribe <code>requestAnimationFrame(loop);</code> justo antes de la llave de cierre.",
      "Mira cómo despega el contador de frames y el orbe cobra vida."
    ],
    "checks": [
      {
        "in": "js",
        "re": "requestAnimationFrame\\s*\\(\\s*loop\\s*\\)",
        "hint": "Llama a requestAnimationFrame(loop) dentro de la función loop"
      }
    ],
    "challenges": [
      "Cambia <code>t += 0.05</code> por <code>t += 0.14</code> para acelerar el tiempo.",
      "Cambia el radio <code>130</code> en <code>Math.cos(t) * 130</code> para dibujar una órbita más ancha.",
      "Agrega un botón \"Pausa\" que detenga o reanude el bucle con una variable <code>corriendo</code>."
    ],
    "goldenRule": "Toda animación de física en JS vive dentro de un bucle con requestAnimationFrame.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"hud\">Frame: <b class=\"fps\">0</b></div>\n  <div class=\"orbe\">🔥</div>\n</div>",
    "css": ".escena {\n  width: 460px;\n  height: 300px;\n  border-radius: 22px;\n  background: radial-gradient(circle, #1e2436, #0b0e17 75%);\n  border: 1px solid #2a3148;\n  position: relative;\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n}\n.hud {\n  position: absolute;\n  top: 14px;\n  left: 16px;\n  font-size: 13px;\n  color: #94a3b8;\n  font-family: monospace;\n}\n.hud b {\n  color: #fb923c;\n}\n.orbe {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: linear-gradient(135deg, #fb923c, #ef4444);\n  box-shadow: 0 0 36px rgba(251, 146, 60, 0.7);\n  display: grid;\n  place-items: center;\n  font-size: 30px;\n}",
    "js": "const orbe = document.querySelector('.orbe');\nconst fps = document.querySelector('.fps');\n\nlet t = 0;\nlet frames = 0;\n\nfunction loop() {\n  frames++;\n  t += 0.05;\n  const x = Math.cos(t) * 140;\n  const y = Math.sin(t * 2) * 70;\n  orbe.style.transform = `translate(${x}px, ${y}px) rotate(${t * 90}deg)`;\n  fps.textContent = frames;\n\n  // Enciende aquí el bucle de 60 cuadros por segundo\n}\n\nloop();",
    "solution": {
      "js": "const orbe = document.querySelector('.orbe');\nconst fps = document.querySelector('.fps');\n\nlet t = 0;\nlet frames = 0;\n\nfunction loop() {\n  frames++;\n  t += 0.05;\n  const x = Math.cos(t) * 140;\n  const y = Math.sin(t * 2) * 70;\n  orbe.style.transform = `translate(${x}px, ${y}px) rotate(${t * 90}deg)`;\n  fps.textContent = frames;\n\n  requestAnimationFrame(loop);\n}\n\nloop();"
    }
  }
]);
