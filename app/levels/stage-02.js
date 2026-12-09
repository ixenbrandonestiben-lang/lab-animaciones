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
  },

  {
    id: 12,
    stage: 2,
    vocab: { term: 'Énfasis (Em)', category: 'HTML Contenido' },
    title: 'Entonación en cursiva: em',
    hook: '¿Cómo cambias el tono de voz de una palabra escrita para darle suspenso o intención?',
    concept: [
      'La etiqueta <code>&lt;em&gt;</code> (de <i>emphasis</i>) aplica énfasis vocal y muestra el texto en <i>cursiva</i>.',
      'Cambia la entonación con la que se interpreta la frase sin darle el peso de una alerta.'
    ],
    analogy: 'Es como inclinar la voz al hablar: "Yo <em>no</em> fui", marcando dónde está la intención.',
    observe: [
      'La frase "Nunca abras esa puerta después de medianoche." se lee plana.',
      'En CSS ya le dimos un tono magenta brillante a cualquier etiqueta <em>.'
    ],
    mission: 'Envuelve la palabra Nunca con <em>...</em> para darle entonación dramática.',
    steps: [
      'Ubica la palabra Nunca al inicio del <p>.',
      'Enciérrala entre <em> y </em>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<em[^>]*>\\s*[^<\\s][^<]*</em>',
        hint: 'Envuelve una palabra clave con <em>...</em>'
      }
    ],
    challenges: [
      'Mueve el <em> a la palabra medianoche y nota cómo cambia el sentido de la frase.',
      'Combina <strong> y <em> en la misma oración.'
    ],
    goldenRule: 'Usa <em> para dar entonación e intención en cursiva dentro de una frase.',
    libs: [],
    html: `<div class="frase">
  <p>Nunca abras esa puerta después de medianoche.</p>
</div>`,
    css: `.frase {
  padding: 18px 24px;
  background: #1c192e;
  border-left: 4px solid #c084fc;
  border-radius: 10px;
  font-size: 18px;
}
em {
  color: #e879f9;
}`,
    js: ``,
    solution: {
      html: `<div class="frase">
  <p><em>Nunca</em> abras esa puerta después de medianoche.</p>
</div>`
    }
  },

  {
    id: 13,
    stage: 2,
    vocab: { term: 'Texto Resaltado (Mark)', category: 'HTML Contenido' },
    title: 'Marcador fluorescente: mark',
    hook: 'A veces no quieres negrita ni cursiva: quieres pasar un resaltador amarillo brillante como en tus apuntes.',
    concept: [
      'La etiqueta <code>&lt;mark&gt;</code> resalta un fragmento de texto relevante para el lector en ese momento.',
      'Por defecto el navegador le pone fondo amarillo y letra oscura, y con CSS puedes redondearlo como un marcador.'
    ],
    analogy: 'Es literalmente el plumón fosforescente amarillo que pasas sobre el dato clave de una página.',
    observe: [
      'La pista sobre la clave secreta se pierde entre las demás palabras.',
      'CSS ya tiene bordes redondeados y amarillo vibrante listos para <mark>.'
    ],
    mission: 'Resalta las palabras clave secreta usando <mark>...</mark>.',
    steps: [
      'Busca "clave secreta" dentro del <p>.',
      'Envuélvelo con <mark>clave secreta</mark>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<mark[^>]*>\\s*[^<\\s][^<]*</mark>',
        hint: 'Resalta las palabras clave con <mark>...</mark>'
      }
    ],
    challenges: [
      'Resalta también "segundo mapa" con otro <mark>.',
      'Cambia el background de mark en CSS a #38bdf8 para un resaltador azul eléctrico.'
    ],
    goldenRule: 'Usa <mark> para destacar pistas, resultados de búsqueda o datos que deben encontrarse rápido.',
    libs: [],
    html: `<div class="apunte">
  <p>La clave secreta está oculta en el segundo mapa.</p>
</div>`,
    css: `.apunte {
  padding: 18px 24px;
  background: #172030;
  border-radius: 12px;
  font-size: 18px;
}
mark {
  background: #fde047;
  color: #0f172a;
  padding: 2px 6px;
  border-radius: 4px;
}`,
    js: ``,
    solution: {
      html: `<div class="apunte">
  <p>La <mark>clave secreta</mark> está oculta en el segundo mapa.</p>
</div>`
    }
  }
]);
