// Etapa 8 · Modelo de Caja (Box Model) (Mundo 2: CSS) — niveles 71-80
LAB.addLevels([
  {
    id: 71,
    stage: 8,
    title: 'Dimensiones exactas con width y height',
    vocab: { term: 'Width & Height', category: 'Box Model' },
    hook: 'Tu caja mide apenas lo que ocupa su texto. ¿Le damos un tamaño fijo en píxeles para que domine el espacio?',
    concept: [
      'Todo elemento en HTML es una caja rectangular. Por defecto, muchas cajas se ajustan al tamaño mínimo de su contenido.',
      'Con <code>width</code> fijas el ancho horizontal y con <code>height</code> fijas la altura vertical en píxeles (<code>px</code>).'
    ],
    analogy: 'Es como cortar un panel de vidrio a medida: tú decides exactamente cuántos píxeles mide de ancho y cuántos de alto.',
    observe: [
      'En la vista previa, .modulo está apretado alrededor de las palabras "MÓDULO A1".',
      'Fíjate cómo el contenedor crece al instante cuando escribes medidas explícitas.'
    ],
    mission: 'Agrega width: 240px; y height: 120px; dentro de .modulo.',
    steps: [
      'Ve a la pestaña CSS y haz clic dentro de .modulo { ... }.',
      'Agrega la línea width: 240px;.',
      'Agrega debajo la línea height: 120px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.modulo\\s*\\{[^}]*width\\s*:\\s*\\d+px',
        hint: 'Agrega width: 240px; dentro de .modulo'
      },
      {
        in: 'css',
        re: '\\.modulo\\s*\\{[^}]*height\\s*:\\s*\\d+px',
        hint: 'Agrega height: 120px; dentro de .modulo'
      }
    ],
    challenges: [
      'Pon el mismo valor en width y height (por ejemplo 160px) para formar un cuadrado exacto.',
      'Prueba width: 340px; y height: 56px; para convertir la caja en un banner alargado.'
    ],
    goldenRule: 'width controla el ancho (eje X) y height controla el alto (eje Y) de la caja.',
    libs: [],
    html: `<div class="modulo">MÓDULO A1</div>`,
    css: `.modulo {
  display: grid;
  place-items: center;
  border-radius: 14px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  letter-spacing: 1px;
}`,
    js: ``,
    solution: {
      css: `.modulo {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  letter-spacing: 1px;
}`
    }
  },

  {
    id: 72,
    stage: 8,
    title: 'Aire interior con padding uniforme',
    vocab: { term: 'Inner Padding', category: 'Box Model' },
    hook: 'El texto está pegado contra el borde como si no pudiera respirar. ¿Le abrimos un colchón interior?',
    concept: [
      '<code>padding</code> es el espacio interior entre el borde de la caja y el contenido que vive dentro.',
      'Cuando pones un solo valor, como <code>padding: 24px;</code>, agregas exactamente el mismo aire arriba, abajo, a la izquierda y a la derecha.'
    ],
    analogy: 'El padding es el relleno de espuma dentro de una caja de envío: protege el contenido para que no choque contra las paredes.',
    observe: [
      'Mira cómo las letras de .aviso rozan el borde azul por los cuatro lados.',
      'Observa cómo cambia la sensación de orden en cuanto le das aire interior.'
    ],
    mission: 'Agrega padding: 24px; dentro de .aviso para darle espacio interior uniforme.',
    steps: [
      'Abre la pestaña CSS y entra en .aviso { ... }.',
      'Agrega la propiedad padding: 24px; antes de cerrar la llave.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.aviso\\s*\\{[^}]*padding\\s*:\\s*[1-9]\\d*px',
        hint: 'Agrega padding: 24px; dentro de .aviso'
      }
    ],
    challenges: [
      'Sube el valor a padding: 40px; para crear una tarjeta con mucho aire minimalista.',
      'Bájalo a padding: 4px; y comprueba lo incómodo que se vuelve leer sin espacio interior.'
    ],
    goldenRule: 'padding crea aire por DENTRO de la caja, separando el contenido de su borde.',
    libs: [],
    html: `<div class="aviso">Sistema en línea y funcionando al 100%.</div>`,
    css: `.aviso {
  width: 280px;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  background-color: #1e293b;
  color: #f8fafc;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.aviso {
  width: 280px;
  padding: 24px;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  background-color: #1e293b;
  color: #f8fafc;
  line-height: 1.5;
}`
    }
  },

  {
    id: 73,
    stage: 8,
    title: 'padding abreviado: vertical y horizontal',
    vocab: { term: 'Padding Shorthand', category: 'Box Model' },
    hook: 'Un botón necesita más aire a los lados que arriba y abajo. ¿Cómo lo escribimos en una sola línea?',
    concept: [
      'Cuando escribes <b>dos valores</b> en <code>padding: 12px 28px;</code>, el primero manda arriba/abajo (vertical) y el segundo a izquierda/derecha (horizontal).',
      'Este atajo evita escribir cuatro líneas separadas (<code>padding-top</code>, <code>padding-right</code>, etc.) y deja botones mucho más proporcionados.'
    ],
    analogy: 'Es como cortar un sándwich rectangular: poco borde arriba y abajo, pero buen espacio cómodo a los costados.',
    observe: [
      'El botón .pildora tiene padding: 6px; parejo, por eso se ve apretado en los extremos.',
      'Con dos valores distintos se estirará lateralmente con elegancia.'
    ],
    mission: 'Cambia el padding de .pildora a dos valores: 12px vertical y 28px horizontal (padding: 12px 28px;).',
    steps: [
      'En CSS busca la regla .pildora { ... }.',
      'Reemplaza padding: 6px; por padding: 12px 28px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.pildora\\s*\\{[^}]*padding\\s*:\\s*\\d+px\\s+\\d+px',
        hint: 'Usa dos valores en .pildora, por ejemplo padding: 12px 28px;'
      }
    ],
    challenges: [
      'Prueba cuatro valores en sentido horario (arriba, derecha, abajo, izquierda): padding: 10px 32px 14px 32px;.',
      'Prueba invertirlos: padding: 28px 12px; y observa por qué casi nunca se usa en botones.'
    ],
    goldenRule: 'padding: V H; asigna aire vertical primero y horizontal después en una sola línea.',
    libs: [],
    html: `<button class="pildora">Activar Escudo</button>`,
    css: `.pildora {
  padding: 6px;
  border: none;
  border-radius: 999px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `.pildora {
  padding: 12px 28px;
  border: none;
  border-radius: 999px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`
    }
  }
]);
