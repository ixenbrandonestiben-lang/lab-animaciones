// Etapa 2 · Textos y Énfasis (Mundo 1: Cimientos HTML Semántico) — niveles 11-20
LAB.addLevels([
  {
    id: 11,
    stage: 2,
    vocab: { term: 'Énfasis Fuerte (Strong)', category: 'HTML Contenido' },
    title: 'Palabras con peso: strong',
    hook: 'En una oración importante, no todas las palabras valen lo mismo. ¿Cómo haces que la parte crítica salte a la vista?',
    concept: [
      'La etiqueta <code>&lt;strong&gt;</code> marca texto de gran importancia: además de ponerlo en <b>negrita</b>, le dice a lectores de pantalla que es clave.',
      'A diferencia de un bloque como <code>&lt;div&gt;</code>, <code>&lt;strong&gt;</code> vive en línea dentro de un párrafo sin romper el renglón.'
    ],
    analogy: 'Es como decir una palabra con voz firme para que nadie pase por alto la advertencia.',
    observe: [
      'El aviso completo se ve del mismo color blanco suave.',
      'En CSS ya pintamos <strong> de color dorado para que resalte apenas lo uses.'
    ],
    mission: 'Envuelve las palabras botón rojo con <strong>...</strong> dentro del párrafo.',
    steps: [
      'Busca "botón rojo" dentro del <p>.',
      'Enciérralo así: <strong>botón rojo</strong>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<strong[^>]*>\\s*[^<\\s][^<]*</strong>',
        hint: 'Envuelve una frase importante con <strong>...</strong>'
      }
    ],
    challenges: [
      'Envuelve también la palabra turbo en otro <strong>.',
      'Cambia el color de strong en CSS a #fb7185 para darle tono de alerta.'
    ],
    goldenRule: 'Usa <strong> cuando una palabra o frase tenga importancia real, no solo por adorno.',
    libs: [],
    html: `<div class="aviso">
  <p>Presiona el botón rojo para activar el turbo.</p>
</div>`,
    css: `.aviso {
  padding: 18px 24px;
  background: #1e2436;
  border-radius: 12px;
  font-size: 18px;
}
strong {
  color: #fbbf24;
}`,
    js: ``,
    solution: {
      html: `<div class="aviso">
  <p>Presiona el <strong>botón rojo</strong> para activar el turbo.</p>
</div>`
    }
  }
]);
