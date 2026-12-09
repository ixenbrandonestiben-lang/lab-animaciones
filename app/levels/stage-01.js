// Etapa 1 · Etiquetas Base y Títulos (Mundo 1: Cimientos HTML Semántico) — niveles 1-10
LAB.addLevels([
  {
    id: 1,
    stage: 1,
    vocab: { term: 'Heading H1', category: 'HTML Semántico' },
    title: 'Tu primer título gigante',
    hook: 'Esa frase blanca se ve tímida. ¿La convertimos en un título gigante con una sola etiqueta?',
    concept: [
      'En HTML, las etiquetas son como cajas con superpoderes que envuelven tu texto para decirle al navegador qué papel cumple.',
      'La etiqueta <code>&lt;h1&gt;</code> marca el título principal de la página: abre con <code>&lt;h1&gt;</code> y cierra con <code>&lt;/h1&gt;</code>.'
    ],
    analogy: 'Es como escribir en un cuaderno y subrayar el título con marcador neón para que todos lo vean primero.',
    observe: [
      'Mira la vista previa: "Estudio Arcade" se ve como texto normal y pequeño.',
      'En la pestaña CSS ya hay un estilo brillante esperando a cualquier <h1> que escribas.'
    ],
    mission: 'Envuelve el texto Estudio Arcade entre <h1> y </h1> para convertirlo en un título principal.',
    steps: [
      'Ve a la pestaña HTML.',
      'Escribe <h1> justo antes de Estudio Arcade.',
      'Escribe </h1> justo después de Estudio Arcade.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h1[^>]*>\\s*[^<\\s][^<]*</h1>',
        hint: 'Envuelve tu texto con <h1>Estudio Arcade</h1>'
      }
    ],
    challenges: [
      'Cambia Estudio Arcade por el nombre de tu propio estudio o juego.',
      'Prueba agregar un emoji dentro del <h1>, como 🚀 o ⚡.'
    ],
    goldenRule: 'Casi toda etiqueta que abres (<h1>) se cierra con una barra inclinada (</h1>).',
    libs: [],
    html: `Estudio Arcade`,
    css: `h1 {
  margin: 0;
  font-size: 46px;
  color: #38bdf8;
  text-shadow: 0 0 24px rgba(56, 189, 248, 0.55);
  letter-spacing: -0.02em;
}`,
    js: ``,
    solution: {
      html: `<h1>Estudio Arcade</h1>`
    }
  },

  {
    id: 2,
    stage: 1,
    vocab: { term: 'Jerarquía de Títulos', category: 'HTML Semántico' },
    title: 'Subtítulos con orden',
    hook: 'Ya tienes un título enorme, pero ¿cómo organizas las secciones que van debajo sin que todo compita al mismo tamaño?',
    concept: [
      'HTML tiene una escalera de títulos: después del <code>&lt;h1&gt;</code> vienen <code>&lt;h2&gt;</code> (subtítulo) y <code>&lt;h3&gt;</code> (subtítulo menor).',
      'Respetar la jerarquía ayuda a tus lectores y a los buscadores a entender qué tema manda sobre cuál.'
    ],
    analogy: 'Si <h1> es el nombre del libro, <h2> es el título del capítulo y <h3> es el nombre de cada escena.',
    observe: [
      'En la vista previa solo aparece el <h1> "Torneo Galáctico".',
      'En CSS ya dejamos colores listos para <h2> (azul) y <h3> (violeta).'
    ],
    mission: 'Agrega un subtítulo <h2> y un sub-subtítulo <h3> debajo del <h1>.',
    steps: [
      'En una línea nueva debajo del <h1>, agrega <h2>Ronda Final</h2>.',
      'En la siguiente línea, agrega <h3>Sector Orión</h3>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h1[^>]*>\\s*[^<\\s][^<]*</h1>',
        hint: 'Conserva el título principal <h1> arriba'
      },
      {
        in: 'html',
        re: '<h2[^>]*>\\s*[^<\\s][^<]*</h2>',
        hint: 'Agrega un subtítulo con <h2>...</h2>'
      },
      {
        in: 'html',
        re: '<h3[^>]*>\\s*[^<\\s][^<]*</h3>',
        hint: 'Agrega un <h3> debajo del <h2>'
      }
    ],
    challenges: [
      'Inventa el nombre de tu propio torneo y cambia los tres niveles de título.',
      'Agrega otro <h3> debajo para simular dos subsecciones del mismo capítulo.'
    ],
    goldenRule: 'Sigue el orden natural de los títulos: primero <h1>, luego <h2> y después <h3>.',
    libs: [],
    html: `<h1>Torneo Galáctico</h1>`,
    css: `body {
  place-content: center;
  text-align: center;
}
h2 {
  color: #38bdf8;
  margin: 0 0 6px;
}
h3 {
  color: #a78bfa;
  margin: 0;
}`,
    js: ``,
    solution: {
      html: `<h1>Torneo Galáctico</h1>
<h2>Ronda Final</h2>
<h3>Sector Orión</h3>`
    }
  },

  {
    id: 3,
    stage: 1,
    vocab: { term: 'Escala H1-H6', category: 'HTML Semántico' },
    title: 'Los seis niveles de título',
    hook: 'La escalera de títulos no termina en h3: existen hasta seis peldaños para detalles cada vez más específicos.',
    concept: [
      'HTML ofrece seis niveles de encabezado: del <code>&lt;h1&gt;</code> (el más grande e importante) hasta <code>&lt;h6&gt;</code> (el más pequeño).',
      'Las etiquetas <code>&lt;h4&gt;</code>, <code>&lt;h5&gt;</code> y <code>&lt;h6&gt;</code> sirven para fichas técnicas, apartados profundos o notas de sección.'
    ],
    analogy: 'Es como el zoom de un mapa: h1 muestra el país, h3 la ciudad y h6 el número de la puerta.',
    observe: [
      'Solo ves el título <h3> "Misión Lunar".',
      'CSS ya tiene preparados tres colores distintos para <h4>, <h5> y <h6>.'
    ],
    mission: 'Completa la escalera agregando un <h4>, un <h5> y un <h6> debajo del <h3>.',
    steps: [
      'Debajo de <h3>Misión Lunar</h3>, escribe un <h4> con una fase.',
      'Agrega un <h5> debajo y termina con un <h6>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h4[^>]*>\\s*[^<\\s][^<]*</h4>',
        hint: 'Agrega una etiqueta <h4>...</h4>'
      },
      {
        in: 'html',
        re: '<h5[^>]*>\\s*[^<\\s][^<]*</h5>',
        hint: 'Agrega una etiqueta <h5>...</h5>'
      },
      {
        in: 'html',
        re: '<h6[^>]*>\\s*[^<\\s][^<]*</h6>',
        hint: 'Agrega una etiqueta <h6>...</h6>'
      }
    ],
    challenges: [
      'Compara el tamaño visual de <h4>, <h5> y <h6> en la vista previa.',
      'Cambia los textos para describir los detalles de una nave espacial.'
    ],
    goldenRule: 'HTML tiene exactamente 6 niveles de encabezado: del más grande <h1> al más fino <h6>.',
    libs: [],
    html: `<h3>Misión Lunar</h3>`,
    css: `body {
  place-content: center;
  text-align: center;
}
h4 {
  color: #34d399;
}
h5 {
  color: #fbbf24;
}
h6 {
  color: #f472b6;
}`,
    js: ``,
    solution: {
      html: `<h3>Misión Lunar</h3>
<h4>Fase de Aterrizaje</h4>
<h5>Módulo de Carga</h5>
<h6>Peso: 420 kg</h6>`
    }
  }
]);
