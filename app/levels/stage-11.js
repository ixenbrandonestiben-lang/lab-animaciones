// Etapa 1 · Tu Primer Código (HTML · Cero absoluto) — niveles 1-10
LAB.addLevels([
  {
    id: 101,
    stage: 11,
    title: 'Tu primera palabra en pantalla',
    hook: 'Esa frase blanca se ve tímida. ¿La convertimos en un título gigante con una sola etiqueta?',
    concept: [
      'En HTML, las etiquetas son como cajas con superpoderes que envuelven tu texto para decirle al navegador qué es.',
      'La etiqueta <code>&lt;h1&gt;</code> significa "título principal": abre con <code>&lt;h1&gt;</code> y cierra con <code>&lt;/h1&gt;</code>.'
    ],
    analogy: 'Es como escribir en un cuaderno y subrayar el título con marcador neón para que todos lo vean primero.',
    observe: [
      'Mira la vista previa: "Jugador Uno" aparece como texto normal y pequeño.',
      'En la pestaña CSS ya hay un estilo esperando a cualquier <h1> que aparezca.'
    ],
    mission: 'Envuelve el texto Jugador Uno entre <h1> y </h1> para convertirlo en un título principal.',
    steps: [
      'Ve a la pestaña HTML.',
      'Escribe <h1> justo antes de Jugador Uno.',
      'Escribe </h1> justo después de Jugador Uno.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h1[^>]*>\\s*[^<\\s][^<]*</h1>',
        hint: 'Envuelve tu texto con <h1>Jugador Uno</h1>'
      }
    ],
    challenges: [
      'Cambia Jugador Uno por tu propio apodo o nombre de héroe.',
      'Prueba agregar un emoji dentro del <h1>, como ⚡ o 🚀.'
    ],
    goldenRule: 'Casi toda etiqueta que abres (<h1...>) se cierra con una barra inclinada (</h1>).',
    libs: [],
    html: `Jugador Uno`,
    css: `h1 {
  color: #38bdf8;
  font-size: 46px;
  text-shadow: 0 0 24px rgba(56, 189, 248, 0.5);
}`,
    js: ``,
    solution: {
      html: `<h1>Jugador Uno</h1>`
    }
  },

  {
    id: 102,
    stage: 11,
    title: 'Un párrafo debajo del título',
    hook: 'Ya tienes un título enorme, pero está solo en el espacio. ¿Le damos una historia debajo?',
    concept: [
      'Después de un título casi siempre viene texto normal: para eso existe <code>&lt;p&gt;</code> (de <i>paragraph</i>, párrafo).',
      'Cada etiqueta va en su propia línea para que tu código se lea limpio y ordenado.'
    ],
    analogy: 'Si <h1> es el titular gigante de un periódico, <p> es la nota que explica de qué trata.',
    observe: [
      'En la vista previa solo ves el título azul brillante "Misión Espacial".',
      'Fíjate en CSS: ya dejamos preparado el color suave de <p> para cuando lo escribas.'
    ],
    mission: 'Agrega una etiqueta <p> debajo del <h1> con un texto corto adentro.',
    steps: [
      'Coloca el cursor al final de la línea del <h1> y presiona Enter.',
      'Escribe <p>Despegue en 3, 2, 1...</p> en la línea nueva.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h1[^>]*>[^<]+</h1>',
        hint: 'Conserva tu título <h1> en la primera línea'
      },
      {
        in: 'html',
        re: '<p[^>]*>\\s*[^<\\s][^<]*</p>',
        hint: 'Agrega un párrafo debajo con <p>tu texto</p>'
      }
    ],
    challenges: [
      'Cambia el texto del párrafo por la frase de tu juego favorito.',
      'Agrega un segundo <p> debajo para ver cómo se apilan uno tras otro.'
    ],
    goldenRule: 'Usa <h1> para el título principal y <p> para cada bloque de texto normal.',
    libs: [],
    html: `<h1>Misión Espacial</h1>`,
    css: `body { place-content: center; text-align: center; }
h1 { color: #38bdf8; margin: 0 0 10px; }
p { color: #a5b4fc; font-size: 18px; margin: 0; }`,
    js: ``,
    solution: {
      html: `<h1>Misión Espacial</h1>
<p>Despegue en 3, 2, 1...</p>`
    }
  },

  {
    id: 103,
    stage: 11,
    title: 'Tu primera caja invisible',
    hook: 'En la web, casi todo lo que ves (tarjetas, botones, menús) vive dentro de cajas llamadas div.',
    concept: [
      '<code>&lt;div&gt;</code> es una caja genérica para agrupar cosas. Por sí sola es invisible, pero con CSS cobra vida.',
      'Sirve para encerrar un bloque completo y moverlo o pintarlo todo junto.'
    ],
    analogy: 'Es como una caja de cartón transparente: no hace nada sola, pero te permite guardar y decorar lo que hay adentro.',
    observe: [
      'Ahora solo se ve el título "Mi Inventario" flotando en la pantalla.',
      'En CSS ya pintamos el <div> con fondo oscuro y borde neón para que lo veas aparecer al instante.'
    ],
    mission: 'Escribe una caja <div> debajo del <h1> con el texto de un objeto adentro.',
    steps: [
      'En una línea nueva debajo del <h1>, abre la etiqueta <div>.',
      'Escribe un texto como Escudo de energía y cierra con </div>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<div[^>]*>\\s*[^<\\s][^<]*</div>',
        hint: 'Agrega una caja <div>Escudo de energía</div> debajo del título'
      }
    ],
    challenges: [
      'Agrega otra caja <div> debajo con otro objeto de inventario.',
      'Cambia el texto a algo divertido como Poción de café.'
    ],
    goldenRule: 'El <div> es el ladrillo básico de la web: una caja lista para recibir estilo.',
    libs: [],
    html: `<h1>Mi Inventario</h1>`,
    css: `body { place-content: center; text-align: center; }
h1 { color: #38bdf8; margin: 0 0 14px; font-size: 24px; }
div {
  width: 240px;
  padding: 20px;
  border-radius: 16px;
  background: #1e293b;
  border: 2px solid #38bdf8;
  color: #e2e8f0;
}`,
    js: ``,
    solution: {
      html: `<h1>Mi Inventario</h1>
<div>Escudo de energía</div>`
    }
  },

  {
    id: 104,
    stage: 11,
    title: 'Meter cosas dentro de la caja',
    hook: 'La caja está vacía arriba y el texto anda suelto abajo. ¿Cómo metemos el texto adentro?',
    concept: [
      'En HTML puedes meter etiquetas dentro de otras etiquetas: a eso se le llama <b>anidamiento</b>.',
      'La caja de afuera es el "padre" y lo que pones entre <code>&lt;div&gt;</code> y <code>&lt;/div&gt;</code> son sus "hijos".'
    ],
    analogy: 'Es como una lonchera: primero abres la tapa (<div>), metes el sándwich y el jugo (<h1> y <p>), y al final cierras la tapa (</div>).',
    observe: [
      'Mira la vista previa: la caja azul brillante está vacía arriba.',
      'El título "Espada Láser" y "Daño +50" quedaron tirados afuera, debajo de la caja.'
    ],
    mission: 'Mueve el <h1> y el <p> para que queden adentro, entre <div> y </div>.',
    steps: [
      'Deja <div> solo en la primera línea.',
      'Coloca <h1>Espada Láser</h1> y <p>Daño +50</p> debajo.',
      'Pon la etiqueta de cierre </div> al final de todo.'
    ],
    checks: [
      {
        in: 'html',
        re: '<div[^>]*>[\\s\\S]*<h1[^>]*>[^<]+</h1>[\\s\\S]*<p[^>]*>[^<]+</p>[\\s\\S]*</div>',
        hint: 'Coloca tanto <h1> como <p> dentro de <div>...</div>'
      }
    ],
    challenges: [
      'Agrega dos espacios al inicio de <h1> y <p> para que se note a simple vista que están adentro.',
      'Añade un segundo <p> adentro con el precio: 120 monedas.'
    ],
    goldenRule: 'La última etiqueta que abres por dentro es la primera que cierras antes de salir del padre.',
    libs: [],
    html: `<div></div>
<h1>Espada Láser</h1>
<p>Daño +50</p>`,
    css: `body { place-content: center; text-align: center; }
div {
  width: 260px;
  min-height: 80px;
  padding: 22px;
  border-radius: 18px;
  background: #181c2a;
  border: 2px solid #38bdf8;
  box-shadow: 0 12px 30px rgba(56, 189, 248, 0.25);
}
h1 { color: #38bdf8; margin: 0 0 8px; font-size: 24px; }
p { color: #cbd5e1; margin: 0; }`,
    js: ``,
    solution: {
      html: `<div>
  <h1>Espada Láser</h1>
  <p>Daño +50</p>
</div>`
    }
  },

  {
    id: 105,
    stage: 11,
    title: 'Ponerle nombre a tu caja',
    hook: 'Tienes un estilo rojo de alerta listo en CSS, pero tu <div> no sabe que le pertenece. ¡Bautízalo!',
    concept: [
      'Si tienes muchas cajas <code>&lt;div&gt;</code>, necesitas darles un nombre para distinguirlas.',
      'Para eso existe el atributo <code>class="nombre"</code> dentro de la etiqueta de apertura.'
    ],
    analogy: 'Es como ponerle una etiqueta con su nombre a cada mochila para saber cuál es la tuya.',
    observe: [
      'El texto "Alerta Roja" ya aparece centrado, pero sin fondo ni marco brillante.',
      'En CSS existe una regla llamada .alerta que está esperando conectarse con tu HTML.'
    ],
    mission: 'Agrega class="alerta" dentro de la etiqueta <div de apertura.',
    steps: [
      'Ubica <div en la primera línea del HTML.',
      'Antes de cerrar el >, deja un espacio y escribe class="alerta".'
    ],
    checks: [
      {
        in: 'html',
        re: '<div[^>]*\\bclass\\s*=\\s*["\']alerta["\']',
        hint: 'Escribe <div class="alerta"> en la etiqueta de apertura'
      }
    ],
    challenges: [
      'Cambia el texto a "Batería al 5%" para que combine con la alerta roja.',
      'En CSS, prueba cambiar #fb7185 por #facc15 para volverla alerta amarilla.'
    ],
    goldenRule: 'En HTML se escribe class="alerta" y en CSS se conecta con un punto: .alerta.',
    libs: [],
    html: `<div>
  <h1>Alerta Roja</h1>
  <p>Escudos al 15%</p>
</div>`,
    css: `.alerta {
  width: 260px;
  padding: 22px;
  border-radius: 18px;
  background: #2a121b;
  border: 2px solid #fb7185;
  box-shadow: 0 0 30px rgba(251, 113, 133, 0.3);
  text-align: center;
}
h1 { color: #fda4af; margin: 0 0 8px; font-size: 24px; }
p { color: #fecdd3; margin: 0; }`,
    js: ``,
    solution: {
      html: `<div class="alerta">
  <h1>Alerta Roja</h1>
  <p>Escudos al 15%</p>
</div>`
    }
  },

  {
    id: 106,
    stage: 11,
    title: 'Tu primer botón clickable',
    hook: 'Esta nave dice "Listo para encender", pero no hay nada que presionar. ¡Crea el botón de despegue!',
    concept: [
      'La etiqueta <code>&lt;button&gt;</code> crea un botón real que el usuario puede presionar con clic o teclado.',
      'Todo texto que pongas entre <code>&lt;button&gt;</code> y <code>&lt;/button&gt;</code> aparece encima del botón.'
    ],
    analogy: 'Un <div> es un cartel informativo; un <button> es el interruptor físico que invita a apretarlo.',
    observe: [
      'La tarjeta azul muestra el título y el subtítulo, pero le falta la acción.',
      'Cuando agregues <button>, tomará al instante el diseño cyan brillante que preparamos en CSS.'
    ],
    mission: 'Agrega un <button>Despegar</button> debajo del párrafo, dentro de .panel.',
    steps: [
      'Haz espacio en una línea nueva después de </p>.',
      'Escribe <button>Despegar</button> antes de cerrar el </div>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<button[^>]*>\\s*[^<\\s][^<]*</button>',
        hint: 'Agrega un botón con <button>Despegar</button>'
      }
    ],
    challenges: [
      'Cambia el texto del botón a "🚀 ¡Acelerar!".',
      'Agrega otro <button> al lado que diga "Cancelar".'
    ],
    goldenRule: 'Siempre usa <button> para acciones que se presionan, no un <div> disfrazado.',
    libs: [],
    html: `<div class="panel">
  <h1>Motor Turbo</h1>
  <p>Listo para encender</p>
</div>`,
    css: `.panel {
  width: 260px;
  padding: 22px;
  border-radius: 18px;
  background: #181c2a;
  border: 2px solid #38bdf8;
  text-align: center;
}
h1 { color: #e2e8f0; margin: 0 0 6px; font-size: 22px; }
p { color: #94a3b8; margin: 0 0 14px; }
button {
  padding: 10px 22px; border: 0; border-radius: 10px;
  background: #38bdf8; color: #08121a; font-weight: 700; cursor: pointer;
}`,
    js: ``,
    solution: {
      html: `<div class="panel">
  <h1>Motor Turbo</h1>
  <p>Listo para encender</p>
  <button>Despegar</button>
</div>`
    }
  },

  {
    id: 107,
    stage: 11,
    title: 'Etiquetas de texto con poder',
    hook: '¿Cómo pintas solo UNA palabra dentro de una frase sin romper el renglón?',
    concept: [
      'A diferencia de <code>&lt;div&gt;</code> o <code>&lt;p&gt;</code>, las etiquetas en línea no saltan de renglón.',
      '<code>&lt;strong&gt;</code> resalta algo muy importante (por defecto en negrita) y <code>&lt;span&gt;</code> envuelve un trocito de texto para decorarlo.'
    ],
    analogy: 'Es como pasar un marcador amarillo solo por encima de una palabra clave dentro de un libro.',
    observe: [
      'La frase "Recompensa: 500 monedas de oro." se ve toda del mismo gris.',
      'En CSS, strong tiene color dorado y span tiene forma de plaquita azul.'
    ],
    mission: 'Envuelve el número 500 con <strong>500</strong> y la palabra oro con <span>oro</span>.',
    steps: [
      'En la línea del <p>, rodea 500 con <strong> y </strong>.',
      'En esa misma línea, rodea oro con <span> y </span>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<strong[^>]*>\\s*[^<\\s][^<]*</strong>',
        hint: 'Envuelve una parte importante del texto con <strong>...</strong>'
      },
      {
        in: 'html',
        re: '<span[^>]*>\\s*[^<\\s][^<]*</span>',
        hint: 'Envuelve otra palabra del texto con <span>...</span>'
      }
    ],
    challenges: [
      'Prueba envolver "monedas de" también con otro <span>.',
      'Cambia el color de strong en CSS de #facc15 a #4ade80.'
    ],
    goldenRule: 'Usa <strong> para dar fuerza e importancia, y <span> para dar estilo a un pedacito de línea.',
    libs: [],
    html: `<div class="ficha">
  <h1>Misión Nocturna</h1>
  <p>Recompensa: 500 monedas de oro.</p>
</div>`,
    css: `.ficha {
  width: 280px;
  padding: 22px;
  border-radius: 18px;
  background: #181c2a;
  border: 2px solid #38bdf8;
  text-align: center;
}
h1 { color: #f8fafc; margin: 0 0 10px; font-size: 22px; }
p { color: #cbd5e1; margin: 0; line-height: 1.5; }
strong { color: #facc15; }
span { background: #0c4a6e; color: #38bdf8; padding: 2px 8px; border-radius: 6px; }`,
    js: ``,
    solution: {
      html: `<div class="ficha">
  <h1>Misión Nocturna</h1>
  <p>Recompensa: <strong>500</strong> monedas de <span>oro</span>.</p>
</div>`
    }
  },

  {
    id: 108,
    stage: 11,
    title: 'Una lista de poderes',
    hook: 'Un héroe sin lista de habilidades no impresiona a nadie. ¡Armemos una lista con viñetas!',
    concept: [
      'Para hacer una lista en HTML necesitas dos etiquetas trabajando en equipo: <code>&lt;ul&gt;</code> y <code>&lt;li&gt;</code>.',
      '<code>&lt;ul&gt;</code> es el contenedor de toda la lista, y cada punto adentro va dentro de su propio <code>&lt;li&gt;</code>.'
    ],
    analogy: '<ul> es la hoja donde vas a anotar el súper, y cada <li> es un renglón con su bolita al inicio.',
    observe: [
      'La tarjeta "Superpoderes" muestra el título y el texto, pero está vacía debajo.',
      'En CSS ya coloreamos las viñetas (::marker) de azul neón para que luzcan increíbles.'
    ],
    mission: 'Agrega una lista <ul> debajo del <p> con al menos 3 poderes usando <li>.',
    steps: [
      'Debajo de </p>, abre la lista con <ul>.',
      'Agrega 3 líneas con <li>Visión láser</li>, <li>Súper salto</li> y <li>Escudo de hielo</li>.',
      'Cierra la lista con </ul> antes del </div>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<ul[^>]*>[\\s\\S]*<li[^>]*>',
        hint: 'Abre una lista <ul> y coloca etiquetas <li> adentro'
      },
      {
        in: 'html',
        re: '(<li[^>]*>[^<]+</li>[\\s\\S]*){3,}',
        hint: 'Escribe al menos 3 elementos <li>...</li> dentro de la lista'
      }
    ],
    challenges: [
      'Cambia <ul> y </ul> por <ol> y </ol>: ¡se convierte en lista numerada 1, 2, 3!',
      'Agrega un cuarto poder inventado por ti.'
    ],
    goldenRule: 'Dentro de un <ul> siempre viven elementos <li>, uno por cada punto de la lista.',
    libs: [],
    html: `<div class="ficha">
  <h1>Superpoderes</h1>
  <p>Elige tu favorito:</p>
</div>`,
    css: `.ficha {
  width: 270px;
  padding: 22px;
  border-radius: 18px;
  background: #181c2a;
  border: 2px solid #38bdf8;
}
h1 { color: #38bdf8; margin: 0 0 6px; font-size: 22px; }
p { color: #94a3b8; margin: 0 0 12px; }
ul { margin: 0; padding-left: 20px; }
li { color: #e2e8f0; margin: 6px 0; }
li::marker { color: #38bdf8; }`,
    js: ``,
    solution: {
      html: `<div class="ficha">
  <h1>Superpoderes</h1>
  <p>Elige tu favorito:</p>
  <ul>
    <li>Visión láser</li>
    <li>Súper salto</li>
    <li>Escudo de hielo</li>
  </ul>
</div>`
    }
  },

  {
    id: 109,
    stage: 11,
    title: 'Varias cajas con clases distintas',
    hook: 'Las tres cajas usan la misma forma, pero están aburridas en gris. ¿Cómo las pintamos distinto sin repetir código?',
    concept: [
      'Una misma etiqueta puede tener <b>varias clases</b> separadas por un espacio dentro de <code>class="..."</code>.',
      'Así reutilizas una clase base (<code>caja</code>) para el tamaño y agregas otra (<code>azul</code>, <code>rosa</code>, <code>oro</code>) solo para el color.'
    ],
    analogy: 'Es como elegir la misma camiseta talla M (clase caja) en tres colores distintos (azul, rosa, oro).',
    observe: [
      'Ves tres cajas apiladas: Agua, Fuego y Rayo, todas con borde gris.',
      'En CSS ya existen .azul, .rosa y .oro esperando que las combines.'
    ],
    mission: 'Agrega una clase de color distinta a cada caja: azul en Agua, rosa en Fuego y oro en Rayo.',
    steps: [
      'En la primera línea cambia class="caja" por class="caja azul".',
      'En la segunda usa class="caja rosa".',
      'En la tercera usa class="caja oro".'
    ],
    checks: [
      {
        in: 'html',
        re: 'class\\s*=\\s*["\'][^"\']*\\bcaja\\b[^"\']*\\bazul\\b',
        hint: 'Combina las clases en la primera caja: class="caja azul"'
      },
      {
        in: 'html',
        re: 'class\\s*=\\s*["\'][^"\']*\\bcaja\\b[^"\']*\\brosa\\b',
        hint: 'Combina las clases en la segunda caja: class="caja rosa"'
      },
      {
        in: 'html',
        re: 'class\\s*=\\s*["\'][^"\']*\\bcaja\\b[^"\']*\\boro\\b',
        hint: 'Combina las clases en la tercera caja: class="caja oro"'
      }
    ],
    challenges: [
      'Intercambia los colores entre las cajas a tu gusto.',
      'Crea una cuarta caja con la combinación class="caja azul" y texto "Hielo".'
    ],
    goldenRule: 'Separa varias clases con un espacio dentro de class="..." para mezclar poderes sin repetir CSS.',
    libs: [],
    html: `<div class="caja">Agua</div>
<div class="caja">Fuego</div>
<div class="caja">Rayo</div>`,
    css: `body { place-content: center; gap: 12px; }
.caja {
  width: 220px;
  padding: 14px 20px;
  border-radius: 14px;
  background: #1e293b;
  border: 2px solid #475569;
  font-weight: 700;
  text-align: center;
}
.azul { border-color: #38bdf8; color: #38bdf8; }
.rosa { border-color: #f472b6; color: #f472b6; }
.oro { border-color: #facc15; color: #facc15; }`,
    js: ``,
    solution: {
      html: `<div class="caja azul">Agua</div>
<div class="caja rosa">Fuego</div>
<div class="caja oro">Rayo</div>`
    }
  },

  {
    id: 110,
    stage: 11,
    title: 'JEFE: Tu primera tarjeta de perfil completa en HTML puro',
    hook: '¡Primer Jefe! Reúne todo lo que aprendiste en HTML para completar la tarjeta de perfil de Nova-07.',
    concept: [
      'Una tarjeta real de cualquier sitio web combina las piezas que ya dominas: una caja contenedora, título, párrafo resaltado, lista y botón.',
      'Si anidas todo con orden dentro de <code>.perfil</code>, el diseño CSS lo acomodará como magia.'
    ],
    analogy: 'Es como armar tu credencial de agente secreto: foto/nombre arriba, rango, lista de habilidades y botón de contacto.',
    observe: [
      'La tarjeta de Nova-07 ya tiene el marco azul y el título, pero le falta casi toda la información.',
      'En CSS ya están estilados <span>, <ul>, <li> y <button> listos para brillar.'
    ],
    mission: 'Completa la tarjeta dentro de .perfil agregando: un <span> dentro del <p>, una lista <ul> con al menos 2 <li>, y un <button> al final.',
    steps: [
      'Envuelve el rango dentro del <p> con <span>Comandante</span>.',
      'Debajo del párrafo agrega una lista <ul> con 2 habilidades en <li>.',
      'Antes de cerrar el </div>, agrega <button>Enviar señal</button>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<span[^>]*>\\s*[^<\\s][^<]*</span>',
        hint: 'Agrega una etiqueta <span> dentro de tu tarjeta para resaltar el rango'
      },
      {
        in: 'html',
        re: '<ul[^>]*>[\\s\\S]*<li[^>]*>[^<]+</li>[\\s\\S]*<li[^>]*>[^<]+</li>[\\s\\S]*</ul>',
        hint: 'Agrega una lista <ul> con al menos 2 habilidades <li>'
      },
      {
        in: 'html',
        re: '<button[^>]*>\\s*[^<\\s][^<]*</button>',
        hint: 'Agrega un <button>Enviar señal</button> al final de la tarjeta'
      }
    ],
    challenges: [
      'Personaliza la tarjeta con tu propio nombre, rango y habilidades reales.',
      'Agrega un <strong> dentro del <p> para destacar otra palabra.'
    ],
    goldenRule: 'Un HTML limpio, bien anidado y con las etiquetas correctas es la mitad de cualquier buen diseño.',
    libs: [],
    html: `<div class="perfil">
  <h1>Nova-07</h1>
  <p>Piloto espacial</p>
</div>`,
    css: `.perfil {
  width: 280px; padding: 22px; border-radius: 20px;
  background: #181c2a; border: 2px solid #38bdf8;
  box-shadow: 0 12px 35px rgba(56, 189, 248, 0.2);
}
h1 { color: #f8fafc; margin: 0 0 6px; font-size: 24px; }
p { color: #94a3b8; margin: 0 0 12px; }
span { background: #0c4a6e; color: #38bdf8; padding: 2px 8px; border-radius: 6px; font-size: 13px; }
ul { margin: 0 0 16px; padding-left: 18px; color: #cbd5e1; }
li { margin: 4px 0; }
button {
  width: 100%; padding: 10px; border: 0; border-radius: 10px;
  background: #38bdf8; color: #08121a; font-weight: 700; cursor: pointer;
}`,
    js: ``,
    solution: {
      html: `<div class="perfil">
  <h1>Nova-07</h1>
  <p>Rango: <span>Comandante</span></p>
  <ul>
    <li>Vuelo supersónico</li>
    <li>Escudo cuántico</li>
  </ul>
  <button>Enviar señal</button>
</div>`
    }
  }
]);
