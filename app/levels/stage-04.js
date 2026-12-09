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
  }
]);
