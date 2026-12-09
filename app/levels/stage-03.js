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
  },

  {
    id: 24,
    stage: 3,
    title: 'Botones por estado y rol',
    vocab: { term: 'Disabled State', category: 'Interacción UI' },
    hook: 'No todos los botones mandan igual: uno invita a actuar y otro avisa que aún está bloqueado.',
    concept: [
      'Las clases como <code>primario</code> y <code>secundario</code> distinguen la acción principal de las opciones extra.',
      'El atributo <code>disabled</code> apaga el botón: bloquea clics y activa el estilo <code>:disabled</code> de CSS.'
    ],
    analogy: 'Es como en un videojuego: el botón de "Jugar" brilla encendido y el de "Jefe Final" aparece gris con candado.',
    observe: [
      'Ahora ves dos botones grises iguales sin jerarquía ni bloqueo.',
      'En CSS ya esperan las clases .btn, .primario, .secundario y el estado :disabled.'
    ],
    mission: 'Pon class="btn primario" al primer botón y class="btn secundario" disabled al segundo.',
    steps: [
      'En el primer <button>, agrega class="btn primario".',
      'En el segundo <button>, agrega class="btn secundario" y el atributo disabled.'
    ],
    checks: [
      {
        in: 'html',
        re: '<button[^>]*class=["\'][^"\']*\\bbtn\\b[^"\']*\\bprimario\\b[^"\']*["\'][^>]*>',
        hint: 'Agrega class="btn primario" al primer botón'
      },
      {
        in: 'html',
        re: '<button[^>]*class=["\'][^"\']*\\bbtn\\b[^"\']*\\bsecundario\\b[^"\']*["\'][^>]*>',
        hint: 'Agrega class="btn secundario" al segundo botón'
      },
      {
        in: 'html',
        re: '<button[^>]*\\bdisabled\\b[^>]*>',
        hint: 'Agrega el atributo disabled al botón secundario'
      }
    ],
    challenges: [
      'Intenta hacer clic en el botón bloqueado y nota el cursor de prohibido.',
      'Prueba quitar disabled un segundo para ver cómo cambia su color.'
    ],
    goldenRule: 'Usa clases para jerarquía visual y el atributo <code>disabled</code> cuando una acción no esté disponible.',
    libs: [],
    html: `<div class="acciones">
  <button type="button">Guardar</button>
  <button type="button">Publicar</button>
</div>`,
    css: `.acciones {
  display: flex;
  gap: 12px;
}
.btn {
  padding: 12px 20px;
  border-radius: 10px;
  font-weight: 700;
  border: 2px solid transparent;
  cursor: pointer;
}
.primario {
  background: #6366f1;
  color: #ffffff;
}
.secundario {
  background: transparent;
  border-color: #64748b;
  color: #cbd5e1;
}
.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`,
    js: ``,
    solution: {
      html: `<div class="acciones">
  <button type="button" class="btn primario">Guardar</button>
  <button type="button" class="btn secundario" disabled>Publicar</button>
</div>`
    }
  },

  {
    id: 25,
    stage: 3,
    title: 'Lista con viñetas',
    vocab: { term: 'Unordered List', category: 'Estructura HTML' },
    hook: 'Cuando el orden no importa —como tu mochila de viaje—, las viñetas ponen orden al instante.',
    concept: [
      '<code>&lt;ul&gt;</code> (<i>unordered list</i>) crea una lista con viñetas o puntos.',
      'Cada elemento dentro debe ir envuelto en su propia etiqueta <code>&lt;li&gt;</code> (<i>list item</i>).'
    ],
    analogy: '<code>&lt;ul&gt;</code> es la bolsa donde guardas objetos y cada <code>&lt;li&gt;</code> es una etiqueta para cada objeto.',
    observe: [
      'Ves la tarjeta "Mochila" vacía esperando tus artículos.',
      'CSS ya dio color azul a las viñetas y separó cada fila cómodamente.'
    ],
    mission: 'Crea una lista <ul> con al menos tres elementos <li> dentro de .tarjeta.',
    steps: [
      'Debajo del <h2>, abre <ul> y en la línea siguiente ciérralo con </ul>.',
      'Adentro agrega tres líneas con <li>Linterna</li>, <li>Mapa</li> y <li>Agua</li>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<ul[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*</ul>',
        hint: 'Agrega un <ul> con al menos 3 etiquetas <li> adentro'
      }
    ],
    challenges: [
      'Agrega un cuarto <li> con tu objeto favorito de supervivencia.',
      'Prueba poner emojis al inicio de cada <li>.'
    ],
    goldenRule: 'Dentro de <code>&lt;ul&gt;</code> solo deben vivir hijos directos <code>&lt;li&gt;</code>.',
    libs: [],
    html: `<div class="tarjeta">
  <h2>Mochila</h2>
</div>`,
    css: `.tarjeta {
  width: 260px;
  padding: 20px 24px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
}
h2 {
  margin: 0 0 12px;
  color: #38bdf8;
}
ul {
  margin: 0;
  padding-left: 20px;
  display: grid;
  gap: 8px;
}
li::marker {
  color: #38bdf8;
}`,
    js: ``,
    solution: {
      html: `<div class="tarjeta">
  <h2>Mochila</h2>
  <ul>
    <li>Linterna</li>
    <li>Mapa</li>
    <li>Agua</li>
  </ul>
</div>`
    }
  },

  {
    id: 26,
    stage: 3,
    title: 'Lista numerada paso a paso',
    vocab: { term: 'Ordered List', category: 'Estructura HTML' },
    hook: 'En una receta o tutorial el orden sí importa: primero hierves el agua, luego sirves.',
    concept: [
      '<code>&lt;ol&gt;</code> (<i>ordered list</i>) funciona igual que <code>&lt;ul&gt;</code>, pero numera cada <code>&lt;li&gt;</code> automáticamente (1, 2, 3...).',
      'Si cambias o agregas un paso en medio, HTML recalcula todos los números por ti.'
    ],
    analogy: '<code>&lt;ul&gt;</code> es una bolsa de compras; <code>&lt;ol&gt;</code> es el instructivo armado paso 1, 2 y 3.',
    observe: [
      'Ahora los pasos de la receta muestran puntos en vez de números.',
      'En CSS ya pintamos los números de color dorado para <ol>.'
    ],
    mission: 'Cambia <ul> y </ul> por <ol> y </ol> para convertir los pasos en lista numerada.',
    steps: [
      'Reemplaza la etiqueta de apertura <ul> por <ol>.',
      'Reemplaza la etiqueta de cierre </ul> por </ol>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<ol[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*</ol>',
        hint: 'Usa <ol> y </ol> alrededor de los elementos <li>'
      },
      {
        in: 'html',
        re: '<ul\\b',
        not: true,
        hint: 'Reemplaza <ul> por <ol>, no dejes el <ul> anterior'
      }
    ],
    challenges: [
      'Agrega un cuarto paso <li>Disfrutar</li> y mira cómo aparece el número 4 solo.',
      'Agrega el atributo start="5" en <ol start="5"> para empezar desde 5.'
    ],
    goldenRule: 'Usa <code>&lt;ol&gt;</code> cuando el orden importa y <code>&lt;ul&gt;</code> cuando los elementos son equivalentes.',
    libs: [],
    html: `<div class="tarjeta">
  <h2>Receta rápida</h2>
  <ul>
    <li>Hervir agua</li>
    <li>Agregar café</li>
    <li>Servir caliente</li>
  </ul>
</div>`,
    css: `.tarjeta {
  width: 260px;
  padding: 20px 24px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
}
h2 {
  margin: 0 0 12px;
  color: #fbbf24;
}
ol {
  margin: 0;
  padding-left: 22px;
  display: grid;
  gap: 8px;
}
ol li::marker {
  color: #fbbf24;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      html: `<div class="tarjeta">
  <h2>Receta rápida</h2>
  <ol>
    <li>Hervir agua</li>
    <li>Agregar café</li>
    <li>Servir caliente</li>
  </ol>
</div>`
    }
  },

  {
    id: 27,
    stage: 3,
    title: 'Listas dentro de listas',
    vocab: { term: 'Nested List', category: 'Estructura HTML' },
    hook: '¿Y si un tema tiene subtemas? Puedes meter una lista completa adentro de un solo elemento.',
    concept: [
      'Una <b>lista anidada</b> nace al colocar un nuevo <code>&lt;ul&gt;</code> justo dentro de un <code>&lt;li&gt;</code>, antes de su <code>&lt;/li&gt;</code>.',
      'Mantén 2 espacios extra por cada nivel para ver al instante qué pertenece a qué.'
    ],
    analogy: 'Es como una carpeta dentro de otra carpeta en tu computadora.',
    observe: [
      'El temario muestra "Frontend" y "Backend" al mismo nivel.',
      'CSS ya prepara círculos huecos para la sublista que pongas dentro de un <li>.'
    ],
    mission: 'Anida un <ul> con <li>HTML</li> y <li>CSS</li> dentro del <li> de Frontend.',
    steps: [
      'Abre una nueva línea después de Frontend (antes de </li>).',
      'Agrega un <ul> con <li>HTML</li> y <li>CSS</li> bien indentado.'
    ],
    checks: [
      {
        in: 'html',
        re: '<li[^>]*>[\\s\\S]*<ul[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*</ul>[\\s\\S]*</li>',
        hint: 'Coloca el segundo <ul> dentro de un <li>, antes de cerrar </li>'
      }
    ],
    challenges: [
      'Agrega también una sublista dentro de Backend con Node y SQL.',
      'Revisa que cada hijo tenga 2 espacios más que su padre.'
    ],
    goldenRule: 'Una sublista siempre vive dentro de un <code>&lt;li&gt;</code>, nunca suelta entre dos <code>&lt;li&gt;</code>.',
    libs: [],
    html: `<div class="tarjeta">
  <h2>Temario Web</h2>
  <ul>
    <li>Frontend</li>
    <li>Backend</li>
  </ul>
</div>`,
    css: `.tarjeta {
  width: 260px;
  padding: 20px 24px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
}
h2 {
  margin: 0 0 12px;
  color: #c084fc;
}
ul {
  margin: 4px 0;
  padding-left: 20px;
  display: grid;
  gap: 6px;
}
li ul {
  color: #94a3b8;
  list-style-type: circle;
}`,
    js: ``,
    solution: {
      html: `<div class="tarjeta">
  <h2>Temario Web</h2>
  <ul>
    <li>
      Frontend
      <ul>
        <li>HTML</li>
        <li>CSS</li>
      </ul>
    </li>
    <li>Backend</li>
  </ul>
</div>`
    }
  },

  {
    id: 28,
    stage: 3,
    title: 'Lista de definiciones clave-valor',
    vocab: { term: 'Description List', category: 'HTML Semántico' },
    hook: 'Fichas técnicas, glosarios o especificaciones: cuando cada dato tiene nombre y valor, hay una etiqueta especial.',
    concept: [
      '<code>&lt;dl&gt;</code> (<i>description list</i>) envuelve pares de término y definición.',
      '<code>&lt;dt&gt;</code> es el nombre del dato (término) y <code>&lt;dd&gt;</code> es su descripción o valor.'
    ],
    analogy: 'Es como un diccionario: <code>&lt;dt&gt;</code> es la palabra en negrita y <code>&lt;dd&gt;</code> es lo que significa debajo.',
    observe: [
      'Ves el encabezado "Ficha del Robot" esperando sus especificaciones.',
      'En CSS ya diseñamos <dt> como etiqueta brillante y <dd> como su valor alineado.'
    ],
    mission: 'Agrega un <dl> con al menos dos pares de <dt> y <dd> dentro de .ficha.',
    steps: [
      'Debajo del <h2>, abre <dl> y ciérralo con </dl>.',
      'Adentro agrega <dt>Modelo</dt> con <dd>RX-78</dd>, y otro par <dt>/<dd>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<dl[^>]*>[\\s\\S]*<dt[^>]*>[^<]+</dt>[\\s\\S]*<dd[^>]*>[^<]+</dd>[\\s\\S]*<dt[^>]*>[^<]+</dt>[\\s\\S]*<dd[^>]*>[^<]+</dd>[\\s\\S]*</dl>',
        hint: 'Agrega un <dl> con al menos dos pares <dt>Nombre</dt> y <dd>Valor</dd>'
      }
    ],
    challenges: [
      'Agrega un tercer par <dt>Energía</dt> y <dd>100%</dd>.',
      'Cambia los valores para inventar tu propia nave o personaje.'
    ],
    goldenRule: 'Usa <code>&lt;dl&gt;</code> con <code>&lt;dt&gt;</code> (término) y <code>&lt;dd&gt;</code> (valor) para fichas técnicas y glosarios.',
    libs: [],
    html: `<div class="ficha">
  <h2>Ficha del Robot</h2>
</div>`,
    css: `.ficha {
  width: 280px;
  padding: 20px 24px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
}
h2 {
  margin: 0 0 12px;
  color: #34d399;
}
dt {
  font-size: 12px;
  text-transform: uppercase;
  color: #94a3b8;
}
dd {
  margin: 2px 0 10px;
  font-weight: 700;
  color: #f8fafc;
}`,
    js: ``,
    solution: {
      html: `<div class="ficha">
  <h2>Ficha del Robot</h2>
  <dl>
    <dt>Modelo</dt>
    <dd>RX-78</dd>
    <dt>Velocidad</dt>
    <dd>Mach 2</dd>
  </dl>
</div>`
    }
  },

  {
    id: 29,
    stage: 3,
    title: 'Barra de navegación profesional',
    vocab: { term: 'Navbar Menu', category: 'Patrones Web' },
    hook: 'Los menús de cualquier sitio real combinan una zona semántica <nav> con una lista <ul> horizontal.',
    concept: [
      '<code>&lt;nav&gt;</code> le avisa a navegadores y lectores de pantalla: "aquí está el menú principal".',
      'Meter los <code>&lt;a&gt;</code> dentro de <code>&lt;ul&gt;</code> y <code>&lt;li&gt;</code> ordena los enlaces como un equipo listo para Flexbox.'
    ],
    analogy: '<code>&lt;nav&gt;</code> es la señal de tránsito del menú; <code>&lt;ul&gt;</code> y <code>&lt;li&gt;</code> son los carriles donde circula cada enlace.',
    observe: [
      'Ahora los tres enlaces están sueltos sin lista dentro del <nav>.',
      'El CSS ya tiene reglas para nav ul y nav a que los convertirán en píldoras al instante.'
    ],
    mission: 'Envuelve los enlaces dentro de <ul> y cada <a> dentro de su propio <li>.',
    steps: [
      'Dentro de <nav class="menu">, abre <ul> y ciérralo al final.',
      'Envuelve cada etiqueta <a> dentro de <li>...</li>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<nav[^>]*>[\\s\\S]*<ul[^>]*>[\\s\\S]*<li[^>]*>[\\s\\S]*<a[^>]*>[\\s\\S]*</a>[\\s\\S]*</li>[\\s\\S]*</ul>[\\s\\S]*</nav>',
        hint: 'Coloca una lista <ul> con elementos <li><a>...</a></li> dentro de <nav>'
      },
      {
        in: 'html',
        re: '([\\s\\S]*<li[^>]*>[\\s\\S]*?<a[^>]*>){3}',
        hint: 'Asegúrate de envolver los 3 enlaces en etiquetas <li>'
      }
    ],
    challenges: [
      'Pasa el mouse sobre cada enlace para ver el fondo iluminado.',
      'Agrega un cuarto <li><a href="#blog">Blog</a></li> al menú.'
    ],
    goldenRule: 'El estándar de oro para menús web es <code>&lt;nav&gt; + &lt;ul&gt; + &lt;li&gt; + &lt;a&gt;</code>.',
    libs: [],
    html: `<nav class="menu">
  <a href="#inicio">Inicio</a>
  <a href="#proyectos">Proyectos</a>
  <a href="#contacto">Contacto</a>
</nav>`,
    css: `.menu {
  padding: 10px 14px;
  border-radius: 999px;
  background: #1a1f2e;
  border: 1px solid #334155;
}
.menu ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 8px;
}
.menu a {
  display: block;
  padding: 8px 14px;
  border-radius: 999px;
  color: #cbd5e1;
  text-decoration: none;
}
.menu a:hover {
  background: #38bdf8;
  color: #0f172a;
}`,
    js: ``,
    solution: {
      html: `<nav class="menu">
  <ul>
    <li><a href="#inicio">Inicio</a></li>
    <li><a href="#proyectos">Proyectos</a></li>
    <li><a href="#contacto">Contacto</a></li>
  </ul>
</nav>`
    }
  },

  {
    id: 30,
    stage: 3,
    title: 'JEFE: Barra Navbar + Lista de Acciones',
    vocab: { term: 'Header Navigation', category: 'Componentes UI' },
    hook: '¡Hora del jefe de la etapa! Construye un encabezado real con marca, menú en lista y botón CTA.',
    concept: [
      'Un encabezado profesional une tres piezas en <code>&lt;header&gt;</code>: el logo (<code>&lt;a&gt;</code>), el menú (<code>&lt;nav&gt;</code> con <code>&lt;ul&gt;</code>/<code>&lt;li&gt;</code>) y la acción principal (<code>&lt;button&gt;</code>).',
      'Cada etiqueta cumple su rol exacto: navegar con <code>&lt;a&gt;</code>, agrupar con <code>&lt;ul&gt;</code> y actuar con <code>&lt;button&gt;</code>.'
    ],
    analogy: 'Es como la recepción de un edificio moderno: letrero a la izquierda, directorio al centro y timbre de acceso a la derecha.',
    observe: [
      'El header ahora solo tiene el logo "⚡ NovaLab" esperando al resto del equipo.',
      'El CSS ya alinea marca, menú y botón .cta-btn en una sola barra elegante.'
    ],
    mission: 'Agrega un <nav> con <ul> de 2 enlaces <li><a>...</a></li> y un <button type="button" class="cta-btn">Empezar</button>.',
    steps: [
      'Debajo de <a class="marca">, agrega <nav> con <ul> y dos <li> con enlaces <a>.',
      'Después de </nav>, agrega <button type="button" class="cta-btn">Empezar</button>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<header[^>]*>[\\s\\S]*<nav[^>]*>[\\s\\S]*<ul[^>]*>([\\s\\S]*<li[^>]*>[\\s\\S]*<a[^>]*href=[^>]*>){2}',
        hint: 'Agrega <nav> con un <ul> que tenga al menos 2 <li> con enlaces <a href="...">'
      },
      {
        in: 'html',
        re: '<button[^>]*class=["\'][^"\']*\\bcta-btn\\b[^"\']*["\'][^>]*>\\s*[^<\\s][^<]*</button>',
        hint: 'Agrega <button type="button" class="cta-btn">Empezar</button> dentro del header'
      }
    ],
    challenges: [
      'Agrega un tercer enlace en el menú, como Precios.',
      'Cambia el texto del botón CTA por "Crear cuenta" y prueba presionarlo.'
    ],
    goldenRule: 'Marca con <code>&lt;a&gt;</code>, menú con <code>&lt;nav&gt;&lt;ul&gt;&lt;li&gt;&lt;a&gt;</code> y acción inmediata con <code>&lt;button&gt;</code>.',
    libs: [],
    html: `<header class="navbar">
  <a class="marca" href="#top">⚡ NovaLab</a>
</header>`,
    css: `.navbar {
  width: 500px;
  padding: 12px 18px;
  border-radius: 16px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.marca {
  color: #f8fafc;
  font-weight: 800;
  text-decoration: none;
}
nav ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  gap: 14px;
}
nav a {
  color: #94a3b8;
  text-decoration: none;
  font-weight: 600;
}
.cta-btn {
  padding: 9px 16px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  color: #0f172a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      html: `<header class="navbar">
  <a class="marca" href="#top">⚡ NovaLab</a>
  <nav>
    <ul>
      <li><a href="#cursos">Cursos</a></li>
      <li><a href="#guia">Guía</a></li>
    </ul>
  </nav>
  <button type="button" class="cta-btn">Empezar</button>
</header>`
    }
  }
]);
