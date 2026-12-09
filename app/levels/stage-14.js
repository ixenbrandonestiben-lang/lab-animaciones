// Etapa 14 · UI de Producción (Micro-interacciones) — niveles 131-140
LAB.addLevels([
  {
    id: 131,
    stage: 14,
    title: 'Notificación Toast que entra y se va sola',
    hook: '¿Por qué este aviso bonito se queda pegado en la pantalla para siempre?',
    concept: [
      'Un <b>Toast</b> es una tarjeta flotante breve que confirma una acción (como "Guardado") sin interrumpir lo que estás haciendo.',
      'JavaScript la muestra agregando una clase CSS (<code>.visible</code>) y la oculta sola después de unos segundos usando <code>setTimeout</code>.'
    ],
    analogy: 'Es como un mesero que deja tu café, sonríe y se retira: si se queda parado mirándote, incomoda.',
    observe: [
      'Haz clic en el botón "💾 Guardar cambios": el aviso verde entra deslizando desde abajo.',
      'Espera 3 segundos... ¡sigue ahí! Nadie le dijo cuándo irse.'
    ],
    mission: 'Usa <code>setTimeout</code> dentro de <code>mostrarToast()</code> para quitar la clase <code>"visible"</code> después de 2500 milisegundos.',
    steps: [
      'Dentro de <code>mostrarToast()</code>, después de <code>toast.classList.add(\'visible\')</code>, abre un <code>setTimeout(() => { ... }, 2500)</code>.',
      'Dentro del <code>setTimeout</code>, escribe <code>toast.classList.remove(\'visible\');</code>.',
      'Tip extra: guarda el temporizador en <code>timer</code> y llama a <code>clearTimeout(timer)</code> antes para evitar parpadeos si haces varios clics.'
    ],
    checks: [
      { in: 'js', re: 'setTimeout\\s*\\(', hint: 'Programa el cierre automático con setTimeout(() => { ... }, 2500)' },
      { in: 'js', re: 'classList\\.remove\\s*\\(\\s*[\'"`]visible[\'"`]', hint: 'Quita la clase "visible" con toast.classList.remove("visible")' }
    ],
    challenges: [
      'Cambia el tiempo a <code>1200</code> ms para que sea un aviso relámpago.',
      'Haz que el toast entre desde la derecha cambiando <code>translateY</code> por <code>translateX(120%)</code> en el CSS.'
    ],
    goldenRule: 'Un buen Toast entra con permiso, informa en un segundo y se limpia solo con setTimeout.',
    libs: [],
    html: `<div class="panel">
  <div class="badge">☁️ Sincronización</div>
  <h2>Proyecto Alfa listo</h2>
  <p>Guarda tu avance y observa la esquina inferior.</p>
  <button class="btn-guardar">💾 Guardar cambios</button>
</div>

<div class="toast" role="status">
  <span class="icono">✓</span>
  <div>
    <strong>¡Cambios guardados!</strong>
    <small>Tu progreso ya está seguro.</small>
  </div>
</div>`,
    css: `.panel {
  width: 340px;
  padding: 28px;
  border-radius: 20px;
  background: #181c28;
  border: 1px solid #2b3248;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}
.badge {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(45, 212, 191, 0.14);
  color: #2dd4bf;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 10px;
}
h2 {
  margin: 0 0 8px;
  font-size: 20px;
}
p {
  margin: 0 0 20px;
  font-size: 13px;
  color: #94a3b8;
}
.btn-guardar {
  padding: 12px 22px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #2dd4bf, #0ea5e9);
  color: #09101a;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.2s ease;
}
.btn-guardar:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(45, 212, 191, 0.35);
}
.btn-guardar:active {
  transform: scale(0.96);
}
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  border-radius: 14px;
  background: #142b29;
  border: 1px solid #2dd4bf;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55);
  opacity: 0;
  transform: translateY(24px) scale(0.95);
  pointer-events: none;
  transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.28s ease;
}
.toast.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}
.toast .icono {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #2dd4bf;
  color: #0b131e;
  display: grid;
  place-items: center;
  font-weight: 900;
}
.toast strong {
  display: block;
  font-size: 13px;
}
.toast small {
  color: #99f6e4;
  font-size: 11px;
}`,
    js: `const btn = document.querySelector('.btn-guardar');
const toast = document.querySelector('.toast');
let timer = null;

function mostrarToast() {
  clearTimeout(timer);
  toast.classList.add('visible');

  // TU TURNO: programa setTimeout para quitar 'visible' en 2500 ms
}

btn.addEventListener('click', mostrarToast);
mostrarToast();`,
    solution: {
      js: `const btn = document.querySelector('.btn-guardar');
const toast = document.querySelector('.toast');
let timer = null;

function mostrarToast() {
  clearTimeout(timer);
  toast.classList.add('visible');

  timer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2500);
}

btn.addEventListener('click', mostrarToast);
mostrarToast();`
    }
  },

  {
    id: 132,
    stage: 14,
    title: 'Modal elástico con fondo difuminado y Escape',
    hook: '¿Cómo haces que una ventana emergente se sienta de cine y obedezca al teclado?',
    concept: [
      'Un <b>modal profesional</b> tiene dos capas: el fondo oscuro con cristal borroso (<code>backdrop-filter: blur(...)</code>) y la tarjeta central que aparece con rebote elástico.',
      'Además de cerrarse con la ✕, los usuarios esperan poder cerrarlo presionando la tecla <code>Escape</code> (escuchando <code>keydown</code>).'
    ],
    analogy: 'Es como enfocar una cámara: el fondo se vuelve borroso para que solo mires la tarjeta, y Escape es la puerta de salida rápida.',
    observe: [
      'Haz clic en "✨ Abrir recompensa": la tarjeta salta con un rebote elástico súper suave.',
      'Fíjate en dos fallos: el fondo detrás NO se ve borroso y presionar la tecla Escape no cierra el modal.'
    ],
    mission: 'Agrega <code>backdrop-filter: blur(8px)</code> a <code>.fondo-modal</code> y escucha <code>keydown</code> en <code>document</code> para cerrar si <code>e.key === "Escape"</code>.',
    steps: [
      'En CSS, dentro de <code>.fondo-modal</code>, agrega <code>backdrop-filter: blur(8px);</code>.',
      'En JS, añade <code>document.addEventListener(\'keydown\', (e) => { ... })</code>.',
      'Dentro verifica: <code>if (e.key === \'Escape\') cerrarModal();</code>.'
    ],
    checks: [
      { in: 'css', re: 'backdrop-filter\\s*:\\s*blur\\s*\\(', hint: 'Agrega backdrop-filter: blur(8px) dentro de .fondo-modal' },
      { in: 'js', re: 'addEventListener\\s*\\(\\s*[\'"`]keydown[\'"`]', hint: 'Escucha el evento "keydown" en document' },
      { in: 'js', re: 'Escape', flags: '', hint: 'Comprueba e.key === "Escape" para llamar a cerrarModal()' }
    ],
    challenges: [
      'Haz que hacer clic fuera de la tarjeta (en el fondo oscuro) también cierre el modal usando <code>if (e.target === fondo)</code>.',
      'Aumenta el rebote cambiando <code>cubic-bezier(0.34, 1.56, 0.64, 1)</code> a <code>cubic-bezier(0.22, 1.8, 0.36, 1)</code>.'
    ],
    goldenRule: 'Todo modal necesita desenfoque detrás para dar profundidad y tecla Escape para respetar al usuario.',
    libs: [],
    html: `<div class="escena">
  <div class="tarjeta-fondo">
    <span class="etiqueta">COFRE DIARIO</span>
    <h2>Tienes 1 cofre épico</h2>
    <p>Ábrelo para reclamar tu premio de hoy.</p>
    <button class="btn-abrir">✨ Abrir recompensa</button>
  </div>
</div>

<div class="fondo-modal">
  <div class="modal">
    <button class="btn-cerrar" aria-label="Cerrar">✕</button>
    <div class="trofeo">🏆</div>
    <h3>¡+500 XP desbloqueados!</h3>
    <p>Racha de 7 días completada sin fallos.</p>
    <button class="btn-ok">¡Genial!</button>
  </div>
</div>`,
    css: `.escena {
  width: 360px;
}
.tarjeta-fondo {
  padding: 30px;
  border-radius: 22px;
  background: linear-gradient(145deg, #1b2234, #141824);
  border: 1px solid #2e3752;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}
.etiqueta {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(251, 191, 36, 0.16);
  color: #fbbf24;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
}
h2 {
  margin: 12px 0 8px;
  font-size: 22px;
}
p {
  margin: 0 0 22px;
  color: #94a3b8;
  font-size: 14px;
}
.btn-abrir,
.btn-ok {
  padding: 12px 24px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  color: #08121c;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.15s ease;
}
.btn-abrir:active,
.btn-ok:active {
  transform: scale(0.95);
}

.fondo-modal {
  position: fixed;
  inset: 0;
  background: rgba(9, 11, 18, 0.65);
  display: grid;
  place-items: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
  /* TU TURNO: difumina el fondo detrás del modal */
}
.fondo-modal.abierto {
  opacity: 1;
  pointer-events: auto;
}
.modal {
  position: relative;
  width: 310px;
  padding: 28px 24px;
  border-radius: 22px;
  background: #1b2133;
  border: 1px solid #394569;
  text-align: center;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.7);
  transform: scale(0.75) translateY(20px);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fondo-modal.abierto .modal {
  transform: scale(1) translateY(0);
}
.trofeo {
  font-size: 46px;
  margin-bottom: 6px;
}
.modal h3 {
  margin: 6px 0 8px;
  color: #2dd4bf;
}
.btn-cerrar {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: #283047;
  color: #e2e8f0;
  cursor: pointer;
  font-weight: 700;
}`,
    js: `const fondo = document.querySelector('.fondo-modal');
const btnAbrir = document.querySelector('.btn-abrir');
const btnCerrar = document.querySelector('.btn-cerrar');
const btnOk = document.querySelector('.btn-ok');

function abrirModal() {
  fondo.classList.add('abierto');
}

function cerrarModal() {
  fondo.classList.remove('abierto');
}

btnAbrir.addEventListener('click', abrirModal);
btnCerrar.addEventListener('click', cerrarModal);
btnOk.addEventListener('click', cerrarModal);

// TU TURNO: cierra el modal cuando el usuario presione la tecla de salida
`,
    solution: {
      css: `.escena {
  width: 360px;
}
.tarjeta-fondo {
  padding: 30px;
  border-radius: 22px;
  background: linear-gradient(145deg, #1b2234, #141824);
  border: 1px solid #2e3752;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}
.etiqueta {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(251, 191, 36, 0.16);
  color: #fbbf24;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.08em;
}
h2 {
  margin: 12px 0 8px;
  font-size: 22px;
}
p {
  margin: 0 0 22px;
  color: #94a3b8;
  font-size: 14px;
}
.btn-abrir,
.btn-ok {
  padding: 12px 24px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  color: #08121c;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.15s ease;
}
.btn-abrir:active,
.btn-ok:active {
  transform: scale(0.95);
}

.fondo-modal {
  position: fixed;
  inset: 0;
  background: rgba(9, 11, 18, 0.65);
  backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s ease;
}
.fondo-modal.abierto {
  opacity: 1;
  pointer-events: auto;
}
.modal {
  position: relative;
  width: 310px;
  padding: 28px 24px;
  border-radius: 22px;
  background: #1b2133;
  border: 1px solid #394569;
  text-align: center;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.7);
  transform: scale(0.75) translateY(20px);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fondo-modal.abierto .modal {
  transform: scale(1) translateY(0);
}
.trofeo {
  font-size: 46px;
  margin-bottom: 6px;
}
.modal h3 {
  margin: 6px 0 8px;
  color: #2dd4bf;
}
.btn-cerrar {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: #283047;
  color: #e2e8f0;
  cursor: pointer;
  font-weight: 700;
}`,
      js: `const fondo = document.querySelector('.fondo-modal');
const btnAbrir = document.querySelector('.btn-abrir');
const btnCerrar = document.querySelector('.btn-cerrar');
const btnOk = document.querySelector('.btn-ok');

function abrirModal() {
  fondo.classList.add('abierto');
}

function cerrarModal() {
  fondo.classList.remove('abierto');
}

btnAbrir.addEventListener('click', abrirModal);
btnCerrar.addEventListener('click', cerrarModal);
btnOk.addEventListener('click', cerrarModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarModal();
});`
    }
  },

  {
    id: 133,
    stage: 14,
    title: 'Acordeón suave con flecha giratoria',
    hook: '¿Por qué un acordeón de preguntas se siente robótico si la flecha no gira?',
    concept: [
      'Un <b>acordeón</b> muestra y oculta bloques de texto al hacer clic en su título alternando la clase <code>.abierto</code>.',
      'Para que se sienta vivo, animamos el alto del contenido con <code>max-height</code> y giramos el ícono de flecha <code>180deg</code> con <code>transition</code>.'
    ],
    analogy: 'Es como abrir un sobre con sello: mientras el sobre se despliega, la pestaña gira suavemente hacia arriba.',
    observe: [
      'Haz clic en las 3 preguntas frecuentes: la respuesta ya se despliega con suavidad.',
      'Fíjate en la flechita ▾ a la derecha: se queda congelada apuntando hacia abajo.'
    ],
    mission: 'Agrega <code>transition: transform 0.3s ease</code> a <code>.flecha</code> y crea la regla <code>.item.abierto .flecha</code> con <code>transform: rotate(180deg)</code>.',
    steps: [
      'En CSS, busca la regla <code>.flecha</code> y añade <code>transition: transform 0.3s ease;</code>.',
      'Debajo crea <code>.item.abierto .flecha { transform: rotate(180deg); }</code>.'
    ],
    checks: [
      { in: 'css', re: '\\.flecha\\s*\\{[^}]*transition\\s*:', hint: 'Agrega transition: transform 0.3s ease dentro de .flecha' },
      { in: 'css', re: '\\.abierto\\s+\\.flecha[\\s\\S]*rotate\\s*\\(', hint: 'Gira la flecha con transform: rotate(180deg) en .item.abierto .flecha' }
    ],
    challenges: [
      'Haz que al abrir un item se cierren los demás automáticamente recorriendo <code>items</code> en JS.',
      'Cambia el color de la flecha a <code>#2dd4bf</code> cuando esté abierta.'
    ],
    goldenRule: 'Los micro-detalles como una flecha girando le dicen al ojo qué cambió sin usar palabras.',
    libs: [],
    html: `<div class="acordeon">
  <div class="item abierto">
    <button class="pregunta">
      <span>⚡ ¿Cómo funciona el motor 60 fps?</span>
      <span class="flecha">▾</span>
    </button>
    <div class="respuesta">
      <p>Tu pantalla dibuja 60 cuadros cada segundo usando <code>requestAnimationFrame</code> para que todo fluya.</p>
    </div>
  </div>

  <div class="item">
    <button class="pregunta">
      <span>🎨 ¿Necesito internet para practicar?</span>
      <span class="flecha">▾</span>
    </button>
    <div class="respuesta">
      <p>No. Todo funciona 100% offline con formas CSS, SVG y JavaScript puro.</p>
    </div>
  </div>

  <div class="item">
    <button class="pregunta">
      <span>🚀 ¿Qué sigue después de esta etapa?</span>
      <span class="flecha">▾</span>
    </button>
    <div class="respuesta">
      <p>Construirás juegos 2D completos con colisiones, gravedad, disparos y explosiones.</p>
    </div>
  </div>
</div>`,
    css: `.acordeon {
  width: 400px;
  display: grid;
  gap: 10px;
}
.item {
  background: #181d2b;
  border: 1px solid #293148;
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.25s ease;
}
.item.abierto {
  border-color: #2dd4bf;
}
.pregunta {
  width: 100%;
  padding: 15px 18px;
  border: 0;
  background: transparent;
  color: #e8e8f0;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  text-align: left;
}
.flecha {
  font-size: 18px;
  color: #94a3b8;
  display: inline-block;
  /* TU TURNO: haz que gire con suavidad */
}
/* TU TURNO: gira la flecha 180 grados cuando el item esté abierto */

.respuesta {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
}
.item.abierto .respuesta {
  max-height: 120px;
}
.respuesta p {
  margin: 0;
  padding: 0 18px 16px;
  font-size: 13px;
  line-height: 1.5;
  color: #94a3b8;
}`,
    js: `const items = document.querySelectorAll('.item');

items.forEach((item) => {
  const btn = item.querySelector('.pregunta');
  btn.addEventListener('click', () => {
    item.classList.toggle('abierto');
  });
});`,
    solution: {
      css: `.acordeon {
  width: 400px;
  display: grid;
  gap: 10px;
}
.item {
  background: #181d2b;
  border: 1px solid #293148;
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.25s ease;
}
.item.abierto {
  border-color: #2dd4bf;
}
.pregunta {
  width: 100%;
  padding: 15px 18px;
  border: 0;
  background: transparent;
  color: #e8e8f0;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  text-align: left;
}
.flecha {
  font-size: 18px;
  color: #94a3b8;
  display: inline-block;
  transition: transform 0.3s ease, color 0.3s ease;
}
.item.abierto .flecha {
  transform: rotate(180deg);
  color: #2dd4bf;
}
.respuesta {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease;
}
.item.abierto .respuesta {
  max-height: 120px;
}
.respuesta p {
  margin: 0;
  padding: 0 18px 16px;
  font-size: 13px;
  line-height: 1.5;
  color: #94a3b8;
}`
    }
  },

  {
    id: 134,
    stage: 14,
    title: 'Interruptor Toggle Switch animado',
    hook: '¿Puedes fabricar un interruptor estilo iOS que rebote al encenderse?',
    concept: [
      'Un <b>Toggle Switch</b> combina una píldora contenedora (<code>.switch</code>) y una bolita interior (<code>.perilla</code>).',
      'Al hacer clic, JS alterna la clase <code>.activo</code> y CSS desliza la bolita hacia la derecha con <code>transform: translateX(...)</code>.'
    ],
    analogy: 'Es como el pestillo de una puerta: se desliza de un lado al otro para mostrar si está abierto o cerrado.',
    observe: [
      'Haz clic en el interruptor junto a "Modo Turbo": la píldora se ilumina y el texto cambia a ACTIVO.',
      'Pero la bolita blanca se quedó atascada en el lado izquierdo.'
    ],
    mission: 'Agrega <code>transition</code> en <code>.perilla</code> y deslízala hacia la derecha con <code>transform: translateX(28px)</code> en <code>.switch.activo .perilla</code>.',
    steps: [
      'Dentro de <code>.perilla</code>, agrega <code>transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);</code>.',
      'Crea la regla <code>.switch.activo .perilla</code> y ponle <code>transform: translateX(28px);</code>.'
    ],
    checks: [
      { in: 'css', re: '\\.perilla[\\s\\S]*transition\\s*:', hint: 'Agrega transition a .perilla para que el movimiento sea suave' },
      { in: 'css', re: '\\.activo\\s+\\.perilla[\\s\\S]*translateX\\s*\\(', hint: 'Desliza la bolita con transform: translateX(28px) en .switch.activo .perilla' }
    ],
    challenges: [
      'Haz que la bolita se estire un poco al presionarla usando <code>.switch:active .perilla { width: 30px; }</code>.',
      'Agrega un brillo neón alrededor del reactor cuando <code>.tarjeta.encendida</code> esté activa.'
    ],
    goldenRule: 'Para interruptores suaves, nunca animes left/right: usa transform: translateX() con rebote.',
    libs: [],
    html: `<div class="tarjeta">
  <div class="info">
    <div class="reactor">⚡</div>
    <div>
      <strong>Modo Turbo</strong>
      <span class="estado">APAGADO</span>
    </div>
  </div>
  <button class="switch" aria-label="Alternar modo turbo">
    <span class="perilla"></span>
  </button>
</div>`,
    css: `.tarjeta {
  width: 350px;
  padding: 22px 24px;
  border-radius: 20px;
  background: #181c28;
  border: 1px solid #2b334a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.tarjeta.encendida {
  border-color: #2dd4bf;
  box-shadow: 0 0 36px rgba(45, 212, 191, 0.2);
}
.info {
  display: flex;
  align-items: center;
  gap: 14px;
}
.reactor {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: #22283a;
  display: grid;
  place-items: center;
  font-size: 22px;
  transition: background 0.3s ease, transform 0.35s ease;
}
.tarjeta.encendida .reactor {
  background: rgba(45, 212, 191, 0.2);
  transform: scale(1.1) rotate(12deg);
}
.info strong {
  display: block;
  font-size: 15px;
}
.estado {
  font-size: 11px;
  font-weight: 800;
  color: #64748b;
  letter-spacing: 0.08em;
}
.tarjeta.encendida .estado {
  color: #2dd4bf;
}
.switch {
  width: 60px;
  height: 32px;
  padding: 4px;
  border: 0;
  border-radius: 999px;
  background: #2c344a;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background 0.3s ease;
}
.switch.activo {
  background: #2dd4bf;
}
.perilla {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
  /* TU TURNO: suaviza el movimiento */
}
/* TU TURNO: desliza la bolita a la derecha cuando .switch tenga .activo */
`,
    js: `const tarjeta = document.querySelector('.tarjeta');
const sw = document.querySelector('.switch');
const estado = document.querySelector('.estado');

sw.addEventListener('click', () => {
  const encendido = sw.classList.toggle('activo');
  tarjeta.classList.toggle('encendida', encendido);
  estado.textContent = encendido ? 'ACTIVO' : 'APAGADO';
});`,
    solution: {
      css: `.tarjeta {
  width: 350px;
  padding: 22px 24px;
  border-radius: 20px;
  background: #181c28;
  border: 1px solid #2b334a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.tarjeta.encendida {
  border-color: #2dd4bf;
  box-shadow: 0 0 36px rgba(45, 212, 191, 0.2);
}
.info {
  display: flex;
  align-items: center;
  gap: 14px;
}
.reactor {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: #22283a;
  display: grid;
  place-items: center;
  font-size: 22px;
  transition: background 0.3s ease, transform 0.35s ease;
}
.tarjeta.encendida .reactor {
  background: rgba(45, 212, 191, 0.2);
  transform: scale(1.1) rotate(12deg);
}
.info strong {
  display: block;
  font-size: 15px;
}
.estado {
  font-size: 11px;
  font-weight: 800;
  color: #64748b;
  letter-spacing: 0.08em;
}
.tarjeta.encendida .estado {
  color: #2dd4bf;
}
.switch {
  width: 60px;
  height: 32px;
  padding: 4px;
  border: 0;
  border-radius: 999px;
  background: #2c344a;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background 0.3s ease;
}
.switch.activo {
  background: #2dd4bf;
}
.perilla {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.35);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.switch.activo .perilla {
  transform: translateX(28px);
}`
    }
  },

  {
    id: 135,
    stage: 14,
    title: 'Pestañas con indicador deslizante',
    hook: '¿Cómo sabe la barra luminosa exactamente cuánto mide y dónde está cada pestaña?',
    concept: [
      'No necesitas adivinar píxeles a mano: cada botón HTML ya conoce su posición y tamaño.',
      '<code>btn.offsetLeft</code> te dice a cuántos píxeles está de la izquierda y <code>btn.offsetWidth</code> cuánto mide de ancho.'
    ],
    analogy: 'Es como un foco en el escenario que mide la posición del actor y se desliza justo debajo de sus pies.',
    observe: [
      'Haz clic en "Perfil", "Logros" o "Ajustes": el contenido de abajo ya cambia al instante.',
      'Pero la barra verde neón (<code>.indicador</code>) se quedó quieta debajo de "Perfil".'
    ],
    mission: 'Completa <code>moverIndicador(btn)</code> usando <code>btn.offsetLeft</code> y <code>btn.offsetWidth</code> para deslizar y adaptar el <code>.indicador</code>.',
    steps: [
      'Dentro de <code>moverIndicador(btn)</code>, ajusta el ancho: <code>indicador.style.width = btn.offsetWidth + \'px\';</code>.',
      'Mueve su posición X: <code>indicador.style.transform = \'translateX(\' + btn.offsetLeft + \'px)\';</code>.'
    ],
    checks: [
      { in: 'js', re: 'offsetLeft', hint: 'Lee btn.offsetLeft para colocar el indicador en la posición horizontal exacta' },
      { in: 'js', re: 'offsetWidth', hint: 'Lee btn.offsetWidth para igualar el ancho del indicador al del botón' }
    ],
    challenges: [
      'Agrega una cuarta pestaña en HTML llamada <code>"⚡ Tienda"</code>: ¡comprobarás que se adapta sola sin tocar CSS!',
      'Cambia la curva de transición de <code>.indicador</code> a un rebote elástico.'
    ],
    goldenRule: 'Deja que el navegador mida con offsetLeft y offsetWidth; así tu barra funciona con cualquier texto.',
    libs: [],
    html: `<div class="caja-tabs">
  <div class="barra-tabs">
    <button class="tab activa" data-panel="0">👤 Perfil</button>
    <button class="tab" data-panel="1">🏆 Logros</button>
    <button class="tab" data-panel="2">⚙️ Ajustes</button>
    <div class="indicador"></div>
  </div>

  <div class="contenido">
    <div class="panel activo">
      <h3>Nivel 24 · Piloto Estelar</h3>
      <p>Tu nave tiene 3 mejoras activas y 98% de energía.</p>
    </div>
    <div class="panel">
      <h3>14 Medallas Desbloqueadas</h3>
      <p>Último logro: "Maestro de las micro-interacciones".</p>
    </div>
    <div class="panel">
      <h3>Preferencias del Sistema</h3>
      <p>Audio espacial: Activado · Calidad: 60 fps constantes.</p>
    </div>
  </div>
</div>`,
    css: `.caja-tabs {
  width: 410px;
  padding: 20px;
  border-radius: 20px;
  background: #171b27;
  border: 1px solid #2b334b;
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.5);
}
.barra-tabs {
  position: relative;
  display: flex;
  gap: 6px;
  padding: 5px;
  border-radius: 14px;
  background: #0f121b;
}
.tab {
  position: relative;
  z-index: 2;
  flex: 1;
  padding: 10px 12px;
  border: 0;
  background: transparent;
  color: #94a3b8;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.25s ease;
}
.tab.activa {
  color: #0b131e;
}
.indicador {
  position: absolute;
  top: 5px;
  left: 0;
  height: calc(100% - 10px);
  width: 118px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  transition: transform 0.35s cubic-bezier(0.34, 1.4, 0.64, 1), width 0.35s ease;
}
.contenido {
  margin-top: 18px;
  min-height: 82px;
}
.panel {
  display: none;
}
.panel.activo {
  display: block;
}
.panel h3 {
  margin: 0 0 6px;
  font-size: 16px;
  color: #2dd4bf;
}
.panel p {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}`,
    js: `const tabs = document.querySelectorAll('.tab');
const paneles = document.querySelectorAll('.panel');
const indicador = document.querySelector('.indicador');

function moverIndicador(btn) {
  // TU TURNO: mide el botón activo y desliza .indicador justo debajo
}

tabs.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('activa'));
    paneles.forEach(p => p.classList.remove('activo'));
    btn.classList.add('activa');
    paneles[i].classList.add('activo');
    moverIndicador(btn);
  });
});

moverIndicador(tabs[0]);`,
    solution: {
      js: `const tabs = document.querySelectorAll('.tab');
const paneles = document.querySelectorAll('.panel');
const indicador = document.querySelector('.indicador');

function moverIndicador(btn) {
  indicador.style.width = btn.offsetWidth + 'px';
  indicador.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
}

tabs.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('activa'));
    paneles.forEach(p => p.classList.remove('activo'));
    btn.classList.add('activa');
    paneles[i].classList.add('activo');
    moverIndicador(btn);
  });
});

moverIndicador(tabs[0]);`
    }
  },

  {
    id: 136,
    stage: 14,
    title: 'Carga Skeleton Shimmer con brillo',
    hook: '¿Por qué las apps modernas muestran barras grises brillantes en vez de un spinner aburrido?',
    concept: [
      'Un <b>Skeleton Screen</b> dibuja el esqueleto de la tarjeta antes de que lleguen los datos, reduciendo la sensación de espera.',
      'El efecto <b>Shimmer</b> es un degradado ancho (<code>background-size: 200% 100%</code>) que se desliza sin parar animando <code>background-position</code>.'
    ],
    analogy: 'Es como pasar una linterna por encima de unos moldes oscuros mientras se termina de cocinar la tarjeta real.',
    observe: [
      'Ves el esqueleto de una tarjeta de usuario (avatar circular y líneas de texto).',
      'Por ahora las piezas grises están apagadas; pulsa "🔄 Ver datos cargados" para ver cómo se revelan al cargar.'
    ],
    mission: 'Crea un <code>@keyframes brillo</code> que mueva <code>background-position</code> y aplícalo a <code>.skeleton</code> para darle onda luminosa infinita.',
    steps: [
      'Crea <code>@keyframes brillo { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }</code>.',
      'En <code>.skeleton</code>, agrega <code>animation: brillo 1.6s infinite linear;</code>.'
    ],
    checks: [
      { in: 'css', re: '@keyframes\\s+\\w+[\\s\\S]*background-position', hint: 'Define un @keyframes que anime background-position de 200% 0 a -200% 0' },
      { in: 'css', re: '\\.skeleton\\s*\\{[^}]*animation\\s*:', hint: 'Aplica la animación a .skeleton con animation: brillo 1.6s infinite linear' }
    ],
    challenges: [
      'Inclina el degradado a <code>110deg</code> en lugar de <code>90deg</code> para un reflejo diagonal más elegante.',
      'Haz que la carga automática termine sola a los 2.5 segundos con <code>setTimeout</code>.'
    ],
    goldenRule: 'El efecto Shimmer no mueve cajas: solo desliza un degradado gigante usando background-position.',
    libs: [],
    html: `<div class="envoltura">
  <div class="card cargando">
    <div class="fila">
      <div class="avatar skeleton"></div>
      <div class="textos">
        <div class="linea titulo skeleton"></div>
        <div class="linea sub skeleton"></div>
      </div>
    </div>
    <div class="linea cuerpo skeleton"></div>
    <div class="linea cuerpo corta skeleton"></div>

    <div class="datos-reales">
      <div class="fila">
        <div class="avatar-real">🦊</div>
        <div>
          <h3>Zorro Neón</h3>
          <small>Diseñador de Interfaces · En línea</small>
        </div>
      </div>
      <p>Tarjeta cargada con éxito. Los esqueletos evitan saltos bruscos en la pantalla.</p>
    </div>
  </div>

  <button class="btn-toggle">🔄 Simular carga completada</button>
</div>`,
    css: `.envoltura {
  display: grid;
  gap: 16px;
  justify-items: center;
}
.card {
  width: 360px;
  padding: 22px;
  border-radius: 20px;
  background: #171b27;
  border: 1px solid #2a324a;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}
.fila {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}
.textos {
  flex: 1;
  display: grid;
  gap: 8px;
}
.skeleton {
  background: linear-gradient(90deg, #232a3d 25%, #34405e 50%, #232a3d 75%);
  background-size: 200% 100%;
  border-radius: 8px;
  /* TU TURNO: aplica aquí la animación infinita del brillo */
}
.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
}
.linea {
  height: 14px;
}
.titulo {
  width: 65%;
}
.sub {
  width: 42%;
  height: 11px;
}
.cuerpo {
  width: 100%;
  margin-bottom: 10px;
}
.cuerpo.corta {
  width: 72%;
  margin-bottom: 0;
}
.datos-reales {
  display: none;
}
.card:not(.cargando) .skeleton,
.card:not(.cargando) > .fila {
  display: none;
}
.card:not(.cargando) .datos-reales {
  display: block;
}
.avatar-real {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  display: grid;
  place-items: center;
  font-size: 26px;
}
.datos-reales h3 {
  margin: 0;
  font-size: 16px;
  color: #2dd4bf;
}
.datos-reales small {
  color: #94a3b8;
  font-size: 12px;
}
.datos-reales p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: #cbd5e1;
}
.btn-toggle {
  padding: 10px 18px;
  border: 1px solid #334155;
  border-radius: 12px;
  background: #1e2436;
  color: #e2e8f0;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}
/* TU TURNO: escribe aquí @keyframes brillo */
`,
    js: `const card = document.querySelector('.card');
const btn = document.querySelector('.btn-toggle');

btn.addEventListener('click', () => {
  const cargando = card.classList.toggle('cargando');
  btn.textContent = cargando ? '🔄 Simular carga completada' : '⏳ Volver a cargar';
});`,
    solution: {
      css: `.envoltura {
  display: grid;
  gap: 16px;
  justify-items: center;
}
.card {
  width: 360px;
  padding: 22px;
  border-radius: 20px;
  background: #171b27;
  border: 1px solid #2a324a;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
}
.fila {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}
.textos {
  flex: 1;
  display: grid;
  gap: 8px;
}
.skeleton {
  background: linear-gradient(90deg, #232a3d 25%, #34405e 50%, #232a3d 75%);
  background-size: 200% 100%;
  border-radius: 8px;
  animation: brillo 1.6s infinite linear;
}
.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
}
.linea {
  height: 14px;
}
.titulo {
  width: 65%;
}
.sub {
  width: 42%;
  height: 11px;
}
.cuerpo {
  width: 100%;
  margin-bottom: 10px;
}
.cuerpo.corta {
  width: 72%;
  margin-bottom: 0;
}
.datos-reales {
  display: none;
}
.card:not(.cargando) .skeleton,
.card:not(.cargando) > .fila {
  display: none;
}
.card:not(.cargando) .datos-reales {
  display: block;
}
.avatar-real {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  display: grid;
  place-items: center;
  font-size: 26px;
}
.datos-reales h3 {
  margin: 0;
  font-size: 16px;
  color: #2dd4bf;
}
.datos-reales small {
  color: #94a3b8;
  font-size: 12px;
}
.datos-reales p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: #cbd5e1;
}
.btn-toggle {
  padding: 10px 18px;
  border: 1px solid #334155;
  border-radius: 12px;
  background: #1e2436;
  color: #e2e8f0;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
}
@keyframes brillo {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}`
    }
  },

  {
    id: 137,
    stage: 14,
    title: 'Botón con onda expansiva (Ripple)',
    hook: '¿Cómo logra un botón que la onda nazca justo en el píxel exacto donde pusiste el dedo?',
    concept: [
      'Un efecto <b>Ripple</b> mide dónde hiciste clic dentro del botón usando <code>btn.getBoundingClientRect()</code>.',
      'Restas <code>e.clientX - rect.left</code> y <code>e.clientY - rect.top</code>, creas un <code>&lt;span class="onda"&gt;</code> en esa coordenada y lo agregas con <code>appendChild</code>.'
    ],
    analogy: 'Es como lanzar una piedra a un charco: las ondas nacen exactamente donde cayó la piedra, nunca siempre en el centro.',
    observe: [
      'Haz clic en distintas esquinas del botón gigante "🚀 Activar Propulsor".',
      'El contador de clics sube, pero todavía no nace ninguna onda luminosa donde tocaste.'
    ],
    mission: 'Dentro del evento <code>click</code>, usa <code>getBoundingClientRect()</code>, crea un <code>&lt;span class="onda"&gt;</code> en <code>(x, y)</code> y agrégalo con <code>btn.appendChild(onda)</code>.',
    steps: [
      'Calcula la caja del botón: <code>const rect = btn.getBoundingClientRect();</code>.',
      'Crea el elemento: <code>const onda = document.createElement(\'span\'); onda.className = \'onda\';</code>.',
      'Colócalo en <code>onda.style.left = (e.clientX - rect.left) + \'px\';</code> y <code>top</code> igual, agrégalo con <code>btn.appendChild(onda)</code> y bórralo tras 650 ms.'
    ],
    checks: [
      { in: 'js', re: 'getBoundingClientRect\\s*\\(', hint: 'Obtén la posición del botón con btn.getBoundingClientRect()' },
      { in: 'js', re: 'createElement\\s*\\(\\s*[\'"`]span[\'"`]', hint: 'Crea una etiqueta span con document.createElement("span")' },
      { in: 'js', re: 'appendChild\\s*\\(', hint: 'Inserta la onda dentro del botón usando btn.appendChild(onda)' }
    ],
    challenges: [
      'Borra la onda automáticamente con <code>onda.addEventListener(\'animationend\', () => onda.remove())</code> en vez de usar <code>setTimeout</code>.',
      'Cambia el color de <code>.onda</code> en CSS a un degradado dorado.'
    ],
    goldenRule: 'e.clientX menos rect.left te da la coordenada exacta dentro de cualquier caja.',
    libs: [],
    html: `<div class="centro">
  <button class="btn-ripple">🚀 Activar Propulsor</button>
  <p class="contador">Pulsos lanzados: <strong>0</strong></p>
</div>`,
    css: `.centro {
  display: grid;
  gap: 18px;
  place-items: center;
}
.btn-ripple {
  position: relative;
  overflow: hidden;
  padding: 20px 44px;
  border: 0;
  border-radius: 16px;
  background: linear-gradient(135deg, #0ea5e9, #2dd4bf);
  color: #07121e;
  font-size: 18px;
  font-weight: 900;
  cursor: pointer;
  box-shadow: 0 16px 40px rgba(45, 212, 191, 0.35);
}
.onda {
  position: absolute;
  width: 24px;
  height: 24px;
  margin-left: -12px;
  margin-top: -12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.65);
  pointer-events: none;
  animation: expandir 0.65s ease-out forwards;
}
@keyframes expandir {
  from {
    transform: scale(0);
    opacity: 0.85;
  }
  to {
    transform: scale(14);
    opacity: 0;
  }
}
.contador {
  margin: 0;
  color: #94a3b8;
  font-size: 14px;
}
.contador strong {
  color: #2dd4bf;
}`,
    js: `const btn = document.querySelector('.btn-ripple');
const marcador = document.querySelector('.contador strong');
let pulsos = 0;

btn.addEventListener('click', (e) => {
  pulsos++;
  marcador.textContent = pulsos;

  // TU TURNO: calcula la posición exacta del clic, crea una etiqueta span con clase "onda" e insértala en el botón
});`,
    solution: {
      js: `const btn = document.querySelector('.btn-ripple');
const marcador = document.querySelector('.contador strong');
let pulsos = 0;

btn.addEventListener('click', (e) => {
  pulsos++;
  marcador.textContent = pulsos;

  const rect = btn.getBoundingClientRect();
  const onda = document.createElement('span');
  onda.className = 'onda';
  onda.style.left = (e.clientX - rect.left) + 'px';
  onda.style.top = (e.clientY - rect.top) + 'px';
  btn.appendChild(onda);

  setTimeout(() => onda.remove(), 650);
});`
    }
  },

  {
    id: 138,
    stage: 14,
    title: 'Contador de números animado hasta la meta',
    hook: '¿Por qué los números en páginas premiadas suben rápido al inicio y frenan justo al llegar?',
    concept: [
      'En lugar de cambiar el número de golpe, calculas el progreso <code>p</code> del <code>0</code> al <code>1</code> usando el tiempo transcurrido en <code>requestAnimationFrame</code>.',
      'Con una curva de frenado (<code>1 - Math.pow(1 - p, 3)</code>) y <code>Math.round(meta * curva)</code>, el contador acelera y aterriza con elegancia.'
    ],
    analogy: 'Es como un ascensor inteligente: arranca rápido en el piso 0 y frena suave justo al llegar al piso 95.',
    observe: [
      'Haz clic en "▶ Contar estadísticas": los 3 números saltan directo a su valor final sin contar.',
      'Queremos verlos subir desde 0 hasta 1280, 96 y 9450 en poco más de 1 segundo.'
    ],
    mission: 'Completa <code>animarNumero(el, meta)</code> usando <code>requestAnimationFrame</code> y <code>Math.round</code> para contar suavemente desde 0 hasta <code>meta</code>.',
    steps: [
      'Guarda <code>const inicio = performance.now();</code> y la duración <code>const duracion = 1200;</code>.',
      'Dentro de <code>function paso(ahora)</code>, calcula <code>const p = Math.min((ahora - inicio) / duracion, 1);</code>.',
      'Aplica frenado suave <code>const suave = 1 - Math.pow(1 - p, 3);</code>, actualiza <code>el.textContent = Math.round(meta * suave);</code> y si <code>p &lt; 1</code> vuelve a llamar a <code>requestAnimationFrame(paso)</code>.'
    ],
    checks: [
      { in: 'js', re: 'requestAnimationFrame\\s*\\(', hint: 'Usa requestAnimationFrame(paso) para actualizar el número en cada cuadro' },
      { in: 'js', re: 'Math\\.round|Math\\.floor', hint: 'Redondea el número con Math.round(...) para no mostrar decimales infinitos' }
    ],
    challenges: [
      'Cambia la duración a <code>2500</code> ms para un conteo dramático.',
      'Agrega el signo <code>"+"</code> delante cuando el número termine de contar.'
    ],
    goldenRule: 'Un contador profesional usa progreso de 0 a 1 en requestAnimationFrame y redondea con Math.round.',
    libs: [],
    html: `<div class="contenedor">
  <div class="metricas">
    <div class="stat">
      <span class="num" data-meta="1280">0</span>
      <small>Jugadores</small>
    </div>
    <div class="stat">
      <span class="num" data-meta="96">0</span>
      <small>% Precisión</small>
    </div>
    <div class="stat">
      <span class="num" data-meta="9450">0</span>
      <small>Puntos XP</small>
    </div>
  </div>
  <button class="btn-contar">▶ Contar estadísticas</button>
</div>`,
    css: `.contenedor {
  width: 430px;
  display: grid;
  gap: 18px;
  justify-items: center;
}
.metricas {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.stat {
  padding: 20px 12px;
  border-radius: 16px;
  background: #171c29;
  border: 1px solid #2b344d;
  text-align: center;
  box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);
}
.num {
  display: block;
  font-size: 28px;
  font-weight: 900;
  color: #2dd4bf;
  font-variant-numeric: tabular-nums;
}
.stat small {
  color: #94a3b8;
  font-size: 12px;
}
.btn-contar {
  padding: 12px 24px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  color: #08121c;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `const numeros = document.querySelectorAll('.num');
const btn = document.querySelector('.btn-contar');

function animarNumero(el, meta) {
  // TU TURNO: anima el número desde 0 hasta meta usando requestAnimationFrame
  el.textContent = meta;
}

function lanzar() {
  numeros.forEach((n) => animarNumero(n, Number(n.dataset.meta)));
}

btn.addEventListener('click', lanzar);
lanzar();`,
    solution: {
      js: `const numeros = document.querySelectorAll('.num');
const btn = document.querySelector('.btn-contar');

function animarNumero(el, meta) {
  const inicio = performance.now();
  const duracion = 1200;

  function paso(ahora) {
    const p = Math.min((ahora - inicio) / duracion, 1);
    const suave = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(meta * suave);
    if (p < 1) requestAnimationFrame(paso);
  }

  requestAnimationFrame(paso);
}

function lanzar() {
  numeros.forEach((n) => animarNumero(n, Number(n.dataset.meta)));
}

btn.addEventListener('click', lanzar);
lanzar();`
    }
  },

  {
    id: 139,
    stage: 14,
    title: 'Barra de pasos interactiva',
    hook: '¿Cómo conectas círculos numerados con una línea de progreso que crece y retrocede sola?',
    concept: [
      'Un asistente de pasos (Stepper) mantiene una variable <code>pasoActual</code> entre <code>0</code> y el último paso.',
      'La línea de progreso mide su porcentaje con <code>(pasoActual / (circulos.length - 1)) * 100 + "%"</code>, y los botones se bloquean con <code>.disabled</code> en los extremos.'
    ],
    analogy: 'Es como una ruta de metro con 4 estaciones: la línea iluminada siempre llega exactamente hasta la estación donde estás.',
    observe: [
      'Pulsa "Siguiente →": los círculos numerados se encienden y el título cambia.',
      'Pero la barra verde horizontal entre los círculos no crece y los botones nunca se desactivan.'
    ],
    mission: 'Actualiza <code>linea.style.width</code> con el porcentaje correcto y controla <code>btnAnt.disabled</code> y <code>btnSig.disabled</code> según <code>pasoActual</code>.',
    steps: [
      'Calcula el porcentaje: <code>const porcentaje = (pasoActual / (circulos.length - 1)) * 100;</code>.',
      'Aplícalo a la línea: <code>linea.style.width = porcentaje + \'%\';</code>.',
      'Bloquea los botones en los bordes: <code>btnAnt.disabled = pasoActual === 0;</code> y <code>btnSig.disabled = pasoActual === circulos.length - 1;</code>.'
    ],
    checks: [
      { in: 'js', re: 'linea\\.style\\.width\\s*=', hint: 'Actualiza el ancho de la barra con linea.style.width = ...' },
      { in: 'js', re: '\\.disabled\\s*=', hint: 'Desactiva btnAnt al inicio y btnSig al final usando .disabled =' }
    ],
    challenges: [
      'Haz que hacer clic directo sobre cualquier círculo salte a ese paso.',
      'Cambia el texto de <code>btnSig</code> a <code>"🎉 Finalizar"</code> cuando estés en el último paso.'
    ],
    goldenRule: 'El ancho de la línea entre N pasos es siempre (pasoActual / (total - 1)) * 100%.',
    libs: [],
    html: `<div class="stepper">
  <div class="progreso-wrap">
    <div class="linea-fondo"></div>
    <div class="linea-progreso"></div>
    <div class="circulo activo">1</div>
    <div class="circulo">2</div>
    <div class="circulo">3</div>
    <div class="circulo">4</div>
  </div>

  <div class="estado-paso">Paso 1: Elige tu nave</div>

  <div class="botones">
    <button class="btn ant">← Anterior</button>
    <button class="btn sig">Siguiente →</button>
  </div>
</div>`,
    css: `.stepper {
  width: 400px;
  padding: 26px;
  border-radius: 20px;
  background: #171b28;
  border: 1px solid #2b334b;
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.5);
}
.progreso-wrap {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.linea-fondo,
.linea-progreso {
  position: absolute;
  top: 50%;
  left: 0;
  height: 4px;
  transform: translateY(-50%);
  border-radius: 99px;
}
.linea-fondo {
  width: 100%;
  background: #283047;
  z-index: 1;
}
.linea-progreso {
  width: 0%;
  background: linear-gradient(90deg, #2dd4bf, #38bdf8);
  z-index: 2;
  transition: width 0.38s cubic-bezier(0.34, 1.3, 0.64, 1);
}
.circulo {
  position: relative;
  z-index: 3;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #1b2234;
  border: 3px solid #283047;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 14px;
  color: #64748b;
  transition: border-color 0.3s ease, background 0.3s ease, color 0.3s ease, transform 0.3s ease;
}
.circulo.activo {
  border-color: #2dd4bf;
  background: #122b2c;
  color: #2dd4bf;
  transform: scale(1.1);
}
.estado-paso {
  padding: 14px;
  border-radius: 12px;
  background: #101420;
  text-align: center;
  font-weight: 700;
  color: #e2e8f0;
  margin-bottom: 20px;
}
.botones {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.btn {
  flex: 1;
  padding: 11px 16px;
  border: 0;
  border-radius: 12px;
  background: #2dd4bf;
  color: #08131d;
  font-weight: 800;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.15s ease;
}
.btn.ant {
  background: #262e45;
  color: #e2e8f0;
}
.btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}`,
    js: `const circulos = document.querySelectorAll('.circulo');
const linea = document.querySelector('.linea-progreso');
const texto = document.querySelector('.estado-paso');
const btnAnt = document.querySelector('.ant');
const btnSig = document.querySelector('.sig');

const mensajes = [
  'Paso 1: Elige tu nave',
  'Paso 2: Configura escudos',
  'Paso 3: Carga propulsores',
  'Paso 4: ¡Listo para despegar!'
];

let pasoActual = 0;

function actualizar() {
  circulos.forEach((c, i) => {
    c.classList.toggle('activo', i <= pasoActual);
  });
  texto.textContent = mensajes[pasoActual];

  // TU TURNO: actualiza linea.style.width y bloquea btnAnt / btnSig con .disabled
}

btnSig.addEventListener('click', () => {
  if (pasoActual < circulos.length - 1) {
    pasoActual++;
    actualizar();
  }
});

btnAnt.addEventListener('click', () => {
  if (pasoActual > 0) {
    pasoActual--;
    actualizar();
  }
});

actualizar();`,
    solution: {
      js: `const circulos = document.querySelectorAll('.circulo');
const linea = document.querySelector('.linea-progreso');
const texto = document.querySelector('.estado-paso');
const btnAnt = document.querySelector('.ant');
const btnSig = document.querySelector('.sig');

const mensajes = [
  'Paso 1: Elige tu nave',
  'Paso 2: Configura escudos',
  'Paso 3: Carga propulsores',
  'Paso 4: ¡Listo para despegar!'
];

let pasoActual = 0;

function actualizar() {
  circulos.forEach((c, i) => {
    c.classList.toggle('activo', i <= pasoActual);
  });
  texto.textContent = mensajes[pasoActual];

  const porcentaje = (pasoActual / (circulos.length - 1)) * 100;
  linea.style.width = porcentaje + '%';

  btnAnt.disabled = pasoActual === 0;
  btnSig.disabled = pasoActual === circulos.length - 1;
}

btnSig.addEventListener('click', () => {
  if (pasoActual < circulos.length - 1) {
    pasoActual++;
    actualizar();
  }
});

btnAnt.addEventListener('click', () => {
  if (pasoActual > 0) {
    pasoActual--;
    actualizar();
  }
});

actualizar();`
    }
  },

  {
    id: 140,
    stage: 14,
    title: 'JEFE: Mini dashboard con tabs, toast y toggle',
    hook: '¡Hora del jefe! ¿Puedes conectar todas las micro-interacciones en un panel de control real?',
    concept: [
      'Las mejores interfaces combinan piezas pequeñas: <b>pestañas con indicador</b> que se miden solas, <b>interruptores toggle</b> con estado real y <b>toasts</b> que desaparecen solos.',
      'Tu trabajo como arquitecto UI es conectar cada pieza en un código limpio y predecible.'
    ],
    analogy: 'Es como la cabina de un avión: las pantallas ya están montadas, solo falta conectar los últimos tres cables para que todo cobre vida.',
    observe: [
      'Tienes un dashboard completo con pestañas ("⚡ Energía" / "🛡️ Escudos"), un interruptor "Modo Eco" y el botón "💾 Aplicar".',
      'Prueba todo: las pestañas cambian el texto, pero faltan 3 cables: mover el indicador de pestañas, activar el toggle y ocultar el toast solo.'
    ],
    mission: 'Conecta los 3 cables que faltan: desliza <code>.indicador</code> con <code>offsetLeft</code>/<code>offsetWidth</code>, alterna <code>.activo</code> en el toggle y oculta el toast con <code>setTimeout</code>.',
    steps: [
      'En <code>moverIndicador(btn)</code>, asigna <code>indicador.style.width = btn.offsetWidth + \'px\'</code> y <code>transform = \'translateX(\' + btn.offsetLeft + \'px)\'</code>.',
      'En el clic de <code>sw</code>, haz <code>sw.classList.toggle(\'activo\')</code> para deslizar la bolita.',
      'En <code>lanzarToast(msg)</code>, usa <code>setTimeout(() => toast.classList.remove(\'visible\'), 2200)</code>.'
    ],
    checks: [
      { in: 'js', re: 'offsetLeft[\\s\\S]*offsetWidth|offsetWidth[\\s\\S]*offsetLeft', hint: 'Mide btn.offsetWidth y btn.offsetLeft para mover el indicador de pestañas' },
      { in: 'js', re: 'classList\\.toggle\\s*\\(\\s*[\'"`]activo[\'"`]', hint: 'Alterna la clase "activo" en el toggle con sw.classList.toggle("activo")' },
      { in: 'js', re: 'setTimeout\\s*\\([\\s\\S]*classList\\.remove\\s*\\(\\s*[\'"`]visible[\'"`]', hint: 'Usa setTimeout para quitar la clase "visible" del toast automáticamente' }
    ],
    challenges: [
      'Haz que al activar el Modo Eco, el consumo cambie de <code>"420 W"</code> a <code>"185 W"</code> en pantalla.',
      'Agrega un efecto ripple al botón <code>"💾 Aplicar"</code>.'
    ],
    goldenRule: 'Una UI de nivel producción es la suma de pequeñas micro-interacciones bien coordinadas.',
    libs: [],
    html: `<div class="dash">
  <header class="dash-top">
    <strong>🛰️ Estación Orbit-14</strong>
    <div class="tabs">
      <button class="tab activa">⚡ Energía</button>
      <button class="tab">🛡️ Escudos</button>
      <div class="indicador"></div>
    </div>
  </header>

  <div class="panel activo">
    <div class="dato">
      <span>Consumo actual</span>
      <strong class="watts">420 W</strong>
    </div>
    <div class="fila-toggle">
      <span>🌿 Modo Eco</span>
      <button class="switch" aria-label="Modo Eco"><span class="perilla"></span></button>
    </div>
  </div>

  <div class="panel">
    <div class="dato">
      <span>Integridad del casco</span>
      <strong>98%</strong>
    </div>
    <p class="nota">Deflectores calibrados y listos para el sector 15.</p>
  </div>

  <button class="btn-aplicar">💾 Aplicar configuración</button>
</div>

<div class="toast">✓ Configuración aplicada</div>`,
    css: `.dash {
  width: 400px;
  padding: 22px;
  border-radius: 22px;
  background: #171c29;
  border: 1px solid #2b344d;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  display: grid;
  gap: 16px;
}
.dash-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.dash-top strong {
  font-size: 14px;
}
.tabs {
  position: relative;
  display: flex;
  padding: 4px;
  border-radius: 12px;
  background: #0f131d;
}
.tab {
  position: relative;
  z-index: 2;
  padding: 7px 12px;
  border: 0;
  background: transparent;
  color: #94a3b8;
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
}
.tab.activa {
  color: #09131d;
}
.indicador {
  position: absolute;
  top: 4px;
  left: 0;
  height: calc(100% - 8px);
  width: 82px;
  border-radius: 9px;
  background: #2dd4bf;
  transition: transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1), width 0.3s ease;
}
.panel {
  display: none;
  padding: 16px;
  border-radius: 14px;
  background: #111521;
  border: 1px solid #22293e;
  gap: 14px;
}
.panel.activo {
  display: grid;
}
.dato {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.dato span {
  font-size: 13px;
  color: #94a3b8;
}
.dato strong {
  font-size: 22px;
  color: #2dd4bf;
}
.fila-toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  font-weight: 700;
}
.switch {
  width: 52px;
  height: 28px;
  padding: 3px;
  border: 0;
  border-radius: 999px;
  background: #2b334a;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background 0.25s ease;
}
.switch.activo {
  background: #2dd4bf;
}
.perilla {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.switch.activo .perilla {
  transform: translateX(24px);
}
.nota {
  margin: 0;
  font-size: 12px;
  color: #94a3b8;
}
.btn-aplicar {
  padding: 12px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, #2dd4bf, #38bdf8);
  color: #07131d;
  font-weight: 800;
  cursor: pointer;
}
.toast {
  position: fixed;
  bottom: 18px;
  right: 18px;
  padding: 10px 16px;
  border-radius: 12px;
  background: #132c2a;
  border: 1px solid #2dd4bf;
  color: #99f6e4;
  font-size: 13px;
  font-weight: 700;
  opacity: 0;
  transform: translateY(16px);
  pointer-events: none;
  transition: transform 0.3s ease, opacity 0.25s ease;
}
.toast.visible {
  opacity: 1;
  transform: translateY(0);
}`,
    js: `const tabs = document.querySelectorAll('.tab');
const paneles = document.querySelectorAll('.panel');
const indicador = document.querySelector('.indicador');
const sw = document.querySelector('.switch');
const watts = document.querySelector('.watts');
const btnAplicar = document.querySelector('.btn-aplicar');
const toast = document.querySelector('.toast');
let timer = null;

function moverIndicador(btn) {
  // Cable 1: mide el botón activo y desliza el indicador justo debajo
}

tabs.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('activa'));
    paneles.forEach(p => p.classList.remove('activo'));
    btn.classList.add('activa');
    paneles[i].classList.add('activo');
    moverIndicador(btn);
  });
});

sw.addEventListener('click', () => {
  // Cable 2: alterna la clase 'activo' en sw y actualiza watts
});

function lanzarToast(texto) {
  clearTimeout(timer);
  toast.textContent = texto;
  toast.classList.add('visible');
  // Cable 3: oculta el toast automáticamente tras 2200 ms con setTimeout
}

btnAplicar.addEventListener('click', () => {
  lanzarToast('✓ Configuración aplicada');
});

moverIndicador(tabs[0]);`,
    solution: {
      js: `const tabs = document.querySelectorAll('.tab');
const paneles = document.querySelectorAll('.panel');
const indicador = document.querySelector('.indicador');
const sw = document.querySelector('.switch');
const watts = document.querySelector('.watts');
const btnAplicar = document.querySelector('.btn-aplicar');
const toast = document.querySelector('.toast');
let timer = null;

function moverIndicador(btn) {
  indicador.style.width = btn.offsetWidth + 'px';
  indicador.style.transform = 'translateX(' + btn.offsetLeft + 'px)';
}

tabs.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('activa'));
    paneles.forEach(p => p.classList.remove('activo'));
    btn.classList.add('activa');
    paneles[i].classList.add('activo');
    moverIndicador(btn);
  });
});

sw.addEventListener('click', () => {
  const eco = sw.classList.toggle('activo');
  watts.textContent = eco ? '185 W' : '420 W';
  lanzarToast(eco ? '🌿 Modo Eco activado' : '⚡ Modo Potencia activado');
});

function lanzarToast(texto) {
  clearTimeout(timer);
  toast.textContent = texto;
  toast.classList.add('visible');
  timer = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2200);
}

btnAplicar.addEventListener('click', () => {
  lanzarToast('✓ Configuración aplicada');
});

moverIndicador(tabs[0]);`
    }
  }
]);
