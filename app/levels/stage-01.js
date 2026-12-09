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
  }
]);
