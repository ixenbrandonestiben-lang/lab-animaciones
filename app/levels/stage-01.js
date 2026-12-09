// Etapa 1 · Etiquetas Base y Títulos (Mundo 1: Cimientos HTML Semántico) — niveles 1-10
LAB.addLevels([
  {
    id: 1,
    stage: 1,
    vocab: { term: 'Heading H1', category: 'HTML Semántico' },
    title: 'Tu primer título gigante',
    hook: 'Esa frase blanca se ve tímida. ¿La convertimos en un título gigante con una sola etiqueta?',
    concept: [
      'En HTML, las etiquetas son como cajas con superpoderes que envuelven tu texto para decirle al navegador qué papel cumple.',
      'La etiqueta <code>&lt;h1&gt;</code> marca el título principal de la página: abre con <code>&lt;h1&gt;</code> y cierra con <code>&lt;/h1&gt;</code>.'
    ],
    analogy: 'Es como escribir en un cuaderno y subrayar el título con marcador neón para que todos lo vean primero.',
    observe: [
      'Mira la vista previa: "Estudio Arcade" se ve como texto normal y pequeño.',
      'En la pestaña CSS ya hay un estilo brillante esperando a cualquier <h1> que escribas.'
    ],
    mission: 'Envuelve el texto Estudio Arcade entre <h1> y </h1> para convertirlo en un título principal.',
    steps: [
      'Ve a la pestaña HTML.',
      'Escribe <h1> justo antes de Estudio Arcade.',
      'Escribe </h1> justo después de Estudio Arcade.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h1[^>]*>\\s*[^<\\s][^<]*</h1>',
        hint: 'Envuelve tu texto con <h1>Estudio Arcade</h1>'
      }
    ],
    challenges: [
      'Cambia Estudio Arcade por el nombre de tu propio estudio o juego.',
      'Prueba agregar un emoji dentro del <h1>, como 🚀 o ⚡.'
    ],
    goldenRule: 'Casi toda etiqueta que abres (<h1>) se cierra con una barra inclinada (</h1>).',
    libs: [],
    html: `Estudio Arcade`,
    css: `h1 {
  margin: 0;
  font-size: 46px;
  color: #38bdf8;
  text-shadow: 0 0 24px rgba(56, 189, 248, 0.55);
  letter-spacing: -0.02em;
}`,
    js: ``,
    solution: {
      html: `<h1>Estudio Arcade</h1>`
    }
  },

  {
    id: 2,
    stage: 1,
    vocab: { term: 'Jerarquía de Títulos', category: 'HTML Semántico' },
    title: 'Subtítulos con orden',
    hook: 'Ya tienes un título enorme, pero ¿cómo organizas las secciones que van debajo sin que todo compita al mismo tamaño?',
    concept: [
      'HTML tiene una escalera de títulos: después del <code>&lt;h1&gt;</code> vienen <code>&lt;h2&gt;</code> (subtítulo) y <code>&lt;h3&gt;</code> (subtítulo menor).',
      'Respetar la jerarquía ayuda a tus lectores y a los buscadores a entender qué tema manda sobre cuál.'
    ],
    analogy: 'Si <h1> es el nombre del libro, <h2> es el título del capítulo y <h3> es el nombre de cada escena.',
    observe: [
      'En la vista previa solo aparece el <h1> "Torneo Galáctico".',
      'En CSS ya dejamos colores listos para <h2> (azul) y <h3> (violeta).'
    ],
    mission: 'Agrega un subtítulo <h2> y un sub-subtítulo <h3> debajo del <h1>.',
    steps: [
      'En una línea nueva debajo del <h1>, agrega <h2>Ronda Final</h2>.',
      'En la siguiente línea, agrega <h3>Sector Orión</h3>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h1[^>]*>\\s*[^<\\s][^<]*</h1>',
        hint: 'Conserva el título principal <h1> arriba'
      },
      {
        in: 'html',
        re: '<h2[^>]*>\\s*[^<\\s][^<]*</h2>',
        hint: 'Agrega un subtítulo con <h2>...</h2>'
      },
      {
        in: 'html',
        re: '<h3[^>]*>\\s*[^<\\s][^<]*</h3>',
        hint: 'Agrega un <h3> debajo del <h2>'
      }
    ],
    challenges: [
      'Inventa el nombre de tu propio torneo y cambia los tres niveles de título.',
      'Agrega otro <h3> debajo para simular dos subsecciones del mismo capítulo.'
    ],
    goldenRule: 'Sigue el orden natural de los títulos: primero <h1>, luego <h2> y después <h3>.',
    libs: [],
    html: `<h1>Torneo Galáctico</h1>`,
    css: `body {
  place-content: center;
  text-align: center;
}
h2 {
  color: #38bdf8;
  margin: 0 0 6px;
}
h3 {
  color: #a78bfa;
  margin: 0;
}`,
    js: ``,
    solution: {
      html: `<h1>Torneo Galáctico</h1>
<h2>Ronda Final</h2>
<h3>Sector Orión</h3>`
    }
  },

  {
    id: 3,
    stage: 1,
    vocab: { term: 'Escala H1-H6', category: 'HTML Semántico' },
    title: 'Los seis niveles de título',
    hook: 'La escalera de títulos no termina en h3: existen hasta seis peldaños para detalles cada vez más específicos.',
    concept: [
      'HTML ofrece seis niveles de encabezado: del <code>&lt;h1&gt;</code> (el más grande e importante) hasta <code>&lt;h6&gt;</code> (el más pequeño).',
      'Las etiquetas <code>&lt;h4&gt;</code>, <code>&lt;h5&gt;</code> y <code>&lt;h6&gt;</code> sirven para fichas técnicas, apartados profundos o notas de sección.'
    ],
    analogy: 'Es como el zoom de un mapa: h1 muestra el país, h3 la ciudad y h6 el número de la puerta.',
    observe: [
      'Solo ves el título <h3> "Misión Lunar".',
      'CSS ya tiene preparados tres colores distintos para <h4>, <h5> y <h6>.'
    ],
    mission: 'Completa la escalera agregando un <h4>, un <h5> y un <h6> debajo del <h3>.',
    steps: [
      'Debajo de <h3>Misión Lunar</h3>, escribe un <h4> con una fase.',
      'Agrega un <h5> debajo y termina con un <h6>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<h4[^>]*>\\s*[^<\\s][^<]*</h4>',
        hint: 'Agrega una etiqueta <h4>...</h4>'
      },
      {
        in: 'html',
        re: '<h5[^>]*>\\s*[^<\\s][^<]*</h5>',
        hint: 'Agrega una etiqueta <h5>...</h5>'
      },
      {
        in: 'html',
        re: '<h6[^>]*>\\s*[^<\\s][^<]*</h6>',
        hint: 'Agrega una etiqueta <h6>...</h6>'
      }
    ],
    challenges: [
      'Compara el tamaño visual de <h4>, <h5> y <h6> en la vista previa.',
      'Cambia los textos para describir los detalles de una nave espacial.'
    ],
    goldenRule: 'HTML tiene exactamente 6 niveles de encabezado: del más grande <h1> al más fino <h6>.',
    libs: [],
    html: `<h3>Misión Lunar</h3>`,
    css: `body {
  place-content: center;
  text-align: center;
}
h4 {
  color: #34d399;
}
h5 {
  color: #fbbf24;
}
h6 {
  color: #f472b6;
}`,
    js: ``,
    solution: {
      html: `<h3>Misión Lunar</h3>
<h4>Fase de Aterrizaje</h4>
<h5>Módulo de Carga</h5>
<h6>Peso: 420 kg</h6>`
    }
  },

  {
    id: 4,
    stage: 1,
    vocab: { term: 'Paragraph y Line Break', category: 'HTML Semántico' },
    title: 'Párrafos y saltos de línea',
    hook: 'Si presionas Enter dentro de un párrafo en HTML, el navegador ignora tu salto. ¿Cómo lo obligas a bajar de renglón?',
    concept: [
      '<code>&lt;p&gt;</code> envuelve un bloque de texto completo (un párrafo).',
      '<code>&lt;br&gt;</code> (de <i>break</i>) fuerza un salto de línea dentro del mismo párrafo y no lleva etiqueta de cierre.'
    ],
    analogy: 'Un <p> es como cambiar de página en tu cuaderno; <br> es simplemente bajar al siguiente renglón.',
    observe: [
      'Solo aparece el título "Bitácora del Capitán".',
      'Cuando escribas tu <p> con un <br> en medio, verás dos renglones juntos y bien espaciados.'
    ],
    mission: 'Agrega un párrafo <p> con dos frases separadas por <br> en medio.',
    steps: [
      'Debajo del <h2>, abre un <p> y escribe la primera frase.',
      'Escribe <br> justo después de la primera frase.',
      'Escribe la segunda frase y cierra con </p>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<p[^>]*>[\\s\\S]*\\S[\\s\\S]*<br\\s*/?>[\\s\\S]*\\S[\\s\\S]*</p>',
        hint: 'Escribe un <p> con texto antes y después de <br>'
      }
    ],
    challenges: [
      'Agrega un segundo <br> para escribir un poema corto de tres líneas.',
      'Prueba crear dos <p> distintos para notar la diferencia entre salto y párrafo.'
    ],
    goldenRule: 'Usa <p> para separar ideas completas y <br> solo para bajar de renglón dentro del mismo bloque.',
    libs: [],
    html: `<h2>Bitácora del Capitán</h2>`,
    css: `body {
  place-content: center;
  text-align: center;
}
h2 {
  color: #38bdf8;
  margin: 0 0 10px;
}
p {
  color: #cbd5e1;
  line-height: 1.7;
  margin: 0;
}`,
    js: ``,
    solution: {
      html: `<h2>Bitácora del Capitán</h2>
<p>
  Día 14: motores al máximo.<br>
  Próxima parada: Marte.
</p>`
    }
  },

  {
    id: 5,
    stage: 1,
    vocab: { term: 'Horizontal Rule', category: 'HTML Semántico' },
    title: 'La línea divisoria',
    hook: 'Tienes dos escenas pegadas una tras otra. ¿Cómo trazas una frontera luminosa entre ellas con una sola etiqueta?',
    concept: [
      'La etiqueta <code>&lt;hr&gt;</code> (de <i>horizontal rule</i>) dibuja una línea divisoria que indica cambio de tema o escena.',
      'Al igual que <code>&lt;br&gt;</code>, es una etiqueta vacía: se escribe sola y no necesita <code>&lt;/hr&gt;</code>.'
    ],
    analogy: 'Es como el telón o la línea separadora entre dos capítulos distintos de una historia.',
    observe: [
      'Mira la vista previa: el Acto I y el Acto II están juntos sin separación visual.',
      'En CSS ya diseñamos un degradado azul-violeta esperando a tu etiqueta <hr>.'
    ],
    mission: 'Inserta una etiqueta <hr> entre el párrafo del Acto I y el título del Acto II.',
    steps: [
      'Ubica la línea entre </p> y <h2>Acto II: La Fuga</h2>.',
      'Escribe <hr> en esa línea.'
    ],
    checks: [
      {
        in: 'html',
        re: '<hr\\s*/?>',
        hint: 'Agrega una etiqueta <hr> entre los dos actos'
      }
    ],
    challenges: [
      'Cambia los colores del background en el CSS de hr por tonos neón verdes o rosas.',
      'Prueba cambiar el width de hr a 120px para crear un separador minimalista.'
    ],
    goldenRule: 'Usa <hr> cuando quieras marcar un cambio claro de tema o escena en tu página.',
    libs: [],
    html: `<h2>Acto I: El Despertar</h2>
<p>La ciudad dormía bajo luces de neón.</p>
<h2>Acto II: La Fuga</h2>
<p>Sonó la alarma en todo el sector.</p>`,
    css: `body {
  place-content: center;
}
h2 {
  color: #f472b6;
}
hr {
  width: 260px;
  border: 0;
  height: 3px;
  border-radius: 99px;
  background: linear-gradient(90deg, #38bdf8, #a78bfa);
  margin: 14px auto;
}`,
    js: ``,
    solution: {
      html: `<h2>Acto I: El Despertar</h2>
<p>La ciudad dormía bajo luces de neón.</p>
<hr>
<h2>Acto II: La Fuga</h2>
<p>Sonó la alarma en todo el sector.</p>`
    }
  },

  {
    id: 6,
    stage: 1,
    vocab: { term: 'Container Div', category: 'Estructura HTML' },
    title: 'La caja invisible que agrupa',
    hook: 'Un título y un párrafo sueltos flotan sin hogar. ¿Qué pasa si los metes juntos dentro de una caja?',
    concept: [
      '<code>&lt;div&gt;</code> es un contenedor genérico (de <i>division</i>) que agrupa varias etiquetas en un solo bloque.',
      'Por sí sola es invisible, pero permite que CSS la pinte como una tarjeta, botón gigante o panel.'
    ],
    analogy: 'Es como una caja organizadora transparente: juntas varias cosas adentro para moverlas o decorarlas de golpe.',
    observe: [
      'El título y el párrafo flotan sobre el fondo oscuro.',
      'En CSS ya le dimos fondo, borde neón y sombra a cualquier <div>.'
    ],
    mission: 'Envuelve el <h2> y el <p> dentro de una etiqueta <div>...</div> con 2 espacios de sangría.',
    steps: [
      'Escribe <div> en la primera línea antes del <h2>.',
      'Indenta el <h2> y el <p> con 2 espacios cada uno.',
      'Cierra con </div> al final.'
    ],
    checks: [
      {
        in: 'html',
        re: '<div[^>]*>[\\s\\S]*<h2[^>]*>[\\s\\S]*<p[^>]*>[\\s\\S]*</div>',
        hint: 'Envuelve el <h2> y el <p> dentro de <div>...</div>'
      }
    ],
    challenges: [
      'Agrega un <hr> dentro del <div> entre el título y la descripción.',
      'Cambia el color del border en CSS para transformar la tarjeta.'
    ],
    goldenRule: 'Usa <div> para agrupar elementos relacionados y darles forma como una sola pieza.',
    libs: [],
    html: `<h2>Llave Maestra</h2>
<p>Abre cualquier puerta nivel 3.</p>`,
    css: `body {
  place-content: center;
}
div {
  padding: 20px 24px;
  background: #1e2436;
  border: 2px solid #38bdf8;
  border-radius: 14px;
  box-shadow: 0 12px 30px rgba(56, 189, 248, 0.2);
}
h2 {
  color: #38bdf8;
  margin: 0 0 6px;
}`,
    js: ``,
    solution: {
      html: `<div>
  <h2>Llave Maestra</h2>
  <p>Abre cualquier puerta nivel 3.</p>
</div>`
    }
  },

  {
    id: 7,
    stage: 1,
    vocab: { term: 'Atributo Class', category: 'Selectores HTML' },
    title: 'Ponle un apodo con class',
    hook: 'Si tienes diez cajas div en tu web, ¿cómo le dices a CSS que pinte de rojo solo las alertas?',
    concept: [
      'El atributo <code>class="..."</code> le da un apodo reutilizable a cualquier etiqueta HTML.',
      'En CSS, ese apodo se escribe con un punto adelante (por ejemplo <code>.tarjeta-alerta</code>) para aplicar estilos solo a quienes lo lleven.'
    ],
    analogy: 'Es como la camiseta de un equipo: todos los elementos que lleven la misma class reciben el mismo uniforme.',
    observe: [
      'La caja se ve sin fondo ni color aunque el CSS ya tiene reglas para .tarjeta-alerta.',
      'Fíjate cómo en la etiqueta de apertura puedes escribir atributos como class="...".'
    ],
    mission: 'Agrega class="tarjeta-alerta" a la etiqueta <div> para encender la alerta roja.',
    steps: [
      'Haz clic dentro de la etiqueta de apertura <div>.',
      'Escríbela así: <div class="tarjeta-alerta">.'
    ],
    checks: [
      {
        in: 'html',
        re: '<div[^>]*class=["\'][^"\']*\\btarjeta-alerta\\b[^"\']*["\'][^>]*>',
        hint: 'Agrega class="tarjeta-alerta" a la etiqueta <div>'
      }
    ],
    challenges: [
      'Duplica todo el <div class="tarjeta-alerta">...</div> debajo y comprueba que el estilo se reutiliza.',
      'Cambia el mensaje a una alerta de batería baja.'
    ],
    goldenRule: 'Usa class="..." para dar un apodo reutilizable que conecte tu HTML con CSS.',
    libs: [],
    html: `<div>
  <h2>Alerta de Escudo</h2>
  <p>Energía al 15%</p>
</div>`,
    css: `.tarjeta-alerta {
  padding: 20px 24px;
  background: #2b1624;
  border: 2px solid #fb7185;
  border-radius: 14px;
  box-shadow: 0 0 28px rgba(251, 113, 133, 0.28);
}
.tarjeta-alerta h2 {
  color: #fb7185;
  margin: 0 0 6px;
}
.tarjeta-alerta p {
  margin: 0;
}`,
    js: ``,
    solution: {
      html: `<div class="tarjeta-alerta">
  <h2>Alerta de Escudo</h2>
  <p>Energía al 15%</p>
</div>`
    }
  },

  {
    id: 8,
    stage: 1,
    vocab: { term: 'Atributo ID', category: 'Selectores HTML' },
    title: 'El carnet único: id',
    hook: 'Además de apodos de grupo, a veces necesitas señalar a un único elemento irrepetible. Ahí entra id.',
    concept: [
      'El atributo <code>id="..."</code> asigna un identificador único a una sola etiqueta en toda la página.',
      'En CSS se selecciona con numeral (<code>#campeon</code>) y suele tener prioridad sobre las clases.'
    ],
    analogy: 'Si class es el uniforme del equipo, id es el número único de pasaporte: nadie más en la página debe repetirlo.',
    observe: [
      'La ficha tiene fondo oscuro gracias a class="ficha", pero todavía no brilla en dorado.',
      'En CSS ya existe la regla #campeon esperando ese identificador.'
    ],
    mission: 'Agrega id="campeon" a la etiqueta <div class="ficha"> para activar el marco dorado.',
    steps: [
      'Ubica la etiqueta <div class="ficha">.',
      'Agrega un espacio después de "ficha" y escribe id="campeon".'
    ],
    checks: [
      {
        in: 'html',
        re: '<div[^>]*id=["\']campeon["\'][^>]*>',
        hint: 'Agrega id="campeon" a la etiqueta <div>'
      }
    ],
    challenges: [
      'Cambia el texto "Jugador Invitado" por tu nombre y sube el rango a Leyenda.',
      'Observa cómo una misma etiqueta puede tener class e id al mismo tiempo.'
    ],
    goldenRule: 'class se puede repetir en muchos elementos; id debe ser único en toda la página.',
    libs: [],
    html: `<div class="ficha">
  <h2>Jugador Invitado</h2>
  <p>Rango: Novato</p>
</div>`,
    css: `.ficha {
  padding: 18px 24px;
  background: #1b1f30;
  border-radius: 12px;
}
#campeon {
  border: 2px solid #facc15;
  box-shadow: 0 0 30px rgba(250, 204, 21, 0.32);
}
#campeon h2 {
  color: #facc15;
  margin: 0 0 6px;
}`,
    js: ``,
    solution: {
      html: `<div class="ficha" id="campeon">
  <h2>Jugador Invitado</h2>
  <p>Rango: Novato</p>
</div>`
    }
  },

  {
    id: 9,
    stage: 1,
    vocab: { term: 'Anidación Limpia', category: 'Código Limpio' },
    title: 'Código ordenado y comentado',
    hook: 'El navegador entiende HTML desordenado, pero tu yo del futuro odiará leer un bloque aplastado sin sangría ni notas.',
    concept: [
      'La <b>anidación limpia</b> significa empujar con <b>2 espacios</b> cada etiqueta hija que vive dentro de un padre.',
      'Los comentarios <code>&lt;!-- nota --&gt;</code> sirven para dejar recordatorios invisibles en la pantalla: solo los ves en el código.'
    ],
    analogy: 'Es como ordenar carpetas con pestañas y etiquetas adhesivas: cualquiera encuentra todo en dos segundos.',
    observe: [
      'Mira la pestaña HTML: el <h2> y el <p> están pegados al borde izquierdo igual que el <div>.',
      'Cuando agregues el comentario <!-- ... --> no aparecerá en la vista previa, pero ordenará tu archivo.'
    ],
    mission: 'Agrega un comentario <!-- ... --> dentro del <div> e indenta con 2 espacios el <h2> y el <p>.',
    steps: [
      'Agrega 2 espacios al inicio de la línea de <h2> y de <p>.',
      'Escribe un comentario como <!-- Título de estado --> arriba del <h2>, también con 2 espacios.'
    ],
    checks: [
      {
        in: 'html',
        re: '<!--[\\s\\S]*?-->',
        hint: 'Agrega un comentario HTML usando <!-- tu nota -->'
      },
      {
        in: 'html',
        re: '^  <h2[^>]*>',
        flags: 'im',
        hint: 'Indenta el <h2> con 2 espacios al inicio de su línea'
      },
      {
        in: 'html',
        re: '^  <p[^>]*>',
        flags: 'im',
        hint: 'Indenta el <p> con 2 espacios al inicio de su línea'
      }
    ],
    challenges: [
      'Comprueba que el comentario desaparece en la vista previa aunque esté en el código.',
      'Intenta comentar temporalmente el <p> envolviéndolo con <!-- y --> para ocultarlo sin borrarlo.'
    ],
    goldenRule: 'Indenta siempre 2 espacios por cada nivel dentro de un padre y documenta con <!-- ... -->.',
    libs: [],
    html: `<div class="panel">
<h2>Estado del Sistema</h2>
<p>Todos los sensores activos.</p>
</div>`,
    css: `.panel {
  padding: 20px 24px;
  background: #182232;
  border-left: 4px solid #34d399;
  border-radius: 10px;
}
.panel h2 {
  color: #34d399;
  margin: 0 0 6px;
}
.panel p {
  color: #cbd5e1;
  margin: 0;
}`,
    js: ``,
    solution: {
      html: `<div class="panel">
  <!-- Título de estado -->
  <h2>Estado del Sistema</h2>
  <p>Todos los sensores activos.</p>
</div>`
    }
  },

  {
    id: 10,
    stage: 1,
    vocab: { term: 'Profile Card HTML', category: 'Componentes UI' },
    title: 'JEFE: Ficha de Presentación Limpia',
    hook: 'Hora de tu primer jefe: construye desde cero una tarjeta de perfil completa usando todo lo aprendido en la Etapa 1.',
    concept: [
      'En proyectos reales, una tarjeta combina un contenedor <code>&lt;div&gt;</code> con <code>class</code> e <code>id</code>, títulos jerárquicos, un separador y texto.',
      'Mantener una sangría de 2 espacios en cada etiqueta hija convierte tu HTML en código profesional.'
    ],
    analogy: 'Es como armar tu credencial oficial de desarrollador: estructura firme por dentro y diseño brillante por fuera.',
    observe: [
      'La tarjeta <div class="tarjeta" id="perfil"> ya está lista y espera su contenido.',
      'En CSS ya configuramos los colores de #perfil h1 y #perfil h2 para recompensarte apenas escribas.'
    ],
    mission: 'Dentro de #perfil, agrega un <h1>, un <h2>, un <hr> y un <p>, todos indentados con 2 espacios.',
    steps: [
      'Debajo del comentario, agrega <h1> con tu nombre (con 2 espacios de sangría).',
      'Agrega debajo un <h2> con tu especialidad.',
      'Inserta un <hr> para dividir la cabecera de la bio.',
      'Termina con un <p> describiendo lo que construyes.'
    ],
    checks: [
      {
        in: 'html',
        re: '^  <h1[^>]*>\\s*[^<\\s][^<]*</h1>',
        flags: 'im',
        hint: 'Agrega un <h1> con tu nombre e indéntalo con 2 espacios'
      },
      {
        in: 'html',
        re: '^  <h2[^>]*>\\s*[^<\\s][^<]*</h2>',
        flags: 'im',
        hint: 'Agrega un <h2> con tu rol e indéntalo con 2 espacios'
      },
      {
        in: 'html',
        re: '^  <hr\\s*/?>',
        flags: 'im',
        hint: 'Agrega un <hr> separador con 2 espacios de sangría'
      },
      {
        in: 'html',
        re: '^  <p[^>]*>\\s*[^<\\s][^<]*</p>',
        flags: 'im',
        hint: 'Agrega un <p> con tu bio e indéntalo con 2 espacios'
      }
    ],
    challenges: [
      'Agrega un <br> dentro de tu <p> para dividir tu biografía en dos líneas limpias.',
      'Cambia el color del border en .tarjeta por #38bdf8 o #f472b6.'
    ],
    goldenRule: 'Un buen componente HTML une semántica clara, atributos útiles y sangría impecable.',
    libs: [],
    html: `<div class="tarjeta" id="perfil">
  <!-- Construye tu ficha aquí -->
</div>`,
    css: `.tarjeta {
  width: 300px;
  padding: 22px;
  background: #1a1f2e;
  border: 2px solid #818cf8;
  border-radius: 16px;
  text-align: center;
}
#perfil h1 {
  color: #f8fafc;
}
#perfil h2 {
  color: #38bdf8;
}`,
    js: ``,
    solution: {
      html: `<div class="tarjeta" id="perfil">
  <!-- Ficha del creador -->
  <h1>Nova Vega</h1>
  <h2>Exploradora Web</h2>
  <hr>
  <p>Construyendo mundos con HTML limpio.</p>
</div>`
    }
  }
]);
