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
  }
]);
