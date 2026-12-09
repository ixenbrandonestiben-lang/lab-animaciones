// Etapa 10 · Responsive y Código Limpio (Mundo 2: CSS Adaptable) — niveles 91-100
LAB.addLevels([
  {
    id: 91,
    stage: 10,
    title: 'Unidades que respiran (% y rem)',
    vocab: { term: 'Relative Units (rem / %)', category: 'Diseño Responsive' },
    hook: 'Los píxeles rígidos rompen el diseño en pantallas distintas. Es hora de pasar a porcentajes y rem.',
    concept: [
      'Un porcentaje (<code>%</code>) se calcula respecto al tamaño del padre, así una caja en <code>90%</code> siempre respira.',
      'La unidad <code>rem</code> multiplica el tamaño raíz del navegador (por defecto <code>16px</code>), respetando las preferencias de lectura del usuario.'
    ],
    analogy: 'Un tamaño en px es una talla única de camiseta; % y rem son telas elásticas que se ajustan a quien las usa.',
    observe: [
      'La tarjeta mide 480px rígidos y sus textos están atados a 24px y 16px.',
      'Si el panel fuera más angosto, esos 480px provocarían scroll horizontal.'
    ],
    mission: 'Cambia el width de .tarjeta-rel a 90%; y pasa los font-size de .titulo-rel y .texto-rel a unidades rem (1.6rem y 1rem).',
    steps: [
      'En .tarjeta-rel, reemplaza width: 480px; por width: 90%;.',
      'En .titulo-rel, cambia font-size: 24px; a font-size: 1.6rem;.',
      'En .texto-rel, cambia font-size: 16px; a font-size: 1rem;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta-rel\\s*\\{[^}]*width\\s*:\\s*\\d+%\\s*;',
        hint: 'Cambia el width de .tarjeta-rel a porcentaje (ej. 90%)'
      },
      {
        in: 'css',
        re: '\\.titulo-rel\\s*\\{[^}]*font-size\\s*:\\s*[\\d.]+rem\\s*;',
        hint: 'Usa unidades rem en el font-size de .titulo-rel'
      },
      {
        in: 'css',
        re: '\\.texto-rel\\s*\\{[^}]*font-size\\s*:\\s*[\\d.]+rem\\s*;',
        hint: 'Usa unidades rem en el font-size de .texto-rel'
      }
    ],
    challenges: [
      'Cambia también el padding de .tarjeta-rel a 1.5rem para que todo escale en armonía.',
      'Prueba width: 75%; y observa cómo mantiene márgenes laterales iguales.'
    ],
    goldenRule: 'Usa % para anchos fluidos y rem para tipografía y espacios escalables.',
    libs: [],
    html: `<article class="tarjeta-rel">
  <h2 class="titulo-rel">Tipografía escalable</h2>
  <p class="texto-rel">Usar rem y % permite que la interfaz se adapte al usuario.</p>
</article>`,
    css: `.tarjeta-rel {
  width: 480px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.titulo-rel {
  margin: 0 0 10px;
  font-size: 24px;
  color: #38bdf8;
}

.texto-rel {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.tarjeta-rel {
  width: 90%;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.titulo-rel {
  margin: 0 0 10px;
  font-size: 1.6rem;
  color: #38bdf8;
}

.texto-rel {
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: #cbd5e1;
}`
    }
  },

  {
    id: 92,
    stage: 10,
    title: 'Contenedor con tope de seguridad',
    vocab: { term: 'Fluid Container', category: 'Diseño Responsive' },
    hook: 'Esta caja mide 720px fijos y se sale de la pantalla. ¿Cómo la hacemos encoger en móvil sin crecer sin límite en monitor?',
    concept: [
      '<code>width: 100%</code> hace que un contenedor llene su pantalla disponible sin importar cuán estrecha sea.',
      'Combinado con <code>max-width: 460px</code>, jamás se desborda en móvil y frena su crecimiento al llegar al límite.'
    ],
    analogy: 'Es como una banda elástica con un tope: puede encogerse todo lo que haga falta, pero no estirarse más allá del máximo.',
    observe: [
      'La caja de 720px es más ancha que la vista previa y corta sus bordes.',
      'Necesita libertad para achicarse y un techo máximo.'
    ],
    mission: 'Reemplaza width: 720px; por width: 100%; y agrega max-width: 460px; en .contenedor-fluido.',
    steps: [
      'Cambia width: 720px; por width: 100%;.',
      'Justo debajo, escribe max-width: 460px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.contenedor-fluido\\s*\\{[^}]*width\\s*:\\s*100%\\s*;',
        hint: 'Usa width: 100%; en .contenedor-fluido'
      },
      {
        in: 'css',
        re: '\\.contenedor-fluido\\s*\\{[^}]*max-width\\s*:\\s*\\d+px\\s*;',
        hint: 'Agrega max-width: 460px; en .contenedor-fluido'
      }
    ],
    challenges: [
      'Cambia max-width a 320px y luego a 520px para ver el techo en acción.',
      'Agrega margin: 0 auto; para centrarlo aunque no esté dentro de un grid.'
    ],
    goldenRule: 'La pareja width: 100% + max-width es el estándar universal para contenedores que nunca se desbordan.',
    libs: [],
    html: `<section class="contenedor-fluido">
  <h2>Caja adaptable</h2>
  <p>En móvil ocupa todo el ancho; en escritorio se frena con elegancia.</p>
</section>`,
    css: `.contenedor-fluido {
  width: 720px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #38bdf8;
}

.contenedor-fluido h2 {
  margin: 0 0 8px;
  color: #f8fafc;
}

.contenedor-fluido p {
  margin: 0;
  color: #94a3b8;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.contenedor-fluido {
  width: 100%;
  max-width: 460px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #38bdf8;
}

.contenedor-fluido h2 {
  margin: 0 0 8px;
  color: #f8fafc;
}

.contenedor-fluido p {
  margin: 0;
  color: #94a3b8;
  line-height: 1.5;
}`
    }
  },

  {
    id: 93,
    stage: 10,
    title: 'Altura viva según la pantalla (vh)',
    vocab: { term: 'Viewport Units', category: 'Diseño Responsive' },
    hook: 'Un Hero con height fijo en píxeles se queda corto en monitores grandes y aplasta el texto en teléfonos.',
    concept: [
      'La unidad <code>vh</code> significa <i>viewport height</i>: <code>75vh</code> equivale al 75% del alto visible de la ventana.',
      'Si usas <code>min-height</code> en lugar de <code>height</code>, la sección siempre respira pero puede crecer si el contenido necesita más espacio.'
    ],
    analogy: 'height fijo es una caja cerrada con tapa; min-height es un piso mínimo desde el cual puedes crecer hacia arriba.',
    observe: [
      'El bloque .hero mide apenas 180px de alto y se ve apretado.',
      'Su contenido ya está centrado verticalmente con flex.'
    ],
    mission: 'Reemplaza height: 180px; por min-height: 75vh; dentro de .hero.',
    steps: [
      'Borra la línea height: 180px; de .hero.',
      'Escribe min-height: 75vh; en su lugar.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.hero\\s*\\{[^}]*min-height\\s*:\\s*75vh\\s*;',
        hint: 'Agrega min-height: 75vh; en .hero'
      },
      {
        in: 'css',
        not: true,
        re: '\\.hero\\s*\\{[^}]*\\bheight\\s*:\\s*\\d+px\\s*;',
        hint: 'Quita el height fijo en px de .hero'
      }
    ],
    challenges: [
      'Prueba min-height: 90vh; para crear una portada de pantalla casi completa.',
      'Agrega mucho texto dentro de <p> en HTML para comprobar que min-height nunca lo recorta.'
    ],
    goldenRule: 'Prefiere min-height con vh sobre height en px para secciones principales.',
    libs: [],
    html: `<section class="hero">
  <span class="kicker">Misión Responsive</span>
  <h1>Alto según la pantalla</h1>
  <p>El viewport dicta la presencia de tu portada sin cortar contenido.</p>
</section>`,
    css: `.hero {
  width: 90%;
  max-width: 480px;
  height: 180px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 20px;
  background: linear-gradient(135deg, #1a1e2e, #0f172a);
  border: 1px solid #38bdf8;
}

.kicker {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #38bdf8;
}

.hero h1 {
  margin: 8px 0;
  color: #f8fafc;
}

.hero p {
  margin: 0;
  color: #94a3b8;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.hero {
  width: 90%;
  max-width: 480px;
  min-height: 75vh;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 20px;
  background: linear-gradient(135deg, #1a1e2e, #0f172a);
  border: 1px solid #38bdf8;
}

.kicker {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #38bdf8;
}

.hero h1 {
  margin: 8px 0;
  color: #f8fafc;
}

.hero p {
  margin: 0;
  color: #94a3b8;
  line-height: 1.5;
}`
    }
  },

  {
    id: 94,
    stage: 10,
    title: 'Tokens de diseño en :root',
    vocab: { term: 'Design Tokens (:root)', category: 'Sistemas de Diseño' },
    hook: 'Cambiar el color de marca en veinte lugares a mano es una pesadilla. Guarda tus valores en un solo centro de mando.',
    concept: [
      'El selector <code>:root</code> representa la raíz del documento y es el lugar estándar para declarar variables CSS (que empiezan con <code>--</code>).',
      'Luego las lees en cualquier parte con <code>var(--nombre)</code>: cambias una línea arriba y se actualiza toda la web.'
    ],
    analogy: 'Es como guardar la receta del color principal en un frasco etiquetado: si cambias el frasco, cambia todo lo que pintas con él.',
    observe: [
      'El color #38bdf8 y el espacio 24px aparecen repetidos directamente en varias reglas.',
      'Todavía no existe un bloque :root arriba del archivo.'
    ],
    mission: 'Declara --primario y --espacio dentro de :root y úsalos con var(--primario) y var(--espacio) en .ficha-token y .btn-token.',
    steps: [
      'Agrega :root al inicio del CSS con --primario: #38bdf8; y --espacio: 24px;.',
      'Usa var(--espacio) en el padding de .ficha-token.',
      'Usa var(--primario) en el borde o fondo de .ficha-token y .btn-token.'
    ],
    checks: [
      {
        in: 'css',
        re: ':root\\s*\\{[^}]*--primario\\s*:',
        hint: 'Define --primario dentro de :root'
      },
      {
        in: 'css',
        re: ':root\\s*\\{[^}]*--espacio\\s*:',
        hint: 'Define --espacio dentro de :root'
      },
      {
        in: 'css',
        re: 'var\\(\\s*--primario\\s*\\)',
        hint: 'Usa var(--primario) en tu CSS'
      },
      {
        in: 'css',
        re: 'var\\(\\s*--espacio\\s*\\)',
        hint: 'Usa var(--espacio) en tu CSS'
      }
    ],
    challenges: [
      'Cambia --primario a #f472b6 o #34d399 en :root y mira cómo cambia toda la tarjeta al instante.',
      'Crea una tercera variable --radio: 16px; para los bordes.'
    ],
    goldenRule: 'Centraliza colores y espaciados repetidos en :root para construir sistemas de diseño escalables.',
    libs: [],
    html: `<div class="ficha-token">
  <h2>Sistema de tema</h2>
  <p>Cambia un token en :root y actualiza toda la tarjeta.</p>
  <button class="btn-token">Aplicar tema</button>
</div>`,
    css: `.ficha-token {
  width: 320px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 2px solid #38bdf8;
}

.ficha-token h2 {
  margin: 0 0 8px;
  color: #38bdf8;
}

.ficha-token p {
  margin: 0 0 18px;
  color: #cbd5e1;
  line-height: 1.5;
}

.btn-token {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `:root {
  --primario: #38bdf8;
  --espacio: 24px;
}

.ficha-token {
  width: 320px;
  padding: var(--espacio);
  border-radius: 16px;
  background: #1a1e2e;
  border: 2px solid var(--primario);
}

.ficha-token h2 {
  margin: 0 0 8px;
  color: var(--primario);
}

.ficha-token p {
  margin: 0 0 18px;
  color: #cbd5e1;
  line-height: 1.5;
}

.btn-token {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: var(--primario);
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}`
    }
  },

  {
    id: 95,
    stage: 10,
    title: 'Tipografía fluida con clamp()',
    vocab: { term: 'Fluid Typography (clamp)', category: 'Diseño Responsive' },
    hook: '¿Hacer que un título crezca y se encoja suavemente con el ancho de la ventana en una sola línea de CSS?',
    concept: [
      '<code>clamp(mínimo, ideal, máximo)</code> encierra un valor entre un piso y un techo automáticos.',
      'Por ejemplo, <code>clamp(1.5rem, 4vw, 2.75rem)</code> crece según el ancho de pantalla (<code>4vw</code>), pero nunca baja de <code>1.5rem</code> ni supera <code>2.75rem</code>.'
    ],
    analogy: 'Es como un termostato automático: sube y baja con el clima, pero tiene límites para no congelarse ni hervir.',
    observe: [
      'El título de .portada está fijo en 24px sin importar el ancho de la ventana.',
      'Con clamp() lograrás fluidez sin escribir ni una media query.'
    ],
    mission: 'Cambia el font-size de .titulo-fluido a clamp(1.5rem, 4vw, 2.75rem);.',
    steps: [
      'En .titulo-fluido, localiza font-size: 24px;.',
      'Reemplázalo por font-size: clamp(1.5rem, 4vw, 2.75rem);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.titulo-fluido\\s*\\{[^}]*font-size\\s*:\\s*clamp\\([^)]+,[^)]+,[^)]+\\)\\s*;',
        hint: 'Usa font-size: clamp(mínimo, ideal, máximo); en .titulo-fluido'
      }
    ],
    challenges: [
      'Prueba cambiar el ideal a 6vw para ver un escalado más agresivo.',
      'Aplica otro clamp() más sutil al padding de .portada.'
    ],
    goldenRule: 'clamp(mín, ideal, máx) te da tipografía adaptable en una sola propiedad.',
    libs: [],
    html: `<section class="portada">
  <h1 class="titulo-fluido">Texto que respira con la ventana</h1>
  <p>Ni diminuto en celular ni gigante en monitor.</p>
</section>`,
    css: `.portada {
  width: 90%;
  max-width: 520px;
  padding: 28px;
  border-radius: 18px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.titulo-fluido {
  margin: 0 0 12px;
  font-size: 24px;
  line-height: 1.15;
  color: #f8fafc;
}

.portada p {
  margin: 0;
  color: #94a3b8;
}`,
    js: ``,
    solution: {
      css: `.portada {
  width: 90%;
  max-width: 520px;
  padding: 28px;
  border-radius: 18px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.titulo-fluido {
  margin: 0 0 12px;
  font-size: clamp(1.5rem, 4vw, 2.75rem);
  line-height: 1.15;
  color: #f8fafc;
}

.portada p {
  margin: 0;
  color: #94a3b8;
}`
    }
  },

  {
    id: 96,
    stage: 10,
    title: 'Proporción perfecta con aspect-ratio',
    vocab: { term: 'Aspect Ratio', category: 'Layout CSS' },
    hook: 'Estas tarjetas tienen un alto fijo de 60px y parecen aplastadas. Dales proporción de cine sin calcular alturas a mano.',
    concept: [
      '<code>aspect-ratio</code> le dice al navegador la relación entre ancho y alto (por ejemplo <code>16 / 9</code> o <code>1 / 1</code>).',
      'Si el ancho cambia en distintos dispositivos, el alto se recalcula automáticamente para que la forma nunca se deforme.'
    ],
    analogy: 'Es como ampliar o reducir una fotografía manteniendo la esquina bloqueada: cambia de tamaño pero nunca se estira.',
    observe: [
      'Las dos miniaturas están forzadas a height: 60px y lucen como tiras delgadas.',
      'El contenedor ya es flexible con flex: 1 en cada miniatura.'
    ],
    mission: 'Quita height: 60px; de .miniatura y agrega aspect-ratio: 16 / 9;.',
    steps: [
      'Elimina la línea height: 60px; en .miniatura.',
      'Agrega aspect-ratio: 16 / 9; en su lugar.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.miniatura\\s*\\{[^}]*aspect-ratio\\s*:\\s*16\\s*/\\s*9\\s*;',
        hint: 'Agrega aspect-ratio: 16 / 9; en .miniatura'
      },
      {
        in: 'css',
        not: true,
        re: '\\.miniatura\\s*\\{[^}]*height\\s*:\\s*\\d+px\\s*;',
        hint: 'Elimina el height fijo en px de .miniatura'
      }
    ],
    challenges: [
      'Prueba aspect-ratio: 1 / 1; para convertirlas en cuadrados perfectos.',
      'Cambia max-width de .galeria-mini a 320px y comprueba cómo se encogen conservando el 16:9.'
    ],
    goldenRule: 'Usa aspect-ratio para que videos, miniaturas y tarjetas mantengan su geometría en cualquier ancho.',
    libs: [],
    html: `<div class="galeria-mini">
  <div class="miniatura">16 : 9</div>
  <div class="miniatura">16 : 9</div>
</div>`,
    css: `.galeria-mini {
  display: flex;
  gap: 16px;
  width: 90%;
  max-width: 480px;
}

.miniatura {
  flex: 1;
  height: 60px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  border: 1px solid #38bdf8;
  color: #38bdf8;
  font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.galeria-mini {
  display: flex;
  gap: 16px;
  width: 90%;
  max-width: 480px;
}

.miniatura {
  flex: 1;
  aspect-ratio: 16 / 9;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  border: 1px solid #38bdf8;
  color: #38bdf8;
  font-weight: 800;
}`
    }
  },

  {
    id: 97,
    stage: 10,
    title: 'Tu primera @media query',
    vocab: { term: 'Media Query Breakpoint', category: 'Diseño Responsive' },
    hook: 'Dos columnas lucen bien en escritorio, pero en teléfono se aprietan. Crea una regla que solo se active en pantallas chicas.',
    concept: [
      'Una <code>@media (max-width: 520px)</code> aplica estilos únicamente cuando la ventana mide 520px o menos.',
      'Así puedes pasar de dos columnas a una sola y reducir el <code>padding</code> en dispositivos pequeños.'
    ],
    analogy: 'Es como un traje convertible: mientras hay espacio lleva dos carriles; cuando el camino se estrecha, se pliega en un solo carril.',
    observe: [
      'La rejilla tiene grid-template-columns: 1fr 1fr y padding: 24px.',
      'Todavía no existe ninguna regla @media debajo.'
    ],
    mission: 'Agrega @media (max-width: 520px) al final del CSS para cambiar .rejilla a grid-template-columns: 1fr; y padding: 12px;.',
    steps: [
      'Al final del CSS, escribe @media (max-width: 520px) { ... }.',
      'Dentro, coloca una regla para .rejilla con grid-template-columns: 1fr; y padding: 12px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '@media\\s*\\(\\s*max-width\\s*:\\s*520px\\s*\\)\\s*\\{[\\s\\S]*\\.rejilla\\s*\\{[^}]*grid-template-columns\\s*:\\s*1fr\\s*;',
        hint: 'Dentro de @media (max-width: 520px), cambia .rejilla a grid-template-columns: 1fr;'
      },
      {
        in: 'css',
        re: '@media\\s*\\(\\s*max-width\\s*:\\s*520px\\s*\\)\\s*\\{[\\s\\S]*\\.rejilla\\s*\\{[^}]*padding\\s*:\\s*12px\\s*;',
        hint: 'Reduce el padding de .rejilla a 12px dentro de @media (max-width: 520px)'
      }
    ],
    challenges: [
      'Cambia temporalmente 520px por 900px para ver el modo de una columna en la vista previa.',
      'Agrega gap: 10px; dentro de la media query para compactar más la vista móvil.'
    ],
    goldenRule: 'Usa @media cuando el diseño necesite cambiar de estructura, no solo de tamaño.',
    libs: [],
    html: `<section class="rejilla">
  <div class="modulo">Módulo A</div>
  <div class="modulo">Módulo B</div>
</section>`,
    css: `.rejilla {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 90%;
  max-width: 520px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.modulo {
  padding: 22px;
  border-radius: 12px;
  background: #0f172a;
  border: 1px solid #38bdf8;
  text-align: center;
  font-weight: 700;
  color: #f8fafc;
}`,
    js: ``,
    solution: {
      css: `.rejilla {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  width: 90%;
  max-width: 520px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.modulo {
  padding: 22px;
  border-radius: 12px;
  background: #0f172a;
  border: 1px solid #38bdf8;
  text-align: center;
  font-weight: 700;
  color: #f8fafc;
}

@media (max-width: 520px) {
  .rejilla {
    grid-template-columns: 1fr;
    padding: 12px;
  }
}`
    }
  },

  {
    id: 98,
    stage: 10,
    title: 'Diseñar Mobile-First con min-width',
    vocab: { term: 'Mobile-First CSS', category: 'Diseño Responsive' },
    hook: 'Los equipos profesionales escriben primero el diseño simple de teléfono y luego lo expanden para pantallas grandes.',
    concept: [
      'En el enfoque <b>Mobile-First</b>, tu CSS base ya funciona perfecto en móvil (una sola columna).',
      'Después usas <code>@media (min-width: 480px)</code> para sumar columnas solo cuando haya espacio suficiente.'
    ],
    analogy: 'Es como construir una casa pensando primero en una planta funcional y añadir el segundo piso solo si el terreno es grande.',
    observe: [
      'La clase .layout-mf ya arranca limpia con grid-template-columns: 1fr.',
      'Aunque la ventana tenga espacio de sobra, el menú y el contenido siguen apilados.'
    ],
    mission: 'Agrega @media (min-width: 480px) al final para cambiar .layout-mf a grid-template-columns: 1fr 2fr; en pantallas medianas y grandes.',
    steps: [
      'Mantén grid-template-columns: 1fr; en la regla base .layout-mf.',
      'Agrega @media (min-width: 480px) debajo.',
      'Dentro, cambia .layout-mf a grid-template-columns: 1fr 2fr;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.layout-mf\\s*\\{[^}]*grid-template-columns\\s*:\\s*1fr\\s*;',
        hint: 'Conserva grid-template-columns: 1fr; en la regla base .layout-mf'
      },
      {
        in: 'css',
        re: '@media\\s*\\(\\s*min-width\\s*:\\s*480px\\s*\\)\\s*\\{[\\s\\S]*\\.layout-mf\\s*\\{[^}]*grid-template-columns\\s*:\\s*1fr\\s+2fr\\s*;',
        hint: 'Agrega @media (min-width: 480px) con grid-template-columns: 1fr 2fr; en .layout-mf'
      }
    ],
    challenges: [
      'Agrega una segunda media query @media (min-width: 760px) con gap: 24px;.',
      'Prueba cambiar 1fr 2fr a 1fr 3fr para darle más protagonismo al contenido.'
    ],
    goldenRule: 'Mobile-First significa empezar simple (1 columna) y agregar complejidad solo cuando crece la pantalla.',
    libs: [],
    html: `<div class="layout-mf">
  <aside class="panel-lateral">Menú</aside>
  <main class="panel-contenido">Contenido principal</main>
</div>`,
    css: `.layout-mf {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  width: 92%;
  max-width: 540px;
}

.panel-lateral,
.panel-contenido {
  padding: 20px;
  border-radius: 14px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  font-weight: 700;
}

.panel-lateral {
  border-color: #38bdf8;
  color: #38bdf8;
}

.panel-contenido {
  color: #f8fafc;
}`,
    js: ``,
    solution: {
      css: `.layout-mf {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
  width: 92%;
  max-width: 540px;
}

.panel-lateral,
.panel-contenido {
  padding: 20px;
  border-radius: 14px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  font-weight: 700;
}

.panel-lateral {
  border-color: #38bdf8;
  color: #38bdf8;
}

.panel-contenido {
  color: #f8fafc;
}

@media (min-width: 480px) {
  .layout-mf {
    grid-template-columns: 1fr 2fr;
  }
}`
    }
  },

  {
    id: 99,
    stage: 10,
    title: 'Escudo contra textos interminables',
    vocab: { term: 'Overflow Guard', category: 'Layout CSS' },
    hook: 'Una sola palabra sin espacios puede romper toda tu versión móvil. Aprende a cortarla o partirla con elegancia.',
    concept: [
      '<code>overflow-x: hidden</code> evita que un contenedor cree desbordamiento horizontal.',
      '<code>word-break: break-all</code> parte palabras largas en la línea siguiente, mientras que <code>text-overflow: ellipsis</code> (con <code>overflow: hidden</code> y <code>white-space: nowrap</code>) recorta en una sola línea con <code>...</code>.'
    ],
    analogy: 'word-break dobla un cable largo en varias vueltas; ellipsis corta la etiqueta sobrante y pone puntos suspensivos.',
    observe: [
      'Ambos textos largos se salen por el borde derecho de la tarjeta de 280px.',
      'La primera línea necesita partirse; la segunda necesita puntos suspensivos.'
    ],
    mission: 'Protege .tarjeta-segura con overflow-x: hidden;, parte .ruta-larga con word-break: break-all; y recorta .enlace-cortado con overflow: hidden; y text-overflow: ellipsis;.',
    steps: [
      'Agrega overflow-x: hidden; en .tarjeta-segura.',
      'Agrega word-break: break-all; en .ruta-larga.',
      'En .enlace-cortado, agrega overflow: hidden; y text-overflow: ellipsis;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta-segura\\s*\\{[^}]*overflow-x\\s*:\\s*hidden\\s*;',
        hint: 'Agrega overflow-x: hidden; a .tarjeta-segura'
      },
      {
        in: 'css',
        re: '\\.ruta-larga\\s*\\{[^}]*word-break\\s*:\\s*(break-all|break-word)\\s*;',
        hint: 'Agrega word-break: break-all; en .ruta-larga'
      },
      {
        in: 'css',
        re: '\\.enlace-cortado\\s*\\{[^}]*text-overflow\\s*:\\s*ellipsis\\s*;',
        hint: 'Agrega overflow: hidden; y text-overflow: ellipsis; en .enlace-cortado'
      }
    ],
    challenges: [
      'Cambia break-all por overflow-wrap: anywhere; en tu mente o pruébalo para comparar cómo corta las palabras.',
      'Reduce el width de .tarjeta-segura a 220px para ver que nada se sale.'
    ],
    goldenRule: 'Ninguna cadena larga sin espacios debe romper tu layout: usa word-break o text-overflow: ellipsis.',
    libs: [],
    html: `<article class="tarjeta-segura">
  <p class="ruta-larga">usuario_super_largo_sin_espacios_que_rompe_el_movil_2026_final</p>
  <p class="enlace-cortado">Informe_mensual_de_metricas_responsive_para_produccion</p>
</article>`,
    css: `.tarjeta-segura {
  width: 280px;
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.ruta-larga {
  margin: 0 0 14px;
  color: #38bdf8;
  font-size: 14px;
  line-height: 1.5;
}

.enlace-cortado {
  margin: 0;
  white-space: nowrap;
  color: #cbd5e1;
  font-size: 14px;
}`,
    js: ``,
    solution: {
      css: `.tarjeta-segura {
  width: 280px;
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  overflow-x: hidden;
}

.ruta-larga {
  margin: 0 0 14px;
  color: #38bdf8;
  font-size: 14px;
  line-height: 1.5;
  word-break: break-all;
}

.enlace-cortado {
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #cbd5e1;
  font-size: 14px;
}`
    }
  },

  {
    id: 100,
    stage: 10,
    title: 'JEFE: Landing Responsive Limpia',
    vocab: { term: 'Responsive Hero Landing', category: 'Arquitectura Web' },
    hook: 'Gran final del Mundo 2: une tokens :root, contenedor fluido, clamp(), botón interactivo y @media en una portada limpia.',
    concept: [
      'Una landing moderna no necesita cientos de líneas: basta con tokens ordenados en <code>:root</code>, un contenedor <code>.hero</code> con <code>max-width</code> y <code>padding</code>, título fluido con <code>clamp()</code> y ajustes puntuales en <code>@media</code>.',
      'Todo limpio, legible y sin una sola unidad rígida que rompa pantallas pequeñas.'
    ],
    analogy: 'Es como ensamblar una navaja suiza de diseño: pocas piezas, bien nombradas, que se adaptan a cualquier bolsillo.',
    observe: [
      'La portada actual mide 680px rígidos, su título está fijo en 32px y no tiene variables :root.',
      'El botón todavía no tiene estilos de hover ni transición.'
    ],
    mission: 'Define variables en :root, convierte .hero en fluido con max-width y padding, escala .hero-titulo con clamp(), completa el button (.hero-btn) y añade @media (max-width: 520px).',
    steps: [
      'Declara --primario y --superficie dentro de :root arriba del CSS.',
      'En .hero, usa width: 100%;, max-width: 520px; y padding: 36px;.',
      'En .hero-titulo, usa font-size: clamp(1.6rem, 4.5vw, 2.5rem);.',
      'Completa .hero-btn y agrega @media (max-width: 520px) reduciendo el padding de .hero a 22px;.'
    ],
    checks: [
      {
        in: 'css',
        re: ':root\\s*\\{[^}]*--[a-z-]+\\s*:',
        hint: 'Declara tus variables CSS en :root'
      },
      {
        in: 'css',
        re: '\\.hero\\s*\\{[^}]*max-width\\s*:',
        hint: 'Agrega max-width en .hero para hacerlo fluido'
      },
      {
        in: 'css',
        re: '\\.hero\\s*\\{[^}]*padding\\s*:',
        hint: 'Define padding dentro de .hero'
      },
      {
        in: 'css',
        re: '\\.hero-titulo\\s*\\{[^}]*font-size\\s*:\\s*clamp\\(',
        hint: 'Usa clamp() en el font-size de .hero-titulo'
      },
      {
        in: 'css',
        re: 'button|\\.hero-btn\\s*\\{',
        hint: 'Mantén estilizado el botón principal'
      },
      {
        in: 'css',
        re: '@media\\s*\\([^)]+\\)\\s*\\{',
        hint: 'Agrega una @media query al final para ajustar la vista móvil'
      }
    ],
    challenges: [
      'Cambia --primario en :root para probar un tema esmeralda (#34d399) o coral (#fb7185).',
      'Agrega .hero-btn:focus-visible con outline para dejar el proyecto 100% accesible.'
    ],
    goldenRule: 'CSS limpio es código predecible: tokens en :root, contenedores fluidos, tipografía con clamp y breakpoints claros.',
    libs: [],
    html: `<section class="hero">
  <span class="insignia">Versión 4.0</span>
  <h1 class="hero-titulo">Diseña interfaces que respiran</h1>
  <p class="hero-sub">Tokens en :root, tipografía con clamp y diseño móvil primero.</p>
  <button class="hero-btn">Empezar proyecto</button>
</section>`,
    css: `.hero {
  width: 680px;
  padding: 36px;
  border-radius: 20px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.insignia {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.15);
  color: #38bdf8;
  font-size: 12px;
  font-weight: 700;
}

.hero-titulo {
  margin: 14px 0 10px;
  font-size: 32px;
  line-height: 1.15;
  color: #f8fafc;
}

.hero-sub {
  margin: 0 0 24px;
  color: #94a3b8;
  line-height: 1.5;
}

.hero-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  background: #38bdf8;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `:root {
  --primario: #38bdf8;
  --superficie: #1a1e2e;
}

.hero {
  width: 100%;
  max-width: 520px;
  padding: 36px;
  border-radius: 20px;
  background: var(--superficie);
  border: 1px solid #2d344d;
  text-align: center;
}

.insignia {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.15);
  color: var(--primario);
  font-size: 12px;
  font-weight: 700;
}

.hero-titulo {
  margin: 14px 0 10px;
  font-size: clamp(1.6rem, 4.5vw, 2.5rem);
  line-height: 1.15;
  color: #f8fafc;
}

.hero-sub {
  margin: 0 0 24px;
  color: #94a3b8;
  line-height: 1.5;
}

.hero-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  background: var(--primario);
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.hero-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.hero-btn:focus-visible {
  outline: 3px solid #facc15;
  outline-offset: 3px;
}

@media (max-width: 520px) {
  .hero {
    padding: 22px;
  }
}`
    }
  }
]);
