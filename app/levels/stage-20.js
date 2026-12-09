// Etapa 10 · Dominar la Pantalla (JS · DOM y Eventos) — niveles 91-100
LAB.addLevels([
  {
    id: 191,
    stage: 20,
    title: 'Encontrar algo en la página: document.querySelector',
    hook: 'Antes de mover o pintar algo en pantalla, JavaScript tiene que encontrar dónde vive.',
    concept: [
      'El navegador convierte tu HTML en un árbol de piezas vivas llamado <b>DOM</b>.',
      'Con <code>document.querySelector(\'.clase\')</code> buscas cualquier elemento igual que en CSS y lo guardas en una variable para controlarlo.'
    ],
    analogy: 'Es como pedirle a un dron buscador: "tráeme la caja que tiene la etiqueta <code>.objetivo</code>".',
    observe: [
      'En el radar flotan tres naves: un cohete, un ovni y un satélite.',
      'El código intenta fijar la mira láser en el ovni (<code>.objetivo</code>), pero está apuntando a <code>.vacio</code>.'
    ],
    mission: 'Cambia el selector dentro de <code>document.querySelector(...)</code> por <code>\'.objetivo\'</code> para fijar la mira láser en el ovni.',
    steps: [
      'Ubica la línea <code>const objetivo = document.querySelector(\'.vacio\');</code>.',
      'Reemplaza <code>\'.vacio\'</code> por <code>\'.objetivo\'</code>.',
      'Mira cómo se enciende la mira roja alrededor del ovni.'
    ],
    checks: [
      { in: 'js', re: 'document\\.querySelector\\s*\\(\\s*[\'"`]\\.objetivo[\'"`]\\s*\\)', hint: 'Usa document.querySelector(".objetivo") para seleccionar el ovni' }
    ],
    challenges: [
      'Cambia <code>\'.objetivo\'</code> por <code>\'.cohete\'</code> o <code>\'.satelite\'</code> para mover la mira a otra nave.',
      'Prueba qué pasa si escribes un selector sin punto, como <code>\'objetivo\'</code>: deja de encontrarlo porque falta el punto de clase.'
    ],
    goldenRule: 'document.querySelector() usa las mismas reglas que los selectores de CSS (.clase, #id, etiqueta).',
    libs: [],
    html: `<div class="radar">
  <div class="nave cohete">🚀</div>
  <div class="nave objetivo">🛸</div>
  <div class="nave satelite">🛰️</div>
</div>`,
    css: `.radar {
  display: flex;
  gap: 24px;
  padding: 28px 32px;
  border-radius: 24px;
  background: radial-gradient(circle, #182338, #0f1523);
  border: 1px solid rgba(56, 189, 248, 0.3);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
}
.nave {
  width: 82px;
  height: 82px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  font-size: 38px;
  background: rgba(255, 255, 255, 0.04);
  border: 2px solid rgba(255, 255, 255, 0.1);
  transition: all 0.35s ease;
}
.nave.fijado {
  border-color: #f43f5e;
  background: rgba(244, 63, 94, 0.16);
  box-shadow: 0 0 28px rgba(244, 63, 94, 0.6);
  transform: scale(1.14);
}`,
    js: `// Selector equivocado: apunta al ovni (.objetivo) usando el selector correcto
const objetivo = document.querySelector('.vacio');

if (objetivo) {
  objetivo.classList.add('fijado');
}`,
    solution: {
      js: `const objetivo = document.querySelector('.objetivo');

if (objetivo) {
  objetivo.classList.add('fijado');
}`
    }
  },

  {
    id: 192,
    stage: 20,
    title: 'Cambiar texto desde JS: textContent',
    hook: '¿Cómo actualizas un marcador, un título o un aviso sin recargar la página?',
    concept: [
      'Una vez que encuentras un elemento con <code>querySelector</code>, puedes leer o cambiar su texto con la propiedad <code>.textContent</code>.',
      'Solo escribe <code>elemento.textContent = \'Nuevo texto\';</code> y la pantalla cambia al instante.'
    ],
    analogy: 'Es como borrar con plumón el pizarrón de una tienda y escribir el mensaje nuevo en el mismo letrero.',
    observe: [
      'El cartel neón dice <code>"DESCONECTADO"</code> y abajo dice <code>"Esperando señal..."</code>.',
      'Arriba en JS ya están guardadas las dos piezas: <code>cartel</code> y <code>subtitulo</code>.'
    ],
    mission: 'Cambia el texto de ambos elementos usando <code>cartel.textContent = ...</code> y <code>subtitulo.textContent = ...</code>.',
    steps: [
      'Escribe <code>cartel.textContent = \'SISTEMA EN LÍNEA\';</code>.',
      'Debajo escribe <code>subtitulo.textContent = \'Energía al 100%\';</code>.',
      'Observa cómo el letrero cambia de mensaje en vivo.'
    ],
    checks: [
      { in: 'js', re: 'cartel\\.textContent\\s*=', hint: 'Asigna un nuevo texto con cartel.textContent = "..."' },
      { in: 'js', re: 'subtitulo\\.textContent\\s*=', hint: 'Cambia también el subtítulo con subtitulo.textContent = "..."' }
    ],
    challenges: [
      'Usa un template string con backticks para meter una variable dentro de <code>subtitulo.textContent</code>.',
      'Agrega emojis dentro del texto para darle más vida al letrero.'
    ],
    goldenRule: 'Para cambiar solo texto seguro dentro de un elemento, usa siempre .textContent.',
    libs: [],
    html: `<div class="letrero">
  <div class="cartel">DESCONECTADO</div>
  <div class="subtitulo">Esperando señal...</div>
</div>`,
    css: `.letrero {
  width: 390px;
  padding: 28px 24px;
  border-radius: 20px;
  text-align: center;
  background: #141826;
  border: 2px solid #fbbf24;
  box-shadow: 0 0 36px rgba(251, 191, 36, 0.2);
}
.cartel {
  font-size: 26px;
  font-weight: 900;
  letter-spacing: 0.08em;
  color: #fbbf24;
  margin-bottom: 8px;
}
.subtitulo {
  font-size: 15px;
  color: #94a3b8;
  font-weight: 600;
}`,
    js: `const cartel = document.querySelector('.cartel');
const subtitulo = document.querySelector('.subtitulo');

// Cambia el texto de ambos elementos aquí abajo:
`,
    solution: {
      js: `const cartel = document.querySelector('.cartel');
const subtitulo = document.querySelector('.subtitulo');

cartel.textContent = 'SISTEMA EN LÍNEA';
subtitulo.textContent = 'Todos los motores listos';`
    }
  },

  {
    id: 193,
    stage: 20,
    title: 'Pintar desde JS: elemento.style',
    hook: '¿Puedes cambiar colores, tamaños o brillos desde JavaScript cuando algo ocurre?',
    concept: [
      'Todo elemento tiene una propiedad <code>.style</code> para cambiar su CSS directo desde JavaScript.',
      'Ojo al detalle: en JS no se usan guiones. Las palabras de dos partes se juntan en <b>camelCase</b>: <code>box-shadow</code> se escribe <code>boxShadow</code> y <code>border-color</code> se escribe <code>borderColor</code>.'
    ],
    analogy: 'Es como tener un control remoto de luces LED conectado directo al elemento HTML.',
    observe: [
      'El cristal central es gris oscuro y tiene una transición CSS suave ya lista.',
      'Si modificas sus estilos desde JS, el cristal cobrará vida con una animación.'
    ],
    mission: 'Cambia al menos dos estilos de <code>cristal</code> usando <code>cristal.style.background</code> y otra propiedad como <code>cristal.style.boxShadow</code> o <code>cristal.style.transform</code>.',
    steps: [
      'Escribe <code>cristal.style.background = \'linear-gradient(135deg, #22d3ee, #818cf8)\';</code>.',
      'Agrega un resplandor con <code>cristal.style.boxShadow = \'0 0 50px rgba(34, 211, 238, 0.75)\';</code>.',
      'Prueba agregar <code>cristal.style.transform = \'rotate(45deg) scale(1.1)\';</code>.'
    ],
    checks: [
      { in: 'js', re: 'cristal\\.style\\.[a-zA-Z]+\\s*=', hint: 'Cambia una propiedad CSS con cristal.style.background = "..."' },
      { in: 'js', re: 'cristal\\.style\\.(boxShadow|borderColor|transform|width|height)\\s*=', hint: 'Cambia una segunda propiedad como boxShadow, borderColor o transform' }
    ],
    challenges: [
      'Prueba cambiar <code>cristal.style.borderRadius = \'50%\'</code> para convertir el diamante en una esfera.',
      'Cambia los colores a tonos fuego (<code>#fb7185</code> y <code>#fbbf24</code>).'
    ],
    goldenRule: 'En elemento.style, cambia los guiones de CSS por mayúscula (box-shadow -> boxShadow).',
    libs: [],
    html: `<div class="altar">
  <div class="cristal">💎</div>
</div>`,
    css: `.altar {
  padding: 36px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.cristal {
  width: 120px;
  height: 120px;
  border-radius: 26px;
  display: grid;
  place-items: center;
  font-size: 46px;
  background: #272c3f;
  border: 2px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.4);
  transition: all 0.5s ease;
}`,
    js: `const cristal = document.querySelector('.cristal');

// Pinta el cristal y dale brillo o rotación usando cristal.style:
`,
    solution: {
      js: `const cristal = document.querySelector('.cristal');

cristal.style.background = 'linear-gradient(135deg, #22d3ee, #818cf8)';
cristal.style.boxShadow = '0 0 50px rgba(34, 211, 238, 0.75)';
cristal.style.transform = 'rotate(45deg) scale(1.1)';`
    }
  },

  {
    id: 194,
    stage: 20,
    title: 'Tu primer clic vivo: addEventListener(\'click\', ...)',
    hook: 'Hasta ahora tu código corría una vez al abrir la página. ¿Cómo haces que espere a que el usuario haga clic?',
    concept: [
      'Un <b>evento</b> es un aviso que lanza el navegador cuando el usuario hace algo (clic, mover el mouse, escribir).',
      'Con <code>boton.addEventListener(\'click\', () => { ... })</code> le dices a JS: "quédate atento y ejecuta estas llaves cada vez que hagan clic aquí".'
    ],
    analogy: 'Es como instalar un timbre en una puerta: no suena todo el día, solo cuando alguien presiona el botón.',
    observe: [
      'Ves un botón brillante "⚡ Cargar Energía" y un contador en <code>0</code>.',
      'Si haces clic ahora, todavía no pasa nada porque falta conectar el detector de clic.'
    ],
    mission: 'Conecta <code>boton</code> con <code>addEventListener(\'click\', ...)</code> para sumar 1 a <code>toques</code> y actualizar <code>contador.textContent</code> en cada clic.',
    steps: [
      'Escribe <code>boton.addEventListener(\'click\', () => { ... });</code>.',
      'Dentro de las llaves, suma 1 usando <code>toques++;</code>.',
      'Muestra el nuevo número con <code>contador.textContent = toques;</code>.'
    ],
    checks: [
      { in: 'js', re: 'boton\\.addEventListener\\s*\\(\\s*[\'"`]click[\'"`]', hint: 'Conecta el evento con boton.addEventListener("click", () => { ... })' },
      { in: 'js', re: 'contador\\.textContent\\s*=', hint: 'Actualiza el texto en pantalla con contador.textContent = toques' }
    ],
    challenges: [
      'Haz que la barra <code>.barra</code> crezca en cada clic usando <code>document.querySelector(\'.barra\').style.width = (toques * 10) + \'%\';</code>.',
      'Agrega un <code>if (toques >= 10)</code> para cambiar el texto del botón a <code>"🔥 ¡MÁXIMO!"</code>.'
    ],
    goldenRule: 'addEventListener("evento", () => { ... }) deja tu código en guardia esperando la acción del usuario.',
    libs: [],
    html: `<div class="cargador">
  <div class="etiqueta">ENERGÍA ACUMULADA</div>
  <div class="contador">0</div>
  <div class="pista"><div class="barra"></div></div>
  <button class="boton">⚡ Cargar Energía</button>
</div>`,
    css: `.cargador {
  width: 310px;
  padding: 26px;
  border-radius: 22px;
  text-align: center;
  background: #151927;
  border: 1px solid rgba(251, 191, 36, 0.35);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
}
.etiqueta {
  font-size: 11px;
  letter-spacing: 0.16em;
  color: #fbbf24;
  font-weight: 800;
}
.contador {
  font-size: 64px;
  font-weight: 900;
  color: #f8fafc;
  margin: 8px 0;
}
.pista {
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
  margin-bottom: 18px;
}
.barra {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #fbbf24, #22d3ee);
  transition: width 0.2s ease;
}
.boton {
  width: 100%;
  padding: 13px 18px;
  border: 0;
  border-radius: 14px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 900;
  font-size: 15px;
  cursor: pointer;
}
.boton:active {
  transform: scale(0.96);
}`,
    js: `const boton = document.querySelector('.boton');
const contador = document.querySelector('.contador');
const barra = document.querySelector('.barra');
let toques = 0;

// Escucha el clic del botón para sumar 1 a toques y mostrarlo en pantalla:
`,
    solution: {
      js: `const boton = document.querySelector('.boton');
const contador = document.querySelector('.contador');
const barra = document.querySelector('.barra');
let toques = 0;

boton.addEventListener('click', () => {
  toques++;
  contador.textContent = toques;
  barra.style.width = Math.min(toques * 10, 100) + '%';
});`
    }
  },

  {
    id: 195,
    stage: 20,
    title: 'Detectar entrada y salida del mouse: mouseenter y mouseleave',
    hook: '¿Quieres que un personaje despierte al acercar el cursor y vuelva a dormir cuando te vas?',
    concept: [
      'No todo es hacer clic: el evento <code>mouseenter</code> se dispara justo cuando el puntero entra en una caja.',
      'Su pareja <code>mouseleave</code> se dispara cuando el puntero sale de ella, perfecto para restaurar el estado original.'
    ],
    analogy: 'Es como la puerta automática de una tienda: se abre cuando pisas el tapete (<code>mouseenter</code>) y se cierra cuando te alejas (<code>mouseleave</code>).',
    observe: [
      'El guardián está dormido (<code>😴</code>) dentro de la cápsula.',
      'Pasa el mouse por encima: todavía no reacciona porque no escucha el movimiento.'
    ],
    mission: 'Agrega dos detectores a <code>sensor</code>: uno para <code>\'mouseenter\'</code> (que despierte al guardián con <code>\'👀\'</code> y cambie el estado) y otro para <code>\'mouseleave\'</code> (que lo regrese a dormir).',
    steps: [
      'Escribe <code>sensor.addEventListener(\'mouseenter\', () => { icono.textContent = \'👀\'; estado.textContent = \'¡TE ESTOY VIENDO!\'; });</code>.',
      'Debajo escribe <code>sensor.addEventListener(\'mouseleave\', () => { icono.textContent = \'😴\'; estado.textContent = \'Durmiendo...\'; });</code>.',
      'Pasa y saca el mouse sobre la cápsula varias veces.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]mouseenter[\'"`]', hint: 'Escucha la entrada del puntero con addEventListener("mouseenter", ...)' },
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]mouseleave[\'"`]', hint: 'Escucha la salida del puntero con addEventListener("mouseleave", ...)' }
    ],
    challenges: [
      'Cambia también <code>sensor.style.borderColor = \'#22d3ee\'</code> al entrar y <code>\'rgba(255,255,255,0.14)\'</code> al salir.',
      'Haz que el icono crezca con <code>icono.style.transform = \'scale(1.25)\'</code> cuando lo observas.'
    ],
    goldenRule: 'mouseenter activa al llegar el puntero; mouseleave limpia o restaura al salir.',
    libs: [],
    html: `<div class="sensor">
  <div class="icono">😴</div>
  <div class="estado">Durmiendo...</div>
</div>`,
    css: `.sensor {
  width: 260px;
  padding: 34px 24px;
  border-radius: 26px;
  text-align: center;
  background: #161a28;
  border: 2px solid rgba(255, 255, 255, 0.14);
  cursor: pointer;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.icono {
  font-size: 62px;
  margin-bottom: 12px;
  transition: transform 0.3s ease;
}
.estado {
  font-size: 16px;
  font-weight: 800;
  color: #cbd5e1;
}`,
    js: `const sensor = document.querySelector('.sensor');
const icono = document.querySelector('.icono');
const estado = document.querySelector('.estado');

// Conecta aquí la entrada y salida del mouse sobre sensor:
`,
    solution: {
      js: `const sensor = document.querySelector('.sensor');
const icono = document.querySelector('.icono');
const estado = document.querySelector('.estado');

sensor.addEventListener('mouseenter', () => {
  icono.textContent = '👀';
  icono.style.transform = 'scale(1.25)';
  estado.textContent = '¡TE ESTOY VIENDO!';
  sensor.style.borderColor = '#22d3ee';
  sensor.style.boxShadow = '0 0 36px rgba(34, 211, 238, 0.35)';
});

sensor.addEventListener('mouseleave', () => {
  icono.textContent = '😴';
  icono.style.transform = 'scale(1)';
  estado.textContent = 'Durmiendo...';
  sensor.style.borderColor = 'rgba(255, 255, 255, 0.14)';
  sensor.style.boxShadow = 'none';
});`
    }
  },

  {
    id: 196,
    stage: 20,
    title: 'Leer lo que escribe el usuario: evento input y .value',
    hook: '¿Cómo logra un formulario actualizar tu tarjeta en vivo con cada tecla que presionas?',
    concept: [
      'Un campo de texto (<code>&lt;input&gt;</code>) no guarda lo que escribes en <code>textContent</code>, sino en su propiedad <code>.value</code>.',
      'El evento <code>\'input\'</code> se dispara al instante cada vez que escribes o borras una sola letra.'
    ],
    analogy: 'El <code>&lt;input&gt;</code> es un micrófono en vivo: el evento <code>input</code> avisa cuando hablas y <code>.value</code> tiene las palabras exactas.',
    observe: [
      'Tienes una caja para escribir arriba y una credencial espacial abajo.',
      'Si escribes tu nombre en la caja ahora, la credencial todavía no cambia.'
    ],
    mission: 'Escucha el evento <code>\'input\'</code> en <code>entrada</code> y copia <code>entrada.value</code> dentro de <code>vista.textContent</code>.',
    steps: [
      'Escribe <code>entrada.addEventListener(\'input\', () => { ... });</code>.',
      'Dentro, asigna <code>vista.textContent = entrada.value || \'Tu nombre aquí\';</code>.',
      'Escribe cualquier nombre en la caja y mira cómo aparece al instante.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]input[\'"`]', hint: 'Escucha cada tecla en la caja con entrada.addEventListener("input", ...)' },
      { in: 'js', re: 'entrada\\.value', hint: 'Lee lo que escribió la persona usando entrada.value' }
    ],
    challenges: [
      'Muestra un saludo completo usando un template string: <code>\`Hola, \${entrada.value}\`</code>.',
      'Cambia el color del borde de la credencial a verde si <code>entrada.value.length >= 4</code>.'
    ],
    goldenRule: 'Los inputs usan .value (no .textContent) y avisan cada cambio con el evento "input".',
    libs: [],
    html: `<div class="contenedor">
  <input class="entrada" type="text" placeholder="Escribe tu nombre clave..." maxlength="18" />
  <div class="pase">
    <div class="sello">PASE ESTELAR</div>
    <div class="vista">Tu nombre aquí</div>
  </div>
</div>`,
    css: `.contenedor {
  width: 340px;
  display: grid;
  gap: 16px;
}
.entrada {
  width: 100%;
  padding: 13px 16px;
  border-radius: 14px;
  border: 2px solid rgba(56, 189, 248, 0.35);
  background: #161b29;
  color: #f8fafc;
  font-size: 15px;
  outline: none;
}
.entrada:focus {
  border-color: #38bdf8;
}
.pase {
  padding: 24px;
  border-radius: 20px;
  text-align: center;
  background: linear-gradient(155deg, #1d253a, #121624);
  border: 2px solid #fbbf24;
  box-shadow: 0 18px 38px rgba(0, 0, 0, 0.45);
}
.sello {
  font-size: 11px;
  letter-spacing: 0.18em;
  color: #fbbf24;
  font-weight: 800;
  margin-bottom: 8px;
}
.vista {
  font-size: 26px;
  font-weight: 900;
  color: #38bdf8;
  min-height: 34px;
}`,
    js: `const entrada = document.querySelector('.entrada');
const vista = document.querySelector('.vista');

// Escucha cada letra escrita y muestra el texto dentro de vista:
`,
    solution: {
      js: `const entrada = document.querySelector('.entrada');
const vista = document.querySelector('.vista');

entrada.addEventListener('input', () => {
  vista.textContent = entrada.value || 'Tu nombre aquí';
});`
    }
  },

  {
    id: 197,
    stage: 20,
    title: 'Fabricar HTML nuevo desde JS: createElement + appendChild',
    hook: '¿Cómo nacen mensajes nuevos en un chat o estrellas en un juego si no estaban en el HTML inicial?',
    concept: [
      'JavaScript puede fabricar etiquetas HTML nuevas desde la nada con <code>document.createElement(\'div\')</code>.',
      'Al principio esa etiqueta flota en la memoria; para que aparezca en pantalla debes meterla dentro de un padre usando <code>cielo.appendChild(nueva)</code>.'
    ],
    analogy: '<code>createElement</code> es moldear una galleta en la mesa; <code>appendChild</code> es meterla en la charola del horno para que se vea.',
    observe: [
      'El cielo ya tiene una estrella inicial y un botón "✨ Lanzar Estrella".',
      'Al hacer clic todavía no nacen nuevas estrellas porque falta fabricarlas.'
    ],
    mission: 'Dentro del clic del botón, fabrica un <code>&lt;div&gt;</code> nuevo con <code>document.createElement(\'div\')</code>, ponle <code>className = \'estrella\'</code> y texto <code>\'⭐\'</code>, y mételo en pantalla con <code>cielo.appendChild(...)</code>.',
    steps: [
      'Dentro del <code>addEventListener</code>, crea <code>const estrella = document.createElement(\'div\');</code>.',
      'Dale forma: <code>estrella.className = \'estrella\';</code> y <code>estrella.textContent = \'⭐\';</code>.',
      'Insértala al final de la caja con <code>cielo.appendChild(estrella);</code>.'
    ],
    checks: [
      { in: 'js', re: 'document\\.createElement\\s*\\(', hint: 'Fabrica el nuevo elemento usando document.createElement("div")' },
      { in: 'js', re: 'cielo\\.appendChild\\s*\\(', hint: 'Agrega el elemento creado a la pantalla con cielo.appendChild(...)' }
    ],
    challenges: [
      'Cambia el emoji por un array aleatorio entre <code>[\'⭐\', \'✨\', \'🌟\', \'💫\']</code>.',
      'Haz que cada nueva estrella sea un botón clickable.'
    ],
    goldenRule: 'Siempre son 2 pasos para crear HTML: 1) createElement para fabricarlo, 2) appendChild para pegarlo en pantalla.',
    libs: [],
    html: `<div class="maquina">
  <div class="cielo">
    <div class="estrella">⭐</div>
  </div>
  <button class="btn">✨ Lanzar Estrella</button>
</div>`,
    css: `.maquina {
  width: 360px;
  display: grid;
  gap: 16px;
}
.cielo {
  min-height: 150px;
  padding: 16px;
  border-radius: 20px;
  background: radial-gradient(circle at top, #1b243b, #0f1422);
  border: 1px solid rgba(250, 204, 21, 0.3);
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 10px;
}
.estrella {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 24px;
  background: rgba(250, 204, 21, 0.14);
  border: 1px solid rgba(250, 204, 21, 0.4);
  animation: pop 0.3s ease;
}
@keyframes pop {
  from { transform: scale(0.3); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
.btn {
  padding: 13px;
  border: 0;
  border-radius: 14px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 900;
  font-size: 15px;
  cursor: pointer;
}`,
    js: `const btn = document.querySelector('.btn');
const cielo = document.querySelector('.cielo');

btn.addEventListener('click', () => {
  // 1. Fabrica un nuevo div desde JS
  // 2. Ponle className = 'estrella' y textContent = '⭐'
  // 3. Mételo dentro de cielo
});`,
    solution: {
      js: `const btn = document.querySelector('.btn');
const cielo = document.querySelector('.cielo');

btn.addEventListener('click', () => {
  const estrella = document.createElement('div');
  estrella.className = 'estrella';
  estrella.textContent = '⭐';
  cielo.appendChild(estrella);
});`
    }
  },

  {
    id: 198,
    stage: 20,
    title: 'Destruir elementos: .remove()',
    hook: 'Si ya sabes crear cosas en pantalla, también necesitas saber cómo hacerlas desaparecer.',
    concept: [
      'Para borrar un elemento del HTML por completo, solo llamas a su método <code>elemento.remove()</code>.',
      'Aquí también usamos <code>document.querySelectorAll(\'.burbuja\')</code> para encontrar <b>todas</b> las burbujas de golpe y darles clic a cada una con <code>forEach</code>.'
    ],
    analogy: 'Es como reventar una pompa de jabón con el dedo: en cuanto la tocas, deja de existir en el aire.',
    observe: [
      'Hay 6 burbujas flotando en el tablero y el marcador dice <code>"Quedan: 6"</code>.',
      'Al hacer clic en una burbuja aún no se revienta.'
    ],
    mission: 'Dentro del evento clic de cada burbuja, bórrala con <code>burbuja.remove()</code> y actualiza <code>restantes.textContent</code> con cuántas quedan.',
    steps: [
      'Dentro del <code>addEventListener</code>, escribe <code>burbuja.remove();</code>.',
      'Cuenta las que quedan con <code>const quedan = document.querySelectorAll(\'.burbuja\').length;</code>.',
      'Actualiza el marcador: <code>restantes.textContent = \`Quedan: \${quedan}\`;</code>.'
    ],
    checks: [
      { in: 'js', re: 'burbuja\\.remove\\s*\\(\\s*\\)', hint: 'Elimina la burbuja tocada llamando a burbuja.remove()' },
      { in: 'js', re: 'restantes\\.textContent\\s*=', hint: 'Actualiza el texto de restantes con el número de burbujas que quedan' }
    ],
    challenges: [
      'Cuando <code>quedan === 0</code>, cambia el mensaje a <code>"🎉 ¡Tablero limpio!"</code>.',
      'Agrega más <code>&lt;div class="burbuja"&gt;🫧&lt;/div&gt;</code> en el HTML para tener más objetivos.'
    ],
    goldenRule: 'elemento.remove() saca ese elemento de la página al instante.',
    libs: [],
    html: `<div class="tablero">
  <div class="restantes">Quedan: 6</div>
  <div class="grupo">
    <div class="burbuja">🫧</div>
    <div class="burbuja">🫧</div>
    <div class="burbuja">🫧</div>
    <div class="burbuja">🫧</div>
    <div class="burbuja">🫧</div>
    <div class="burbuja">🫧</div>
  </div>
</div>`,
    css: `.tablero {
  width: 340px;
  padding: 24px;
  border-radius: 22px;
  text-align: center;
  background: #151927;
  border: 1px solid rgba(56, 189, 248, 0.35);
}
.restantes {
  font-size: 16px;
  font-weight: 800;
  color: #38bdf8;
  margin-bottom: 18px;
}
.grupo {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.burbuja {
  height: 76px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 34px;
  cursor: pointer;
  background: radial-gradient(circle at 30% 30%, rgba(56, 189, 248, 0.35), rgba(99, 102, 241, 0.15));
  border: 2px solid rgba(56, 189, 248, 0.55);
  transition: transform 0.15s ease;
}
.burbuja:hover {
  transform: scale(1.08);
}`,
    js: `const burbujas = document.querySelectorAll('.burbuja');
const restantes = document.querySelector('.restantes');

burbujas.forEach((burbuja) => {
  burbuja.addEventListener('click', () => {
    // Haz desaparecer esta burbuja y actualiza el texto del contador:
  });
});`,
    solution: {
      js: `const burbujas = document.querySelectorAll('.burbuja');
const restantes = document.querySelector('.restantes');

burbujas.forEach((burbuja) => {
  burbuja.addEventListener('click', () => {
    burbuja.remove();
    const quedan = document.querySelectorAll('.burbuja').length;
    restantes.textContent = quedan === 0 ? '🎉 ¡Tablero limpio!' : \`Quedan: \${quedan}\`;
  });
});`
    }
  },

  {
    id: 199,
    stage: 20,
    title: 'Reloj en código: setTimeout y setInterval',
    hook: '¿Cómo cuentas los segundos en un juego o muestras una alerta 3 segundos después?',
    concept: [
      '<code>setTimeout(() => { ... }, 3000)</code> espera 3000 milisegundos (3 segundos) y ejecuta tu código <b>una sola vez</b>.',
      '<code>setInterval(() => { ... }, 1000)</code> repite tu código <b>cada segundo</b> sin parar, como el segundero de un reloj.'
    ],
    analogy: '<code>setTimeout</code> es la alarma del horno (suena una vez al terminar); <code>setInterval</code> es el tic-tac constante de un reloj de pared.',
    observe: [
      'Ves un cronómetro en <code>0 s</code> y el botón "▶ Iniciar".',
      'Al darle clic hoy solo cambia el estado a "Corriendo...", pero el reloj sigue quieto.'
    ],
    mission: 'Dentro del clic del botón, inicia un <code>setInterval</code> cada <code>1000</code> ms para sumar segundos y actualizar <code>reloj.textContent</code>, y programa un <code>setTimeout</code> a los <code>3000</code> ms para cambiar <code>estado.textContent</code> a <code>"⚡ ¡Turbo listo!"</code>.',
    steps: [
      'Dentro del clic, escribe <code>setInterval(() => { segundos++; reloj.textContent = segundos + \' s\'; }, 1000);</code>.',
      'Justo debajo agrega <code>setTimeout(() => { estado.textContent = \'⚡ ¡Turbo listo!\'; }, 3000);</code>.',
      'Haz clic en "▶ Iniciar" y mira el reloj avanzar cada segundo.'
    ],
    checks: [
      { in: 'js', re: 'setInterval\\s*\\(', hint: 'Usa setInterval(() => { ... }, 1000) para contar cada segundo' },
      { in: 'js', re: 'setTimeout\\s*\\(', hint: 'Usa setTimeout(() => { ... }, 3000) para lanzar el aviso una vez' }
    ],
    challenges: [
      'Cambia <code>1000</code> por <code>100</code> para ver décimas de segundo a toda velocidad.',
      'Guarda el intervalo en <code>const relojId = setInterval(...)</code> y detenlo con <code>clearInterval(relojId)</code> cuando llegue a 10.'
    ],
    goldenRule: '1000 ms = 1 segundo. setTimeout corre una vez; setInterval se repite en bucle.',
    libs: [],
    html: `<div class="crono">
  <div class="estado">En espera</div>
  <div class="reloj">0 s</div>
  <button class="btn">▶ Iniciar</button>
</div>`,
    css: `.crono {
  width: 290px;
  padding: 28px;
  border-radius: 24px;
  text-align: center;
  background: #151927;
  border: 2px solid rgba(251, 191, 36, 0.4);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
}
.estado {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #38bdf8;
  text-transform: uppercase;
}
.reloj {
  font-size: 58px;
  font-weight: 900;
  color: #f8fafc;
  margin: 12px 0 18px;
}
.btn {
  width: 100%;
  padding: 12px;
  border: 0;
  border-radius: 14px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 900;
  font-size: 15px;
  cursor: pointer;
}`,
    js: `const btn = document.querySelector('.btn');
const reloj = document.querySelector('.reloj');
const estado = document.querySelector('.estado');
let segundos = 0;

btn.addEventListener('click', () => {
  estado.textContent = 'Corriendo...';
  // 1. Repite cada 1000 ms para sumar 1 segundo y actualizar el reloj
  // 2. Espera 3000 ms una sola vez para avisar "¡Turbo listo!"
});`,
    solution: {
      js: `const btn = document.querySelector('.btn');
const reloj = document.querySelector('.reloj');
const estado = document.querySelector('.estado');
let segundos = 0;

btn.addEventListener('click', () => {
  estado.textContent = 'Corriendo...';

  setInterval(() => {
    segundos++;
    reloj.textContent = segundos + ' s';
  }, 1000);

  setTimeout(() => {
    estado.textContent = '⚡ ¡Turbo listo!';
  }, 3000);
});`
    }
  },

  {
    id: 200,
    stage: 20,
    title: 'JEFE: Atrapa el objetivo',
    hook: '¡Proyecto final de etapa! Construye un mini-juego jugable con marcador, reloj y objetivo saltarín.',
    concept: [
      'Aquí combinas todo el poder del DOM: <code>querySelector</code>, <code>textContent</code>, <code>.style</code>, eventos <code>click</code> y <code>setInterval</code>.',
      'Con <code>Math.random()</code> puedes inventar posiciones al azar para que el objetivo salte por toda la arena cada vez que lo atrapas.'
    ],
    analogy: 'Es una feria de tiro al blanco digital: el reloj corre, tú haces clic en el blanco y este brinca a otro rincón.',
    observe: [
      'Tienes una arena espacial con marcador, temporizador de 15 segundos, botón "▶ Jugar" y un blanco <code>🎯</code>.',
      'Todavía ninguno de los botones tiene eventos conectados.'
    ],
    mission: 'Conecta el clic en <code>btnJugar</code> para arrancar un <code>setInterval</code> de cuenta regresiva y conecta el clic en <code>objetivo</code> para sumar puntos y moverlo cambiando <code>objetivo.style.left</code> y <code>objetivo.style.top</code>.',
    steps: [
      'En <code>objetivo.addEventListener(\'click\', ...)</code>, si <code>jugando</code> es verdadero, suma 1 a <code>puntos</code>, actualiza <code>marcador.textContent</code> y mueve <code>objetivo.style.left</code> y <code>objetivo.style.top</code> con porcentajes aleatorios.',
      'En <code>btnJugar.addEventListener(\'click\', ...)</code>, reinicia <code>puntos = 0</code>, <code>tiempo = 15</code>, pon <code>jugando = true</code> y arranca <code>setInterval</code> cada <code>1000</code> ms.',
      'Cuando <code>tiempo &lt;= 0</code>, detén el reloj con <code>clearInterval</code> y pon <code>jugando = false</code>.'
    ],
    checks: [
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]click[\'"`]', hint: 'Agrega addEventListener("click", ...) al objetivo y al botón de jugar' },
      { in: 'js', re: 'setInterval\\s*\\(', hint: 'Usa setInterval para descontar los segundos del temporizador' },
      { in: 'js', re: '\\.style\\.(left|top)\\s*=', hint: 'Mueve el objetivo cambiando objetivo.style.left y objetivo.style.top' }
    ],
    challenges: [
      'Haz que el objetivo se encoja poco a poco conforme suben tus puntos usando <code>objetivo.style.transform</code>.',
      'Guarda tu récord máximo en una variable <code>mejor</code> y muéstralo cuando termine el tiempo.'
    ],
    goldenRule: 'Un juego completo nace de 4 piezas: estado (variables), eventos (clics), reloj (tiempo) y pantalla (DOM).',
    libs: [],
    html: `<div class="juego">
  <div class="hud">
    <div class="dato">Puntos: <span class="marcador">0</span></div>
    <div class="dato">Tiempo: <span class="tiempo">15</span>s</div>
    <button class="jugar">▶ Jugar</button>
  </div>
  <div class="arena">
    <div class="objetivo">🎯</div>
  </div>
</div>`,
    css: `.juego {
  width: 460px;
  display: grid;
  gap: 14px;
}
.hud {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 16px;
  background: #161b2a;
  border: 1px solid rgba(251, 191, 36, 0.35);
}
.dato {
  font-size: 15px;
  font-weight: 800;
  color: #cbd5e1;
}
.marcador { color: #38bdf8; }
.tiempo { color: #fbbf24; }
.jugar {
  padding: 8px 16px;
  border: 0;
  border-radius: 10px;
  background: #fbbf24;
  color: #11131a;
  font-weight: 900;
  cursor: pointer;
}
.arena {
  position: relative;
  height: 270px;
  border-radius: 20px;
  background: radial-gradient(circle at center, #1b2236, #0f1320);
  border: 2px solid rgba(56, 189, 248, 0.3);
  overflow: hidden;
}
.objetivo {
  position: absolute;
  left: 44%;
  top: 40%;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 30px;
  cursor: pointer;
  user-select: none;
  background: rgba(244, 63, 94, 0.2);
  border: 2px solid #f43f5e;
  box-shadow: 0 0 24px rgba(244, 63, 94, 0.55);
  transition: left 0.18s ease, top 0.18s ease, transform 0.12s ease;
}
.objetivo:active {
  transform: scale(0.85);
}`,
    js: `const btnJugar = document.querySelector('.jugar');
const objetivo = document.querySelector('.objetivo');
const marcador = document.querySelector('.marcador');
const relojEl = document.querySelector('.tiempo');

let puntos = 0;
let tiempo = 15;
let jugando = false;
let relojId = null;

// Conecta el botón Jugar (con un reloj cada segundo) y el objetivo (sumar puntos y moverse al azar):
`,
    solution: {
      js: `const btnJugar = document.querySelector('.jugar');
const objetivo = document.querySelector('.objetivo');
const marcador = document.querySelector('.marcador');
const relojEl = document.querySelector('.tiempo');

let puntos = 0;
let tiempo = 15;
let jugando = false;
let relojId = null;

function moverObjetivo() {
  const x = Math.floor(Math.random() * 82) + 4;
  const y = Math.floor(Math.random() * 76) + 4;
  objetivo.style.left = x + '%';
  objetivo.style.top = y + '%';
}

objetivo.addEventListener('click', () => {
  if (!jugando) return;
  puntos++;
  marcador.textContent = puntos;
  moverObjetivo();
});

btnJugar.addEventListener('click', () => {
  clearInterval(relojId);
  puntos = 0;
  tiempo = 15;
  jugando = true;
  marcador.textContent = puntos;
  relojEl.textContent = tiempo;
  btnJugar.textContent = 'En juego...';
  moverObjetivo();

  relojId = setInterval(() => {
    tiempo--;
    relojEl.textContent = tiempo;
    if (tiempo <= 0) {
      clearInterval(relojId);
      jugando = false;
      btnJugar.textContent = \`▶ Jugar (\${puntos} pts)\`;
    }
  }, 1000);
});`
    }
  }
]);
