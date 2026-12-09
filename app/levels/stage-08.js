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
  }
]);
