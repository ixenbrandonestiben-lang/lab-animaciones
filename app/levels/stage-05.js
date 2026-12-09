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
  }
]);
