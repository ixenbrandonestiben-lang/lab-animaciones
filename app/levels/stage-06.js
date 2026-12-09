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
  },
  {
    "id": 53,
    "stage": 6,
    "title": "Velocidad y rebote en paredes",
    "hook": "¡Se escapó la pelota! ¿Cómo la encierras para que rebote como el logo de DVD?",
    "concept": [
      "Mover algo con velocidad es sumar <code>x += vx</code> y <code>y += vy</code> en cada frame.",
      "Rebotar es aún más simple: cuando toca una pared, inviertes el signo de la velocidad con <code>vx *= -1</code> (horizontal) o <code>vy *= -1</code> (vertical)."
    ],
    "analogy": "Multiplicar por -1 es dar media vuelta perfecta: si ibas a +4 hacia la derecha, ahora vas a -4 hacia la izquierda.",
    "observe": [
      "Mira la pelota naranja en la cancha: avanza en línea recta y atraviesa la pared.",
      "Pulsa \"↺ Reiniciar\" si se fue lejos para volver a verla salir."
    ],
    "mission": "Agrega las condiciones de rebote en <code>loop()</code> para invertir <code>vx *= -1</code> al tocar los bordes laterales y <code>vy *= -1</code> al tocar arriba o abajo.",
    "steps": [
      "En <code>loop()</code>, revisa si <code>x <= 0 || x >= ancho - size</code> y haz <code>vx *= -1</code>.",
      "Revisa si <code>y <= 0 || y >= alto - size</code> y haz <code>vy *= -1</code>.",
      "Observa cómo queda atrapada rebotando sin parar."
    ],
    "checks": [
      {
        "in": "js",
        "re": "vx\\s*(\\*=\\s*-1|=\\s*-\\s*vx)",
        "hint": "Invierte la velocidad horizontal con vx *= -1 (o vx = -vx) al chocar con los lados"
      },
      {
        "in": "js",
        "re": "vy\\s*(\\*=\\s*-1|=\\s*-\\s*vy)",
        "hint": "Invierte la velocidad vertical con vy *= -1 (o vy = -vy) al chocar arriba o abajo"
      }
    ],
    "challenges": [
      "Haz que cada vez que rebote cambie el color de la pelota con <code>hsl(...)</code>.",
      "Sube la velocidad inicial a <code>vx = 7, vy = 6</code> para modo turbo.",
      "Aumenta un contador de choques en pantalla cada vez que toca una pared."
    ],
    "goldenRule": "Posición += velocidad para mover; velocidad *= -1 para rebotar.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <div class=\"cancha\">\n    <div class=\"pelota\"></div>\n  </div>\n  <button class=\"btn\">↺ Reiniciar</button>\n</div>",
    "css": ".escena {\n  display: grid;\n  place-items: center;\n  gap: 14px;\n}\n.cancha {\n  width: 440px;\n  height: 290px;\n  border-radius: 18px;\n  background: #0b0e17;\n  border: 2px solid #fb923c;\n  position: relative;\n  overflow: hidden;\n  box-shadow: 0 0 30px rgba(251, 146, 60, 0.15);\n}\n.pelota {\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 32% 32%, #fde047, #fb923c 55%, #ea580c);\n  box-shadow: 0 0 24px rgba(251, 146, 60, 0.85);\n  position: absolute;\n  top: 0;\n  left: 0;\n}\n.btn {\n  padding: 9px 18px;\n  border: 0;\n  border-radius: 999px;\n  background: #232a3e;\n  color: #e8e8f0;\n  font-weight: 700;\n  cursor: pointer;\n}",
    "js": "const pelota = document.querySelector('.pelota');\nconst btn = document.querySelector('.btn');\n\nconst ancho = 440, alto = 290, size = 38;\nlet x = 60, y = 60;\nlet vx = 3.8, vy = 2.9;\n\nbtn.addEventListener('click', () => { x = 60; y = 60; });\n\nfunction loop() {\n  x += vx;\n  y += vy;\n\n  // Invierte la velocidad horizontal si toca los lados\n  // Invierte la velocidad vertical si toca techo o suelo\n\n  pelota.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();",
    "solution": {
      "js": "const pelota = document.querySelector('.pelota');\nconst btn = document.querySelector('.btn');\n\nconst ancho = 440, alto = 290, size = 38;\nlet x = 60, y = 60;\nlet vx = 3.8, vy = 2.9;\n\nbtn.addEventListener('click', () => { x = 60; y = 60; });\n\nfunction loop() {\n  x += vx;\n  y += vy;\n\n  if (x <= 0 || x >= ancho - size) {\n    vx *= -1;\n    x = Math.max(0, Math.min(ancho - size, x));\n  }\n  if (y <= 0 || y >= alto - size) {\n    vy *= -1;\n    y = Math.max(0, Math.min(alto - size, y));\n  }\n\n  pelota.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();"
    }
  },
  {
    "id": 54,
    "stage": 6,
    "title": "Gravedad y pérdida de energía",
    "hook": "¿Por qué una pelota real bota cada vez más bajito hasta quedarse quieta?",
    "concept": [
      "La <b>gravedad</b> es solo una constante que se suma a la velocidad vertical en cada frame: <code>vy += gravedad</code>. Por eso cae cada vez más rápido.",
      "Cuando choca con el suelo, rebota pero pierde energía multiplicando por <code>-rebote</code> (por ejemplo <code>-0.78</code>), así cada bote es más bajo."
    ],
    "analogy": "La gravedad empuja hacia abajo sin descansar; el suelo se queda con un 22% de la energía en cada golpe.",
    "observe": [
      "Haz clic en cualquier parte de la cancha para soltar la pelota.",
      "Por ahora cae a velocidad constante sin acelerar y se queda pegada al suelo sin rebotar."
    ],
    "mission": "En <code>loop()</code>, suma la gravedad con <code>vy += gravedad</code> y, al tocar el suelo, rebota perdiendo energía con <code>vy *= -rebote</code>.",
    "steps": [
      "Antes de <code>y += vy</code>, escribe <code>vy += gravedad;</code>.",
      "Dentro del <code>if (y >= suelo)</code>, reemplaza <code>vy = 0;</code> por <code>vy *= -rebote;</code>.",
      "Haz clic en lo alto de la cancha y mira cómo bota con peso real."
    ],
    "checks": [
      {
        "in": "js",
        "re": "vy\\s*\\+=\\s*gravedad|vy\\s*=\\s*vy\\s*\\+\\s*gravedad",
        "hint": "Acelera la caída sumando la gravedad en cada frame: vy += gravedad"
      },
      {
        "in": "js",
        "re": "vy\\s*\\*=\\s*-\\s*rebote|vy\\s*=\\s*-\\s*vy\\s*\\*\\s*rebote",
        "hint": "Al tocar el suelo, invierte vy perdiendo energía: vy *= -rebote"
      }
    ],
    "challenges": [
      "Prueba <code>gravedad = 0.12</code> (gravedad de la Luna 🌙) y luego <code>1.4</code> (Júpiter).",
      "Pon <code>rebote = 0.95</code> para una súper pelota de goma.",
      "Aplasta la pelota ligeramente (<code>scale(1.25, 0.78)</code>) justo en el instante del choque."
    ],
    "goldenRule": "Gravedad es sumar a la velocidad; perder energía es multiplicar el rebote por menos de 1.",
    "libs": [],
    "html": "<div class=\"cancha\">\n  <div class=\"hint\">Haz clic en cualquier punto para soltarla 🏀</div>\n  <div class=\"pelota\"></div>\n  <div class=\"suelo\"></div>\n</div>",
    "css": ".cancha {\n  width: 440px;\n  height: 330px;\n  border-radius: 20px;\n  background: linear-gradient(180deg, #0f172a, #0b0e17);\n  border: 1px solid #2a3148;\n  position: relative;\n  overflow: hidden;\n  cursor: pointer;\n}\n.hint {\n  position: absolute;\n  top: 12px;\n  width: 100%;\n  text-align: center;\n  font-size: 12px;\n  color: #94a3b8;\n  pointer-events: none;\n}\n.pelota {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #fed7aa, #fb923c 55%, #c2410c);\n  box-shadow: 0 0 26px rgba(251, 146, 60, 0.6);\n  position: absolute;\n  top: 0;\n  left: 0;\n}\n.suelo {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  height: 8px;\n  background: linear-gradient(90deg, transparent, #fb923c, transparent);\n}",
    "js": "const cancha = document.querySelector('.cancha');\nconst pelota = document.querySelector('.pelota');\n\nconst suelo = 330 - 44 - 8;\nconst gravedad = 0.55;\nconst rebote = 0.78;\n\nlet x = 198, y = 40;\nlet vy = 2;\n\ncancha.addEventListener('click', (e) => {\n  const r = cancha.getBoundingClientRect();\n  x = Math.max(0, Math.min(396, e.clientX - r.left - 22));\n  y = Math.max(0, Math.min(suelo, e.clientY - r.top - 22));\n  vy = 0;\n});\n\nfunction loop() {\n  // Suma aquí la gravedad a la velocidad vertical\n  y += vy;\n\n  if (y >= suelo) {\n    y = suelo;\n    // Cambia esto para rebotar perdiendo energía con rebote\n    vy = 0;\n  }\n\n  pelota.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();",
    "solution": {
      "js": "const cancha = document.querySelector('.cancha');\nconst pelota = document.querySelector('.pelota');\n\nconst suelo = 330 - 44 - 8;\nconst gravedad = 0.55;\nconst rebote = 0.78;\n\nlet x = 198, y = 40;\nlet vy = 0;\n\ncancha.addEventListener('click', (e) => {\n  const r = cancha.getBoundingClientRect();\n  x = Math.max(0, Math.min(396, e.clientX - r.left - 22));\n  y = Math.max(0, Math.min(suelo, e.clientY - r.top - 22));\n  vy = 0;\n});\n\nfunction loop() {\n  vy += gravedad;\n  y += vy;\n\n  if (y >= suelo) {\n    y = suelo;\n    vy *= -rebote;\n    if (Math.abs(vy) < 0.8) vy = 0;\n  }\n\n  pelota.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();"
    }
  },
  {
    "id": 55,
    "stage": 6,
    "title": "La fórmula mágica: lerp (suavizado)",
    "hook": "¿Cuál es la fórmula de UNA línea que usan todas las webs premiadas para que el cursor se sienta de lujo?",
    "concept": [
      "<b>Lerp</b> (interpolación lineal) significa: \"en cada frame, acércate un 10% a tu objetivo\".",
      "La fórmula es: <code>x += (mouseX - x) * 0.1</code>. Como cada paso es una fracción de lo que falta, arranca rápido y frena como mantequilla."
    ],
    "analogy": "Si siempre caminas la mitad de la distancia que te falta hacia una puerta, al principio avanzas rápido y al llegar frenas súper suave.",
    "observe": [
      "Mueve el mouse por la pantalla: el punto naranja y el aro grande se mueven pegados, rígidos y sin gracia.",
      "Mira en JS las líneas <code>x = mouseX</code> y <code>y = mouseY</code>: eso es teletransportación directa."
    ],
    "mission": "Cambia <code>x = mouseX</code> y <code>y = mouseY</code> por la fórmula <b>lerp</b>: <code>x += (mouseX - x) * 0.1</code> y <code>y += (mouseY - y) * 0.1</code>.",
    "steps": [
      "En <code>loop()</code>, reemplaza <code>x = mouseX;</code> por <code>x += (mouseX - x) * 0.1;</code>.",
      "Reemplaza <code>y = mouseY;</code> por <code>y += (mouseY - y) * 0.1;</code>.",
      "Mueve el mouse en círculos rápidos y siente cómo te persigue el aro."
    ],
    "checks": [
      {
        "in": "js",
        "re": "\\(\\s*mouseX\\s*-\\s*x\\s*\\)\\s*\\*",
        "hint": "Usa la fórmula lerp para X: x += (mouseX - x) * 0.1"
      },
      {
        "in": "js",
        "re": "\\(\\s*mouseY\\s*-\\s*y\\s*\\)\\s*\\*",
        "hint": "Usa la fórmula lerp para Y: y += (mouseY - y) * 0.1"
      }
    ],
    "challenges": [
      "Cambia <code>0.1</code> por <code>0.03</code> (súper perezoso) y luego por <code>0.3</code> (muy nervioso).",
      "Agrega un segundo aro con factor <code>0.05</code> para crear una cola de cometa.",
      "Haz que el aro crezca al hacer clic (<code>mousedown</code> / <code>mouseup</code>)."
    ],
    "goldenRule": "actual += (objetivo - actual) * 0.1 convierte cualquier movimiento brusco en seda.",
    "libs": [],
    "html": "<div class=\"escena\">\n  <p>Mueve el mouse por toda la pantalla ✨</p>\n  <div class=\"punto\"></div>\n  <div class=\"aro\"></div>\n</div>",
    "css": "body {\n  overflow: hidden;\n  cursor: none;\n}\n.escena {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background: radial-gradient(circle, #181e2e, #0b0e17 75%);\n}\n.escena p {\n  color: #64748b;\n  font-weight: 600;\n  user-select: none;\n}\n.punto, .aro {\n  position: fixed;\n  top: 0;\n  left: 0;\n  border-radius: 50%;\n  pointer-events: none;\n}\n.punto {\n  width: 10px;\n  height: 10px;\n  margin: -5px 0 0 -5px;\n  background: #fb923c;\n  box-shadow: 0 0 12px #fb923c;\n}\n.aro {\n  width: 48px;\n  height: 48px;\n  margin: -24px 0 0 -24px;\n  border: 2.5px solid #fb923c;\n  box-shadow: 0 0 24px rgba(251, 146, 60, 0.45);\n}",
    "js": "const punto = document.querySelector('.punto');\nconst aro = document.querySelector('.aro');\n\nlet mouseX = window.innerWidth / 2;\nlet mouseY = window.innerHeight / 2;\nlet x = mouseX, y = mouseY;\n\nwindow.addEventListener('mousemove', (e) => {\n  mouseX = e.clientX;\n  mouseY = e.clientY;\n  punto.style.transform = `translate(${mouseX}px, ${mouseY}px)`;\n});\n\nfunction loop() {\n  // Reemplaza estas dos líneas por la fórmula lerp\n  x = mouseX;\n  y = mouseY;\n\n  aro.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();",
    "solution": {
      "js": "const punto = document.querySelector('.punto');\nconst aro = document.querySelector('.aro');\n\nlet mouseX = window.innerWidth / 2;\nlet mouseY = window.innerHeight / 2;\nlet x = mouseX, y = mouseY;\n\nwindow.addEventListener('mousemove', (e) => {\n  mouseX = e.clientX;\n  mouseY = e.clientY;\n  punto.style.transform = `translate(${mouseX}px, ${mouseY}px)`;\n});\n\nfunction loop() {\n  x += (mouseX - x) * 0.1;\n  y += (mouseY - y) * 0.1;\n\n  aro.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();"
    }
  },
  {
    "id": 56,
    "stage": 6,
    "title": "Air-hockey: arrastrar, lanzar y fricción",
    "hook": "¿Puedes agarrar este disco, lanzarlo contra las paredes y hacer que frene como en una mesa real?",
    "concept": [
      "Los <b>Pointer Events</b> (<code>pointerdown</code>, <code>pointermove</code>, <code>pointerup</code>) funcionan igual con mouse y con pantalla táctil.",
      "Mientras arrastras, guardas cuánto se movió el cursor en <code>vx</code> y <code>vy</code>. Al soltar (<code>pointerup</code>), multiplicas la velocidad por <code>0.96</code> en cada frame: eso es <b>fricción</b>."
    ],
    "analogy": "Multiplicar por 0.96 cada frame es el roce del aire sobre el disco: lo frena poco a poco hasta detenerse.",
    "observe": [
      "Haz clic sobre el disco naranja y muévelo: se agarra bien, pero al soltar el mouse sigue pegado porque falta <code>pointerup</code>.",
      "Además, sin fricción nunca se detendría al lanzarlo."
    ],
    "mission": "Escucha <code>pointerup</code> en <code>window</code> para soltar el disco (<code>arrastrando = false</code>) y aplica fricción en <code>loop()</code> multiplicando <code>vx *= 0.96</code> y <code>vy *= 0.96</code>.",
    "steps": [
      "Agrega <code>window.addEventListener('pointerup', () => { arrastrando = false; })</code>.",
      "En <code>loop()</code>, dentro del bloque <code>if (!arrastrando)</code>, agrega <code>vx *= 0.96;</code> y <code>vy *= 0.96;</code>.",
      "Agarra el disco, dale un tirón rápido y suéltalo contra las paredes."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"`]pointerup['\"`]",
        "hint": "Escucha pointerup para soltar el disco"
      },
      {
        "in": "js",
        "re": "vx\\s*\\*=\\s*0\\.\\d+",
        "hint": "Aplica fricción en X multiplicando vx por un decimal menor a 1 (ej. vx *= 0.96)"
      },
      {
        "in": "js",
        "re": "vy\\s*\\*=\\s*0\\.\\d+",
        "hint": "Aplica fricción en Y multiplicando vy por un decimal menor a 1 (ej. vy *= 0.96)"
      }
    ],
    "challenges": [
      "Cambia <code>0.96</code> por <code>0.992</code> para convertir la mesa en hielo resbaloso 🧊.",
      "Cambia <code>0.96</code> por <code>0.85</code> para que parezca arena pesada.",
      "Cambia el color del borde del disco mientras <code>arrastrando</code> sea verdadero."
    ],
    "goldenRule": "Fricción en programación es simplemente multiplicar la velocidad por 0.95–0.98 en cada frame.",
    "libs": [],
    "html": "<div class=\"mesa\">\n  <div class=\"hint\">Agarra el disco y lánzalo contra las paredes 🏒</div>\n  <div class=\"disco\">⚡</div>\n</div>",
    "css": ".mesa {\n  width: 460px;\n  height: 320px;\n  border-radius: 22px;\n  background: radial-gradient(circle, #171e30, #0b0e17 80%);\n  border: 3px solid #2a3350;\n  position: relative;\n  overflow: hidden;\n  touch-action: none;\n}\n.hint {\n  position: absolute;\n  top: 12px;\n  width: 100%;\n  text-align: center;\n  font-size: 12px;\n  color: #64748b;\n  pointer-events: none;\n  user-select: none;\n}\n.disco {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #fde047, #fb923c 55%, #ea580c);\n  box-shadow: 0 0 28px rgba(251, 146, 60, 0.7);\n  display: grid;\n  place-items: center;\n  font-size: 24px;\n  position: absolute;\n  top: 0;\n  left: 0;\n  cursor: grab;\n  user-select: none;\n}\n.disco:active {\n  cursor: grabbing;\n}",
    "js": "const mesa = document.querySelector('.mesa');\nconst disco = document.querySelector('.disco');\n\nconst W = 460, H = 320, S = 64;\nlet x = 198, y = 128, vx = 0, vy = 0;\nlet arrastrando = false, lastX = 0, lastY = 0;\n\ndisco.addEventListener('pointerdown', (e) => {\n  arrastrando = true;\n  lastX = e.clientX;\n  lastY = e.clientY;\n  vx = 0; vy = 0;\n});\n\nwindow.addEventListener('pointermove', (e) => {\n  if (!arrastrando) return;\n  vx = e.clientX - lastX;\n  vy = e.clientY - lastY;\n  x += vx;\n  y += vy;\n  lastX = e.clientX;\n  lastY = e.clientY;\n});\n\n// Escucha aquí cuando sueltas el botón del mouse para poner arrastrando = false\n\nfunction loop() {\n  if (!arrastrando) {\n    x += vx;\n    y += vy;\n    // Aplica aquí fricción a vx y vy (ej. *= 0.96)\n\n    if (x < 0) { x = 0; vx *= -0.85; }\n    if (x > W - S) { x = W - S; vx *= -0.85; }\n    if (y < 0) { y = 0; vy *= -0.85; }\n    if (y > H - S) { y = H - S; vy *= -0.85; }\n  }\n  disco.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();",
    "solution": {
      "js": "const mesa = document.querySelector('.mesa');\nconst disco = document.querySelector('.disco');\n\nconst W = 460, H = 320, S = 64;\nlet x = 198, y = 128, vx = 0, vy = 0;\nlet arrastrando = false, lastX = 0, lastY = 0;\n\ndisco.addEventListener('pointerdown', (e) => {\n  arrastrando = true;\n  lastX = e.clientX;\n  lastY = e.clientY;\n  vx = 0; vy = 0;\n});\n\nwindow.addEventListener('pointermove', (e) => {\n  if (!arrastrando) return;\n  vx = e.clientX - lastX;\n  vy = e.clientY - lastY;\n  x += vx;\n  y += vy;\n  lastX = e.clientX;\n  lastY = e.clientY;\n});\n\nwindow.addEventListener('pointerup', () => {\n  arrastrando = false;\n});\n\nfunction loop() {\n  if (!arrastrando) {\n    x += vx;\n    y += vy;\n    vx *= 0.96;\n    vy *= 0.96;\n\n    if (x < 0) { x = 0; vx *= -0.85; }\n    if (x > W - S) { x = W - S; vx *= -0.85; }\n    if (y < 0) { y = 0; vy *= -0.85; }\n    if (y > H - S) { y = H - S; vy *= -0.85; }\n  }\n  disco.style.transform = `translate(${x}px, ${y}px)`;\n  requestAnimationFrame(loop);\n}\nloop();"
    }
  },
  {
    "id": 57,
    "stage": 6,
    "title": "Resorte (spring) hecho a mano",
    "hook": "¿Por qué los botones de iOS se sienten tan vivos? Porque usan física de resortes.",
    "concept": [
      "A diferencia de lerp (que frena sin pasarse), un <b>resorte</b> tiene inercia: se pasa de largo y rebota alrededor del objetivo.",
      "Solo son 3 pasos en cada frame: 1) fuerza = distancia × <code>rigidez</code>, 2) suma la fuerza a la velocidad y multiplícala por <code>amortiguacion</code>, 3) suma la velocidad a la posición."
    ],
    "analogy": "Imagina una banda elástica atada a un imán: cuanto más la estiras, más fuerte te jala, y al volver oscila un poco antes de calmarse.",
    "observe": [
      "Haz clic en cualquier parte de la caja: el punto objetivo cambia y la bola se acerca.",
      "Por ahora se mueve con lerp normal y se frena seca, sin ningún rebote elástico."
    ],
    "mission": "Reemplaza el lerp en <code>loop()</code> por física de resorte: calcula la fuerza <code>(targetX - x) * rigidez</code>, aplícala a <code>vx</code> con <code>amortiguacion</code>, y actualiza <code>x += vx</code> (y lo mismo para Y).",
    "steps": [
      "Calcula <code>vx = (vx + (targetX - x) * rigidez) * amortiguacion;</code>.",
      "Haz lo mismo con <code>vy</code> usando <code>targetY</code> e <code>y</code>.",
      "Actualiza <code>x += vx;</code> y <code>y += vy;</code>, luego haz clic en varios lugares."
    ],
    "checks": [
      {
        "in": "js",
        "re": "\\(\\s*targetX\\s*-\\s*x\\s*\\)\\s*\\*\\s*rigidez",
        "hint": "Calcula la fuerza del resorte en X: (targetX - x) * rigidez"
      },
      {
        "in": "js",
        "re": "vx\\s*\\*=\\s*(amortiguacion|0\\.\\d+)|vx\\s*=\\s*\\(\\s*vx\\s*\\+",
        "hint": "Aplica amortiguación a la velocidad vx para que el resorte se estabilice"
      }
    ],
    "challenges": [
      "Sube <code>amortiguacion</code> a <code>0.94</code> para un resorte súper saltarín.",
      "Sube <code>rigidez</code> a <code>0.25</code> para un elástico tenso y veloz.",
      "Haz que el objetivo siga al mouse en lugar de esperar clics."
    ],
    "goldenRule": "Un resorte real = fuerza proporcional a la distancia + velocidad con amortiguación.",
    "libs": [],
    "html": "<div class=\"caja\">\n  <div class=\"hint\">Haz clic en cualquier punto para mover el imán 🧲</div>\n  <svg class=\"cuerda\" width=\"460\" height=\"320\">\n    <line class=\"linea\" x1=\"230\" y1=\"160\" x2=\"230\" y2=\"160\" />\n  </svg>\n  <div class=\"iman\"></div>\n  <div class=\"bola\">🟠</div>\n</div>",
    "css": ".caja {\n  width: 460px;\n  height: 320px;\n  border-radius: 22px;\n  background: #0b0e17;\n  border: 1px solid #2a3148;\n  position: relative;\n  overflow: hidden;\n  cursor: crosshair;\n}\n.hint {\n  position: absolute;\n  top: 12px;\n  width: 100%;\n  text-align: center;\n  font-size: 12px;\n  color: #64748b;\n  pointer-events: none;\n  user-select: none;\n}\n.cuerda {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.linea {\n  stroke: #fb923c;\n  stroke-width: 2.5;\n  stroke-dasharray: 5 5;\n  opacity: 0.7;\n}\n.iman {\n  width: 14px;\n  height: 14px;\n  margin: -7px 0 0 -7px;\n  border-radius: 50%;\n  border: 2px solid #22d3ee;\n  position: absolute;\n  top: 0;\n  left: 0;\n  pointer-events: none;\n}\n.bola {\n  width: 46px;\n  height: 46px;\n  margin: -23px 0 0 -23px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 30% 30%, #fde047, #fb923c 60%, #c2410c);\n  box-shadow: 0 0 28px rgba(251, 146, 60, 0.75);\n  display: grid;\n  place-items: center;\n  font-size: 18px;\n  position: absolute;\n  top: 0;\n  left: 0;\n  pointer-events: none;\n}",
    "js": "const caja = document.querySelector('.caja');\nconst bola = document.querySelector('.bola');\nconst iman = document.querySelector('.iman');\nconst linea = document.querySelector('.linea');\n\nlet x = 230, y = 160;\nlet vx = 0, vy = 0;\nlet targetX = 230, targetY = 160;\n\nconst rigidez = 0.08;\nconst amortiguacion = 0.82;\n\ncaja.addEventListener('click', (e) => {\n  const r = caja.getBoundingClientRect();\n  targetX = e.clientX - r.left;\n  targetY = e.clientY - r.top;\n});\n\nfunction loop() {\n  // Cambia este lerp por las ecuaciones del resorte (vx, vy, rigidez, amortiguacion)\n  x += (targetX - x) * 0.1;\n  y += (targetY - y) * 0.1;\n\n  bola.style.transform = `translate(${x}px, ${y}px)`;\n  iman.style.transform = `translate(${targetX}px, ${targetY}px)`;\n  linea.setAttribute('x1', targetX);\n  linea.setAttribute('y1', targetY);\n  linea.setAttribute('x2', x);\n  linea.setAttribute('y2', y);\n  requestAnimationFrame(loop);\n}\nloop();",
    "solution": {
      "js": "const caja = document.querySelector('.caja');\nconst bola = document.querySelector('.bola');\nconst iman = document.querySelector('.iman');\nconst linea = document.querySelector('.linea');\n\nlet x = 230, y = 160;\nlet vx = 0, vy = 0;\nlet targetX = 230, targetY = 160;\n\nconst rigidez = 0.08;\nconst amortiguacion = 0.82;\n\ncaja.addEventListener('click', (e) => {\n  const r = caja.getBoundingClientRect();\n  targetX = e.clientX - r.left;\n  targetY = e.clientY - r.top;\n});\n\nfunction loop() {\n  vx = (vx + (targetX - x) * rigidez) * amortiguacion;\n  vy = (vy + (targetY - y) * rigidez) * amortiguacion;\n  x += vx;\n  y += vy;\n\n  bola.style.transform = `translate(${x}px, ${y}px)`;\n  iman.style.transform = `translate(${targetX}px, ${targetY}px)`;\n  linea.setAttribute('x1', targetX);\n  linea.setAttribute('y1', targetY);\n  linea.setAttribute('x2', x);\n  linea.setAttribute('y2', y);\n  requestAnimationFrame(loop);\n}\nloop();"
    }
  },
  {
    "id": 58,
    "stage": 6,
    "title": "Barra de progreso de scroll",
    "hook": "¿Cómo sabe un artículo exactamente qué porcentaje llevas leído?",
    "concept": [
      "<code>window.scrollY</code> te dice cuántos píxeles has bajado. El máximo que puedes bajar es <code>document.documentElement.scrollHeight - window.innerHeight</code>.",
      "Divides uno entre el otro y obtienes un número de <b>0 a 1</b>. Luego se lo pasas a <code>barra.style.transform = `scaleX(${progreso})`</code>."
    ],
    "analogy": "Es la barra de avance de un video, pero controlada por la rueda de tu mouse.",
    "observe": [
      "Haz scroll hacia abajo en la vista previa para recorrer los 5 capítulos.",
      "Mira la línea naranja arriba: está congelada en un pedacito fijo porque no escucha el scroll."
    ],
    "mission": "Escucha el evento <code>scroll</code> en <code>window</code>, calcula el progreso con <code>window.scrollY</code> y actualiza <code>barra.style.transform</code> usando <code>scaleX(...)</code>.",
    "steps": [
      "Agrega <code>window.addEventListener('scroll', () => { ... })</code>.",
      "Calcula <code>const max = document.documentElement.scrollHeight - window.innerHeight;</code> y <code>const p = window.scrollY / max;</code>.",
      "Aplica <code>barra.style.transform = `scaleX(${p})`</code> y actualiza el porcentaje en <code>.pct</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"`]scroll['\"`]",
        "hint": "Escucha el evento scroll en window"
      },
      {
        "in": "js",
        "re": "scrollY",
        "hint": "Lee window.scrollY para saber cuánto bajaste"
      },
      {
        "in": "js",
        "re": "scaleX|\\.style\\.width",
        "hint": "Actualiza la barra usando scaleX(...) o style.width"
      }
    ],
    "challenges": [
      "Cambia el color de la barra a verde neón cuando el progreso llegue a 100%.",
      "Usa <code>p</code> para rotar un pequeño ícono cohete en la esquina mientras bajas.",
      "Suaviza la barra con <code>lerp</code> dentro de un <code>requestAnimationFrame</code>."
    ],
    "goldenRule": "scrollY / (scrollHeight - innerHeight) siempre te da un número limpio entre 0 y 1.",
    "libs": [],
    "html": "<div class=\"barra\"></div>\n<div class=\"pct\">0%</div>\n<main class=\"articulo\">\n  <section class=\"bloque\"><span>CAPÍTULO 1</span><h2>Desliza hacia abajo ↓</h2><p>Observa cómo la barra superior mide tu viaje.</p></section>\n  <section class=\"bloque\"><span>CAPÍTULO 2</span><h2>El scroll es un número</h2><p>Cada giro de la rueda cambia window.scrollY.</p></section>\n  <section class=\"bloque\"><span>CAPÍTULO 3</span><h2>De píxeles a porcentaje</h2><p>Dividir entre el recorrido máximo da un valor de 0 a 1.</p></section>\n  <section class=\"bloque\"><span>CAPÍTULO 4</span><h2>scaleX es ultra fluido</h2><p>Escalar en X no obliga a recalcular el diseño de la página.</p></section>\n  <section class=\"bloque\"><span>CAPÍTULO 5</span><h2>¡Meta alcanzada! 🏁</h2><p>La barra debería estar al 100% justo aquí.</p></section>\n</main>",
    "css": "body {\n  display: block;\n  padding: 28px 20px 60px;\n}\n.barra {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 6px;\n  background: linear-gradient(90deg, #fb923c, #f43f5e, #a855f7);\n  transform-origin: left;\n  transform: scaleX(0.15);\n  z-index: 10;\n  box-shadow: 0 0 14px rgba(251, 146, 60, 0.7);\n}\n.pct {\n  position: fixed;\n  top: 14px;\n  right: 16px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: rgba(15, 23, 42, 0.85);\n  border: 1px solid #334155;\n  color: #fb923c;\n  font-size: 12px;\n  font-weight: 800;\n  font-family: monospace;\n  z-index: 10;\n}\n.articulo {\n  max-width: 440px;\n  margin: 0 auto;\n  display: grid;\n  gap: 24px;\n}\n.bloque {\n  min-height: 220px;\n  padding: 24px;\n  border-radius: 20px;\n  background: #161b29;\n  border: 1px solid #262e45;\n  display: grid;\n  align-content: center;\n  gap: 8px;\n}\n.bloque span {\n  font-size: 11px;\n  letter-spacing: 0.14em;\n  color: #fb923c;\n  font-weight: 800;\n}\n.bloque h2 {\n  margin: 0;\n  font-size: 22px;\n}\n.bloque p {\n  margin: 0;\n  color: #94a3b8;\n  font-size: 14px;\n}",
    "js": "const barra = document.querySelector('.barra');\nconst pct = document.querySelector('.pct');\n\n// Escucha el desplazamiento en window y escala la barra superior según el avance\n",
    "solution": {
      "js": "const barra = document.querySelector('.barra');\nconst pct = document.querySelector('.pct');\n\nfunction actualizar() {\n  const max = document.documentElement.scrollHeight - window.innerHeight;\n  const progreso = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;\n  barra.style.transform = `scaleX(${progreso})`;\n  pct.textContent = Math.round(progreso * 100) + '%';\n}\n\nwindow.addEventListener('scroll', actualizar);\nactualizar();"
    }
  },
  {
    "id": 59,
    "stage": 6,
    "title": "Aparecer al hacer scroll: IntersectionObserver",
    "hook": "¿Cómo hacen las páginas modernas para que cada tarjeta aparezca justo cuando entra en tu vista?",
    "concept": [
      "<code>IntersectionObserver</code> es un vigilante súper eficiente del navegador: te avisa automáticamente cuando un elemento entra en pantalla.",
      "Solo revisas <code>if (entry.isIntersecting)</code> y le pones la clase <code>.visible</code>. Cero cálculos manuales en el evento scroll."
    ],
    "analogy": "Es un sensor de movimiento en un pasillo: enciende cada luz justo cuando pasas por delante.",
    "observe": [
      "Ves la primera tarjeta arriba y un aviso de bajar.",
      "Haz scroll hacia abajo: las tarjetas 2, 3, 4 y 5 existen, pero siguen invisibles esperando al observador."
    ],
    "mission": "Crea un <code>new IntersectionObserver(...)</code> que agregue la clase <code>visible</code> cuando <code>entry.isIntersecting</code> sea verdadero, y observa cada tarjeta con <code>observer.observe(card)</code>.",
    "steps": [
      "Crea <code>const observer = new IntersectionObserver((entries) => { ... }, { threshold: 0.25 });</code>.",
      "Dentro, recorre <code>entries</code>: si <code>entry.isIntersecting</code>, haz <code>entry.target.classList.add('visible')</code>.",
      "Recorre <code>cards</code> y llama a <code>observer.observe(card)</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "new\\s+IntersectionObserver\\s*\\(",
        "hint": "Crea el vigilante con new IntersectionObserver(...)"
      },
      {
        "in": "js",
        "re": "isIntersecting",
        "hint": "Verifica entry.isIntersecting dentro del callback"
      },
      {
        "in": "js",
        "re": "\\.observe\\s*\\(",
        "hint": "Activa la vigilancia llamando a observer.observe(card) en cada tarjeta"
      }
    ],
    "challenges": [
      "Agrega un <code>else { entry.target.classList.remove(\"visible\"); }</code> para que se oculten al salir y vuelvan a animarse al regresar.",
      "Cambia <code>threshold: 0.25</code> por <code>0.8</code> para que esperen a estar casi completas en pantalla.",
      "Haz que las tarjetas pares entren desde la derecha (<code>translateX(40px)</code>) y las impares desde la izquierda."
    ],
    "goldenRule": "Para revelar elementos al hacer scroll, usa IntersectionObserver en vez de calcular posiciones a mano.",
    "libs": [],
    "html": "<main class=\"lista\">\n  <div class=\"intro\">\n    <span>SCROLL REVEAL</span>\n    <h2>Baja para despertar las tarjetas ↓</h2>\n  </div>\n  <article class=\"card visible\"><b>01</b><h3>⚡ Velocidad</h3><p>Esta primera tarjeta ya está despierta.</p></article>\n  <article class=\"card\"><b>02</b><h3>🔥 Gravedad</h3><p>Despertaré cuando el observador me vea.</p></article>\n  <article class=\"card\"><b>03</b><h3>🧲 Resortes</h3><p>Física elástica que se siente viva.</p></article>\n  <article class=\"card\"><b>04</b><h3>🌊 Fluidez</h3><p>Transiciones limpias a 60 cuadros por segundo.</p></article>\n  <article class=\"card\"><b>05</b><h3>🏆 Maestro</h3><p>¡Llegaste al final de la lista!</p></article>\n</main>",
    "css": "body {\n  display: block;\n  padding: 28px 20px 80px;\n}\n.lista {\n  max-width: 420px;\n  margin: 0 auto;\n  display: grid;\n  gap: 28px;\n}\n.intro {\n  text-align: center;\n  padding: 20px 0 10px;\n}\n.intro span {\n  font-size: 11px;\n  letter-spacing: 0.18em;\n  color: #fb923c;\n  font-weight: 800;\n}\n.intro h2 {\n  margin: 8px 0 0;\n  font-size: 22px;\n}\n.card {\n  padding: 26px;\n  border-radius: 20px;\n  background: linear-gradient(145deg, #1a2133, #121724);\n  border: 1px solid #2a3350;\n  opacity: 0;\n  transform: translateY(42px) scale(0.95);\n  transition: opacity 0.6s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.card.visible {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n}\n.card b {\n  color: #fb923c;\n  font-size: 13px;\n}\n.card h3 {\n  margin: 6px 0;\n  font-size: 20px;\n}\n.card p {\n  margin: 0;\n  color: #94a3b8;\n  font-size: 14px;\n}",
    "js": "const cards = document.querySelectorAll('.card');\n\n// Crea aquí el observador de intersección y vigila cada tarjeta\n",
    "solution": {
      "js": "const cards = document.querySelectorAll('.card');\n\nconst observer = new IntersectionObserver((entries) => {\n  entries.forEach((entry) => {\n    if (entry.isIntersecting) {\n      entry.target.classList.add('visible');\n    }\n  });\n}, { threshold: 0.25 });\n\ncards.forEach((card) => observer.observe(card));"
    }
  }
]);
