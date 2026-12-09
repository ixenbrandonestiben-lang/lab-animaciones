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
  }
]);
