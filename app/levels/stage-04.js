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
  }
]);
