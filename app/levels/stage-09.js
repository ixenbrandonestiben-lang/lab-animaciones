// Etapa 9 · Display, Flujo y Selectores (Mundo 2: Estructura CSS) — niveles 81-90
LAB.addLevels([
  {
    id: 81,
    stage: 9,
    title: 'Bloque vs Línea',
    vocab: { term: 'Block vs Inline', category: 'Layout CSS' },
    hook: 'Una etiqueta está partiendo la frase por la mitad y el botón no quiere estirarse. ¿Invertimos sus papeles?',
    concept: [
      'Los elementos <code>display: block</code> ocupan todo el ancho disponible y empujan lo siguiente a una línea nueva.',
      'Los elementos <code>display: inline</code> fluyen dentro del texto ocupando solo lo que mide su contenido.'
    ],
    analogy: 'Un elemento block es como un vagón de tren que ocupa toda la vía; un inline es una palabra dentro de un renglón.',
    observe: [
      'La etiqueta azul "inline" está cortando la frase en líneas separadas porque tiene display: block.',
      'El enlace "Botón en bloque" solo mide lo que mide su texto.'
    ],
    mission: 'Cambia .etiqueta a display: inline; para que fluya en la frase y dale display: block; a .boton-ancho para que ocupe todo el ancho.',
    steps: [
      'En .etiqueta, reemplaza display: block; por display: inline;.',
      'En .boton-ancho, agrega la propiedad display: block;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.etiqueta\\s*\\{[^}]*display\\s*:\\s*inline\\s*;',
        hint: 'Cambia .etiqueta a display: inline;'
      },
      {
        in: 'css',
        re: '\\.boton-ancho\\s*\\{[^}]*display\\s*:\\s*block\\s*;',
        hint: 'Agrega display: block; a .boton-ancho'
      }
    ],
    challenges: [
      'Prueba agregar margin-top: 20px; a .etiqueta siendo inline y nota que no empuja hacia arriba ni abajo.',
      'Cambia text-align de .boton-ancho a right para mover el texto dentro de su bloque.'
    ],
    goldenRule: 'Usa block para estructuras que ocupan su propia fila e inline para fragmentos dentro de un texto.',
    libs: [],
    html: `<section class="tarjeta">
  <h2 class="titulo">Modo de flujo</h2>
  <p class="texto">Este aviso es <span class="etiqueta">inline</span> dentro del texto.</p>
  <a class="boton-ancho" href="#">Botón en bloque</a>
</section>`,
    css: `.tarjeta {
  width: 340px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.titulo {
  margin: 0 0 12px;
  font-size: 20px;
  color: #f8fafc;
}

.texto {
  margin: 0 0 18px;
  line-height: 1.6;
  color: #cbd5e1;
}

.etiqueta {
  display: block;
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
  font-weight: 700;
}

.boton-ancho {
  padding: 12px 16px;
  border-radius: 10px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  width: 340px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.titulo {
  margin: 0 0 12px;
  font-size: 20px;
  color: #f8fafc;
}

.texto {
  margin: 0 0 18px;
  line-height: 1.6;
  color: #cbd5e1;
}

.etiqueta {
  display: inline;
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
  font-weight: 700;
}

.boton-ancho {
  display: block;
  padding: 12px 16px;
  border-radius: 10px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
}`
    }
  }
]);
