// Etapa 7 · Color, Contraste y Fondos (Mundo 2: CSS) — niveles 61-70
LAB.addLevels([
  {
    id: 61,
    stage: 7,
    title: 'Colores por nombre y código HEX',
    vocab: { term: 'Color HEX', category: 'Color CSS' },
    hook: 'Tu tarjeta usa colores grises aburridos. ¿Le inyectamos luz eléctrica usando códigos hexadecimales?',
    concept: [
      'En CSS puedes elegir colores con palabras en inglés (como <code>tomato</code> o <code>cyan</code>), pero los diseños reales usan <b>códigos HEX</b> como <code>#38bdf8</code>.',
      'Un código HEX empieza con <code>#</code> seguido de 6 caracteres que mezclan cuánta luz roja, verde y azul tiene el color.'
    ],
    analogy: 'Escribir un nombre de color es pedir "pintura azul"; usar HEX es llevar la fórmula exacta de la tienda para que salga idéntica en cualquier pantalla.',
    observe: [
      'Mira la tarjeta en la vista previa: el título y el párrafo se ven apagados porque usan colores grises.',
      'La propiedad <code>color</code> solo cambia el color del texto, nunca el fondo.'
    ],
    mission: 'Cambia el color de h2 a #38bdf8 y el de .nota a #f8fafc usando códigos HEX.',
    steps: [
      'Ve a la pestaña CSS y busca la regla h2 { ... }.',
      'Reemplaza color: gray; por color: #38bdf8;.',
      'En .nota { ... }, reemplaza color: dimgray; por color: #f8fafc;.'
    ],
    checks: [
      {
        in: 'css',
        re: 'h2\\s*\\{[^}]*color\\s*:\\s*#38bdf8\\b',
        hint: 'En h2 cambia color: gray; por color: #38bdf8;'
      },
      {
        in: 'css',
        re: '\\.nota\\s*\\{[^}]*color\\s*:\\s*#f8fafc\\b',
        hint: 'En .nota cambia color: dimgray; por color: #f8fafc;'
      }
    ],
    challenges: [
      'Prueba otros HEX vibrantes en h2 como #f472b6 (rosa neón) o #facc15 (amarillo solar).',
      'Escribe color: coral; para comprobar cómo funcionan los nombres de color en CSS.'
    ],
    goldenRule: 'color pinta el texto y los códigos HEX (#rrggbb) te dan millones de tonos exactos.',
    libs: [],
    html: `<article class="ficha">
  <h2>Sistema de Color</h2>
  <p class="nota">Los códigos hexadecimales mantienen la misma tinta en todo tu sitio.</p>
</article>`,
    css: `.ficha {
  width: 300px;
  padding: 24px;
  border-radius: 16px;
  background-color: #1e293b;
  border: 1px solid #334155;
}

h2 {
  margin: 0 0 10px 0;
  font-size: 22px;
  color: gray;
}

.nota {
  margin: 0;
  line-height: 1.5;
  color: dimgray;
}`,
    js: ``,
    solution: {
      css: `.ficha {
  width: 300px;
  padding: 24px;
  border-radius: 16px;
  background-color: #1e293b;
  border: 1px solid #334155;
}

h2 {
  margin: 0 0 10px 0;
  font-size: 22px;
  color: #38bdf8;
}

.nota {
  margin: 0;
  line-height: 1.5;
  color: #f8fafc;
}`
    }
  }
]);
