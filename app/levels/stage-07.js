LAB.addLevels([
  {
    "id": 61,
    "stage": 7,
    "title": "Tu primer planeta en el lienzo",
    "hook": "¿Y si en vez de mover cajas HTML, pintaras píxeles directos a 60 fps?",
    "concept": [
      "Un <code>&lt;canvas&gt;</code> es una hoja en blanco donde JavaScript dibuja con un pincel llamado <b>contexto 2D</b> (<code>ctx</code>).",
      "Para pintar un círculo abres un trazo con <code>beginPath()</code>, trazas un arco completo con <code>arc(x, y, radio, 0, Math.PI * 2)</code> y lo rellenas con <code>fill()</code>."
    ],
    "analogy": "Piensa en <code>ctx</code> como un compás con tinta neón: primero apoyas la punta (<code>beginPath</code>), das la vuelta entera (<code>arc</code>) y luego coloreas adentro (<code>fill</code>).",
    "observe": [
      "Mira el lienzo espacial: ya tiene estrellas y una estación cuadrada pintadas con <code>fillRect</code>.",
      "El centro está vacío esperando un planeta luminoso."
    ],
    "mission": "Dibuja un planeta circular en el centro del canvas usando <code>ctx.beginPath()</code>, <code>ctx.arc(...)</code> y <code>ctx.fill()</code>.",
    "steps": [
      "Elige un color vivo para el planeta con <code>ctx.fillStyle = \"#f87171\"</code>.",
      "Abre el trazo con <code>ctx.beginPath()</code> y dibuja el círculo con <code>ctx.arc(260, 175, 58, 0, Math.PI * 2)</code>.",
      "Rellénalo llamando a <code>ctx.fill()</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "beginPath\\s*\\(",
        "hint": "Llama a ctx.beginPath() antes de trazar el círculo"
      },
      {
        "in": "js",
        "re": "arc\\s*\\(",
        "hint": "Usa ctx.arc(x, y, radio, 0, Math.PI * 2) para dibujar el círculo"
      },
      {
        "in": "js",
        "re": "fill\\s*\\(",
        "hint": "Llama a ctx.fill() para pintar el interior del círculo"
      }
    ],
    "challenges": [
      "Agrega un segundo círculo más pequeño arriba a la derecha como si fuera una luna.",
      "Añade <code>ctx.shadowBlur = 30; ctx.shadowColor = \"#f87171\";</code> antes de <code>fill()</code> para darle aura neón."
    ],
    "goldenRule": "En Canvas, un círculo siempre son tres pasos: beginPath, arc y fill.",
    "libs": [],
    "html": "<canvas id=\"lienzo\" width=\"520\" height=\"350\"></canvas>",
    "css": "canvas {\n  background: radial-gradient(circle at 50% 45%, #1c2238, #0b0d14);\n  border: 1px solid #2b324a;\n  border-radius: 16px;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);\n  max-width: 100%;\n}",
    "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\n\n// Estrellas de fondo (cuadritos diminutos)\nfor (let i = 0; i < 65; i++) {\n  ctx.fillStyle = i % 3 === 0 ? '#93c5fd' : '#e2e8f0';\n  const x = (i * 73) % canvas.width;\n  const y = (i * 47) % canvas.height;\n  ctx.fillRect(x, y, 2, 2);\n}\n\n// Estación espacial cuadrada\nctx.fillStyle = '#38bdf8';\nctx.fillRect(90, 80, 26, 26);\n\n// TU TURNO: pinta el planeta circular en el centro (260, 175)\n",
    "solution": {
      "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\n\n// Estrellas de fondo (cuadritos diminutos)\nfor (let i = 0; i < 65; i++) {\n  ctx.fillStyle = i % 3 === 0 ? '#93c5fd' : '#e2e8f0';\n  const x = (i * 73) % canvas.width;\n  const y = (i * 47) % canvas.height;\n  ctx.fillRect(x, y, 2, 2);\n}\n\n// Estación espacial cuadrada\nctx.fillStyle = '#38bdf8';\nctx.fillRect(90, 80, 26, 26);\n\n// Planeta circular con brillo neón\nctx.shadowBlur = 32;\nctx.shadowColor = '#f87171';\nctx.fillStyle = '#f87171';\nctx.beginPath();\nctx.arc(260, 175, 58, 0, Math.PI * 2);\nctx.fill();"
    }
  },
  {
    "id": 62,
    "stage": 7,
    "title": "El borrador de 60 fotos por segundo",
    "hook": "¿Por qué esta pelota parece un gusano pintando toda la pantalla?",
    "concept": [
      "Canvas no \"mueve\" objetos: pinta tinta encima de lo que ya estaba.",
      "Para crear ilusión de movimiento necesitas borrar el lienzo al inicio de cada cuadro con <code>ctx.clearRect(0, 0, canvas.width, canvas.height)</code>."
    ],
    "analogy": "Es como una pizarra mágica: si no borras el dibujo anterior antes de pintar el siguiente, todas las fotos se enciman.",
    "observe": [
      "Mira la bola neón rebotando: deja un rastro sólido que mancha todo el lienzo.",
      "En cada frame cambiamos <code>x</code> e <code>y</code>, pero nunca limpiamos la pintura vieja."
    ],
    "mission": "Agrega <code>ctx.clearRect(0, 0, canvas.width, canvas.height)</code> al inicio de la función <code>dibujar()</code> para que la pelota se mueva limpia.",
    "steps": [
      "Ubica el comentario <code>// Borra el cuadro anterior aquí</code> dentro de <code>dibujar()</code>.",
      "Escribe <code>ctx.clearRect(0, 0, canvas.width, canvas.height);</code> justo ahí."
    ],
    "checks": [
      {
        "in": "js",
        "re": "clearRect\\s*\\(",
        "hint": "Llama a ctx.clearRect(0, 0, canvas.width, canvas.height) dentro de dibujar()"
      }
    ],
    "challenges": [
      "Sube la velocidad a <code>vx = 7; vy = 5;</code> y mira si sigue viéndose nítida.",
      "Cambia el color de la pelota cada vez que rebote contra una pared."
    ],
    "goldenRule": "Animar en Canvas es un bucle eterno: borrar, actualizar posición y volver a pintar.",
    "libs": [],
    "html": "<canvas id=\"lienzo\" width=\"520\" height=\"350\"></canvas>",
    "css": "canvas {\n  background: #0d101b;\n  border: 1px solid #2b324a;\n  border-radius: 16px;\n  max-width: 100%;\n}",
    "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\n\nlet x = 120, y = 120;\nlet vx = 4, vy = 3.2;\nconst radio = 22;\n\nfunction dibujar() {\n  // Borra el cuadro anterior aquí\n\n  x += vx;\n  y += vy;\n  if (x + radio > canvas.width || x - radio < 0) vx *= -1;\n  if (y + radio > canvas.height || y - radio < 0) vy *= -1;\n\n  ctx.shadowBlur = 20;\n  ctx.shadowColor = '#fb7185';\n  ctx.fillStyle = '#fb7185';\n  ctx.beginPath();\n  ctx.arc(x, y, radio, 0, Math.PI * 2);\n  ctx.fill();\n\n  requestAnimationFrame(dibujar);\n}\n\ndibujar();",
    "solution": {
      "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\n\nlet x = 120, y = 120;\nlet vx = 4, vy = 3.2;\nconst radio = 22;\n\nfunction dibujar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  x += vx;\n  y += vy;\n  if (x + radio > canvas.width || x - radio < 0) vx *= -1;\n  if (y + radio > canvas.height || y - radio < 0) vy *= -1;\n\n  ctx.shadowBlur = 20;\n  ctx.shadowColor = '#fb7185';\n  ctx.fillStyle = '#fb7185';\n  ctx.beginPath();\n  ctx.arc(x, y, radio, 0, Math.PI * 2);\n  ctx.fill();\n\n  requestAnimationFrame(dibujar);\n}\n\ndibujar();"
    }
  }
]);
