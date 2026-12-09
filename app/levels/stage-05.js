// Etapa 5 · HTML Semántico Pro (Mundo 1: Arquitectura) — niveles 41-50
LAB.addLevels([
  {
    id: 41,
    stage: 5,
    title: 'La cabecera con <header>',
    vocab: { term: 'Header Landmark', category: 'HTML Semántico' },
    hook: 'Tu página empieza con un <div> genérico que no dice nada. ¿Le damos identidad de cabecera real?',
    concept: [
      'La etiqueta <code>&lt;header&gt;</code> marca la zona superior introductoria de una página o tarjeta: logo, título y subtítulo.',
      'Para un navegador o lector de pantalla, un <code>&lt;div&gt;</code> es una caja muda; <code>&lt;header&gt;</code> grita "aquí empieza lo importante".'
    ],
    analogy: 'Es la marquesina luminosa en la entrada de un cine: antes de entrar a la sala, te anuncia dónde estás.',
    observe: [
      'Mira la vista previa: la caja superior dice "Estudio Órbita", pero se ve apagada dentro de un simple <div>.',
      'En la pestaña CSS ya hay un estilo brillante esperando a la etiqueta <header>.'
    ],
    mission: 'Cambia <div class="top"> y su cierre </div> por la etiqueta semántica <header> y </header>.',
    steps: [
      'Ve a la pestaña HTML.',
      'Reemplaza <div class="top"> por <header>.',
      'Reemplaza el </div> que cierra esa cabecera por </header>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<header\\b[^>]*>[\\s\\S]*</header>',
        hint: 'Envuelve la cabecera con <header>...</header>'
      },
      {
        in: 'html',
        re: '<div\\s+class=["\']top["\']',
        not: true,
        hint: 'Reemplaza <div class="top"> por <header> en lugar de dejar ambos'
      }
    ],
    challenges: [
      'Cambia el texto del <h1> por el nombre de tu propio estudio creativo.',
      'Agrega un pequeño emoji o insignia dentro del <span> del logo.'
    ],
    goldenRule: 'Si es la zona de presentación superior, no uses <div>: usa <header>.',
    libs: [],
    html: `<div class="pagina">
  <div class="top">
    <span class="insignia">ÓRBITA</span>
    <h1>Estudio Órbita</h1>
    <p>Diseño interactivo y código claro</p>
  </div>
  <div class="cuerpo">
    <p>Bienvenido a nuestra vitrina digital.</p>
  </div>
</div>`,
    css: `body {
  display: block;
  padding: 20px;
}

.pagina {
  max-width: 520px;
  margin: 0 auto;
  display: grid;
  gap: 14px;
}

.top {
  padding: 18px;
  border-radius: 14px;
  border: 1px dashed #475569;
  background: #181c28;
}

header {
  padding: 20px;
  border-radius: 14px;
  border: 1px solid rgba(56, 189, 248, 0.45);
  background: linear-gradient(135deg, #172554, #1e1b4b);
  box-shadow: 0 10px 28px rgba(56, 189, 248, 0.16);
}

.insignia {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #38bdf8;
  margin-bottom: 6px;
}

h1 {
  margin: 0 0 6px;
  font-size: 24px;
  color: #f8fafc;
}

p {
  margin: 0;
  font-size: 14px;
  color: #cbd5e1;
}

.cuerpo {
  padding: 18px;
  border-radius: 14px;
  background: #181c28;
  border: 1px solid #272d3f;
}`,
    js: ``,
    solution: {
      html: `<div class="pagina">
  <header>
    <span class="insignia">ÓRBITA</span>
    <h1>Estudio Órbita</h1>
    <p>Diseño interactivo y código claro</p>
  </header>
  <div class="cuerpo">
    <p>Bienvenido a nuestra vitrina digital.</p>
  </div>
</div>`
    }
  },

  {
    id: 42,
    stage: 5,
    title: 'Menú accesible con <nav>',
    vocab: { term: 'Nav Landmark', category: 'Accesibilidad A11y' },
    hook: 'Tus enlaces flotan dentro de un <div>. ¿Cómo sabe alguien que usa lector de pantalla que eso es el menú?',
    concept: [
      'La etiqueta <code>&lt;nav&gt;</code> agrupa enlaces de navegación importantes entre páginas o secciones.',
      'Agregar el atributo <code>aria-label="Principal"</code> le da un nombre claro cuando existen varios menús en el sitio.'
    ],
    analogy: 'Es como el directorio de un centro comercial con un cartel grande que dice "Mapa Principal": te orientas al instante.',
    observe: [
      'Arriba ves tres enlaces: Inicio, Proyectos y Contacto dentro de un bloque sin semántica.',
      'En CSS ya existe un diseño en píldora esperando a nav para destacar el menú.'
    ],
    mission: 'Convierte <div class="menu"> en <nav aria-label="Principal"> con su cierre </nav>.',
    steps: [
      'Busca <div class="menu"> dentro de <header>.',
      'Cámbialo por <nav aria-label="Principal">.',
      'Cambia el </div> correspondiente por </nav>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<nav\\b[^>]*aria-label\\s*=\\s*["\'][^"\']+["\'][^>]*>[\\s\\S]*<a\\b[\\s\\S]*</nav>',
        hint: 'Usa <nav aria-label="Principal"> envolviendo los enlaces <a>'
      }
    ],
    challenges: [
      'Agrega un cuarto enlace como <a href="#equipo">Equipo</a> dentro del <nav>.',
      'Prueba cambiar el aria-label por "Navegación del sitio".'
    ],
    goldenRule: 'Los bloques de navegación principales viven en <nav aria-label="...">, nunca en un <div> anónimo.',
    libs: [],
    html: `<div class="pagina">
  <header>
    <span class="marca">NEXO</span>
    <div class="menu">
      <a href="#inicio">Inicio</a>
      <a href="#proyectos">Proyectos</a>
      <a href="#contacto">Contacto</a>
    </div>
  </header>
</div>`,
    css: `body {
  display: block;
  padding: 20px;
}

.pagina {
  max-width: 540px;
  margin: 0 auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-radius: 14px;
  background: #181c28;
  border: 1px solid #2b3248;
}

.marca {
  font-weight: 800;
  letter-spacing: 0.14em;
  color: #38bdf8;
}

.menu {
  display: flex;
  gap: 10px;
}

nav {
  display: flex;
  gap: 8px;
  padding: 6px;
  border-radius: 999px;
  background: #0f172a;
  border: 1px solid rgba(56, 189, 248, 0.35);
}

a {
  color: #e2e8f0;
  text-decoration: none;
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 999px;
}

a:hover {
  background: #38bdf8;
  color: #0f172a;
}`,
    js: ``,
    solution: {
      html: `<div class="pagina">
  <header>
    <span class="marca">NEXO</span>
    <nav aria-label="Principal">
      <a href="#inicio">Inicio</a>
      <a href="#proyectos">Proyectos</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>
</div>`
    }
  },

  {
    id: 43,
    stage: 5,
    title: 'El corazón único: <main>',
    vocab: { term: 'Main Landmark', category: 'HTML Semántico' },
    hook: 'Ya tienes cabecera y menú, pero el contenido estrella sigue atrapado en un <div>.',
    concept: [
      '<code>&lt;main&gt;</code> envuelve el contenido principal y único de la pantalla, dejando fuera cabeceras o pies repetidos.',
      'Solo debe existir un <code>&lt;main&gt;</code> visible por página para que las teclas de salto rápido funcionen bien.'
    ],
    analogy: 'Si una obra de teatro tiene telón y pasillos, <main> es el escenario iluminado donde ocurre la historia.',
    observe: [
      'Debajo del <header> hay una caja gris con borde punteado que contiene el título y la descripción principal.',
      'El CSS ya tiene preparado un estilo protagonista en cuanto uses la etiqueta <main>.'
    ],
    mission: 'Reemplaza <div class="principal"> y su </div> por <main> y </main>.',
    steps: [
      'Localiza <div class="principal"> debajo de </header>.',
      'Cambia la apertura a <main>.',
      'Cambia su cierre </div> a </main>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<main\\b[^>]*>[\\s\\S]*</main>',
        hint: 'Envuelve el contenido principal con <main>...</main>'
      },
      {
        in: 'html',
        re: '<div\\s+class=["\']principal["\']',
        not: true,
        hint: 'Sustituye <div class="principal"> por <main>'
      }
    ],
    challenges: [
      'Añade un botón o enlace de acción dentro de <main>.',
      'Verifica que <header> quede fuera de <main>, nunca dentro.'
    ],
    goldenRule: 'Una página, un solo <main> para el contenido protagonista.',
    libs: [],
    html: `<div class="pagina">
  <header>
    <span class="marca">ATLAS UI</span>
  </header>
  <div class="principal">
    <h1>Guía de componentes vivos</h1>
    <p>Aprende a construir interfaces claras desde la estructura base del documento.</p>
  </div>
</div>`,
    css: `body {
  display: block;
  padding: 20px;
}

.pagina {
  max-width: 520px;
  margin: 0 auto;
  display: grid;
  gap: 14px;
}

header {
  padding: 12px 18px;
  border-radius: 12px;
  background: #181c28;
  border: 1px solid #2b3248;
}

.marca {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #818cf8;
}

.principal {
  padding: 22px;
  border-radius: 14px;
  border: 1px dashed #475569;
  background: #161923;
}

main {
  padding: 24px;
  border-radius: 14px;
  border: 1px solid rgba(129, 140, 248, 0.45);
  background: linear-gradient(160deg, #1e1b4b, #151926);
  box-shadow: 0 12px 30px rgba(99, 102, 241, 0.16);
}

h1 {
  margin: 0 0 8px;
  font-size: 24px;
  color: #f8fafc;
}

p {
  margin: 0;
  line-height: 1.5;
  color: #cbd5e1;
  font-size: 14px;
}`,
    js: ``,
    solution: {
      html: `<div class="pagina">
  <header>
    <span class="marca">ATLAS UI</span>
  </header>
  <main>
    <h1>Guía de componentes vivos</h1>
    <p>Aprende a construir interfaces claras desde la estructura base del documento.</p>
  </main>
</div>`
    }
  },

  {
    id: 44,
    stage: 5,
    title: 'Bloques temáticos con <section>',
    vocab: { term: 'Section Block', category: 'HTML Semántico' },
    hook: 'Dentro de <main> hay contenido mezclado sin capítulos. ¿Lo organizamos con un bloque temático real?',
    concept: [
      '<code>&lt;section&gt;</code> agrupa una parte temática de la página, como "Características" o "Preguntas frecuentes".',
      'Regla de oro de accesibilidad: casi toda <code>&lt;section&gt;</code> lleva su propio encabezado (como <code>&lt;h2&gt;</code>) que explica su tema.'
    ],
    analogy: 'Si <main> es un libro completo, cada <section> es un capítulo con su título en la primera línea.',
    observe: [
      'En la vista previa ves un bloque con un párrafo en negrita simulando un subtítulo.',
      'Vamos a convertir ese bloque en una <section> real con su <h2>.'
    ],
    mission: 'Cambia <div class="bloque"> por <section> y convierte <p class="sub"> en <h2>.',
    steps: [
      'Reemplaza <div class="bloque"> y su </div> por <section> y </section>.',
      'Cambia <p class="sub">Características clave</p> por <h2>Características clave</h2>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<section\\b[^>]*>[\\s\\S]*<h2\\b[^>]*>[^<]+</h2>[\\s\\S]*</section>',
        hint: 'Crea una <section> que contenga un <h2> dentro'
      }
    ],
    challenges: [
      'Duplica la estructura para agregar una segunda <section> con otro <h2>.',
      'Añade un tercer <li> a la lista de características.'
    ],
    goldenRule: 'Una <section> agrupa un tema y se presenta siempre con su encabezado (<h2> o <h3>).',
    libs: [],
    html: `<main>
  <h1>Sistema Solar CSS</h1>
  <div class="bloque">
    <p class="sub">Características clave</p>
    <ul>
      <li>Diseño limpio sin librerías externas</li>
      <li>Estructura pensada para lectores de pantalla</li>
    </ul>
  </div>
</main>`,
    css: `body {
  display: block;
  padding: 20px;
}

main {
  max-width: 520px;
  margin: 0 auto;
  display: grid;
  gap: 14px;
}

h1 {
  margin: 0;
  font-size: 24px;
  color: #f8fafc;
}

.bloque {
  padding: 18px;
  border-radius: 14px;
  border: 1px dashed #475569;
  background: #171b26;
}

section {
  padding: 20px;
  border-radius: 14px;
  border: 1px solid rgba(34, 211, 238, 0.4);
  background: #151c2c;
}

.sub {
  margin: 0 0 10px;
  font-weight: 700;
  color: #94a3b8;
}

h2 {
  margin: 0 0 10px;
  font-size: 18px;
  color: #22d3ee;
}

ul {
  margin: 0;
  padding-left: 18px;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.6;
}`,
    js: ``,
    solution: {
      html: `<main>
  <h1>Sistema Solar CSS</h1>
  <section>
    <h2>Características clave</h2>
    <ul>
      <li>Diseño limpio sin librerías externas</li>
      <li>Estructura pensada para lectores de pantalla</li>
    </ul>
  </section>
</main>`
    }
  },

  {
    id: 45,
    stage: 5,
    title: 'Tarjetas autónomas con <article>',
    vocab: { term: 'Article Card', category: 'HTML Semántico' },
    hook: '¿Qué diferencia una sección de una noticia o tarjeta que podrías compartir suelta en otro sitio?',
    concept: [
      '<code>&lt;article&gt;</code> identifica contenido independiente que tiene sentido por sí solo: un post, una noticia, una reseña o una tarjeta de producto.',
      'Si pudieras recortar esa pieza y publicarla aparte sin perder contexto, entonces merece ser un <code>&lt;article&gt;</code>.'
    ],
    analogy: 'En un periódico, la sección "Tecnología" es <section>; cada reportaje completo que puedes recortar y guardar es un <article>.',
    observe: [
      'Ves una tarjeta de novedad dentro de la sección "Últimas notas".',
      'Todavía usa <div class="tarjeta"> en lugar de <article>.'
    ],
    mission: 'Cambia <div class="tarjeta"> y su cierre </div> por <article> y </article>.',
    steps: [
      'Busca <div class="tarjeta"> dentro de <section>.',
      'Reemplázalo por <article> y cierra con </article>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<article\\b[^>]*>[\\s\\S]*</article>',
        hint: 'Envuelve la tarjeta independiente con <article>...</article>'
      },
      {
        in: 'html',
        re: '<div\\s+class=["\']tarjeta["\']',
        not: true,
        hint: 'Reemplaza <div class="tarjeta"> por <article>'
      }
    ],
    challenges: [
      'Agrega una segunda tarjeta <article> debajo de la primera.',
      'Cambia el título <h3> por una noticia inventada.'
    ],
    goldenRule: 'Si la pieza vive y se entiende por sí sola fuera de la página, usa <article>.',
    libs: [],
    html: `<main>
  <section>
    <h2>Últimas notas</h2>
    <div class="tarjeta">
      <span class="tag">Lanzamiento</span>
      <h3>Motores CSS sin JavaScript</h3>
      <p>Descubre cómo las transiciones nativas ahorran batería y simplifican tu código.</p>
    </div>
  </section>
</main>`,
    css: `body {
  display: block;
  padding: 20px;
}

main {
  max-width: 520px;
  margin: 0 auto;
}

h2 {
  margin: 0 0 12px;
  font-size: 16px;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.tarjeta {
  padding: 18px;
  border-radius: 14px;
  border: 1px dashed #475569;
  background: #171a24;
}

article {
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(244, 114, 182, 0.45);
  background: linear-gradient(145deg, #24172b, #171b28);
  box-shadow: 0 12px 28px rgba(244, 114, 182, 0.14);
}

.tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #f472b6;
  margin-bottom: 8px;
}

h3 {
  margin: 0 0 8px;
  font-size: 20px;
  color: #f8fafc;
}

p {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      html: `<main>
  <section>
    <h2>Últimas notas</h2>
    <article>
      <span class="tag">Lanzamiento</span>
      <h3>Motores CSS sin JavaScript</h3>
      <p>Descubre cómo las transiciones nativas ahorran batería y simplifican tu código.</p>
    </article>
  </section>
</main>`
    }
  },

  {
    id: 46,
    stage: 5,
    title: 'Nota lateral con <aside>',
    vocab: { term: 'Aside Sidebar', category: 'HTML Semántico' },
    hook: 'Tienes el artículo principal y al costado un recuadro con datos extra. ¿Cómo separas lo central de lo complementario?',
    concept: [
      '<code>&lt;aside&gt;</code> marca contenido relacionado pero secundario: una barra lateral, un glosario, un tip rápido o enlaces sugeridos.',
      'Ayuda a que el lector (y los buscadores) no confundan una nota al margen con el tema principal.'
    ],
    analogy: 'Es el recuadro de "Dato curioso" al costado de una revista: suma contexto, pero la historia principal sigue sin él.',
    observe: [
      'Ves dos columnas: a la izquierda <main> y a la derecha una nota lateral hecha con <div class="lateral">.',
      'El CSS ya tiene una tarjeta ámbar preparada para cuando la cambies a <aside>.'
    ],
    mission: 'Reemplaza <div class="lateral"> y su cierre </div> por <aside> y </aside>.',
    steps: [
      'Localiza <div class="lateral"> después de </main>.',
      'Cambia la etiqueta de apertura a <aside>.',
      'Cambia su cierre a </aside>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<aside\\b[^>]*>[\\s\\S]*</aside>',
        hint: 'Envuelve el contenido complementario con <aside>...</aside>'
      },
      {
        in: 'html',
        re: '<div\\s+class=["\']lateral["\']',
        not: true,
        hint: 'Sustituye <div class="lateral"> por <aside>'
      }
    ],
    challenges: [
      'Agrega un segundo consejo breve dentro del <aside>.',
      'Cambia el título <h3> del <aside> por "Atajo Pro".'
    ],
    goldenRule: 'Contenido extra, barras laterales y notas al margen van dentro de <aside>.',
    libs: [],
    html: `<div class="rejilla">
  <main>
    <h1>Diseño Modular</h1>
    <p>Divide tu interfaz en piezas pequeñas, claras y fáciles de mantener con etiquetas con significado real.</p>
  </main>
  <div class="lateral">
    <h3>Tip rápido</h3>
    <p>Usa un solo &lt;main&gt; por página y deja las notas extra aparte.</p>
  </div>
</div>`,
    css: `body {
  display: block;
  padding: 20px;
}

.rejilla {
  max-width: 560px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 14px;
}

main {
  padding: 20px;
  border-radius: 14px;
  background: #181c28;
  border: 1px solid #2d354c;
}

h1 {
  margin: 0 0 8px;
  font-size: 20px;
  color: #f8fafc;
}

.lateral {
  padding: 16px;
  border-radius: 14px;
  border: 1px dashed #475569;
  background: #161822;
}

aside {
  padding: 16px;
  border-radius: 14px;
  border: 1px solid rgba(250, 204, 21, 0.45);
  background: linear-gradient(155deg, #292212, #181a24);
}

h3 {
  margin: 0 0 6px;
  font-size: 14px;
  color: #facc15;
}

p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      html: `<div class="rejilla">
  <main>
    <h1>Diseño Modular</h1>
    <p>Divide tu interfaz en piezas pequeñas, claras y fáciles de mantener con etiquetas con significado real.</p>
  </main>
  <aside>
    <h3>Tip rápido</h3>
    <p>Usa un solo &lt;main&gt; por página y deja las notas extra aparte.</p>
  </aside>
</div>`
    }
  },

  {
    id: 47,
    stage: 5,
    title: 'Cierre elegante con <footer>',
    vocab: { term: 'Footer Landmark', category: 'HTML Semántico' },
    hook: 'Toda buena página necesita un cierre con autoría, derechos o enlaces finales. ¿Sellamos la base?',
    concept: [
      '<code>&lt;footer&gt;</code> representa el pie de una página (o incluso de un <code>&lt;article&gt;</code>): créditos, año, enlaces legales o contacto.',
      'Al igual que <code>&lt;header&gt;</code>, crea un punto de referencia claro para navegar directo al final.'
    ],
    analogy: 'Son los créditos al terminar una película: te dicen quién la creó, el año y a dónde ir después.',
    observe: [
      'Al final de la página hay una barra discreta con el año y dos enlaces en <div class="pie">.',
      'Cámbiala por <footer> para darle su lugar semántico.'
    ],
    mission: 'Cambia <div class="pie"> y su cierre </div> por <footer> y </footer>.',
    steps: [
      'Ubica <div class="pie"> debajo de </main>.',
      'Reemplázalo por <footer> y su cierre por </footer>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<footer\\b[^>]*>[\\s\\S]*</footer>',
        hint: 'Envuelve el pie de página con <footer>...</footer>'
      },
      {
        in: 'html',
        re: '<div\\s+class=["\']pie["\']',
        not: true,
        hint: 'Reemplaza <div class="pie"> por <footer>'
      }
    ],
    challenges: [
      'Agrega tu nombre como autor dentro del <footer>.',
      'Suma un enlace a #privacidad dentro del <footer>.'
    ],
    goldenRule: 'Los créditos, derechos y enlaces de cierre viven dentro de <footer>.',
    libs: [],
    html: `<div class="pagina">
  <main>
    <h1>Proyecto Aurora</h1>
    <p>Interfaz construida con arquitectura HTML limpia y sin adornos innecesarios.</p>
  </main>
  <div class="pie">
    <span>© 2026 Aurora Lab</span>
    <a href="#terminos">Términos</a>
  </div>
</div>`,
    css: `body {
  display: block;
  padding: 20px;
}

.pagina {
  max-width: 520px;
  margin: 0 auto;
  display: grid;
  gap: 14px;
}

main {
  padding: 22px;
  border-radius: 14px;
  background: #181c28;
  border: 1px solid #2c334a;
}

h1 {
  margin: 0 0 8px;
  font-size: 22px;
  color: #f8fafc;
}

p {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #cbd5e1;
}

.pie {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px dashed #475569;
  font-size: 13px;
  color: #94a3b8;
}

footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  border-radius: 12px;
  border: 1px solid rgba(52, 211, 153, 0.4);
  background: #11221e;
  font-size: 13px;
  color: #a7f3d0;
}

a {
  color: #34d399;
  text-decoration: none;
}`,
    js: ``,
    solution: {
      html: `<div class="pagina">
  <main>
    <h1>Proyecto Aurora</h1>
    <p>Interfaz construida con arquitectura HTML limpia y sin adornos innecesarios.</p>
  </main>
  <footer>
    <span>© 2026 Aurora Lab</span>
    <a href="#terminos">Términos</a>
  </footer>
</div>`
    }
  },

  {
    id: 48,
    stage: 5,
    title: 'Gráficos con <figure> y <figcaption>',
    vocab: { term: 'Figure & Caption', category: 'HTML Semántico' },
    hook: 'Un gráfico sin pie descriptivo queda huérfano; si usas un <p> suelto, el código no los vincula. ¿Los unimos para siempre?',
    concept: [
      '<code>&lt;figure&gt;</code> envuelve un contenido visual autónomo (un gráfico SVG, diagrama o código).',
      'Dentro, <code>&lt;figcaption&gt;</code> actúa como su pie oficial, asociando el texto descriptivo directamente con la imagen.'
    ],
    analogy: 'Es como el marco de una obra en un museo junto con su plaquita debajo: aunque cambies la obra de sala, su placa viaja con ella.',
    observe: [
      'Ves un gráfico de barras SVG dentro de <div class="ilustracion"> y un texto debajo en <p class="pie-foto">.',
      'Cuando los conviertas a <figure> y <figcaption>, el marco y la leyenda tomarán su estilo editorial.'
    ],
    mission: 'Cambia <div class="ilustracion"> por <figure> y <p class="pie-foto"> por <figcaption>.',
    steps: [
      'Reemplaza <div class="ilustracion"> y su cierre </div> por <figure> y </figure>.',
      'Reemplaza <p class="pie-foto"> y su </p> por <figcaption> y </figcaption>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<figure\\b[^>]*>[\\s\\S]*<svg\\b[\\s\\S]*</svg>[\\s\\S]*<figcaption\\b[^>]*>[^<]+</figcaption>[\\s\\S]*</figure>',
        hint: 'Envuelve el <svg> y el <figcaption> dentro de <figure>...</figure>'
      }
    ],
    challenges: [
      'Cambia la altura o color de una barra <rect> en el SVG.',
      'Edita el texto de <figcaption> para describir tus propios datos.'
    ],
    goldenRule: 'Gráfico o ilustración + descripción siempre viven juntos en <figure> y <figcaption>.',
    libs: [],
    html: `<main>
  <div class="ilustracion">
    <svg viewBox="0 0 220 90" width="220" height="90">
      <rect x="20" y="45" width="36" height="35" rx="6" fill="#38bdf8" />
      <rect x="74" y="25" width="36" height="55" rx="6" fill="#818cf8" />
      <rect x="128" y="10" width="36" height="70" rx="6" fill="#34d399" />
      <rect x="182" y="32" width="18" height="48" rx="6" fill="#f472b6" />
    </svg>
    <p class="pie-foto">Figura 1: Velocidad de carga tras optimizar HTML.</p>
  </div>
</main>`,
    css: `body {
  display: block;
  padding: 20px;
}

main {
  max-width: 440px;
  margin: 0 auto;
}

.ilustracion {
  padding: 18px;
  border-radius: 14px;
  border: 1px dashed #475569;
  background: #171b26;
  text-align: center;
}

figure {
  margin: 0;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(56, 189, 248, 0.4);
  background: #131926;
  text-align: center;
}

svg {
  display: block;
  margin: 0 auto 12px;
}

.pie-foto {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}

figcaption {
  font-size: 13px;
  font-style: italic;
  color: #7dd3fc;
}`,
    js: ``,
    solution: {
      html: `<main>
  <figure>
    <svg viewBox="0 0 220 90" width="220" height="90">
      <rect x="20" y="45" width="36" height="35" rx="6" fill="#38bdf8" />
      <rect x="74" y="25" width="36" height="55" rx="6" fill="#818cf8" />
      <rect x="128" y="10" width="36" height="70" rx="6" fill="#34d399" />
      <rect x="182" y="32" width="18" height="48" rx="6" fill="#f472b6" />
    </svg>
    <figcaption>Figura 1: Velocidad de carga tras optimizar HTML.</figcaption>
  </figure>
</main>`
    }
  },

  {
    id: 49,
    stage: 5,
    title: 'Acordeón nativo y fecha con <time>',
    vocab: { term: 'Disclosure Widget', category: 'HTML Semántico' },
    hook: '¿Sabías que HTML puede abrir y cerrar un acordeón interactivo con cero JavaScript y entender fechas reales?',
    concept: [
      '<code>&lt;details&gt;</code> crea una caja desplegable nativa; su primer hijo <code>&lt;summary&gt;</code> es el botón clicable que la abre y cierra.',
      '<code>&lt;time datetime="2026-12-09"&gt;</code> muestra una fecha amigable para humanos y exacta para calendarios y buscadores.'
    ],
    analogy: '<details> es un sobre cerrado con pestaña (<summary>): haces clic y se abre sin magia extra. <time> es la estampilla oficial con fecha.',
    observe: [
      'Ves una tarjeta de actualización con una fecha simple en <span> y una pregunta fija que no se puede desplegar.',
      'Cuando uses <details>, <summary> y <time>, podrás hacer clic en la pregunta para abrirla y cerrarla.'
    ],
    mission: 'Convierte la caja de pregunta en <details> con <summary>, y la fecha en <time datetime="2026-12-09">.',
    steps: [
      'Cambia <div class="caja-faq"> por <details> y <p class="pregunta"> por <summary>.',
      'Cambia <span class="fecha">9 dic 2026</span> por <time datetime="2026-12-09">9 dic 2026</time>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<details\\b[^>]*>[\\s\\S]*<summary\\b[^>]*>[^<]+</summary>[\\s\\S]*</details>',
        hint: 'Usa <details> con un <summary>...</summary> adentro'
      },
      {
        in: 'html',
        re: '<time\\b[^>]*datetime\\s*=\\s*["\']\\d{4}-\\d{2}-\\d{2}["\'][^>]*>[^<]+</time>',
        hint: 'Envuelve la fecha con <time datetime="2026-12-09">9 dic 2026</time>'
      }
    ],
    challenges: [
      'Agrega el atributo open a <details open> para que aparezca abierto desde el inicio.',
      'Haz clic en el <summary> dentro de la vista previa para probar el acordeón nativo.'
    ],
    goldenRule: 'Acordeones simples van con <details> + <summary>, y las fechas reales con <time datetime="...">.',
    libs: [],
    html: `<article class="nota-version">
  <span class="fecha">9 dic 2026</span>
  <h2>Versión 2.4 disponible</h2>
  <div class="caja-faq">
    <p class="pregunta">¿Qué incluye esta mejora?</p>
    <p class="respuesta">Soporte nativo para acordeones accesibles sin scripts adicionales.</p>
  </div>
</article>`,
    css: `body {
  display: block;
  padding: 20px;
}

.nota-version {
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  border-radius: 16px;
  background: #181c28;
  border: 1px solid #2c344b;
}

.fecha {
  font-size: 12px;
  color: #94a3b8;
}

time {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  padding: 3px 10px;
  border-radius: 999px;
}

h2 {
  margin: 10px 0 14px;
  font-size: 20px;
  color: #f8fafc;
}

.caja-faq {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px dashed #475569;
  background: #121520;
}

details {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid rgba(167, 139, 250, 0.45);
  background: #141827;
}

.pregunta {
  margin: 0 0 6px;
  font-weight: 700;
  color: #cbd5e1;
}

summary {
  cursor: pointer;
  font-weight: 700;
  color: #c4b5fd;
}

.respuesta {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      html: `<article class="nota-version">
  <time datetime="2026-12-09">9 dic 2026</time>
  <h2>Versión 2.4 disponible</h2>
  <details>
    <summary>¿Qué incluye esta mejora?</summary>
    <p class="respuesta">Soporte nativo para acordeones accesibles sin scripts adicionales.</p>
  </details>
</article>`
    }
  },

  {
    id: 50,
    stage: 5,
    title: 'JEFE: Página Semántica Completa',
    vocab: { term: 'Page Shell Architecture', category: 'Arquitectura Web' },
    hook: 'Frente a ti hay una "sopa de divs" imposible de leer. ¿La transformas en una arquitectura web profesional?',
    concept: [
      'Una página profesional combina los siete pilares semánticos: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code> y <code>&lt;footer&gt;</code>.',
      'Mantener cada nivel indentado con 2 espacios hace que el árbol HTML sea fácil de leer, depurar y escalar.'
    ],
    analogy: 'Es pasar de guardar toda tu ropa en bolsas iguales a tener un armario etiquetado por cajones: todo tiene un propósito.',
    observe: [
      'La página actual funciona visualmente, pero en el HTML todo son <div class="...">.',
      'Observa cómo al reemplazar cada <div> por su etiqueta semántica real se iluminan los bordes de arquitectura.'
    ],
    mission: 'Reemplaza los 7 contenedores <div> de la maqueta por header, nav (con aria-label), main, section, article, aside y footer.',
    steps: [
      'Cambia .cabecera por <header> y .menu por <nav aria-label="Principal">.',
      'Cambia .cuerpo por <main>, .bloque por <section> y .tarjeta por <article>.',
      'Cambia .lateral por <aside> y .pie por <footer>, manteniendo 2 espacios de sangría.'
    ],
    checks: [
      {
        in: 'html',
        re: '^(?=[\\s\\S]*<header\\b[^>]*>[\\s\\S]*</header>)(?=[\\s\\S]*<nav\\b[^>]*aria-label\\s*=\\s*["\'][^"\']+["\'][^>]*>[\\s\\S]*</nav>)',
        hint: 'Incluye <header> y <nav aria-label="Principal"> bien cerrados'
      },
      {
        in: 'html',
        re: '^(?=[\\s\\S]*<main\\b[^>]*>[\\s\\S]*<section\\b[^>]*>[\\s\\S]*</section>[\\s\\S]*</main>)(?=[\\s\\S]*<article\\b[^>]*>[\\s\\S]*</article>)',
        hint: 'Estructura <main> con <section> y <article> en su interior'
      },
      {
        in: 'html',
        re: '^(?=[\\s\\S]*<aside\\b[^>]*>[\\s\\S]*</aside>)(?=[\\s\\S]*<footer\\b[^>]*>[\\s\\S]*</footer>)',
        hint: 'Reemplaza la barra lateral por <aside> y el cierre por <footer>'
      }
    ],
    challenges: [
      'Agrega un segundo <article> dentro de <section> para mostrar dos noticias.',
      'Incluye un <time datetime="2026-12-09"> dentro de la tarjeta <article>.'
    ],
    goldenRule: 'Arquitectura primero: header, nav, main, section, article, aside y footer sustituyen a la sopa de divs.',
    libs: [],
    html: `<div class="app">
  <div class="cabecera">
    <span class="logo">PULSO</span>
    <div class="menu">
      <a href="#inicio">Inicio</a>
      <a href="#archivo">Archivo</a>
    </div>
  </div>
  <div class="rejilla">
    <div class="cuerpo">
      <div class="bloque">
        <h2>Portada semanal</h2>
        <div class="tarjeta">
          <h3>HTML limpio desde cero</h3>
          <p>Cada etiqueta semántica comunica intención real al navegador y a tu equipo.</p>
        </div>
      </div>
    </div>
    <div class="lateral">
      <h3>Glosario</h3>
      <p>Landmarks: zonas clave para navegar sin ratón.</p>
    </div>
  </div>
  <div class="pie">
    <span>© 2026 Pulso Editorial</span>
  </div>
</div>`,
    css: `body {
  display: block;
  padding: 16px;
}

.app {
  max-width: 560px;
  margin: 0 auto;
  display: grid;
  gap: 12px;
}

.cabecera,
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-radius: 12px;
  background: #181c28;
  border: 1px dashed #475569;
}

header {
  border-style: solid;
  border-color: rgba(56, 189, 248, 0.5);
}

.logo {
  font-weight: 800;
  letter-spacing: 0.14em;
  color: #38bdf8;
}

.menu,
nav {
  display: flex;
  gap: 10px;
}

nav a {
  color: #7dd3fc;
}

a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 13px;
}

.rejilla {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 12px;
}

.cuerpo,
main {
  padding: 14px;
  border-radius: 12px;
  background: #161a26;
  border: 1px dashed #475569;
}

main {
  border-style: solid;
  border-color: rgba(129, 140, 248, 0.5);
}

.bloque,
section {
  display: grid;
  gap: 10px;
}

h2 {
  margin: 0;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #818cf8;
}

.tarjeta,
article {
  padding: 14px;
  border-radius: 10px;
  background: #1d2233;
  border: 1px dashed #475569;
}

article {
  border-style: solid;
  border-color: rgba(244, 114, 182, 0.5);
}

h3 {
  margin: 0 0 6px;
  font-size: 16px;
  color: #f8fafc;
}

p {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: #cbd5e1;
}

.lateral,
aside {
  padding: 14px;
  border-radius: 12px;
  background: #1a1b24;
  border: 1px dashed #475569;
}

aside {
  border-style: solid;
  border-color: rgba(250, 204, 21, 0.5);
}

.pie,
footer {
  padding: 10px 16px;
  border-radius: 10px;
  background: #151923;
  border: 1px dashed #475569;
  font-size: 12px;
  color: #94a3b8;
}

footer {
  border-style: solid;
  border-color: rgba(52, 211, 153, 0.45);
  color: #6ee7b7;
}`,
    js: ``,
    solution: {
      html: `<div class="app">
  <header>
    <span class="logo">PULSO</span>
    <nav aria-label="Principal">
      <a href="#inicio">Inicio</a>
      <a href="#archivo">Archivo</a>
    </nav>
  </header>
  <div class="rejilla">
    <main>
      <section>
        <h2>Portada semanal</h2>
        <article>
          <h3>HTML limpio desde cero</h3>
          <p>Cada etiqueta semántica comunica intención real al navegador y a tu equipo.</p>
        </article>
      </section>
    </main>
    <aside>
      <h3>Glosario</h3>
      <p>Landmarks: zonas clave para navegar sin ratón.</p>
    </aside>
  </div>
  <footer>
    <span>© 2026 Pulso Editorial</span>
  </footer>
</div>`
    }
  }
]);
