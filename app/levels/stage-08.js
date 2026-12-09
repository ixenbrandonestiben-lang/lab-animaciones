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
  },

  {
    id: 74,
    stage: 8,
    title: 'Separar cajas vecinas con margin',
    vocab: { term: 'Outer Margin', category: 'Box Model' },
    hook: 'Estos tres elementos están pegados bloque contra bloque. ¿Les damos espacio personal por fuera?',
    concept: [
      'Si <code>padding</code> empuja hacia adentro, <code>margin</code> empuja hacia afuera para separar una caja de sus vecinas.',
      'Puedes usar <code>margin-bottom: 16px;</code> para separar hacia abajo, o <code>margin: 16px 0;</code> para dar espacio arriba y abajo.'
    ],
    analogy: 'El margin es la distancia de seguridad entre coches estacionados: no cambia el tamaño del coche, solo evita que choquen entre sí.',
    observe: [
      'Las tres tarjetas .item se tocan borde con borde formando un bloque pegado.',
      'El espacio exterior es transparente: deja ver el fondo oscuro detrás.'
    ],
    mission: 'Agrega margin-bottom: 16px; (o margin: 16px 0;) dentro de .item para separar los elementos.',
    steps: [
      'Ve a la pestaña CSS y entra en .item { ... }.',
      'Agrega la línea margin-bottom: 16px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.item\\s*\\{[^}]*margin(?:-bottom|-top)?\\s*:\\s*[1-9]\\d*px',
        hint: 'Agrega margin-bottom: 16px; dentro de .item'
      }
    ],
    challenges: [
      'Prueba usar margin: 16px 24px; y observa cómo también se encogen respecto a los lados.',
      'Usa .item:last-child { margin-bottom: 0; } para quitar el margen sobrante del último elemento.'
    ],
    goldenRule: 'padding separa por dentro; margin separa por fuera entre cajas vecinas.',
    libs: [],
    html: `<div class="lista">
  <div class="item">Elemento 1 · Sensor térmico</div>
  <div class="item">Elemento 2 · Escudo orbital</div>
  <div class="item">Elemento 3 · Propulsor iónico</div>
</div>`,
    css: `.lista {
  width: 300px;
}

.item {
  padding: 14px 18px;
  border: 1px solid #334155;
  border-radius: 10px;
  background-color: #1e293b;
  color: #e2e8f0;
  font-weight: 600;
}`,
    js: ``,
    solution: {
      css: `.lista {
  width: 300px;
}

.item {
  padding: 14px 18px;
  margin-bottom: 16px;
  border: 1px solid #334155;
  border-radius: 10px;
  background-color: #1e293b;
  color: #e2e8f0;
  font-weight: 600;
}`
    }
  },

  {
    id: 75,
    stage: 8,
    title: 'Centrado clásico con margin: 0 auto',
    vocab: { term: 'Auto Centering', category: 'Box Model' },
    hook: 'El bloque mide 220px dentro de una caja más ancha, pero está pegado a la izquierda. ¿Cómo lo centras sin Flexbox?',
    concept: [
      'Cuando una caja de bloque tiene un <code>width</code> definido menor que su contenedor, sobra espacio libre a la derecha.',
      'Al escribir <code>margin: 0 auto;</code>, le dices al navegador: <code>0</code> arriba y abajo, y reparte automáticamente el espacio sobrante por igual a izquierda y derecha.'
    ],
    analogy: 'Es como colgar un cuadro de 50 cm en una pared de 1 metro calculando que quede exactamente el mismo margen vacío a ambos lados.',
    observe: [
      'Mira la caja punteada .contenedor: dentro vive .bloque con width: 220px; pegado a la izquierda.',
      'Sin width definido, margin: 0 auto no tendría espacio sobrante que repartir.'
    ],
    mission: 'Agrega margin: 0 auto; dentro de .bloque para centrarlo horizontalmente.',
    steps: [
      'Abre la pestaña CSS y ubica .bloque { ... }.',
      'Agrega la línea margin: 0 auto; dentro de .bloque.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.bloque\\s*\\{[^}]*margin\\s*:\\s*0(?:px)?\\s+auto\\b',
        hint: 'Agrega margin: 0 auto; dentro de .bloque'
      }
    ],
    challenges: [
      'Cambia margin: 0 auto; por margin: 24px auto; para centrar y además dar aire arriba y abajo.',
      'Prueba quitar width: 220px; temporalmente para comprobar que sin ancho fijo no se centra.'
    ],
    goldenRule: 'Un bloque con width fijo se centra horizontalmente en una línea con margin: 0 auto;.',
    libs: [],
    html: `<div class="contenedor">
  <div class="bloque">Centrado clásico</div>
</div>`,
    css: `.contenedor {
  width: 420px;
  padding: 24px;
  border: 2px dashed #475569;
  border-radius: 16px;
}

.bloque {
  width: 220px;
  padding: 16px;
  border-radius: 12px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  text-align: center;
}`,
    js: ``,
    solution: {
      css: `.contenedor {
  width: 420px;
  padding: 24px;
  border: 2px dashed #475569;
  border-radius: 16px;
}

.bloque {
  width: 220px;
  padding: 16px;
  margin: 0 auto;
  border-radius: 12px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  text-align: center;
}`
    }
  }
]);
