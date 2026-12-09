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
  }
]);
