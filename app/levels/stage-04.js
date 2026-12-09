// Etapa 4 · Formularios e Inputs (Mundo 1: HTML Interacción) — niveles 31-40
LAB.addLevels([
  {
    id: 31,
    stage: 4,
    title: 'La caja del formulario',
    vocab: { term: 'Form Container', category: 'Formularios HTML' },
    hook: 'Cada vez que escribes tu usuario o envías un mensaje, todo vive dentro de una etiqueta <form>.',
    concept: [
      '<code>&lt;form&gt;</code> es el sobre que agrupa campos y botones para enviar datos juntos.',
      'Dentro del formulario, <code>&lt;button type="submit"&gt;</code> dispara el envío al hacer clic o presionar Enter.'
    ],
    analogy: '<code>&lt;form&gt;</code> es el sobre postal y <code>&lt;button type="submit"&gt;</code> es echarlo al buzón.',
    observe: [
      'La tarjeta tiene un título, pero no hay ningún <form> ni botón de envío.',
      'En JS interceptamos el envío con preventDefault() para probar sin recargar la página.'
    ],
    mission: 'Agrega un <form> debajo del <p> que contenga <button type="submit">Enviar</button>.',
    steps: [
      'Debajo de </p>, abre <form> y ciérralo con </form>.',
      'Adentro escribe <button type="submit">Enviar</button>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<form[^>]*>[\\s\\S]*<button[^>]*type=["\']submit["\'][^>]*>\\s*[^<\\s][^<]*</button>[\\s\\S]*</form>',
        hint: 'Agrega <form> con <button type="submit">Enviar</button> adentro'
      }
    ],
    challenges: [
      'Cambia el texto del botón por "Confirmar pedido".',
      'Haz clic en Enviar para comprobar que no recarga la vista.'
    ],
    goldenRule: 'Todo formulario vive dentro de <code>&lt;form&gt;</code> y se envía con <code>&lt;button type="submit"&gt;</code>.',
    libs: [],
    html: `<div class="tarjeta">
  <h2>Acceso rápido</h2>
  <p>Listo para enviar tu solicitud.</p>
</div>`,
    css: `.tarjeta {
  width: 280px;
  padding: 22px;
  border-radius: 16px;
  background: #1a1f2e;
  border: 1px solid #334155;
  text-align: center;
}
form {
  margin-top: 14px;
}
button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 10px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `document.addEventListener('submit', (e) => {
  e.preventDefault();
});`,
    solution: {
      html: `<div class="tarjeta">
  <h2>Acceso rápido</h2>
  <p>Listo para enviar tu solicitud.</p>
  <form>
    <button type="submit">Enviar</button>
  </form>
</div>`
    }
  },

  {
    id: 32,
    stage: 4,
    title: 'Etiquetas conectadas por id',
    vocab: { term: 'Form Label Binding', category: 'Accesibilidad A11y' },
    hook: '¿Has tocado el texto "Nombre" en una web y el cursor saltó directo al cuadro? Eso es magia de accesibilidad.',
    concept: [
      '<code>&lt;label&gt;</code> describe qué debe escribir la persona en un campo.',
      'Si el <code>for="nombre"</code> de la etiqueta coincide con el <code>id="nombre"</code> del <code>&lt;input&gt;</code>, ambos quedan conectados.'
    ],
    analogy: 'Es como unir dos enchufes gemelos: for="nombre" busca al input que tenga id="nombre".',
    observe: [
      'Ahora solo ves el cuadro de texto sin título arriba.',
      'Prueba hacer clic sobre el texto del label cuando lo agregues: enfocará el input solo.'
    ],
    mission: 'Agrega <label for="nombre">Nombre</label> arriba del input y ponle id="nombre" al <input>.',
    steps: [
      'En una línea arriba del <input>, escribe <label for="nombre">Nombre</label>.',
      'Agrega id="nombre" dentro de la etiqueta <input>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<label[^>]*for=["\']nombre["\'][^>]*>\\s*[^<\\s][^<]*</label>',
        hint: 'Agrega <label for="nombre">Nombre</label> arriba del input'
      },
      {
        in: 'html',
        re: '<input[^>]*id=["\']nombre["\'][^>]*>',
        hint: 'Agrega id="nombre" dentro del <input>'
      }
    ],
    challenges: [
      'Haz clic sobre la palabra "Nombre" para ver cómo se ilumina el borde del input.',
      'Cambia el texto del placeholder del input.'
    ],
    goldenRule: 'Conecta siempre <code>&lt;label for="x"&gt;</code> con <code>&lt;input id="x"&gt;</code> para accesibilidad real.',
    libs: [],
    html: `<form class="caja-form">
  <input type="text" placeholder="Escribe tu nombre">
</form>`,
    css: `.caja-form {
  width: 280px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 8px;
}
label {
  font-size: 14px;
  font-weight: 700;
  color: #cbd5e1;
  cursor: pointer;
}
input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 2px solid #334155;
  background: #0f172a;
  color: #f8fafc;
}
input:focus {
  outline: none;
  border-color: #38bdf8;
}`,
    js: `document.addEventListener('submit', (e) => {
  e.preventDefault();
});`,
    solution: {
      html: `<form class="caja-form">
  <label for="nombre">Nombre</label>
  <input id="nombre" type="text" placeholder="Escribe tu nombre">
</form>`
    }
  },

  {
    id: 33,
    stage: 4,
    title: 'Correo y validación nativa',
    vocab: { term: 'Input Validation', category: 'Formularios HTML' },
    hook: 'El navegador puede revisar correos vacíos o sin arroba por ti, sin escribir ni una línea de JavaScript.',
    concept: [
      'Cambiar a <code>type="email"</code> obliga a que el texto parezca un correo válido y muestra teclado de email en móviles.',
      'El atributo <code>required</code> impide enviar si el campo está vacío, y <code>placeholder</code> da un ejemplo gris adentro.'
    ],
    analogy: 'Es un portero automático: si falta el @ o dejaste el campo en blanco, te avisa antes de pasar.',
    observe: [
      'El campo actual es type="text": deja enviar cualquier palabra o incluso vacío.',
      'En CSS usamos :invalid y :valid para pintar el borde rojo o verde según escribas.'
    ],
    mission: 'Cambia el input a type="email", agrega placeholder="tu@correo.com" y el atributo required.',
    steps: [
      'Cambia type="text" por type="email".',
      'Agrega placeholder="tu@correo.com" y required dentro del <input>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<input[^>]*type=["\']email["\'][^>]*>',
        hint: 'Cambia type="text" por type="email"'
      },
      {
        in: 'html',
        re: '<input[^>]*placeholder=["\'][^"\']+["\'][^>]*>',
        hint: 'Agrega placeholder="tu@correo.com" al input'
      },
      {
        in: 'html',
        re: '<input[^>]*\\brequired\\b[^>]*>',
        hint: 'Agrega el atributo required para hacerlo obligatorio'
      }
    ],
    challenges: [
      'Presiona Suscribirme sin escribir nada para ver la alerta nativa del navegador.',
      'Escribe "hola" sin @ y luego "hola@web.dev" para ver cambiar el color del borde.'
    ],
    goldenRule: 'Combina <code>type="email"</code> y <code>required</code> para validar correos gratis desde HTML.',
    libs: [],
    html: `<form class="caja-form">
  <label for="correo">Correo</label>
  <input id="correo" type="text">
  <button type="submit">Suscribirme</button>
</form>`,
    css: `.caja-form {
  width: 280px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 10px;
}
input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 2px solid #475569;
  background: #0f172a;
  color: #f8fafc;
}
input:valid {
  border-color: #22c55e;
}
button {
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #6366f1;
  color: #ffffff;
  font-weight: 700;
  cursor: pointer;
}`,
    js: `document.addEventListener('submit', (e) => {
  e.preventDefault();
});`,
    solution: {
      html: `<form class="caja-form">
  <label for="correo">Correo</label>
  <input id="correo" type="email" placeholder="tu@correo.com" required>
  <button type="submit">Suscribirme</button>
</form>`
    }
  },

  {
    id: 34,
    stage: 4,
    title: 'Campo secreto de contraseña',
    vocab: { term: 'Password Field', category: 'Formularios HTML' },
    hook: 'Si alguien mira tu pantalla mientras escribes tu clave, un input normal la delata letra por letra.',
    concept: [
      'Con <code>type="password"</code>, el navegador oculta cada carácter tras puntos o asteriscos.',
      'El atributo <code>minlength="6"</code> exige un mínimo de 6 caracteres antes de permitir el envío.'
    ],
    analogy: 'Es como cubrir el teclado del cajero automático con la mano y exigir un PIN de al menos 6 dígitos.',
    observe: [
      'Ahora mismo si escribes en "Contraseña", el texto se ve completamente legible.',
      'Prueba enviar una clave corta después de agregar minlength="6".'
    ],
    mission: 'Cambia el input a type="password" y agrega minlength="6".',
    steps: [
      'Cambia type="text" por type="password".',
      'Agrega minlength="6" antes de cerrar >.'
    ],
    checks: [
      {
        in: 'html',
        re: '<input[^>]*type=["\']password["\'][^>]*>',
        hint: 'Cambia type="text" por type="password"'
      },
      {
        in: 'html',
        re: '<input[^>]*minlength=["\']6["\'][^>]*>',
        hint: 'Agrega minlength="6" al campo de contraseña'
      }
    ],
    challenges: [
      'Escribe "123" y presiona Entrar para ver el aviso del mínimo de 6 caracteres.',
      'Agrega también required para impedir envíos vacíos.'
    ],
    goldenRule: 'Usa siempre <code>type="password"</code> y <code>minlength</code> en campos de clave.',
    libs: [],
    html: `<form class="caja-form">
  <label for="clave">Contraseña</label>
  <input id="clave" type="text" placeholder="Mínimo 6 caracteres">
  <button type="submit">Entrar</button>
</form>`,
    css: `.caja-form {
  width: 280px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 10px;
}
input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 2px solid #475569;
  background: #0f172a;
  color: #f8fafc;
}
button {
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #f472b6;
  color: #0f172a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `document.addEventListener('submit', (e) => {
  e.preventDefault();
});`,
    solution: {
      html: `<form class="caja-form">
  <label for="clave">Contraseña</label>
  <input id="clave" type="password" minlength="6" placeholder="Mínimo 6 caracteres">
  <button type="submit">Entrar</button>
</form>`
    }
  },

  {
    id: 35,
    stage: 4,
    title: 'Números exactos y deslizador',
    vocab: { term: 'Range Slider', category: 'Formularios HTML' },
    hook: 'No todo se escribe con letras: para cantidades o volumen existen controles hechos a la medida.',
    concept: [
      '<code>type="number"</code> muestra flechas para subir o bajar números dentro de un rango <code>min</code> y <code>max</code>.',
      '<code>type="range"</code> dibuja una barra deslizante visual ideal para brillo, volumen o velocidad.'
    ],
    analogy: '<code>number</code> es el contador digital del microondas; <code>range</code> es la perilla deslizante de una consola de audio.',
    observe: [
      'Arriba ves un campo de texto simple con "3" y abajo una etiqueta "Energía" sin control.',
      'En CSS ya pintamos el color acento de la barra deslizante.'
    ],
    mission: 'Convierte #cantidad en type="number" con min="1" y max="10", y agrega un <input id="energia" type="range">.',
    steps: [
      'En el primer input cambia type="text" por type="number" y agrega min="1" max="10".',
      'Debajo del label "Energía", agrega <input id="energia" type="range" min="0" max="100">.'
    ],
    checks: [
      {
        in: 'html',
        re: '<input[^>]*type=["\']number["\'][^>]*>',
        hint: 'Cambia el primer input a type="number"'
      },
      {
        in: 'html',
        re: '<input[^>]*min=["\']1["\'][^>]*max=["\']10["\']|<input[^>]*max=["\']10["\'][^>]*min=["\']1["\']',
        hint: 'Agrega min="1" y max="10" al input numérico'
      },
      {
        in: 'html',
        re: '<input[^>]*type=["\']range["\'][^>]*>',
        hint: 'Agrega un segundo <input type="range"> debajo de Energía'
      }
    ],
    challenges: [
      'Intenta bajar el número por debajo de 1 con las flechas del input.',
      'Agrega step="10" al input range para que brinque de 10 en 10.'
    ],
    goldenRule: 'Elige <code>type="number"</code> para cifras exactas y <code>type="range"</code> para ajustes visuales rápidos.',
    libs: [],
    html: `<form class="caja-form">
  <label for="cantidad">Cantidad (1-10)</label>
  <input id="cantidad" type="text" value="3">
  <label for="energia">Energía</label>
</form>`,
    css: `.caja-form {
  width: 280px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 10px;
}
input[type="number"],
input[type="text"] {
  padding: 8px 10px;
  border-radius: 8px;
  border: 2px solid #475569;
  background: #0f172a;
  color: #f8fafc;
}
input[type="range"] {
  accent-color: #22d3ee;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      html: `<form class="caja-form">
  <label for="cantidad">Cantidad (1-10)</label>
  <input id="cantidad" type="number" min="1" max="10" value="3">
  <label for="energia">Energía</label>
  <input id="energia" type="range" min="0" max="100">
</form>`
    }
  },

  {
    id: 36,
    stage: 4,
    title: 'Casilla de verificación clickable',
    vocab: { term: 'Checkbox Control', category: 'Interacción UI' },
    hook: 'Un cuadrito minúsculo es difícil de atinar con el dedo. Si lo metes dentro de su <label>, toda la fila se vuelve clickable.',
    concept: [
      '<code>&lt;input type="checkbox"&gt;</code> crea una casilla de marcar o desmarcar (sí/no).',
      'Al envolver el checkbox y su texto dentro de un mismo <code>&lt;label&gt;</code>, ya no necesitas <code>for</code> ni <code>id</code> para conectarlos.'
    ],
    analogy: 'Es como hacer que toda la tarjeta de una opción funcione como botón gigante para marcar la casilla.',
    observe: [
      'La fila muestra el texto "Acepto recibir novedades", pero sin casilla.',
      'El CSS ya alinea la casilla al lado del texto y la pinta de verde al marcarla.'
    ],
    mission: 'Agrega <input type="checkbox"> dentro de <label class="fila-check"> antes del texto.',
    steps: [
      'Abre una línea dentro de <label class="fila-check">.',
      'Escribe <input type="checkbox"> antes de "Acepto recibir novedades".'
    ],
    checks: [
      {
        in: 'html',
        re: '<label[^>]*>[\\s\\S]*<input[^>]*type=["\']checkbox["\'][^>]*>[\\s\\S]*</label>',
        hint: 'Coloca <input type="checkbox"> dentro de la etiqueta <label>'
      }
    ],
    challenges: [
      'Haz clic en el borde derecho del texto para comprobar que también marca la casilla.',
      'Agrega el atributo checked al input para que aparezca marcado desde el inicio.'
    ],
    goldenRule: 'Envuelve <code>&lt;input type="checkbox"&gt;</code> dentro de <code>&lt;label&gt;</code> para ampliar el área clickable.',
    libs: [],
    html: `<form class="caja-form">
  <h2>Preferencias</h2>
  <label class="fila-check">
    Acepto recibir novedades
  </label>
</form>`,
    css: `.caja-form {
  width: 280px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 12px;
}
h2 {
  margin: 0;
  font-size: 18px;
}
.fila-check {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  background: #0f172a;
  cursor: pointer;
}
input[type="checkbox"] {
  accent-color: #22c55e;
  width: 18px;
  height: 18px;
}`,
    js: ``,
    solution: {
      html: `<form class="caja-form">
  <h2>Preferencias</h2>
  <label class="fila-check">
    <input type="checkbox">
    Acepto recibir novedades
  </label>
</form>`
    }
  },

  {
    id: 37,
    stage: 4,
    title: 'Opciones excluyentes con radio',
    vocab: { term: 'Radio Group', category: 'Interacción UI' },
    hook: 'Prueba hacer clic en "Gratis" y luego en "Pro": ¡se marcan los dos a la vez! ¿Cómo hacemos que solo pueda elegirse uno?',
    concept: [
      '<code>&lt;input type="radio"&gt;</code> sirve para elegir UNA sola opción entre varias.',
      'El secreto es darles a todos el mismo atributo <code>name="plan"</code>: así el navegador sabe que pertenecen al mismo grupo.'
    ],
    analogy: 'Son como los botones viejos de la radio del auto: al hundir una estación, salta la anterior.',
    observe: [
      'Haz clic en ambos círculos ahora: sin atributo name se quedan los dos encendidos.',
      'Cuando agregues name="plan" a ambos, cambiar de plan desmarcará el otro.'
    ],
    mission: 'Agrega name="plan" a los dos <input type="radio"> para conectarlos como grupo.',
    steps: [
      'En el primer <input type="radio">, agrega name="plan".',
      'En el segundo <input type="radio">, agrega exactamente el mismo name="plan".'
    ],
    checks: [
      {
        in: 'html',
        re: '(<input[^>]*type=["\']radio["\'][^>]*name=["\']plan["\'][^>]*>|<input[^>]*name=["\']plan["\'][^>]*type=["\']radio["\'][^>]*>)[\\s\\S]*(<input[^>]*type=["\']radio["\'][^>]*name=["\']plan["\'][^>]*>|<input[^>]*name=["\']plan["\'][^>]*type=["\']radio["\'][^>]*>)',
        hint: 'Agrega name="plan" en ambos <input type="radio">'
      }
    ],
    challenges: [
      'Agrega una tercera opción "Equipo" con name="plan" y comprueba que sigue eligiendo solo una.',
      'Pon checked en la opción que prefieras por defecto.'
    ],
    goldenRule: 'Para que un grupo <code>radio</code> sea excluyente, todos deben compartir exactamente el mismo <code>name</code>.',
    libs: [],
    html: `<form class="caja-form">
  <h2>Elige tu plan</h2>
  <label class="fila-check">
    <input type="radio" value="gratis"> Gratis
  </label>
  <label class="fila-check">
    <input type="radio" value="pro"> Pro
  </label>
</form>`,
    css: `.caja-form {
  width: 260px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 10px;
}
h2 {
  margin: 0 0 4px;
  font-size: 18px;
}
.fila-check {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  background: #0f172a;
  cursor: pointer;
}
input[type="radio"] {
  accent-color: #a78bfa;
}`,
    js: ``,
    solution: {
      html: `<form class="caja-form">
  <h2>Elige tu plan</h2>
  <label class="fila-check">
    <input type="radio" name="plan" value="gratis"> Gratis
  </label>
  <label class="fila-check">
    <input type="radio" name="plan" value="pro"> Pro
  </label>
</form>`
    }
  },

  {
    id: 38,
    stage: 4,
    title: 'Área de texto multilínea',
    vocab: { term: 'Textarea', category: 'Formularios HTML' },
    hook: 'Un input normal solo aguanta una línea apretada. Para reseñas o comentarios necesitas varias filas de altura.',
    concept: [
      'A diferencia de <code>&lt;input&gt;</code>, la etiqueta <code>&lt;textarea&gt;...&lt;/textarea&gt;</code> sí lleva etiqueta de cierre.',
      'Con <code>rows="3"</code> defines cuántas líneas de alto muestra desde el arranque.'
    ],
    analogy: 'Si <code>&lt;input&gt;</code> es una línea para firmar tu nombre, <code>&lt;textarea&gt;</code> es una hoja de notas completa.',
    observe: [
      'El formulario tiene la etiqueta "Tu comentario" y el botón, pero falta la caja donde escribir.',
      'El CSS ya le da fondo oscuro, esquinas suaves y ancho completo.'
    ],
    mission: 'Agrega <textarea id="mensaje" rows="3" placeholder="Escribe tu comentario..."></textarea> entre label y button.',
    steps: [
      'Entre <label> y <button>, abre <textarea id="mensaje" rows="3" placeholder="Escribe tu comentario...">.',
      'Cierra inmediatamente con </textarea>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<textarea[^>]*>[^<]*</textarea>',
        hint: 'Agrega <textarea ...></textarea> con su etiqueta de cierre'
      },
      {
        in: 'html',
        re: '<textarea[^>]*rows=["\']3["\'][^>]*>',
        hint: 'Agrega rows="3" dentro de <textarea>'
      },
      {
        in: 'html',
        re: '<textarea[^>]*placeholder=["\'][^"\']+["\'][^>]*>',
        hint: 'Agrega un atributo placeholder="..." en <textarea>'
      }
    ],
    challenges: [
      'Escribe varias líneas presionando Enter dentro del cuadro.',
      'Arrastra la esquina inferior derecha del textarea para agrandarlo en vivo.'
    ],
    goldenRule: 'Usa <code>&lt;textarea rows="3"&gt;&lt;/textarea&gt;</code> (con cierre) para textos de varias líneas.',
    libs: [],
    html: `<form class="caja-form">
  <label for="mensaje">Tu comentario</label>
  <button type="submit">Publicar</button>
</form>`,
    css: `.caja-form {
  width: 300px;
  padding: 20px;
  border-radius: 14px;
  background: #1a1f2e;
  border: 1px solid #334155;
  display: grid;
  gap: 10px;
}
textarea {
  padding: 10px 12px;
  border-radius: 8px;
  border: 2px solid #475569;
  background: #0f172a;
  color: #f8fafc;
  font-family: inherit;
}
button {
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `document.addEventListener('submit', (e) => {
  e.preventDefault();
});`,
    solution: {
      html: `<form class="caja-form">
  <label for="mensaje">Tu comentario</label>
  <textarea id="mensaje" rows="3" placeholder="Escribe tu comentario..."></textarea>
  <button type="submit">Publicar</button>
</form>`
    }
  },

  {
    id: 39,
    stage: 4,
    title: 'Menú desplegable y grupo de campos',
    vocab: { term: 'Select Dropdown', category: 'Formularios HTML' },
    hook: 'Cuando hay diez países o roles posibles, una lista desplegable ahorra espacio y ordena el formulario.',
    concept: [
      '<code>&lt;select&gt;</code> crea un menú desplegable y cada alternativa interior es un <code>&lt;option value="..."&gt;</code>.',
      '<code>&lt;fieldset&gt;</code> agrupa campos relacionados dentro de un marco, y <code>&lt;legend&gt;</code> le pone título a ese marco.'
    ],
    analogy: '<code>&lt;fieldset&gt;</code> y <code>&lt;legend&gt;</code> son una sección con letrero; <code>&lt;select&gt;</code> es un cajón con opciones plegables.',
    observe: [
      'Ves un formulario con una etiqueta "Tu rol", pero sin marco de grupo ni selector.',
      'En CSS ya estilamos el borde del fieldset y el color del legend.'
    ],
    mission: 'Envuelve el contenido en <fieldset> con <legend>Perfil</legend> y agrega un <select id="rol"> con al menos 2 <option>.',
    steps: [
      'Dentro de <form>, envuelve todo en <fieldset> y agrega <legend>Perfil</legend> arriba.',
      'Debajo del <label>, agrega <select id="rol"> con dos o tres <option value="...">...</option>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<fieldset[^>]*>[\\s\\S]*<legend[^>]*>\\s*[^<\\s][^<]*</legend>[\\s\\S]*</fieldset>',
        hint: 'Envuelve los campos en <fieldset> con un <legend> adentro'
      },
      {
        in: 'html',
        re: '<select[^>]*>[\\s\\S]*<option[^>]*>[\\s\\S]*<option[^>]*>[\\s\\S]*</select>',
        hint: 'Agrega un <select> con al menos dos etiquetas <option>'
      }
    ],
    challenges: [
      'Agrega una tercera opción dentro del <select>.',
      'Prueba abrir el menú desplegable y elegir con las flechas del teclado.'
    ],
    goldenRule: 'Agrupa secciones con <code>&lt;fieldset&gt;/&lt;legend&gt;</code> y ofrece listas compactas con <code>&lt;select&gt;/&lt;option&gt;</code>.',
    libs: [],
    html: `<form class="caja-form">
  <label for="rol">Tu rol</label>
</form>`,
    css: `.caja-form {
  width: 280px;
}
fieldset {
  padding: 18px;
  border-radius: 14px;
  border: 2px solid #334155;
  background: #1a1f2e;
  display: grid;
  gap: 10px;
}
legend {
  padding: 0 8px;
  color: #38bdf8;
  font-weight: 800;
}
select {
  padding: 10px;
  border-radius: 8px;
  border: 2px solid #475569;
  background: #0f172a;
  color: #f8fafc;
}`,
    js: ``,
    solution: {
      html: `<form class="caja-form">
  <fieldset>
    <legend>Perfil</legend>
    <label for="rol">Tu rol</label>
    <select id="rol">
      <option value="diseno">Diseño</option>
      <option value="codigo">Código</option>
      <option value="producto">Producto</option>
    </select>
  </fieldset>
</form>`
    }
  },

  {
    id: 40,
    stage: 4,
    title: 'JEFE: Formulario de Registro Accesible',
    vocab: { term: 'Signup Form Pattern', category: 'Componentes UI' },
    hook: '¡Jefe de la etapa! Combina todo lo aprendido en un formulario real de registro listo para producción.',
    concept: [
      'Un registro accesible une <code>&lt;form&gt;</code>, <code>&lt;fieldset&gt;</code> + <code>&lt;legend&gt;</code>, etiquetas <code>&lt;label&gt;</code> conectadas, campos <code>text</code>/<code>email</code>, un <code>&lt;select&gt;</code>, un <code>checkbox</code> y un <code>&lt;button type="submit"&gt;</code>.',
      'Cada pieza aporta orden, validación nativa del navegador y claridad para cualquier usuario.'
    ],
    analogy: 'Es como armar el mostrador de bienvenida de una app: pide solo los datos justos, valida errores y guía paso a paso.',
    observe: [
      'El formulario ya tiene el marco <fieldset> y su <legend>Crear cuenta</legend>.',
      'En CSS ya diseñamos todos los campos, el checkbox y el botón degradado.'
    ],
    mission: 'Completa el formulario con label+input text, label+input email required, select con option, checkbox en label y button type="submit".',
    steps: [
      'Agrega <label for="user">Usuario</label> con <input id="user" type="text" required>.',
      'Agrega <label for="mail">Correo</label> con <input id="mail" type="email" required>.',
      'Agrega un <select> con 2 <option>, un <label><input type="checkbox" required> Acepto términos</label> y <button type="submit">Registrarme</button>.'
    ],
    checks: [
      {
        in: 'html',
        re: '<form[^>]*>[\\s\\S]*<fieldset[^>]*>[\\s\\S]*<legend[^>]*>',
        hint: 'Conserva <form>, <fieldset> y <legend>'
      },
      {
        in: 'html',
        re: '<label[^>]*for=["\'][^"\']+["\'][^>]*>[\\s\\S]*<input[^>]*type=["\']text["\'][^>]*>[\\s\\S]*<input[^>]*type=["\']email["\'][^>]*>',
        hint: 'Incluye un campo type="text" y otro type="email" con sus <label for="..."> conectados'
      },
      {
        in: 'html',
        re: '<select[^>]*>[\\s\\S]*<option[^>]*>[\\s\\S]*</select>[\\s\\S]*<input[^>]*type=["\']checkbox["\'][^>]*>[\\s\\S]*<button[^>]*type=["\']submit["\'][^>]*>',
        hint: 'Agrega <select> con <option>, un <input type="checkbox"> y <button type="submit">'
      }
    ],
    challenges: [
      'Prueba enviar el formulario vacío para ver cómo te guía campo por campo.',
      'Agrega un campo extra de contraseña con type="password" minlength="6".'
    ],
    goldenRule: 'Un buen formulario usa etiquetas semánticas, <code>label</code> vinculados y validación nativa antes de tocar JS.',
    libs: [],
    html: `<form class="registro">
  <fieldset>
    <legend>Crear cuenta</legend>
  </fieldset>
</form>`,
    css: `.registro {
  width: 310px;
}
fieldset {
  padding: 18px;
  border-radius: 16px;
  border: 2px solid #334155;
  background: #1a1f2e;
  display: grid;
  gap: 8px;
}
legend {
  padding: 0 8px;
  color: #38bdf8;
  font-weight: 800;
}
input[type="text"],
input[type="email"],
select {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #f8fafc;
}
.check {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
}
button {
  margin-top: 6px;
  padding: 10px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  color: #0f172a;
  font-weight: 800;
  cursor: pointer;
}`,
    js: `document.addEventListener('submit', (e) => {
  e.preventDefault();
});`,
    solution: {
      html: `<form class="registro">
  <fieldset>
    <legend>Crear cuenta</legend>
    <label for="user">Usuario</label>
    <input id="user" type="text" required>
    <label for="mail">Correo</label>
    <input id="mail" type="email" required>
    <label for="nivel">Nivel</label>
    <select id="nivel">
      <option value="inicio">Principiante</option>
      <option value="pro">Intermedio</option>
    </select>
    <label class="check"><input type="checkbox" required> Acepto términos</label>
    <button type="submit">Registrarme</button>
  </fieldset>
</form>`
    }
  }
]);
