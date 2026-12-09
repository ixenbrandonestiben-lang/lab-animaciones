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
  },

  {
    id: 82,
    stage: 9,
    title: 'Lo mejor de dos mundos',
    vocab: { term: 'Inline-Block', category: 'Layout CSS' },
    hook: 'Estos tres badges ignoran su ancho de 96px porque son inline. ¿Les devolvemos el poder de medir sin separarlos?',
    concept: [
      'Un elemento <code>display: inline</code> ignora <code>width</code> y <code>height</code>.',
      'Con <code>display: inline-block</code> los elementos siguen en la misma fila, pero ya respetan <code>width</code>, <code>height</code> y <code>padding</code> vertical.'
    ],
    analogy: 'Es como sentar varios cubos de madera lado a lado en la misma repisa: comparten fila pero conservan su tamaño exacto.',
    observe: [
      'Las tres píldoras HTML, CSS y UI están juntas, pero apretadas sin respetar width: 96px.',
      'En el código CSS ya existe width: 96px; esperando a activarse.'
    ],
    mission: 'Cambia display: inline; por display: inline-block; en .insignia para que los badges conserven su ancho de 96px en la misma línea.',
    steps: [
      'Localiza la regla .insignia en CSS.',
      'Reemplaza display: inline; por display: inline-block;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.insignia\\s*\\{[^}]*display\\s*:\\s*inline-block\\s*;',
        hint: 'Cambia display: inline; a display: inline-block; en .insignia'
      }
    ],
    challenges: [
      'Cambia width a 120px y añade margin: 0 6px; para darles más aire entre sí.',
      'Prueba cambiarlo temporalmente a display: block; para ver cómo se apilan.'
    ],
    goldenRule: 'Usa inline-block cuando quieras elementos en fila que respeten ancho y relleno vertical.',
    libs: [],
    html: `<div class="fila-badges">
  <span class="insignia">HTML</span>
  <span class="insignia">CSS</span>
  <span class="insignia">UI</span>
</div>`,
    css: `.fila-badges {
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.insignia {
  display: inline;
  width: 96px;
  padding: 10px 0;
  margin: 0 4px;
  border-radius: 999px;
  background: #0f172a;
  border: 1px solid #38bdf8;
  color: #38bdf8;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}`,
    js: ``,
    solution: {
      css: `.fila-badges {
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.insignia {
  display: inline-block;
  width: 96px;
  padding: 10px 0;
  margin: 0 4px;
  border-radius: 999px;
  background: #0f172a;
  border: 1px solid #38bdf8;
  color: #38bdf8;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}`
    }
  },

  {
    id: 83,
    stage: 9,
    title: 'Desaparecer o guardar el asiento',
    vocab: { term: 'Visibility Modes', category: 'Layout CSS' },
    hook: 'Hay dos formas de ocultar una ficha: borrarla del mapa o volverla fantasma dejando su lugar vacío.',
    concept: [
      '<code>display: none</code> saca el elemento del flujo: los vecinos se recorren y ocupan su lugar.',
      '<code>visibility: hidden</code> lo vuelve invisible, pero mantiene intacto el espacio que ocupaba.'
    ],
    analogy: 'display: none es retirar una silla de la mesa; visibility: hidden es ponerle una capa de invisibilidad sin mover la silla.',
    observe: [
      'Ves cuatro fichas en fila: A, B, C y D.',
      'B y C solo están un poco opacas por ahora.'
    ],
    mission: 'Aplica display: none; a .oculta-sin-espacio y visibility: hidden; a .oculta-con-hueco para comprobar la diferencia.',
    steps: [
      'En .oculta-sin-espacio, reemplaza opacity: 0.4; por display: none;.',
      'En .oculta-con-hueco, reemplaza opacity: 0.4; por visibility: hidden;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.oculta-sin-espacio\\s*\\{[^}]*display\\s*:\\s*none\\s*;',
        hint: 'Agrega display: none; en .oculta-sin-espacio'
      },
      {
        in: 'css',
        re: '\\.oculta-con-hueco\\s*\\{[^}]*visibility\\s*:\\s*hidden\\s*;',
        hint: 'Agrega visibility: hidden; en .oculta-con-hueco'
      }
    ],
    challenges: [
      'Intercambia ambas propiedades para ver cómo se mueve la fila.',
      'Prueba visibility: visible; en .oculta-con-hueco para recuperarla sin mover a D.'
    ],
    goldenRule: 'Usa display: none para colapsar espacio y visibility: hidden cuando necesites conservar la alineación.',
    libs: [],
    html: `<div class="tablero">
  <div class="ficha">A</div>
  <div class="ficha oculta-sin-espacio">B</div>
  <div class="ficha oculta-con-hueco">C</div>
  <div class="ficha">D</div>
</div>`,
    css: `.tablero {
  display: flex;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.ficha {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #38bdf8;
  color: #0f172a;
  font-size: 22px;
  font-weight: 800;
}

.oculta-sin-espacio {
  opacity: 0.4;
}

.oculta-con-hueco {
  opacity: 0.4;
}`,
    js: ``,
    solution: {
      css: `.tablero {
  display: flex;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.ficha {
  width: 64px;
  height: 64px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #38bdf8;
  color: #0f172a;
  font-size: 22px;
  font-weight: 800;
}

.oculta-sin-espacio {
  display: none;
}

.oculta-con-hueco {
  visibility: hidden;
}`
    }
  }
]);
