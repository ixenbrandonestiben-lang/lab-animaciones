// Etapa 3 · Enlaces, Botones y Listas (Mundo 1: HTML Navegación) — niveles 21-30
LAB.addLevels([
  {
    id: 21,
    stage: 3,
    title: 'Tu primer enlace interno',
    vocab: { term: 'Anchor Link', category: 'Navegación HTML' },
    hook: 'Un texto normal solo se lee. ¿Lo convertimos en un portal que salta directo a otra parte de la página?',
    concept: [
      'La etiqueta <code>&lt;a&gt;</code> (de <i>anchor</i>, ancla) crea enlaces clickables.',
      'El atributo <code>href="#destino"</code> le dice a dónde viajar: el símbolo <code>#</code> apunta al elemento con <code>id="destino"</code>.'
    ],
    analogy: 'Es como un marcador en un libro: tocas el índice y saltas directo a la página exacta.',
    observe: [
      'Mira la vista previa: arriba dice "Ir a la meta" sin enlace y abajo está la tarjeta #destino.',
      'En CSS ya dejamos listo el brillo azul para cualquier etiqueta <a> que agregues.'
    ],
    mission: 'Convierte el texto "Ir a la meta" en un enlace <a href="#destino">Ir a la meta</a>.',
    steps: [
      'En la pestaña HTML, reemplaza el <span> por <a href="#destino">.',
      'Cierra la etiqueta con </a> al final de "Ir a la meta".'
    ],
    checks: [
      {
        in: 'html',
        re: '<a[^>]*href=["\']#destino["\'][^>]*>\\s*[^<\\s][^<]*</a>',
        hint: 'Usa <a href="#destino">Ir a la meta</a> para enlazar al id destino'
      }
    ],
    challenges: [
      'Haz clic en el enlace y observa cómo salta directo a la caja inferior.',
      'Cambia el texto del enlace por "Saltar al premio 🚀".'
    ],
    goldenRule: 'Todo enlace necesita un destino: <code>&lt;a href="..."&gt;texto&lt;/a&gt;</code>.',
    libs: [],
    html: `<div class="escena">
  <span>Ir a la meta</span>
  <div id="destino">🎯 ¡Llegaste a la meta!</div>
</div>`,
    css: `.escena {
  display: grid;
  gap: 72px;
  text-align: center;
}
a {
  color: #38bdf8;
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
  border-bottom: 2px solid #38bdf8;
}
#destino {
  padding: 16px 22px;
  border-radius: 12px;
  background: #1e293b;
  border: 2px solid #22d3ee;
}`,
    js: ``,
    solution: {
      html: `<div class="escena">
  <a href="#destino">Ir a la meta</a>
  <div id="destino">🎯 ¡Llegaste a la meta!</div>
</div>`
    }
  }
]);
