// Etapa 6 · Tipografía de Estudio (Mundo 2: Estética y Letras) — niveles 51-60
LAB.addLevels([
  {
    id: 51,
    stage: 6,
    title: 'Pilas tipográficas: font-family',
    vocab: { term: 'Font Stack', category: 'Tipografía CSS' },
    hook: 'Todo el texto de la tarjeta usa la misma fuente de sistema. ¿Mezclamos voz editorial y código técnico?',
    concept: [
      '<code>font-family</code> recibe una lista de fuentes separadas por coma llamada <b>pila de fuentes</b> (font stack): si falla la primera, el navegador usa la siguiente.',
      'Sin depender de internet tienes tres personalidades listas: <code>system-ui, sans-serif</code> (limpia), <code>Georgia, serif</code> (editorial) y <code>monospace</code> (código).'
    ],
    analogy: 'Es elegir el vestuario de cada personaje: traje clásico (serif) para una revista y uniforme de laboratorio (monospace) para un dato técnico.',
    observe: [
      'La tarjeta tiene una frase literaria (.editorial) y un fragmento técnico (.codigo).',
      'Por ahora ambos lucen idénticos porque heredan la fuente sans-serif del documento.'
    ],
    mission: 'Agrega font-family: Georgia, serif; en .editorial y font-family: monospace; en .codigo.',
    steps: [
      'Ve a la pestaña CSS y ubica .editorial { ... }.',
      'Agrega font-family: Georgia, serif; dentro de .editorial.',
      'Agrega font-family: monospace; dentro de .codigo.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.editorial\\s*\\{[^}]*font-family\\s*:[^;]*serif',
        hint: 'Agrega font-family: Georgia, serif; en .editorial'
      },
      {
        in: 'css',
        re: '\\.codigo\\s*\\{[^}]*font-family\\s*:[^;]*monospace',
        hint: 'Agrega font-family: monospace; en .codigo'
      }
    ],
    challenges: [
      'Prueba poner "Courier New", monospace en .codigo y compara los remates.',
      'Aplica Georgia, serif también a un título para crear contraste clásico.'
    ],
    goldenRule: 'Cada font-family termina siempre con una familia genérica de respaldo (sans-serif, serif o monospace).',
    libs: [],
    html: `<article class="tarjeta">
  <span class="etiqueta">TIPOGRAFÍA</span>
  <p class="editorial">“La buena letra desaparece para que la idea brille primero.”</p>
  <p class="codigo">font-family: Georgia, serif;</p>
</article>`,
    css: `.tarjeta {
  width: 460px;
  padding: 24px;
  border-radius: 16px;
  background: #181c28;
  border: 1px solid #2d354c;
  font-family: system-ui, sans-serif;
}

.etiqueta {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #38bdf8;
  margin-bottom: 12px;
}

.editorial {
  margin: 0 0 16px;
  font-size: 20px;
  line-height: 1.45;
  color: #f8fafc;
}

.codigo {
  margin: 0;
  padding: 10px 14px;
  border-radius: 10px;
  background: #0f172a;
  color: #34d399;
  font-size: 14px;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  width: 460px;
  padding: 24px;
  border-radius: 16px;
  background: #181c28;
  border: 1px solid #2d354c;
  font-family: system-ui, sans-serif;
}

.etiqueta {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #38bdf8;
  margin-bottom: 12px;
}

.editorial {
  margin: 0 0 16px;
  font-family: Georgia, serif;
  font-size: 20px;
  line-height: 1.45;
  color: #f8fafc;
}

.codigo {
  margin: 0;
  padding: 10px 14px;
  border-radius: 10px;
  background: #0f172a;
  color: #34d399;
  font-family: monospace;
  font-size: 14px;
}`
    }
  },

  {
    id: 52,
    stage: 6,
    title: 'Escala tipográfica: px y rem',
    vocab: { term: 'Type Scale', category: 'Tipografía CSS' },
    hook: 'El título, el párrafo y la nota al pie tienen exactamente el mismo tamaño. ¿Creamos una escala con jerarquía real?',
    concept: [
      '<code>font-size</code> define el tamaño del texto. Mientras <code>px</code> es una medida fija, <code>rem</code> multiplica el tamaño base de la página (normalmente <code>1rem = 16px</code>).',
      'Una buena escala separa claramente el protagonista (<code>2.25rem</code>) del cuerpo (<code>1rem</code>) y de las notas (<code>0.875rem</code>).'
    ],
    analogy: 'Es como el volumen en una canción: si todo suena igual de fuerte, nada destaca; necesitas contraste entre voz principal y coros.',
    observe: [
      'Mira la vista previa: "Diseño que respira", la bajada y la nota están todos en 16px y compiten por tu mirada.',
      'Al escalar el h1 en rem y achicar .nota, la página se ordena al instante.'
    ],
    mission: 'Cambia .ficha h1 a font-size: 2.25rem; y .nota a font-size: 0.875rem;.',
    steps: [
      'En .ficha h1, reemplaza 16px por 2.25rem (equivale a 36px).',
      'En .nota, reemplaza 16px por 0.875rem (equivale a 14px).'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.ficha\\s+h1\\s*\\{[^}]*font-size\\s*:\\s*(?:[2-9](?:\\.\\d+)?rem|[2-9]\\dpx)',
        hint: 'Dale a .ficha h1 un tamaño grande como 2.25rem o 36px'
      },
      {
        in: 'css',
        re: '\\.nota\\s*\\{[^}]*font-size\\s*:\\s*(?:0\\.\\d+rem|1[0-4]px)',
        hint: 'Reduce .nota a un tamaño sutil como 0.875rem o 14px'
      }
    ],
    challenges: [
      'Prueba subir .ficha h1 a 2.75rem y mira cómo cambia el impacto.',
      'Ajusta .bajada a 1.125rem para crear tres escalones suaves.'
    ],
    goldenRule: 'Usa rem para escalar con accesibilidad: 2rem+ para títulos, 1rem para lectura y <1rem para notas.',
    libs: [],
    html: `<article class="ficha">
  <h1>Diseño que respira</h1>
  <p class="bajada">Las proporciones claras guían al ojo antes de que empieces a leer.</p>
  <p class="nota">Lectura estimada: 2 minutos · Edición 2026</p>
</article>`,
    css: `.ficha {
  width: 470px;
  padding: 26px;
  border-radius: 18px;
  background: linear-gradient(155deg, #1b2133, #131722);
  border: 1px solid #2e3752;
}

.ficha h1 {
  margin: 0 0 10px;
  font-size: 16px;
  line-height: 1.15;
  color: #f8fafc;
}

.bajada {
  margin: 0 0 16px;
  font-size: 16px;
  line-height: 1.5;
  color: #cbd5e1;
}

.nota {
  margin: 0;
  font-size: 16px;
  color: #818cf8;
}`,
    js: ``,
    solution: {
      css: `.ficha {
  width: 470px;
  padding: 26px;
  border-radius: 18px;
  background: linear-gradient(155deg, #1b2133, #131722);
  border: 1px solid #2e3752;
}

.ficha h1 {
  margin: 0 0 10px;
  font-size: 2.25rem;
  line-height: 1.15;
  color: #f8fafc;
}

.bajada {
  margin: 0 0 16px;
  font-size: 16px;
  line-height: 1.5;
  color: #cbd5e1;
}

.nota {
  margin: 0;
  font-size: 0.875rem;
  color: #818cf8;
}`
    }
  },

  {
    id: 53,
    stage: 6,
    title: 'Peso y presencia: font-weight',
    vocab: { term: 'Font Weight', category: 'Tipografía CSS' },
    hook: 'Un número con peso ligero junto a una etiqueta gruesa cambia por completo la personalidad de una métrica.',
    concept: [
      '<code>font-weight</code> controla el grosor del trazo: <code>300</code> es ligero, <code>400</code> es normal, <code>700</code> es negrita y <code>800</code> es extra grueso.',
      'Combinar pesos extremos (<code>800</code> frente a <code>300</code>) genera elegancia sin cambiar el tamaño.'
    ],
    analogy: 'Es dibujar con dos rotuladores: uno de punta gruesa para el dato clave y uno de punta fina para el subtítulo.',
    observe: [
      'En la tarjeta de estadística, tanto el número "99.8%" como el subtítulo están en peso normal (400).',
      'Vamos a dar músculo al dato principal y ligereza al subtítulo.'
    ],
    mission: 'Cambia .super-titulo a font-weight: 800; y .subtitulo a font-weight: 300;.',
    steps: [
      'En .super-titulo, cambia 400 por 800.',
      'En .subtitulo, cambia 400 por 300.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.super-titulo\\s*\\{[^}]*font-weight\\s*:\\s*(?:[789]00|bold)',
        hint: 'Sube el peso de .super-titulo a 700 u 800'
      },
      {
        in: 'css',
        re: '\\.subtitulo\\s*\\{[^}]*font-weight\\s*:\\s*[123]00',
        hint: 'Baja el peso de .subtitulo a 300 para crear contraste'
      }
    ],
    challenges: [
      'Prueba poner font-weight: 700; también en .etiqueta.',
      'Compara cómo se ve 300 frente a 400 en un texto largo.'
    ],
    goldenRule: 'Contrastar font-weight (800 vs 300) ordena la lectura incluso con un solo color.',
    libs: [],
    html: `<section class="metrica">
  <span class="etiqueta">RENDIMIENTO</span>
  <h2 class="super-titulo">99.8%</h2>
  <p class="subtitulo">Disponibilidad promedio en los últimos treinta días</p>
</section>`,
    css: `.metrica {
  width: 420px;
  padding: 26px;
  border-radius: 18px;
  background: #171c28;
  border: 1px solid rgba(34, 211, 238, 0.35);
}

.etiqueta {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #22d3ee;
  margin-bottom: 10px;
}

.super-titulo {
  margin: 0 0 8px;
  font-size: 48px;
  font-weight: 400;
  line-height: 1;
  color: #f8fafc;
}

.subtitulo {
  margin: 0;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.45;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.metrica {
  width: 420px;
  padding: 26px;
  border-radius: 18px;
  background: #171c28;
  border: 1px solid rgba(34, 211, 238, 0.35);
}

.etiqueta {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #22d3ee;
  margin-bottom: 10px;
}

.super-titulo {
  margin: 0 0 8px;
  font-size: 48px;
  font-weight: 800;
  line-height: 1;
  color: #f8fafc;
}

.subtitulo {
  margin: 0;
  font-size: 16px;
  font-weight: 300;
  line-height: 1.45;
  color: #cbd5e1;
}`
    }
  },

  {
    id: 54,
    stage: 6,
    title: 'Énfasis con font-style: italic',
    vocab: { term: 'Italic Emphasis', category: 'Tipografía CSS' },
    hook: 'Una cita inclinada cambia el tono de voz al leer. ¿Qué pasa si además combinas cursiva con negrita en la palabra clave?',
    concept: [
      '<code>font-style: italic;</code> inclina las letras con un diseño cursivo real para citas, pensamientos o términos especiales.',
      'Puedes sumar <code>font-weight: 700;</code> junto con <code>font-style: italic;</code> para dar un golpe de énfasis doble.'
    ],
    analogy: 'Es cambiar tu tono de voz al contar una anécdota y remarcar justo la palabra que resume toda la historia.',
    observe: [
      'Ves una cita en fuente Georgia totalmente recta, incluida la frase resaltada (.destacado).',
      'Inclina toda la cita y dale peso + cursiva a .destacado.'
    ],
    mission: 'Agrega font-style: italic; en .cita, y combina font-weight: 700; con font-style: italic; en .destacado.',
    steps: [
      'En .cita, añade font-style: italic;.',
      'En .destacado, cambia font-weight a 700 y añade font-style: italic;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.cita\\s*\\{[^}]*font-style\\s*:\\s*italic',
        hint: 'Agrega font-style: italic; dentro de .cita'
      },
      {
        in: 'css',
        re: '\\.destacado\\s*\\{(?=[^}]*font-weight\\s*:\\s*(?:[6-9]00|bold))(?=[^}]*font-style\\s*:\\s*italic)',
        hint: 'En .destacado combina font-weight: 700; y font-style: italic;'
      }
    ],
    challenges: [
      'Cambia font-family de .cita por system-ui, sans-serif para comparar ambas cursivas.',
      'Prueba quitar el color rosado de .destacado para ver si el peso + cursiva basta.'
    ],
    goldenRule: 'font-style: italic cambia el tono de voz; al sumarle font-weight: 700 creas un énfasis editorial claro.',
    libs: [],
    html: `<figure class="tarjeta-cita">
  <blockquote class="cita">
    “Los detalles no son adornos: son el <span class="destacado">diseño mismo</span>.”
  </blockquote>
  <figcaption class="autor">— Charles Eames</figcaption>
</figure>`,
    css: `.tarjeta-cita {
  margin: 0;
  width: 460px;
  padding: 26px;
  border-radius: 18px;
  background: linear-gradient(145deg, #25192f, #161925);
  border: 1px solid rgba(244, 114, 182, 0.35);
}

.cita {
  margin: 0 0 14px;
  font-family: Georgia, serif;
  font-size: 22px;
  line-height: 1.45;
  color: #f8fafc;
}

.destacado {
  font-weight: 400;
  color: #f472b6;
}

.autor {
  font-size: 13px;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.tarjeta-cita {
  margin: 0;
  width: 460px;
  padding: 26px;
  border-radius: 18px;
  background: linear-gradient(145deg, #25192f, #161925);
  border: 1px solid rgba(244, 114, 182, 0.35);
}

.cita {
  margin: 0 0 14px;
  font-family: Georgia, serif;
  font-size: 22px;
  font-style: italic;
  line-height: 1.45;
  color: #f8fafc;
}

.destacado {
  font-weight: 700;
  font-style: italic;
  color: #f472b6;
}

.autor {
  font-size: 13px;
  color: #cbd5e1;
}`
    }
  },

  {
    id: 55,
    stage: 6,
    title: 'Aire para leer: line-height',
    vocab: { term: 'Line Height / Leading', category: 'Tipografía CSS' },
    hook: 'El título parece despegarse demasiado entre líneas, mientras el párrafo está tan apretado que da dolor de cabeza. ¿Ajustamos el aire?',
    concept: [
      '<code>line-height</code> define la altura vertical de cada renglón. Un número sin unidad (como <code>1.6</code>) multiplica el tamaño actual de la letra.',
      'Los títulos grandes lucen compactos con <code>1.1</code>; los párrafos largos necesitan aire alrededor de <code>1.6</code> para no perder el renglón.'
    ],
    analogy: 'Es la distancia entre escalones de una escalera: muy juntos tropiezas al leer, demasiado separados en un cartel rompen la unidad.',
    observe: [
      'Mira la vista previa: las dos líneas del título .titular flotan muy lejos una de otra (1.5).',
      'En cambio, las líneas del párrafo .lectura casi se chocan entre sí (1.05).'
    ],
    mission: 'Ajusta .titular a line-height: 1.1; y .lectura a line-height: 1.6;.',
    steps: [
      'En .titular, cambia line-height: 1.5; por line-height: 1.1;.',
      'En .lectura, cambia line-height: 1.05; por line-height: 1.6;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.titular\\s*\\{[^}]*line-height\\s*:\\s*1\\.[012]\\b',
        hint: 'Compacta el título .titular con line-height: 1.1;'
      },
      {
        in: 'css',
        re: '\\.lectura\\s*\\{[^}]*line-height\\s*:\\s*1\\.[5678]\\b',
        hint: 'Dale aire al párrafo .lectura con line-height: 1.6;'
      }
    ],
    challenges: [
      'Prueba poner line-height: 1.75; en .lectura y observa qué tan relajado se siente.',
      'Prueba 0.95 en .titular para ver cuándo empiezan a rozarse las letras.'
    ],
    goldenRule: 'Títulos apretados (line-height ~1.1); párrafos respirables (line-height ~1.6).',
    libs: [],
    html: `<article class="articulo">
  <h1 class="titular">Cómo el espacio invisible mejora cualquier lectura</h1>
  <p class="lectura">Cuando das suficiente aire vertical entre renglones, el ojo encuentra el inicio de la siguiente línea sin esfuerzo. Un buen interlineado convierte un muro pesado de texto en una conversación cómoda y fluida.</p>
</article>`,
    css: `.articulo {
  width: 470px;
  padding: 26px;
  border-radius: 18px;
  background: #181c28;
  border: 1px solid #2e364f;
}

.titular {
  margin: 0 0 14px;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.5;
  color: #f8fafc;
}

.lectura {
  margin: 0;
  font-size: 15px;
  line-height: 1.05;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.articulo {
  width: 470px;
  padding: 26px;
  border-radius: 18px;
  background: #181c28;
  border: 1px solid #2e364f;
}

.titular {
  margin: 0 0 14px;
  font-size: 30px;
  font-weight: 800;
  line-height: 1.1;
  color: #f8fafc;
}

.lectura {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: #cbd5e1;
}`
    }
  },

  {
    id: 56,
    stage: 6,
    title: 'Tracking fino: letter-spacing',
    vocab: { term: 'Tracking / Letter Spacing', category: 'Tipografía CSS' },
    hook: 'Las etiquetas en mayúscula se ven apretadas y el título gigante se siente algo suelto. ¿Calibramos el espacio entre letras?',
    concept: [
      '<code>letter-spacing</code> (llamado <i>tracking</i> en diseño) ajusta la separación horizontal entre cada letra usando <code>em</code>.',
      'Las etiquetas pequeñas en mayúsculas respiran con valores positivos (<code>0.14em</code>); los títulos enormes se ven más sólidos con un toque negativo (<code>-0.02em</code>).'
    ],
    analogy: 'Es acomodar sillas en una fila: si son pequeñas y van en mayúsculas conviene separarlas; si son sillones gigantes, juntarlos un poquito los une visualmente.',
    observe: [
      'Arriba ves una etiqueta eyebrow ("EDICIÓN DE ESTUDIO") y debajo un titular grande ("Tipografía Viva").',
      'Ambos están con su espaciado por defecto (0).'
    ],
    mission: 'Agrega letter-spacing: 0.14em; a .eyebrow y letter-spacing: -0.02em; a .display.',
    steps: [
      'En .eyebrow, agrega letter-spacing: 0.14em;.',
      'En .display, agrega letter-spacing: -0.02em;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.eyebrow\\s*\\{[^}]*letter-spacing\\s*:\\s*0?\\.\\d+em',
        hint: 'Abre el tracking de .eyebrow con letter-spacing: 0.14em;'
      },
      {
        in: 'css',
        re: '\\.display\\s*\\{[^}]*letter-spacing\\s*:\\s*-0?\\.\\d+em',
        hint: 'Ajusta el tracking de .display con letter-spacing: -0.02em;'
      }
    ],
    challenges: [
      'Sube .eyebrow a 0.22em y mira ese aire editorial de revista.',
      'Prueba -0.04em en .display para un estilo de póster compacto.'
    ],
    goldenRule: 'Abre el letter-spacing (+0.14em) en etiquetas pequeñas; ciérralo (-0.02em) en títulos enormes.',
    libs: [],
    html: `<section class="poster">
  <span class="eyebrow">EDICIÓN DE ESTUDIO</span>
  <h1 class="display">Tipografía Viva</h1>
  <p class="detalle">Ajustes milimétricos que separan un boceto de una pieza profesional.</p>
</section>`,
    css: `.poster {
  width: 460px;
  padding: 28px;
  border-radius: 18px;
  background: linear-gradient(145deg, #162238, #141724);
  border: 1px solid rgba(56, 189, 248, 0.35);
}

.eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: #38bdf8;
  margin-bottom: 10px;
}

.display {
  margin: 0 0 10px;
  font-size: 42px;
  font-weight: 800;
  line-height: 1.08;
  color: #f8fafc;
}

.detalle {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.poster {
  width: 460px;
  padding: 28px;
  border-radius: 18px;
  background: linear-gradient(145deg, #162238, #141724);
  border: 1px solid rgba(56, 189, 248, 0.35);
}

.eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #38bdf8;
  margin-bottom: 10px;
}

.display {
  margin: 0 0 10px;
  font-size: 42px;
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: #f8fafc;
}

.detalle {
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: #cbd5e1;
}`
    }
  },

  {
    id: 57,
    stage: 6,
    title: 'Alineación con intención: text-align',
    vocab: { term: 'Text Alignment', category: 'Tipografía CSS' },
    hook: 'Centrar párrafos largos cansa la vista, pero centrar un título corto o alinear una firma a la derecha crea equilibrio visual.',
    concept: [
      '<code>text-align</code> alinea el texto dentro de su bloque: <code>left</code> (izquierda), <code>center</code> (centro) o <code>right</code> (derecha).',
      'Regla práctica: títulos cortos lucen bien en <code>center</code>, párrafos de lectura van en <code>left</code> y firmas o cifras en <code>right</code>.'
    ],
    analogy: 'Es como una carta formal: el encabezado va centrado arriba, el mensaje alineado a la izquierda para leer rápido, y tu firma abajo a la derecha.',
    observe: [
      'En el diploma, la cabecera, el texto y la firma están todos pegados a la izquierda.',
      'Mantendremos .resumen a la izquierda y alinearemos la cabecera y la firma según su rol.'
    ],
    mission: 'Aplica text-align: center; a .cabecera-centro y text-align: right; a .firma.',
    steps: [
      'En .cabecera-centro, cambia left por center.',
      'En .firma, cambia left por right.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.cabecera-centro\\s*\\{[^}]*text-align\\s*:\\s*center',
        hint: 'Centra .cabecera-centro con text-align: center;'
      },
      {
        in: 'css',
        re: '\\.firma\\s*\\{[^}]*text-align\\s*:\\s*right',
        hint: 'Alinea .firma a la derecha con text-align: right;'
      }
    ],
    challenges: [
      'Prueba centrar también .resumen y nota por qué es más difícil leer varias líneas centradas.',
      'Cambia la firma por tu propio nombre y ciudad.'
    ],
    goldenRule: 'Centra títulos cortos, alinea a la izquierda párrafos reales y usa la derecha para firmas o totales.',
    libs: [],
    html: `<article class="diploma">
  <header class="cabecera-centro">
    <span class="sello">CERTIFICADO</span>
    <h1>Maestría en Tipografía</h1>
  </header>
  <p class="resumen">Por dominar el ritmo, la escala, el contraste de pesos y la lectura cómoda en interfaces web modernas sin depender de librerías externas.</p>
  <p class="firma">— Dirección Académica, 2026</p>
</article>`,
    css: `.diploma {
  width: 470px;
  padding: 26px;
  border-radius: 18px;
  background: #171c28;
  border: 1px solid rgba(250, 204, 21, 0.4);
}

.cabecera-centro {
  text-align: left;
  margin-bottom: 16px;
}

.sello {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #facc15;
  margin-bottom: 6px;
}

h1 {
  margin: 0;
  font-size: 24px;
  color: #f8fafc;
}

.resumen {
  margin: 0 0 18px;
  text-align: left;
  font-size: 14px;
  line-height: 1.6;
  color: #cbd5e1;
}

.firma {
  margin: 0;
  text-align: left;
  font-size: 13px;
  font-style: italic;
  color: #fde68a;
}`,
    js: ``,
    solution: {
      css: `.diploma {
  width: 470px;
  padding: 26px;
  border-radius: 18px;
  background: #171c28;
  border: 1px solid rgba(250, 204, 21, 0.4);
}

.cabecera-centro {
  text-align: center;
  margin-bottom: 16px;
}

.sello {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #facc15;
  margin-bottom: 6px;
}

h1 {
  margin: 0;
  font-size: 24px;
  color: #f8fafc;
}

.resumen {
  margin: 0 0 18px;
  text-align: left;
  font-size: 14px;
  line-height: 1.6;
  color: #cbd5e1;
}

.firma {
  margin: 0;
  text-align: right;
  font-size: 13px;
  font-style: italic;
  color: #fde68a;
}`
    }
  },

  {
    id: 58,
    stage: 6,
    title: 'Mayúsculas y enlaces limpios',
    vocab: { term: 'Text Transform', category: 'Tipografía CSS' },
    hook: 'En el HTML escribiste la etiqueta en minúsculas y el enlace-botón todavía muestra esa raya azul debajo. ¿Lo pulimos solo con CSS?',
    concept: [
      '<code>text-transform: uppercase;</code> convierte visualmente el texto a MAYÚSCULAS sin tener que reescribir el HTML.',
      '<code>text-decoration: none;</code> elimina el subrayado por defecto de los enlaces <code>&lt;a&gt;</code> cuando los diseñas como botones o píldoras.'
    ],
    analogy: 'text-transform es un filtro de presentación instantáneo; text-decoration: none quita el subrayado escolar cuando el botón ya brilla por sí solo.',
    observe: [
      'Mira la tarjeta: la etiqueta dice "nuevo lanzamiento" en minúsculas y el botón "Explorar colección" trae subrayado.',
      'Transforma la etiqueta y limpia el botón desde el CSS.'
    ],
    mission: 'Agrega text-transform: uppercase; a .etiqueta y text-decoration: none; a .boton-link.',
    steps: [
      'Dentro de .etiqueta, añade text-transform: uppercase;.',
      'Dentro de .boton-link, añade text-decoration: none;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.etiqueta\\s*\\{[^}]*text-transform\\s*:\\s*uppercase',
        hint: 'Agrega text-transform: uppercase; en .etiqueta'
      },
      {
        in: 'css',
        re: '\\.boton-link\\s*\\{[^}]*text-decoration\\s*:\\s*none',
        hint: 'Quita el subrayado en .boton-link con text-decoration: none;'
      }
    ],
    challenges: [
      'Prueba text-transform: capitalize; en .etiqueta para ver la diferencia.',
      'Agrega text-transform: uppercase; también al botón para un look más técnico.'
    ],
    goldenRule: 'Deja el HTML con mayúsculas naturales y usa text-transform: uppercase en CSS; limpia enlaces-botón con text-decoration: none.',
    libs: [],
    html: `<article class="lanzamiento">
  <span class="etiqueta">nuevo lanzamiento</span>
  <h2>Colección Prism 2026</h2>
  <p>Paletas oscuras calibradas para lectura nocturna sin fatiga visual.</p>
  <a class="boton-link" href="#explorar">Explorar colección</a>
</article>`,
    css: `.lanzamiento {
  width: 440px;
  padding: 26px;
  border-radius: 18px;
  background: #171c28;
  border: 1px solid rgba(52, 211, 153, 0.35);
}

.etiqueta {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #34d399;
  margin-bottom: 10px;
}

h2 {
  margin: 0 0 8px;
  font-size: 24px;
  color: #f8fafc;
}

p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.55;
  color: #cbd5e1;
}

.boton-link {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 999px;
  background: #34d399;
  color: #06281e;
  font-size: 14px;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      css: `.lanzamiento {
  width: 440px;
  padding: 26px;
  border-radius: 18px;
  background: #171c28;
  border: 1px solid rgba(52, 211, 153, 0.35);
}

.etiqueta {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #34d399;
  margin-bottom: 10px;
}

h2 {
  margin: 0 0 8px;
  font-size: 24px;
  color: #f8fafc;
}

p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.55;
  color: #cbd5e1;
}

.boton-link {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 999px;
  background: #34d399;
  color: #06281e;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}`
    }
  },

  {
    id: 59,
    stage: 6,
    title: 'Jerarquía y luz con text-shadow',
    vocab: { term: 'Visual Hierarchy', category: 'Diseño UI' },
    hook: 'Tienes un eyebrow, un h1 y un párrafo inicial (.lead). ¿Los unimos en una escalera visual perfecta con un toque de luz?',
    concept: [
      '<code>text-shadow: X Y difuminado color;</code> proyecta una sombra o resplandor detrás de las letras (con <code>0 0 28px</code> creas un brillo neón limpio).',
      'La jerarquía visual nace al combinar tres niveles: <code>.eyebrow</code> pequeño y espaciado, <code>h1</code> pesado con luz, y <code>.lead</code> con buen <code>line-height</code>.'
    ],
    analogy: 'Es como iluminar un escenario: foco sutil arriba para el cartelito, reflector principal en el protagonista y luz cálida en el narrador.',
    observe: [
      'Ahora mismo el título parece plano, .eyebrow está comprimido y .lead tiene poco interlineado.',
      'Con tres ajustes coordinados, toda la portada cobrará profundidad.'
    ],
    mission: 'Agrega letter-spacing a .eyebrow, text-shadow y peso 800 a h1, y line-height: 1.6; a .lead.',
    steps: [
      'En .eyebrow, agrega letter-spacing: 0.16em;.',
      'En h1, cambia font-weight a 800 y añade text-shadow: 0 0 28px rgba(56, 189, 248, 0.5);.',
      'En .lead, cambia line-height: 1.15; por line-height: 1.6;.'
    ],
    checks: [
      {
        in: 'css',
        re: 'h1\\s*\\{[^}]*text-shadow\\s*:\\s*[^;}\\n]+',
        hint: 'Agrega text-shadow: 0 0 28px rgba(56, 189, 248, 0.5); a h1'
      },
      {
        in: 'css',
        re: '\\.eyebrow\\s*\\{[^}]*letter-spacing\\s*:\\s*0?\\.\\d+em',
        hint: 'Agrega letter-spacing: 0.16em; a .eyebrow'
      },
      {
        in: 'css',
        re: '\\.lead\\s*\\{[^}]*line-height\\s*:\\s*1\\.[5678]',
        hint: 'Sube el interlineado de .lead a line-height: 1.6;'
      }
    ],
    challenges: [
      'Cambia el color del text-shadow por rgba(167, 139, 250, 0.55) para un aura violeta.',
      'Prueba añadir una segunda sombra separada por coma en text-shadow.'
    ],
    goldenRule: 'Jerarquía = escala + peso + tracking + aire; text-shadow es el brillo final sobre el protagonista.',
    libs: [],
    html: `<section class="hero">
  <span class="eyebrow">LABORATORIO VISUAL</span>
  <h1>Domina la luz de cada palabra</h1>
  <p class="lead">Cuando cada nivel de texto cumple su rol, la pantalla se entiende en menos de un segundo.</p>
</section>`,
    css: `.hero {
  width: 480px;
  padding: 28px;
  border-radius: 18px;
  background: radial-gradient(circle at top right, #1e293b, #111521);
  border: 1px solid #2c3650;
}

.eyebrow {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #38bdf8;
  margin-bottom: 10px;
}

h1 {
  margin: 0 0 12px;
  font-size: 36px;
  font-weight: 400;
  line-height: 1.1;
  color: #f8fafc;
}

.lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.15;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.hero {
  width: 480px;
  padding: 28px;
  border-radius: 18px;
  background: radial-gradient(circle at top right, #1e293b, #111521);
  border: 1px solid #2c3650;
}

.eyebrow {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #38bdf8;
  margin-bottom: 10px;
}

h1 {
  margin: 0 0 12px;
  font-size: 36px;
  font-weight: 800;
  line-height: 1.1;
  color: #f8fafc;
  text-shadow: 0 0 28px rgba(56, 189, 248, 0.5);
}

.lead {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: #cbd5e1;
}`
    }
  },

  {
    id: 60,
    stage: 6,
    title: 'JEFE: Portada Editorial Moderna',
    vocab: { term: 'Hero Typography', category: 'Componentes UI' },
    hook: 'Esta portada de revista tiene el HTML perfecto y los colores listos, pero cero estilo tipográfico. ¿La conviertes en una pieza digna de portada?',
    concept: [
      'Una portada editorial moderna domina las 7 palancas de la etapa: <code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>line-height</code>, <code>letter-spacing</code>, <code>text-transform</code> y <code>text-align</code>.',
      'Combinar una <code>serif</code> elegante en el titular con una <code>sans-serif</code> limpia en el cuerpo crea contraste de revista profesional.'
    ],
    analogy: 'Es dirigir la portada completa de un número especial: tú decides qué grita, qué susurra, qué respira y qué se alinea al centro.',
    observe: [
      'La tarjeta ya tiene fondo degradado y colores, pero todos los textos se ven planos, pequeños y alineados igual.',
      'Usa todas las propiedades aprendidas en la etapa para transformar .portada, .eyebrow, .titular, .bajada y .cta.'
    ],
    mission: 'Estiliza la portada aplicando font-family, font-size, font-weight, line-height, letter-spacing, text-transform y text-align.',
    steps: [
      'En .portada, agrega font-family: system-ui, sans-serif; y text-align: center;.',
      'En .eyebrow, define font-size, font-weight, letter-spacing y text-transform: uppercase;.',
      'En .titular, aplica font-family: Georgia, serif;, font-size grande, font-weight: 800;, line-height: 1.1; y letter-spacing: -0.02em;.',
      'En .bajada y .cta, ajusta font-size, line-height y text-transform para cerrar la composición.'
    ],
    checks: [
      {
        in: 'css',
        re: '^(?=[\\s\\S]*font-family\\s*:)(?=[\\s\\S]*font-size\\s*:)(?=[\\s\\S]*font-weight\\s*:)',
        hint: 'Define font-family, font-size y font-weight para crear escala y carácter'
      },
      {
        in: 'css',
        re: '^(?=[\\s\\S]*line-height\\s*:)(?=[\\s\\S]*letter-spacing\\s*:)',
        hint: 'Ajusta line-height y letter-spacing para dar aire y ritmo editorial'
      },
      {
        in: 'css',
        re: '^(?=[\\s\\S]*text-transform\\s*:\\s*uppercase)(?=[\\s\\S]*text-align\\s*:\\s*(?:center|left|right))',
        hint: 'Aplica text-transform: uppercase y text-align en la portada'
      }
    ],
    challenges: [
      'Agrega un text-shadow suave al .titular para despegarlo aún más del fondo.',
      'Prueba alinear toda .portada a la izquierda (text-align: left;) y compara el estilo editorial.'
    ],
    goldenRule: 'La tipografía profesional es equilibrio entre voz (font-family), escala (font-size/weight) y aire (line-height/letter-spacing).',
    libs: [],
    html: `<section class="portada">
  <span class="eyebrow">número especial · diseño web</span>
  <h1 class="titular">El arte silencioso de las letras</h1>
  <p class="bajada">Cómo siete propiedades CSS transforman texto común en una experiencia editorial memorable.</p>
  <a class="cta" href="#leer">Leer artículo</a>
</section>`,
    css: `.portada {
  width: 500px;
  padding: 32px;
  border-radius: 20px;
  background: linear-gradient(155deg, #1b1736, #131724);
  border: 1px solid rgba(167, 139, 250, 0.4);
}

.eyebrow {
  display: inline-block;
  color: #a78bfa;
  margin-bottom: 12px;
}

.titular {
  margin: 0 0 14px;
  color: #f8fafc;
}

.bajada {
  margin: 0 0 22px;
  color: #cbd5e1;
}

.cta {
  display: inline-block;
  padding: 11px 22px;
  border-radius: 999px;
  background: #a78bfa;
  color: #130f26;
  text-decoration: none;
}`,
    js: ``,
    solution: {
      css: `.portada {
  width: 500px;
  padding: 32px;
  border-radius: 20px;
  background: linear-gradient(155deg, #1b1736, #131724);
  border: 1px solid rgba(167, 139, 250, 0.4);
  font-family: system-ui, sans-serif;
  text-align: center;
}

.eyebrow {
  display: inline-block;
  color: #a78bfa;
  margin-bottom: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.titular {
  margin: 0 0 14px;
  color: #f8fafc;
  font-family: Georgia, serif;
  font-size: 2.35rem;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.bajada {
  margin: 0 0 22px;
  color: #cbd5e1;
  font-size: 1rem;
  line-height: 1.6;
}

.cta {
  display: inline-block;
  padding: 11px 22px;
  border-radius: 999px;
  background: #a78bfa;
  color: #130f26;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
}`
    }
  }
]);
