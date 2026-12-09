// Las 30 etapas del entrenamiento (300 niveles en 5 Mundos). Cada etapa = 10 niveles.
LAB.addStages([
  // Mundo 1 · Blueprint HTML (Niveles 1-50)
  { id: 1,  world: 1, name: 'Etiquetas Base y Títulos',    tag: 'HTML · Cero absoluto',     color: '#38bdf8', goal: 'Dominar tus primeras etiquetas HTML, encabezados H1–H6, saltos y cajas ordenadas.' },
  { id: 2,  world: 1, name: 'Textos y Énfasis',            tag: 'HTML · Contenido',         color: '#60a5fa', goal: 'Dar intención y claridad al texto con strong, em, mark, code y citas.' },
  { id: 3,  world: 1, name: 'Enlaces, Botones y Listas',   tag: 'HTML · Navegación',        color: '#22d3ee', goal: 'Conectar pantallas con enlaces reales, botones y menús estructurados.' },
  { id: 4,  world: 1, name: 'Formularios e Inputs',        tag: 'HTML · Interacción',       color: '#2dd4bf', goal: 'Capturar datos del usuario con etiquetas accesibles, inputs, selects y fieldsets.' },
  { id: 5,  world: 1, name: 'HTML Semántico Pro',          tag: 'HTML · Arquitectura',      color: '#34d399', goal: 'Construir páginas completas con header, nav, main, section, article y footer.' },

  // Mundo 2 · Taller Visual CSS (Niveles 51-100)
  { id: 6,  world: 2, name: 'Tipografía de Estudio',       tag: 'CSS · Letras',             color: '#c084fc', goal: 'Controlar fuentes, escala, grosor, interlineado y espaciado profesional.' },
  { id: 7,  world: 2, name: 'Color, Contraste y Fondos',   tag: 'CSS · Paleta',             color: '#e879f9', goal: 'Dominar HEX, RGBA, HSL, degradados y contraste legible en pantalla.' },
  { id: 8,  world: 2, name: 'Modelo de Caja (Box Model)',  tag: 'CSS · Medidas',            color: '#f472b6', goal: 'Entender al milímetro width, padding, margin, border y box-sizing.' },
  { id: 9,  world: 2, name: 'Display, Flujo y Selectores', tag: 'CSS · Estructura',         color: '#a78bfa', goal: 'Elegir block vs inline-block, combinadores limpios y estados interactivos.' },
  { id: 10, world: 2, name: 'Responsive y Código Limpio',  tag: 'CSS · Adaptable',          color: '#818cf8', goal: 'Adaptar diseños con rem, clamp(), variables :root y @media queries.' },

  // Mundo 3 · Nebulosa Cinética (Niveles 101-180)
  { id: 11, world: 3, name: 'Tu Primer Código',            tag: 'HTML + CSS · Integración', color: '#38bdf8', goal: 'Unir tus primeras estructuras HTML con estilos limpios de inmediato.' },
  { id: 12, world: 3, name: 'Pintar y Dar Forma',          tag: 'CSS · Formas',             color: '#818cf8', goal: 'Dar tamaño, bordes brillantes y degradados avanzados a tus componentes.' },
  { id: 13, world: 3, name: 'Acomodar Todo',               tag: 'CSS · Flexbox y Grid',     color: '#c084fc', goal: 'Alinear, centrar y repartir paneles complejos sin pelearte con la pantalla.' },
  { id: 14, world: 3, name: 'Capas y Estados',             tag: 'CSS · Posición y :hover',  color: '#f472b6', goal: 'Superponer piezas con z-index, adornos ::after y filtros luminosos.' },
  { id: 15, world: 3, name: 'El Engaño Visual',            tag: 'CSS · Transiciones',       color: '#22d3ee', goal: 'Ver movimiento inmediato con física cubic-bezier y micro-rebotes.' },
  { id: 16, world: 3, name: 'Doblar el Espacio',           tag: 'CSS · Transform y 3D',     color: '#a78bfa', goal: 'Mover, escalar, rotar y voltear tarjetas con perspectiva 3D.' },
  { id: 17, world: 3, name: 'El Motor Autónomo',           tag: 'CSS · Keyframes',          color: '#f472b6', goal: 'Pasar de reaccionar al mouse a crear vida propia en bucle infinito.' },
  { id: 18, world: 3, name: 'El Dibujo Vivo',              tag: 'SVG + CSS',                color: '#34d399', goal: 'Animar líneas matemáticas SVG con trazos automáticos y morfosis.' },

  // Mundo 4 · Reactor JavaScript (Niveles 181-250)
  { id: 19, world: 4, name: 'Pensar en Código',            tag: 'JS · Cero absoluto',       color: '#facc15', goal: 'Variables, decisiones, funciones y arrays explicados sin jerga.' },
  { id: 20, world: 4, name: 'Dominar la Pantalla',         tag: 'JS · DOM y Eventos',       color: '#fbbf24', goal: 'Escuchar clics, teclado y relojes para transformar el DOM en vivo.' },
  { id: 21, world: 4, name: 'El Cerebro y los Reflejos',   tag: 'JavaScript + CSS',         color: '#fb923c', goal: 'JavaScript decide CUÁNDO; CSS ejecuta el movimiento bonito.' },
  { id: 22, world: 4, name: 'Física Real',                 tag: 'JavaScript puro',          color: '#f97316', goal: 'Simular gravedad, rebotes, resortes y seguimiento 60 veces por segundo.' },
  { id: 23, world: 4, name: 'El Lienzo Mágico',            tag: 'Canvas + Partículas',      color: '#f87171', goal: 'Pintar cientos de partículas, estelas y constelaciones en Canvas.' },
  { id: 24, world: 4, name: 'UI de Producción',            tag: 'Micro-interacciones',      color: '#2dd4bf', goal: 'Construir toasts, modales, toggles, ripples y tabs profesionales.' },
  { id: 25, world: 4, name: 'Fábrica de Juegos',           tag: 'Juegos 2D en JS',          color: '#ef4444', goal: 'Colisiones AABB, saltos, disparos, enemigos y vidas desde cero.' },

  // Mundo 5 · Galaxia Leyenda (Niveles 251-300)
  { id: 26, world: 5, name: 'El Atajo',                    tag: 'Librería · anime.js',      color: '#60a5fa', goal: 'Hacer en 3 líneas lo que antes costaba 30 con elasticidad y stagger.' },
  { id: 27, world: 5, name: 'El Director de Orquesta',     tag: 'Librería · GSAP',          color: '#86efac', goal: 'Coordinar muchas escenas en una línea de tiempo milimétrica.' },
  { id: 28, world: 5, name: 'Nivel Leyenda',               tag: 'GSAP Pro',                 color: '#e879f9', goal: 'ScrollTrigger, SplitText, Draggable, Flip y MorphSVG sin límites.' },
  { id: 29, world: 5, name: 'Efectos de Agencia',          tag: 'GSAP Avanzado',            color: '#c084fc', goal: 'Efectos de sitios premiados: imán, marquee, clip-path y ScrambleText.' },
  { id: 30, world: 5, name: 'Maestría Total',              tag: 'Proyectos Reales',         color: '#fbbf24', goal: 'Diez proyectos completos desde cero. Solo el 0.1% conquista la cima.' },
]);
