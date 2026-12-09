// Ventana educativa post-ejercicio: explica en palabras simples qué hace cada pieza del código y para qué sirve.
(() => {
  'use strict';

  const GLOSSARY = [
    // HTML
    { lang: 'HTML', re: /<h1\b/i, code: '<h1> ... </h1>', what: 'Marca un texto como el título más importante de la pantalla.', why: 'Para que el usuario y el navegador sepan de inmediato qué es lo principal.' },
    { lang: 'HTML', re: /<h[23]\b/i, code: '<h2> / <h3>', what: 'Crea subtítulos más pequeños que el título principal.', why: 'Para dividir y ordenar secciones sin perder la jerarquía.' },
    { lang: 'HTML', re: /<p\b/i, code: '<p> ... </p>', what: 'Envuelve un bloque de texto normal o párrafo.', why: 'Para mostrar descripciones e historias separadas del título.' },
    { lang: 'HTML', re: /<div\b/i, code: '<div> ... </div>', what: 'Crea una caja contenedora genérica.', why: 'Para agrupar elementos, darles forma con CSS y moverlos juntos.' },
    { lang: 'HTML', re: /<button\b/i, code: '<button>', what: 'Crea un botón real al que el usuario puede hacer clic.', why: 'Para disparar acciones, envíos o animaciones interactivas.' },
    { lang: 'HTML', re: /<span\b/i, code: '<span>', what: 'Envuelve un pedacito de texto sin romper la línea.', why: 'Para resaltar una palabra, número o ícono dentro de una frase.' },
    { lang: 'HTML', re: /<strong\b/i, code: '<strong>', what: 'Resalta texto importante en negrita.', why: 'Para dar énfasis visual y significado a palabras clave.' },
    { lang: 'HTML', re: /<ul\b|<li\b/i, code: '<ul> y <li>', what: 'Crea una lista desordenada y cada uno de sus elementos.', why: 'Para mostrar menús, pasos, poderes o inventarios ordenados.' },
    { lang: 'HTML', re: /<a\b/i, code: '<a href="...">', what: 'Crea un enlace clickable.', why: 'Para navegar o activar interacciones estilo enlace.' },
    { lang: 'HTML', re: /<svg\b/i, code: '<svg>', what: 'Dibuja gráficos con fórmulas matemáticas en lugar de píxeles.', why: 'Para que tus íconos y trazos se vean nítidos y se puedan dibujar en vivo.' },
    { lang: 'HTML', re: /<canvas\b/i, code: '<canvas>', what: 'Crea un lienzo de dibujo rápido pixel por pixel.', why: 'Para pintar cientos de partículas, fuegos artificiales o juegos 2D.' },
    { lang: 'HTML', re: /\bclass\s*=/i, code: 'class="..."', what: 'Le pone una etiqueta o apodo a un elemento HTML.', why: 'Para poder llamarlo desde CSS o JavaScript y darle estilo propio.' },

    // CSS
    { lang: 'CSS', re: /\bcolor\s*:/i, code: 'color', what: 'Cambia el color de las letras.', why: 'Para dar contraste, legibilidad y personalidad al texto.' },
    { lang: 'CSS', re: /\bbackground(?:-color)?\s*:/i, code: 'background', what: 'Pinta el fondo de una caja o botón (color sólido o degradado).', why: 'Para que un contenedor invisible cobre vida visual.' },
    { lang: 'CSS', re: /\blinear-gradient\s*\(/i, code: 'linear-gradient()', what: 'Mezcla dos o más colores de forma suave en una dirección.', why: 'Para lograr fondos modernos y brillantes sin usar imágenes.' },
    { lang: 'CSS', re: /\bfont-size\s*:/i, code: 'font-size', what: 'Define qué tan grande o pequeña se ve la letra.', why: 'Para crear jerarquía visual entre títulos y textos secundarios.' },
    { lang: 'CSS', re: /\bfont-weight\s*:/i, code: 'font-weight', what: 'Controla el grosor de las letras (normal a negrita).', why: 'Para dar fuerza visual a títulos, botones y cifras.' },
    { lang: 'CSS', re: /\bwidth\s*:|\bheight\s*:/i, code: 'width / height', what: 'Fija el ancho horizontal y el alto vertical de una caja.', why: 'Para controlar exactamente el tamaño sin depender solo del texto.' },
    { lang: 'CSS', re: /\bpadding\s*:/i, code: 'padding', what: 'Agrega espacio de aire por dentro, entre el borde y el contenido.', why: 'Para que el texto o botón no se vea apretado contra sus bordes.' },
    { lang: 'CSS', re: /\bmargin\s*:/i, code: 'margin', what: 'Agrega separación por fuera de la caja.', why: 'Para despegar elementos entre sí y dar orden.' },
    { lang: 'CSS', re: /\bborder(?:-radius)?\s*:/i, code: 'border / border-radius', what: 'Dibuja un marco alrededor y redondea las esquinas.', why: 'Para suavizar cajas, crear píldoras o formar círculos perfectos (50%).' },
    { lang: 'CSS', re: /\bdisplay\s*:\s*flex/i, code: 'display: flex', what: 'Activa Flexbox para acomodar hijos en fila o columna.', why: 'Para alinear botones, tarjetas y barras sin cálculos difíciles.' },
    { lang: 'CSS', re: /\bdisplay\s*:\s*grid/i, code: 'display: grid', what: 'Activa una cuadrícula de filas y columnas.', why: 'Para centrar en 2 líneas (place-items: center) o armar tableros.' },
    { lang: 'CSS', re: /\bgap\s*:/i, code: 'gap', what: 'Deja un espacio uniforme entre todos los hijos de Flex o Grid.', why: 'Para separar tarjetas o botones sin usar márgenes repetidos.' },
    { lang: 'CSS', re: /\bbox-shadow\s*:|\btext-shadow\s*:/i, code: 'box-shadow / text-shadow', what: 'Proyecta una sombra o resplandor neón detrás de la caja o texto.', why: 'Para dar sensación de profundidad, brillo o elevación.' },
    { lang: 'CSS', re: /\bposition\s*:\s*(?:relative|absolute)/i, code: 'position: relative / absolute', what: 'Convierte al padre en ancla y al hijo en satélite libre.', why: 'Para colocar medallas, badges o brillos encima de otros elementos.' },
    { lang: 'CSS', re: /\boverflow\s*:\s*hidden/i, code: 'overflow: hidden', what: 'Recorta todo lo que se salga de los bordes de la caja.', why: 'Para ocultar rellenos o brillos que esperan entrar desde afuera.' },
    { lang: 'CSS', re: /:hover\b/i, code: ':hover', what: 'Aplica estilos solo mientras el cursor pasa por encima.', why: 'Para dar respuesta visual instantánea al usuario.' },
    { lang: 'CSS', re: /:active\b/i, code: ':active', what: 'Se activa en el instante en que mantienes presionado el clic.', why: 'Para que un botón se sienta físico al hundirse.' },
    { lang: 'CSS', re: /::(?:before|after)\b/i, code: '::before / ::after', what: 'Crea mini elementos virtuales dentro de CSS sin tocar HTML.', why: 'Para agregar subrayados animados, brillos o adornos sin ensuciar el HTML.' },
    { lang: 'CSS', re: /\btransition\s*:/i, code: 'transition', what: 'Suaviza el cambio entre un estado y otro durante un tiempo.', why: 'Para transformar saltos bruscos en viajes fluidos.' },
    { lang: 'CSS', re: /\bcubic-bezier\s*\(/i, code: 'cubic-bezier()', what: 'Dibuja una curva personalizada de aceleración y rebote.', why: 'Para darle física de gelatina, resorte o frenado profesional.' },
    { lang: 'CSS', re: /\btransform\s*:/i, code: 'transform', what: 'Mueve, escala, gira o inclina un elemento sin empujar a sus vecinos.', why: 'Porque corre directo en la tarjeta gráfica (GPU) a 60 fps fluidos.' },
    { lang: 'CSS', re: /\bperspective\s*:|\bpreserve-3d/i, code: 'perspective / preserve-3d', what: 'Activa profundidad real de cámara 3D en el escenario.', why: 'Para voltear tarjetas como monedas o armar cubos con volumen.' },
    { lang: 'CSS', re: /@keyframes\b|\banimation\s*:/i, code: '@keyframes y animation', what: 'Define escenas de una película (0% al 100%) y las reproduce.', why: 'Para crear movimiento autónomo y continuo sin esperar al mouse.' },
    { lang: 'CSS', re: /\bstroke-dasharray|\bstroke-dashoffset/i, code: 'stroke-dasharray / dashoffset', what: 'Convierte un borde SVG en línea punteada y desplaza su inicio.', why: 'Para hacer el efecto mágico de un dibujo trazándose solo.' },

    // JS
    { lang: 'JS', re: /\b(?:let|const)\b/, code: 'let / const', what: 'Crea una caja en memoria para guardar un dato o referencia.', why: 'Para recordar puntajes, estados o elementos de la pantalla.' },
    { lang: 'JS', re: /\bfunction\b|=>/, code: 'function / =>', what: 'Encapsula un bloque de instrucciones reutilizable.', why: 'Para ejecutar la misma acción cada vez que pase un evento.' },
    { lang: 'JS', re: /document\.(?:querySelector|getElementById)/, code: 'querySelector / getElementById', what: 'Busca y atrapa un elemento del HTML desde JavaScript.', why: 'Para poder leerlo, moverlo o cambiarlo con código.' },
    { lang: 'JS', re: /\.addEventListener\s*\(/, code: 'addEventListener()', what: 'Escucha un evento (clic, teclado, mouse) y reacciona al instante.', why: 'Es el oído de tu página: conecta las acciones del usuario con tu código.' },
    { lang: 'JS', re: /\.classList\.(?:toggle|add|remove)/, code: 'classList.toggle / add', what: 'Pone o quita una clase CSS como un interruptor de luz.', why: 'Para que JS decida CUÁNDO animar y CSS se encargue de lo bonito.' },
    { lang: 'JS', re: /\.style\./, code: 'elemento.style', what: 'Cambia estilos o variables CSS directamente desde JavaScript.', why: 'Para mover objetos según coordenadas reales del mouse o teclado.' },
    { lang: 'JS', re: /\brequestAnimationFrame\b/, code: 'requestAnimationFrame()', what: 'Ejecuta una función antes de cada cuadro de la pantalla (~60 fps).', why: 'Para animar física real, juegos y Canvas sin tirones.' },
    { lang: 'JS', re: /\bgetContext\s*\(\s*['"]2d['"]/, code: 'canvas.getContext("2d")', what: 'Obtiene el pincel 2D para dibujar dentro del <canvas>.', why: 'Para pintar círculos, líneas, partículas y estelas.' },
    { lang: 'JS', re: /\banime\.(?:animate|createTimeline|stagger)/, code: 'anime.js', what: 'Motor ligero que anima propiedades, listas (stagger) y timelines.', why: 'Para lograr secuencias elásticas y olas en pocas líneas.' },
    { lang: 'JS', re: /\bgsap\.(?:to|from|fromTo|timeline|quickTo)/, code: 'GSAP', what: 'Librería profesional para animar y encadenar escenas en línea de tiempo.', why: 'Es el estándar de la industria para animaciones complejas y precisas.' },
    { lang: 'JS', re: /\bScrollTrigger\b|\bSplitText\b|\bDraggable\b|\bFlip\b/, code: 'Plugins GSAP Pro', what: 'Extensiones de GSAP para scroll, letras sueltas, arrastre y layout.', why: 'Para efectos interactivos de nivel agencia sin reinventar la rueda.' },
  ];

  function explainLevel(level, userCode) {
    const code = {
      html: (userCode?.html || level.solution?.html || level.html || ''),
      css:  (userCode?.css  || level.solution?.css  || level.css  || ''),
      js:   (userCode?.js   || level.solution?.js   || level.js   || ''),
    };

    const items = [];
    const seen = new Set();

    for (const entry of GLOSSARY) {
      const target = entry.lang === 'HTML' ? code.html : entry.lang === 'CSS' ? code.css : code.js;
      if (!target.trim()) continue;
      if (entry.re.test(target) && !seen.has(entry.code)) {
        seen.add(entry.code);
        items.push({ lang: entry.lang, code: entry.code, what: entry.what, why: entry.why });
      }
      if (items.length >= 7) break;
    }

    if (items.length < 2) {
      items.push({
        lang: level.stage <= 4 ? 'CSS' : 'TIP',
        code: level.title,
        what: level.goldenRule || level.mission || 'Combinaste estructura y estilo en vivo.',
        why: level.analogy || 'Cada pieza que escribes desde cero entrena tu memoria muscular.',
      });
    }

    const firstTwo = items.slice(0, 2).map(it => `${it.code}: ${it.what}`).join(' ');
    const speechSummary = `¡Excelente trabajo! En este nivel usaste ${items.length} piezas clave. ${firstTwo}`;

    return {
      items,
      goldenRule: level.goldenRule || '',
      analogy: level.analogy || '',
      speechSummary,
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.explainer = { explainLevel };
})();
