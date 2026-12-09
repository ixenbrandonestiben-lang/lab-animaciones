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
  },
  {
    "id": 63,
    "stage": 7,
    "title": "Enjambre de cien luciérnagas",
    "hook": "Mover 1 punto es fácil. ¿Qué tal mover 80 a la vez sin escribir 80 variables?",
    "concept": [
      "En lugar de crear <code>x1, x2, x3...</code>, guardamos cada luciérnaga como un objeto <code>{ x, y, vx, vy, r }</code> dentro de un <b>array</b>.",
      "Con un bucle <code>for</code> creamos decenas en 5 líneas, y en cada frame recorremos la lista para mover y pintar todas."
    ],
    "analogy": "Un array es una caja de huevos: en vez de cargar un huevo por mano, mueves toda la caja de un solo viaje.",
    "observe": [
      "Ahora solo flotan 3 luciérnagas solitarias porque se escribieron a mano.",
      "Fíjate cómo el bucle dentro de <code>animar()</code> ya sabe dibujar todas las que estén en el array <code>bichos</code>."
    ],
    "mission": "Usa un bucle <code>for</code> y <code>bichos.push(...)</code> para agregar 60 luciérnagas aleatorias al enjambre.",
    "steps": [
      "Debajo del array <code>bichos</code>, abre un bucle <code>for (let i = 0; i &lt; 60; i++)</code>.",
      "Dentro, llama a <code>bichos.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 2.5, vy: (Math.random() - 0.5) * 2.5, r: 2 + Math.random() * 4 })</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "for\\s*\\([^)]*;|Array\\.from",
        "hint": "Usa un bucle for (let i = 0; i < 60; i++) para generar muchas luciérnagas"
      },
      {
        "in": "js",
        "re": "\\.push\\s*\\(",
        "hint": "Agrega cada luciérnaga nueva al array con bichos.push({...})"
      }
    ],
    "challenges": [
      "Sube el bucle a 250 luciérnagas y comprueba lo suave que sigue corriendo Canvas.",
      "Dale a cada luciérnaga su propia propiedad <code>color</code> elegida al azar entre amarillo, cyan y coral."
    ],
    "goldenRule": "Un objeto describe a un personaje; un array + un bucle crea un ejército.",
    "libs": [],
    "html": "<canvas id=\"lienzo\" width=\"520\" height=\"350\"></canvas>",
    "css": "canvas {\n  background: radial-gradient(circle at 50% 80%, #16222a, #090c14);\n  border: 1px solid #263147;\n  border-radius: 16px;\n  max-width: 100%;\n}",
    "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\n\nconst bichos = [\n  { x: 140, y: 120, vx: 1.5, vy: 1.1, r: 4 },\n  { x: 260, y: 200, vx: -1.2, vy: 1.4, r: 5 },\n  { x: 380, y: 150, vx: 1.1, vy: -1.6, r: 3.5 }\n];\n\n// TU TURNO: llena el array con 60 luciérnagas aleatorias usando un bucle\n\nfunction animar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  for (const b of bichos) {\n    b.x += b.vx;\n    b.y += b.vy;\n    if (b.x < 0 || b.x > canvas.width) b.vx *= -1;\n    if (b.y < 0 || b.y > canvas.height) b.vy *= -1;\n\n    ctx.shadowBlur = 14;\n    ctx.shadowColor = '#fde047';\n    ctx.fillStyle = '#fef08a';\n    ctx.beginPath();\n    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);\n    ctx.fill();\n  }\n\n  requestAnimationFrame(animar);\n}\n\nanimar();",
    "solution": {
      "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\n\nconst bichos = [];\nfor (let i = 0; i < 60; i++) {\n  bichos.push({\n    x: Math.random() * canvas.width,\n    y: Math.random() * canvas.height,\n    vx: (Math.random() - 0.5) * 2.6,\n    vy: (Math.random() - 0.5) * 2.6,\n    r: 2 + Math.random() * 4\n  });\n}\n\nfunction animar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  for (const b of bichos) {\n    b.x += b.vx;\n    b.y += b.vy;\n    if (b.x < 0 || b.x > canvas.width) b.vx *= -1;\n    if (b.y < 0 || b.y > canvas.height) b.vy *= -1;\n\n    ctx.shadowBlur = 14;\n    ctx.shadowColor = '#fde047';\n    ctx.fillStyle = '#fef08a';\n    ctx.beginPath();\n    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);\n    ctx.fill();\n  }\n\n  requestAnimationFrame(animar);\n}\n\nanimar();"
    }
  },
  {
    "id": 64,
    "stage": 7,
    "title": "Chispas con fecha de caducidad",
    "hook": "Si creas chispas sin parar y nunca mueren, tu navegador explota. ¿Cómo las apagamos con estilo?",
    "concept": [
      "Cada partícula nace con <code>vida = 1</code> (100% visible) y en cada frame le restamos un poquito.",
      "Usamos <code>ctx.globalAlpha = p.vida</code> para que se vuelva transparente al envejecer, y sacamos del array las que llegan a <code>0</code>."
    ],
    "analogy": "Son como las chispas de una bengala: salen brillantes, se apagan despacio en el aire y desaparecen sin dejar basura.",
    "observe": [
      "La fuente central dispara chispas hacia arriba con gravedad.",
      "Fíjate que nunca se desvanecen y el contador de partículas sigue subiendo sin control."
    ],
    "mission": "Haz que cada partícula pierda vida en cada cuadro, aplícala a <code>ctx.globalAlpha</code> y elimina las muertas con <code>filter()</code> o <code>splice()</code>.",
    "steps": [
      "Dentro del bucle, resta vida: <code>p.vida -= 0.015;</code>.",
      "Antes de dibujar el círculo, aplica <code>ctx.globalAlpha = Math.max(0, p.vida);</code> (y vuelve a <code>1</code> al terminar).",
      "Al final del bucle, limpia el array: <code>particulas = particulas.filter(p =&gt; p.vida &gt; 0);</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "globalAlpha",
        "hint": "Usa ctx.globalAlpha = p.vida para desvanecer cada chispa"
      },
      {
        "in": "js",
        "re": "\\.(filter|splice)\\s*\\(",
        "hint": "Elimina las partículas con vida <= 0 usando .filter() o .splice()"
      }
    ],
    "challenges": [
      "Haz que el radio también se encoja según su vida: <code>p.r * p.vida</code>.",
      "Cambia la gravedad a negativa (<code>p.vy -= 0.05</code>) para convertir la fuente en humo que sube."
    ],
    "goldenRule": "Toda partícula tiene ciclo de vida: nacer, envejecer, desvanecerse y limpiarse de memoria.",
    "libs": [],
    "html": "<canvas id=\"lienzo\" width=\"520\" height=\"350\"></canvas>",
    "css": "canvas {\n  background: #0b0e17;\n  border: 1px solid #2b324a;\n  border-radius: 16px;\n  max-width: 100%;\n}",
    "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\nconst colores = ['#f87171', '#fb923c', '#facc15', '#38bdf8'];\nlet particulas = [];\n\nfunction crearChispa() {\n  particulas.push({\n    x: canvas.width / 2,\n    y: canvas.height - 40,\n    vx: (Math.random() - 0.5) * 5,\n    vy: -4 - Math.random() * 5,\n    r: 3 + Math.random() * 4,\n    color: colores[Math.floor(Math.random() * colores.length)],\n    vida: 1\n  });\n}\n\nfunction animar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  // Nacen 3 chispas por frame\n  for (let i = 0; i < 3; i++) crearChispa();\n\n  for (const p of particulas) {\n    p.x += p.vx;\n    p.y += p.vy;\n    p.vy += 0.14; // gravedad\n\n    // TU TURNO: resta vida a cada chispa y aplica transparencia al pincel\n\n    ctx.fillStyle = p.color;\n    ctx.beginPath();\n    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);\n    ctx.fill();\n  }\n\n  // TU TURNO: elimina las partículas muertas del array\n\n  ctx.fillStyle = '#94a3b8';\n  ctx.font = '13px system-ui';\n  ctx.fillText('Partículas activas: ' + particulas.length, 16, 26);\n\n  requestAnimationFrame(animar);\n}\n\nanimar();",
    "solution": {
      "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\nconst colores = ['#f87171', '#fb923c', '#facc15', '#38bdf8'];\nlet particulas = [];\n\nfunction crearChispa() {\n  particulas.push({\n    x: canvas.width / 2,\n    y: canvas.height - 40,\n    vx: (Math.random() - 0.5) * 5,\n    vy: -4 - Math.random() * 5,\n    r: 3 + Math.random() * 4,\n    color: colores[Math.floor(Math.random() * colores.length)],\n    vida: 1\n  });\n}\n\nfunction animar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  for (let i = 0; i < 3; i++) crearChispa();\n\n  for (const p of particulas) {\n    p.x += p.vx;\n    p.y += p.vy;\n    p.vy += 0.14;\n    p.vida -= 0.015;\n\n    ctx.globalAlpha = Math.max(0, p.vida);\n    ctx.fillStyle = p.color;\n    ctx.beginPath();\n    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);\n    ctx.fill();\n  }\n\n  ctx.globalAlpha = 1;\n  particulas = particulas.filter(p => p.vida > 0);\n\n  ctx.fillStyle = '#94a3b8';\n  ctx.font = '13px system-ui';\n  ctx.fillText('Partículas activas: ' + particulas.length, 16, 26);\n\n  requestAnimationFrame(animar);\n}\n\nanimar();"
    }
  },
  {
    "id": 65,
    "stage": 7,
    "title": "Bomba de confeti al hacer click",
    "hook": "El lienzo ya sabe explotar... ahora pon el detonador en tu dedo.",
    "concept": [
      "Para saber dónde hiciste click <b>dentro</b> del canvas, restas su esquina usando <code>canvas.getBoundingClientRect()</code>.",
      "Con esas coordenadas exactas <code>(x, y)</code> disparas 40 partículas en todas direcciones."
    ],
    "analogy": "Es como apuntar con un láser sobre un mapa: necesitas saber dónde empieza el mapa para traducir tu dedo a coordenadas exactas.",
    "observe": [
      "Cada 2 segundos hay una explosión automática en el centro.",
      "Prueba hacer click en las esquinas: todavía no pasa nada."
    ],
    "mission": "Escucha el evento <code>click</code> en el canvas, calcula <code>(x, y)</code> con <code>getBoundingClientRect()</code> y llama a <code>explotar(x, y)</code>.",
    "steps": [
      "Agrega <code>canvas.addEventListener(\"click\", (e) =&gt; { ... })</code>.",
      "Calcula <code>const rect = canvas.getBoundingClientRect();</code>.",
      "Obtén <code>x = (e.clientX - rect.left) * (canvas.width / rect.width)</code> y lo mismo para <code>y</code>, luego llama <code>explotar(x, y)</code>."
    ],
    "checks": [
      {
        "in": "js",
        "re": "addEventListener\\s*\\(\\s*['\"](click|pointerdown|mousedown)['\"]",
        "hint": "Escucha el evento click (o pointerdown) en el canvas"
      },
      {
        "in": "js",
        "re": "getBoundingClientRect\\s*\\(",
        "hint": "Usa canvas.getBoundingClientRect() para calcular la posición exacta del click"
      }
    ],
    "challenges": [
      "Cambia <code>click</code> por <code>mousemove</code> y dibuja un pincel explosivo al arrastrar.",
      "Multiplica la cantidad de partículas a 100 por click para una fiesta total."
    ],
    "goldenRule": "Siempre resta getBoundingClientRect() para traducir el mouse de la ventana al canvas.",
    "libs": [],
    "html": "<canvas id=\"lienzo\" width=\"520\" height=\"350\"></canvas>",
    "css": "canvas {\n  background: #0d101b;\n  border: 1px solid #2b324a;\n  border-radius: 16px;\n  cursor: crosshair;\n  max-width: 100%;\n}",
    "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\nconst paleta = ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#c084fc'];\nlet chispas = [];\n\nfunction explotar(x, y) {\n  for (let i = 0; i < 45; i++) {\n    const ang = Math.random() * Math.PI * 2;\n    const vel = 1.5 + Math.random() * 5.5;\n    chispas.push({\n      x, y,\n      vx: Math.cos(ang) * vel,\n      vy: Math.sin(ang) * vel,\n      r: 2.5 + Math.random() * 3.5,\n      color: paleta[Math.floor(Math.random() * paleta.length)],\n      vida: 1\n    });\n  }\n}\n\n// Demo automática en el centro\nexplotar(260, 175);\nsetInterval(() => explotar(260, 175), 2200);\n\n// TU TURNO: dispara explotar(x, y) donde el usuario haga click\n\nfunction animar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  for (const c of chispas) {\n    c.x += c.vx;\n    c.y += c.vy;\n    c.vx *= 0.98;\n    c.vy = c.vy * 0.98 + 0.12;\n    c.vida -= 0.018;\n\n    ctx.globalAlpha = Math.max(0, c.vida);\n    ctx.fillStyle = c.color;\n    ctx.beginPath();\n    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);\n    ctx.fill();\n  }\n  ctx.globalAlpha = 1;\n  chispas = chispas.filter(c => c.vida > 0);\n\n  ctx.fillStyle = '#64748b';\n  ctx.font = '13px system-ui';\n  ctx.fillText('Haz click en cualquier punto del lienzo', 16, 26);\n\n  requestAnimationFrame(animar);\n}\n\nanimar();",
    "solution": {
      "js": "const canvas = document.getElementById('lienzo');\nconst ctx = canvas.getContext('2d');\nconst paleta = ['#f43f5e', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#c084fc'];\nlet chispas = [];\n\nfunction explotar(x, y) {\n  for (let i = 0; i < 45; i++) {\n    const ang = Math.random() * Math.PI * 2;\n    const vel = 1.5 + Math.random() * 5.5;\n    chispas.push({\n      x, y,\n      vx: Math.cos(ang) * vel,\n      vy: Math.sin(ang) * vel,\n      r: 2.5 + Math.random() * 3.5,\n      color: paleta[Math.floor(Math.random() * paleta.length)],\n      vida: 1\n    });\n  }\n}\n\nexplotar(260, 175);\n\ncanvas.addEventListener('click', (e) => {\n  const rect = canvas.getBoundingClientRect();\n  const x = (e.clientX - rect.left) * (canvas.width / rect.width);\n  const y = (e.clientY - rect.top) * (canvas.height / rect.height);\n  explotar(x, y);\n});\n\nfunction animar() {\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n\n  for (const c of chispas) {\n    c.x += c.vx;\n    c.y += c.vy;\n    c.vx *= 0.98;\n    c.vy = c.vy * 0.98 + 0.12;\n    c.vida -= 0.018;\n\n    ctx.globalAlpha = Math.max(0, c.vida);\n    ctx.fillStyle = c.color;\n    ctx.beginPath();\n    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);\n    ctx.fill();\n  }\n  ctx.globalAlpha = 1;\n  chispas = chispas.filter(c => c.vida > 0);\n\n  ctx.fillStyle = '#64748b';\n  ctx.font = '13px system-ui';\n  ctx.fillText('Haz click en cualquier punto del lienzo', 16, 26);\n\n  requestAnimationFrame(animar);\n}\n\nanimar();"
    }
  }
]);
