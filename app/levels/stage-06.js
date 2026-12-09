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
  }
]);
