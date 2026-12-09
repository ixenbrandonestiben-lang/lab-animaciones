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
  },

  {
    id: 22,
    stage: 3,
    title: 'Enlace con estilo de botón y pista',
    vocab: { term: 'Link CTA', category: 'Componentes UI' },
    hook: 'A veces un enlace debe gritar "¡Haz clic aquí!" como un botón de llamada a la acción.',
    concept: [
      'Con <code>class="cta-link"</code> conectas un enlace normal a un diseño llamativo de botón.',
      'El atributo <code>title="..."</code> muestra una pequeña etiqueta de ayuda cuando dejas el cursor encima.'
    ],
    analogy: 'Es como ponerle un cartel luminoso a una puerta y una plaquita que explica qué hay detrás al acercarte.',
    observe: [
      'El enlace "Explorar ruta" se ve como texto simple debajo del título.',
      'En CSS ya existe la clase .cta-link esperando vestirse de botón degradado.'
    ],
    mission: 'Agrega class="cta-link" y un atributo title="..." al enlace <a>.',
    steps: [
      'Dentro de la etiqueta <a>, agrega class="cta-link".',
      'Agrega también title="Ir a la sección de ruta" antes de cerrar >.'
    ],
    checks: [
      {
        in: 'html',
        re: '<a[^>]*class=["\'][^"\']*\\bcta-link\\b[^"\']*["\'][^>]*>',
        hint: 'Agrega class="cta-link" dentro de la etiqueta <a>'
      },
      {
        in: 'html',
        re: '<a[^>]*title=["\'][^"\']+["\'][^>]*>',
        hint: 'Agrega un atributo title="Descripción" al enlace <a>'
      }
    ],
    challenges: [
      'Deja el cursor quieto 1 segundo sobre el botón para ver aparecer el tooltip del title.',
      'Cambia el texto del title por una pista divertida.'
    ],
    goldenRule: 'Usa <code>&lt;a&gt;</code> con clase CTA cuando navegas a un sitio, y <code>title</code> para dar pistas extra al cursor.',
    libs: [],
    html: `<div class="hero">
  <h2>Aventura Frontend</h2>
  <a href="#ruta">Explorar ruta</a>
</div>`,
    css: `.hero {
  text-align: center;
  display: grid;
  gap: 14px;
  justify-items: center;
}
.cta-link {
  padding: 12px 24px;
  border-radius: 999px;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  color: #0f172a;
  font-weight: 800;
  text-decoration: none;
}`,
    js: ``,
    solution: {
      html: `<div class="hero">
  <h2>Aventura Frontend</h2>
  <a href="#ruta" class="cta-link" title="Ir a la sección de ruta">Explorar ruta</a>
</div>`
    }
  },

  {
    id: 23,
    stage: 3,
    title: 'Tu primer botón interactivo',
    vocab: { term: 'Button Element', category: 'Interacción UI' },
    hook: 'Un <a> te lleva a otro lugar, pero un <button> dispara acciones ahí mismo. ¡Dale poder de clic!',
    concept: [
      'La etiqueta <code>&lt;button&gt;</code> representa un botón real que entiende teclado, clic y lectores de pantalla.',
      'Escribir <code>type="button"</code> evita que envíe formularios por accidente.'
    ],
    analogy: 'Si <code>&lt;a&gt;</code> es una puerta que abre otro cuarto, <code>&lt;button&gt;</code> es el timbre que enciende la luz donde estás.',
    observe: [
      'La caja tiene un título, pero falta el botón físico debajo.',
      'En CSS ya preparamos el efecto 3D que se hunde cuando presionas cualquier button.'
    ],
    mission: 'Agrega un botón <button type="button">Activar turbo</button> dentro del div .panel.',
    steps: [
      'Haz clic en una línea nueva debajo del <p>.',
      'Escribe <button type="button">Activar turbo</button>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<button[^>]*type=["\']button["\'][^>]*>\\s*[^<\\s][^<]*</button>',
        hint: 'Agrega <button type="button">Activar turbo</button> dentro de .panel'
      }
    ],
    challenges: [
      'Mantén presionado el botón con el mouse para sentir el efecto físico de hundimiento.',
      'Cambia el texto del botón por "Lanzar cohete 🚀".'
    ],
    goldenRule: 'Para acciones en la misma pantalla usa <code>&lt;button type="button"&gt;</code>, nunca un <code>&lt;div&gt;</code> clickable.',
    libs: [],
    html: `<div class="panel">
  <h2>Cabina de Mando</h2>
  <p>Motor listo para despegar.</p>
</div>`,
    css: `.panel {
  padding: 22px 28px;
  border-radius: 16px;
  background: #1a1f2e;
  border: 1px solid #334155;
  text-align: center;
}
button {
  padding: 12px 22px;
  border: none;
  border-radius: 10px;
  background: #22c55e;
  color: #052e16;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 5px 0 #15803d;
}
button:active {
  transform: translateY(4px);
  box-shadow: 0 1px 0 #15803d;
}`,
    js: ``,
    solution: {
      html: `<div class="panel">
  <h2>Cabina de Mando</h2>
  <p>Motor listo para despegar.</p>
  <button type="button">Activar turbo</button>
</div>`
    }
  }
]);
