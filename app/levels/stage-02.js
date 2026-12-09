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
  },

  {
    id: 14,
    stage: 2,
    vocab: { term: 'Texto Secundario (Small)', category: 'HTML Contenido' },
    title: 'La letra pequeña: small',
    hook: 'Todo pase VIP tiene condiciones al pie. ¿Qué etiqueta existe justo para esa letra secundaria?',
    concept: [
      'La etiqueta <code>&lt;small&gt;</code> representa anotaciones secundarias, avisos legales, fechas o créditos al pie.',
      'Su nombre lo dice todo: achica visualmente el texto para que no compita con el mensaje principal.'
    ],
    analogy: 'Es la letra pequeña al final de un boleto o contrato: está ahí para informar sin robar protagonismo.',
    observe: [
      'El pase VIP muestra el título y el beneficio, pero le falta su nota aclaratoria debajo.',
      'En CSS ya ajustamos el color gris suave para cualquier <small>.'
    ],
    mission: 'Agrega una nota secundaria al final del div usando <small>...</small>.',
    steps: [
      'Debajo del <p>, abre una línea nueva con 2 espacios de sangría.',
      'Escribe <small>* Válido solo en la Vía Láctea.</small>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<small[^>]*>\\s*[^<\\s][^<]*</small>',
        hint: 'Agrega una nota secundaria con <small>...</small>'
      }
    ],
    challenges: [
      'Agrega la fecha de vencimiento del pase dentro del mismo <small>.',
      'Prueba poner <small> dentro de un <p> para crear un subtítulo discreto.'
    ],
    goldenRule: 'Usa <small> para créditos, notas al pie y aclaraciones secundarias.',
    libs: [],
    html: `<div class="pase">
  <h2>Pase Galáctico VIP</h2>
  <p>Acceso ilimitado a todas las naves.</p>
</div>`,
    css: `.pase {
  padding: 20px 24px;
  background: #1b2234;
  border: 1px solid #38bdf8;
  border-radius: 14px;
}
h2 {
  color: #38bdf8;
  margin: 0 0 6px;
}
small {
  color: #94a3b8;
  display: block;
}`,
    js: ``,
    solution: {
      html: `<div class="pase">
  <h2>Pase Galáctico VIP</h2>
  <p>Acceso ilimitado a todas las naves.</p>
  <small>* Válido solo en la Vía Láctea.</small>
</div>`
    }
  },

  {
    id: 15,
    stage: 2,
    vocab: { term: 'Inline Span', category: 'HTML Contenido' },
    title: 'Pinta una sola palabra: span',
    hook: 'Quieres iluminar UNA sola palabra dentro de un título sin que salte a otra línea ni cambie su significado. ¿Qué usas?',
    concept: [
      '<code>&lt;span&gt;</code> es el primo en línea de <code>&lt;div&gt;</code>: envuelve palabras sueltas sin romper el renglón.',
      'Suele llevar un atributo <code>class="..."</code> para pintarle color, brillo o animaciones a esa palabra exacta.'
    ],
    analogy: 'Si <div> es una caja grande que ocupa toda la fila, <span> es una funda transparente para una sola palabra.',
    observe: [
      'El título "Modo Neón Activado" es todo blanco.',
      'CSS ya tiene la clase .neon con brillo cian y subrayado luminoso.'
    ],
    mission: 'Envuelve la palabra Neón con <span class="neon">Neón</span> dentro del <h1>.',
    steps: [
      'Busca la palabra Neón dentro del <h1 class="titulo">.',
      'Enciérrala así: <span class="neon">Neón</span>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<span[^>]*class=["\'][^"\']*\\bneon\\b[^"\']*["\'][^>]*>\\s*[^<\\s][^<]*</span>',
        hint: 'Usa <span class="neon">Neón</span> dentro del <h1>'
      }
    ],
    challenges: [
      'Cambia el color de .neon en CSS por #f472b6 para un neón rosa.',
      'Envuelve también la palabra Activado en otro <span class="neon">.'
    ],
    goldenRule: 'Usa <span> cuando necesites aplicar estilo o animación a una palabra sin romper la línea.',
    libs: [],
    html: `<h1 class="titulo">
  Modo Neón Activado
</h1>`,
    css: `.titulo {
  font-size: 36px;
  text-align: center;
}
.neon {
  color: #22d3ee;
  text-shadow: 0 0 18px #22d3ee;
  border-bottom: 3px solid #22d3ee;
}`,
    js: ``,
    solution: {
      html: `<h1 class="titulo">
  Modo <span class="neon">Neón</span> Activado
</h1>`
    }
  },

  {
    id: 16,
    stage: 2,
    vocab: { term: 'Inline Code', category: 'HTML Técnico' },
    title: 'Código dentro de una frase: code',
    hook: 'Cuando escribes un tutorial y mencionas un comando en medio de una oración, ¿cómo lo diferencias del texto normal?',
    concept: [
      'La etiqueta <code>&lt;code&gt;</code> indica que un fragmento es código de programación.',
      'Cambia la tipografía a monoespaciada (todas las letras miden el mismo ancho) y con CSS parece una píldora de terminal.'
    ],
    analogy: 'Es como poner una mini ventanita de consola incrustada justo en medio de una explicación.',
    observe: [
      'El comando console.log("Hola") se mezcla con el texto normal.',
      'En CSS ya preparamos un fondo oscuro y letras verde esmeralda para cualquier <code>.'
    ],
    mission: 'Envuelve console.log("Hola") con <code>...</code> dentro del párrafo.',
    steps: [
      'Localiza console.log("Hola") en la pestaña HTML.',
      'Enciérralo con <code>console.log("Hola")</code>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<code[^>]*>\\s*[^<\\s][^<]*</code>',
        hint: 'Envuelve el comando con <code>...</code>'
      }
    ],
    challenges: [
      'Cambia el color de code en CSS a #38bdf8.',
      'Agrega otra instrucción corta en un segundo <code> dentro del texto.'
    ],
    goldenRule: 'Envuelve siempre comandos, variables y etiquetas mencionadas en texto con <code>.',
    libs: [],
    html: `<div class="guia">
  <p>Para saludar en consola escribe console.log("Hola") en tu editor.</p>
</div>`,
    css: `.guia {
  padding: 18px 24px;
  background: #1a202c;
  border-radius: 12px;
  font-size: 17px;
}
code {
  background: #0f172a;
  color: #34d399;
  padding: 3px 8px;
  border-radius: 6px;
  font-family: monospace;
}`,
    js: ``,
    solution: {
      html: `<div class="guia">
  <p>Para saludar en consola escribe <code>console.log("Hola")</code> en tu editor.</p>
</div>`
    }
  },

  {
    id: 17,
    stage: 2,
    vocab: { term: 'Bloque Preformateado', category: 'HTML Técnico' },
    title: 'Bloques de código: pre + code',
    hook: '¿Por qué un bloque de código de varias líneas aparece aplastado en un solo renglón? Porque falta su guardián de espacios.',
    concept: [
      'HTML colapsa los saltos de línea y espacios extra, salvo dentro de <code>&lt;pre&gt;</code> (texto preformateado).',
      'Al envolver <code>&lt;code&gt;</code> dentro de <code>&lt;pre&gt;</code>, el navegador respeta cada salto de línea y sangría tal como la escribiste.'
    ],
    analogy: 'Si <code> es la letra de máquina de escribir, <pre> es el papel cuadriculado que respeta cada espacio.',
    observe: [
      'En la vista previa, las dos líneas de JavaScript aparecen pegadas en una sola.',
      'Apenas metas el <code> dentro de <pre>, el código se ordenará en dos líneas limpias.'
    ],
    mission: 'Envuelve la etiqueta <code>...</code> dentro de <pre>...</pre>.',
    steps: [
      'Escribe <pre> justo antes de <code>.',
      'Escribe </pre> justo después de </code>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<pre[^>]*>\\s*<code[^>]*>[\\s\\S]*</code>\\s*</pre>',
        hint: 'Envuelve el bloque <code>...</code> dentro de <pre>...</pre>'
      }
    ],
    challenges: [
      'Agrega una tercera línea dentro del <code> y observa cómo respeta el salto.',
      'Prueba añadir 2 espacios al inicio de una línea dentro de <pre> para ver que se conservan.'
    ],
    goldenRule: 'Para mostrar bloques de código de varias líneas, usa siempre la pareja <pre><code>...</code></pre>.',
    libs: [],
    html: `<div class="consola">
  <code>let vida = 100;
vida = vida + 25;</code>
</div>`,
    css: `.consola {
  padding: 16px 20px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 12px;
}
pre {
  margin: 0;
  color: #38bdf8;
  font-family: monospace;
  font-size: 15px;
}`,
    js: ``,
    solution: {
      html: `<div class="consola">
  <pre><code>let vida = 100;
vida = vida + 25;</code></pre>
</div>`
    }
  },

  {
    id: 18,
    stage: 2,
    vocab: { term: 'Blockquote', category: 'HTML Contenido' },
    title: 'Citas con estilo: blockquote y cite',
    hook: 'Cuando citas las palabras de otra persona, un div genérico no cuenta la historia. HTML tiene etiquetas propias para eso.',
    concept: [
      '<code>&lt;blockquote&gt;</code> envuelve una cita destacada en bloque para separarla del resto del texto.',
      '<code>&lt;cite&gt;</code> indica el nombre de la obra o autor de quien proviene la frase.'
    ],
    analogy: 'Es el recuadro elegante de revista con barra lateral que destaca la frase célebre de una entrevista.',
    observe: [
      'La frase está dentro de un <div class="tarjeta-cita"> sin estilo alguno.',
      'En CSS ya diseñamos <blockquote> con barra lateral azul y <cite> en tono suave.'
    ],
    mission: 'Reemplaza <div class="tarjeta-cita"> por <blockquote> y agrega al autor dentro de <cite>...</cite>.',
    steps: [
      'Cambia la apertura y el cierre de <div class="tarjeta-cita"> por <blockquote> y </blockquote>.',
      'Debajo del <p>, agrega <cite>John Johnson</cite> con 2 espacios de sangría.'
    ],
    checks: [
      {
        in: 'html',
        re: '<blockquote[^>]*>[\\s\\S]*</blockquote>',
        hint: 'Usa la etiqueta <blockquote>...</blockquote> para envolver la cita'
      },
      {
        in: 'html',
        re: '<cite[^>]*>\\s*[^<\\s][^<]*</cite>',
        hint: 'Agrega el nombre del autor dentro de <cite>...</cite>'
      }
    ],
    challenges: [
      'Cambia la cita por tu frase favorita de programación o cine.',
      'Envuelve una palabra clave de la cita con <strong> o <mark>.'
    ],
    goldenRule: 'Usa <blockquote> para citas destacadas y <cite> para dar crédito a su fuente.',
    libs: [],
    html: `<div class="tarjeta-cita">
  <p>Primero resuelve el problema, luego escribe el código.</p>
</div>`,
    css: `blockquote {
  margin: 0;
  padding: 18px 22px;
  background: #1e2436;
  border-left: 4px solid #38bdf8;
  border-radius: 0 12px 12px 0;
  font-size: 18px;
}
cite {
  display: block;
  margin-top: 10px;
  color: #94a3b8;
  font-size: 14px;
}`,
    js: ``,
    solution: {
      html: `<blockquote>
  <p>Primero resuelve el problema, luego escribe el código.</p>
  <cite>John Johnson</cite>
</blockquote>`
    }
  },

  {
    id: 19,
    stage: 2,
    vocab: { term: 'Superíndice y Tachado', category: 'HTML Contenido' },
    title: 'Fórmulas y ofertas: sub, sup y del',
    hook: 'En H2O el 2 va abajo, en x2 va arriba y en un descuento el precio viejo va tachado. ¡Tres etiquetas lo resuelven!',
    concept: [
      '<code>&lt;sub&gt;</code> baja el texto como subíndice (fórmulas químicas) y <code>&lt;sup&gt;</code> lo eleva como superíndice (exponentes).',
      '<code>&lt;del&gt;</code> tacha un texto eliminado o un precio antiguo que ya fue reemplazado.'
    ],
    analogy: 'Son como los botones de elevar o bajar numeritos y el tachón rojo de una etiqueta de rebaja.',
    observe: [
      'Mira la tarjeta: H2O y x2 se ven planos, y $50 no parece tachado.',
      'CSS ya pinta <sub> y <sup> en azul y <del> en rojo coral.'
    ],
    mission: 'Usa <sub>2</sub> en H2O, <sup>2</sup> en x2 y <del>$50</del> para tachar el precio anterior.',
    steps: [
      'Cambia H2O por H<sub>2</sub>O.',
      'Cambia x2 por x<sup>2</sup>.',
      'Envuelve $50 con <del>$50</del>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<sub[^>]*>\\s*[^<\\s][^<]*</sub>',
        hint: 'Usa <sub>2</sub> para bajar el 2 en H2O'
      },
      {
        in: 'html',
        re: '<sup[^>]*>\\s*[^<\\s][^<]*</sup>',
        hint: 'Usa <sup>2</sup> para subir el exponente en x2'
      },
      {
        in: 'html',
        re: '<del[^>]*>\\s*[^<\\s][^<]*</del>',
        hint: 'Usa <del>$50</del> para tachar el precio anterior'
      }
    ],
    challenges: [
      'Agrega un símbolo de marca registrada con <sup>TM</sup> al lado de tu producto.',
      'Cambia el color de del en CSS o agrega una oferta nueva debajo.'
    ],
    goldenRule: 'Usa <sub> para subíndices, <sup> para exponentes y <del> para contenido eliminado o tachado.',
    libs: [],
    html: `<div class="oferta">
  <p>Fórmula H2O · Potencia x2</p>
  <p>Antes $50 · Hoy $19</p>
</div>`,
    css: `.oferta {
  padding: 20px 24px;
  background: #1b2234;
  border: 2px solid #34d399;
  border-radius: 14px;
  font-size: 19px;
}
del {
  color: #fb7185;
}
sup,
sub {
  color: #38bdf8;
}`,
    js: ``,
    solution: {
      html: `<div class="oferta">
  <p>Fórmula H<sub>2</sub>O · Potencia x<sup>2</sup></p>
  <p>Antes <del>$50</del> · Hoy $19</p>
</div>`
    }
  },

  {
    id: 20,
    stage: 2,
    vocab: { term: 'Editorial Layout', category: 'Componentes UI' },
    title: 'JEFE: Artículo Editorial Vivo',
    hook: 'Jefe de la Etapa 2: transforma un texto plano en un artículo editorial rico combinando todas las etiquetas de énfasis.',
    concept: [
      'Un buen artículo web mezcla jerarquía, ritmo visual y significado: negrita semántica, cursiva, resaltado, citas, código y notas.',
      'Cada etiqueta aporta un rol distinto para que el lector escanee la página sin esfuerzo.'
    ],
    analogy: 'Es como pasar un borrador gris por la mesa de un diseñador editorial: cada idea cobra su tono exacto.',
    observe: [
      'Tienes una tarjeta <article class="articulo"> con solo un título y un párrafo básico.',
      'En CSS ya preparamos el bloque de cita y el color esmeralda para <strong> y <code>.'
    ],
    mission: 'Enriquece el artículo usando <strong>, <em>, <mark>, <code>, <blockquote> y <small> con sangría limpia.',
    steps: [
      'Dentro del párrafo, destaca una frase con <strong>, otra con <em> y menciona código con <code>.',
      'Agrega un <p> con una idea clave resaltada usando <mark>...</mark>.',
      'Agrega una cita en <blockquote>...</blockquote> y cierra con <small>...</small>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<strong[^>]*>\\s*[^<\\s][^<]*</strong>',
        hint: 'Destaca una idea clave con <strong>...</strong>'
      },
      {
        in: 'html',
        re: '<em[^>]*>\\s*[^<\\s][^<]*</em>',
        hint: 'Agrega énfasis en cursiva con <em>...</em>'
      },
      {
        in: 'html',
        re: '<mark[^>]*>\\s*[^<\\s][^<]*</mark>',
        hint: 'Resalta una frase con <mark>...</mark>'
      },
      {
        in: 'html',
        re: '<code[^>]*>\\s*[^<\\s][^<]*</code>',
        hint: 'Menciona una etiqueta o comando usando <code>...</code>'
      },
      {
        in: 'html',
        re: '<blockquote[^>]*>\\s*[^<\\s][\\s\\S]*</blockquote>',
        hint: 'Incluye una cita destacada con <blockquote>...</blockquote>'
      },
      {
        in: 'html',
        re: '<small[^>]*>\\s*[^<\\s][^<]*</small>',
        hint: 'Cierra el artículo con una firma en <small>...</small>'
      }
    ],
    challenges: [
      'Agrega un <cite> dentro del <blockquote> para atribuir la cita.',
      'Inserta un <hr> antes del <small> para separar el pie editorial.'
    ],
    goldenRule: 'Combinar etiquetas semánticas de texto convierte un muro de palabras en una lectura viva y clara.',
    libs: [],
    html: `<article class="articulo">
  <h1>El Arte del Código Limpio</h1>
  <p>Escribir HTML ordenado hace que tu proyecto crezca sin caos.</p>
</article>`,
    css: `.articulo {
  max-width: 380px;
  padding: 18px;
  background: #1a1f2e;
  border-radius: 14px;
}
strong,
code {
  color: #34d399;
}
blockquote {
  border-left: 3px solid #a78bfa;
  padding-left: 10px;
}`,
    js: ``,
    solution: {
      html: `<article class="articulo">
  <h1>El Arte del Código Limpio</h1>
  <p>Escribir <strong>HTML ordenado</strong> hace que tu proyecto crezca <em>sin caos</em> usando etiquetas como <code>&lt;article&gt;</code>.</p>
  <p>Recuerda siempre: <mark>el código se lee más veces de las que se escribe</mark>.</p>
  <blockquote>La claridad vence a la complejidad.</blockquote>
  <small>Edición 01 · Guía Frontend</small>
</article>`
    }
  }
]);
