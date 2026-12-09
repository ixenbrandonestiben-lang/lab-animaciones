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
  },

  {
    id: 84,
    stage: 9,
    title: '¿Por qué evitar #id en CSS?',
    vocab: { term: 'CSS Specificity', category: 'Arquitectura CSS' },
    hook: 'El botón "Guardar" tiene la clase azul .btn-primario, pero un selector #id lo mantiene gris a la fuerza.',
    concept: [
      'En CSS hay tres selectores básicos: <code>etiqueta</code> (bajo peso), <code>.clase</code> (peso medio y reutilizable) y <code>#id</code> (peso altísimo).',
      'En proyectos reales se prefiere siempre <code>.clase</code> porque los <code>#id</code> tienen demasiada especificidad y bloquean futuros cambios.'
    ],
    analogy: 'Un selector #id es como firmar con marcador permanente encima de una pizarra: después ninguna clase normal puede borrarlo.',
    observe: [
      'Ambos botones tienen class="btn btn-primario" en el HTML.',
      'El primero se queda gris porque #principal pesa más que .btn-primario.'
    ],
    mission: 'Elimina el selector de ID #principal del CSS (o cámbialo a una clase .btn-apagado) para que .btn-primario pinte ambos botones.',
    steps: [
      'Busca la regla #principal en la pestaña CSS.',
      'Reemplaza #principal por .btn-apagado para usar solo clases reutilizables.'
    ],
    checks: [
      {
        in: 'css',
        not: true,
        re: '#principal',
        hint: 'Quita el selector de ID #principal del CSS'
      },
      {
        in: 'css',
        re: '\\.btn-primario\\s*\\{[^}]*background\\s*:',
        hint: 'Mantén la regla .btn-primario con su background'
      }
    ],
    challenges: [
      'Aplica la clase btn-apagado en el HTML al segundo botón para probar cómo se reutilizan las clases.',
      'Agrega una regla base button para dar bordes redondeados sin depender de IDs.'
    ],
    goldenRule: 'Reserva los #id para anclas o JavaScript; en CSS, diseña siempre con clases.',
    libs: [],
    html: `<div class="grupo">
  <button id="principal" class="btn btn-primario">Guardar</button>
  <button class="btn btn-primario">Publicar</button>
</div>`,
    css: `.grupo {
  display: flex;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.btn {
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

#principal {
  background: #334155;
  color: #94a3b8;
}

.btn-primario {
  background: #38bdf8;
  color: #0f172a;
}`,
    js: ``,
    solution: {
      css: `.grupo {
  display: flex;
  gap: 12px;
  padding: 20px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.btn {
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.btn-apagado {
  background: #334155;
  color: #94a3b8;
}

.btn-primario {
  background: #38bdf8;
  color: #0f172a;
}`
    }
  },

  {
    id: 85,
    stage: 9,
    title: 'Descendientes vs Hijos directos',
    vocab: { term: 'Combinadores CSS', category: 'Selectores CSS' },
    hook: 'El submenú está heredando las cajas del menú principal y todo se ve duplicado. ¡Usa el combinador correcto!',
    concept: [
      'El selector descendiente <code>.tarjeta h2</code> alcanza cualquier <code>h2</code> dentro de <code>.tarjeta</code>, sin importar qué tan profundo esté.',
      'El selector de hijo directo <code>.menu &gt; li</code> solo afecta a los <code>li</code> que cuelgan directamente de <code>.menu</code>, dejando en paz a los submenús.'
    ],
    analogy: 'Descendiente apunta a toda la familia (hijos, nietos, bisnietos); hijo directo (>) señala únicamente al primer escalón.',
    observe: [
      'El submenú de "Resumen" y "Estadísticas" también recibió borde azul porque .menu li alcanza a todos.',
      'El título h2 está suelto sin conectarse al contexto de .tarjeta.'
    ],
    mission: 'Cambia h2 por .tarjeta h2 y reemplaza .menu li por .menu > li para estilizar solo los ítems del primer nivel.',
    steps: [
      'En CSS, cambia el selector h2 a .tarjeta h2.',
      'Cambia el selector .menu li a .menu > li.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta\\s+h2\\s*\\{',
        hint: 'Usa el selector descendiente .tarjeta h2 { ... }'
      },
      {
        in: 'css',
        re: '\\.menu\\s*>\\s*li\\s*\\{',
        hint: 'Cambia .menu li por hijo directo .menu > li'
      },
      {
        in: 'css',
        not: true,
        re: '\\.menu\\s+li\\s*\\{',
        hint: 'Elimina el selector .menu li con espacio y usa .menu > li'
      }
    ],
    challenges: [
      'Agrega una regla .menu ul li { color: #94a3b8; } para darle un estilo sutil al submenú.',
      'Prueba qué pasa si cambias .tarjeta h2 por .tarjeta > h2.'
    ],
    goldenRule: 'Usa espacio para apuntar dentro de un bloque y > cuando quieras frenar la herencia en el primer nivel.',
    libs: [],
    html: `<article class="tarjeta">
  <h2>Panel de control</h2>
  <ul class="menu">
    <li>
      Inicio
      <ul>
        <li>Resumen</li>
        <li>Estadísticas</li>
      </ul>
    </li>
    <li>Ajustes</li>
  </ul>
</article>`,
    css: `.tarjeta {
  width: 320px;
  padding: 22px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

h2 {
  margin: 0 0 14px;
  font-size: 20px;
  color: #38bdf8;
}

.menu {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.menu li {
  padding: 10px 14px;
  border-radius: 10px;
  background: #0f172a;
  border: 1px solid #38bdf8;
  color: #f8fafc;
}

.menu ul {
  margin-top: 8px;
  padding-left: 18px;
  color: #94a3b8;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  width: 320px;
  padding: 22px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.tarjeta h2 {
  margin: 0 0 14px;
  font-size: 20px;
  color: #38bdf8;
}

.menu {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.menu > li {
  padding: 10px 14px;
  border-radius: 10px;
  background: #0f172a;
  border: 1px solid #38bdf8;
  color: #f8fafc;
}

.menu ul {
  margin-top: 8px;
  padding-left: 18px;
  color: #94a3b8;
}`
    }
  },

  {
    id: 86,
    stage: 9,
    title: 'Agrupar para no repetir (DRY)',
    vocab: { term: 'Selector Grouping', category: 'Código Limpio' },
    hook: 'El título y el subtítulo repiten exactamente las mismas líneas de fuente y espaciado. ¿Las unimos con una coma?',
    concept: [
      'En programación existe el principio DRY: <i>Don’t Repeat Yourself</i> (no te repitas).',
      'En CSS puedes separar selectores con una coma (<code>.titulo, .subtitulo</code>) para compartir propiedades comunes en una sola regla.'
    ],
    analogy: 'En vez de enviar dos cartas idénticas por separado, pones ambos destinatarios en el mismo sobre.',
    observe: [
      'Mira .titulo y .subtitulo en CSS: ambos repiten font-family y letter-spacing.',
      'Solo cambian en su tamaño, margen y color.'
    ],
    mission: 'Crea una regla agrupada .titulo, .subtitulo con font-family y letter-spacing compartidos, y quítalos de las reglas individuales.',
    steps: [
      'Escribe .titulo, .subtitulo { ... } arriba de .titulo.',
      'Mueve font-family: Georgia, serif; y letter-spacing: 0.04em; a esa regla agrupada.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.titulo\\s*,\\s*\\.subtitulo\\s*\\{[^}]*letter-spacing\\s*:',
        hint: 'Agrupa .titulo, .subtitulo con sus propiedades compartidas'
      }
    ],
    challenges: [
      'Cambia letter-spacing a 0.08em en la regla agrupada y mira cómo cambian los dos a la vez.',
      'Agrega text-transform: uppercase; dentro de .titulo, .subtitulo.'
    ],
    goldenRule: 'Cuando dos selectores compartan estilos base, agrúpalos con coma y deja aparte solo sus diferencias.',
    libs: [],
    html: `<header class="cabecera">
  <h1 class="titulo">Laboratorio CSS</h1>
  <p class="subtitulo">Código limpio y reutilizable</p>
</header>`,
    css: `.cabecera {
  padding: 28px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.titulo {
  margin: 0 0 8px;
  font-size: 28px;
  font-family: Georgia, serif;
  letter-spacing: 0.04em;
  color: #f8fafc;
}

.subtitulo {
  margin: 0;
  font-size: 14px;
  font-family: Georgia, serif;
  letter-spacing: 0.04em;
  color: #38bdf8;
}`,
    js: ``,
    solution: {
      css: `.cabecera {
  padding: 28px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  text-align: center;
}

.titulo,
.subtitulo {
  font-family: Georgia, serif;
  letter-spacing: 0.04em;
}

.titulo {
  margin: 0 0 8px;
  font-size: 28px;
  color: #f8fafc;
}

.subtitulo {
  margin: 0;
  font-size: 14px;
  color: #38bdf8;
}`
    }
  },

  {
    id: 87,
    stage: 9,
    title: 'Estados que responden al usuario',
    vocab: { term: 'Interactive States', category: 'Interacción UI' },
    hook: 'Un botón profesional reacciona al mouse, al teclado y al clic. Ahora mismo el tuyo solo escucha al mouse.',
    concept: [
      '<code>:hover</code> responde cuando pasas el cursor, pero quien navega con la tecla Tab necesita <code>:focus-visible</code> para saber dónde está.',
      '<code>:active</code> se dispara en el instante exacto en que presionas el botón, dando sensación física de clic.'
    ],
    analogy: 'Hover es acercar el dedo a la tecla; focus-visible es encenderle un foco al navegar con teclado; active es hundir la tecla.',
    observe: [
      'Pasa el mouse sobre "Activar turbo": cambia de color suavemente.',
      'Haz clic sobre el botón y presiona Tab: todavía no muestra ni hundimiento ni anillo de enfoque.'
    ],
    mission: 'Agrega .btn-accion:focus-visible con un outline llamativo y .btn-accion:active con transform: scale(0.96);.',
    steps: [
      'Debajo de .btn-accion:hover, agrega .btn-accion:focus-visible con outline: 3px solid #facc15; y outline-offset: 3px;.',
      'Agrega .btn-accion:active con transform: scale(0.96);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.btn-accion:hover\\s*\\{',
        hint: 'Mantén la regla .btn-accion:hover'
      },
      {
        in: 'css',
        re: '\\.btn-accion:focus-visible\\s*\\{[^}]*outline\\s*:',
        hint: 'Agrega .btn-accion:focus-visible con la propiedad outline'
      },
      {
        in: 'css',
        re: '\\.btn-accion:active\\s*\\{[^}]*transform\\s*:',
        hint: 'Agrega .btn-accion:active con transform: scale(0.96);'
      }
    ],
    challenges: [
      'Haz clic dentro de la vista previa y presiona Tab para ver tu nuevo anillo :focus-visible.',
      'Cambia scale(0.96) a translateY(2px) en :active y compara cómo se siente.'
    ],
    goldenRule: 'Todo elemento interactivo merece tres respuestas claras: :hover, :focus-visible y :active.',
    libs: [],
    html: `<div class="acciones">
  <button class="btn-accion">Activar turbo</button>
</div>`,
    css: `.acciones {
  padding: 28px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.btn-accion {
  padding: 14px 26px;
  border: none;
  border-radius: 12px;
  background: #38bdf8;
  color: #0f172a;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s ease;
}

.btn-accion:hover {
  background: #7dd3fc;
}`,
    js: ``,
    solution: {
      css: `.acciones {
  padding: 28px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.btn-accion {
  padding: 14px 26px;
  border: none;
  border-radius: 12px;
  background: #38bdf8;
  color: #0f172a;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s ease;
}

.btn-accion:hover {
  background: #7dd3fc;
}

.btn-accion:focus-visible {
  outline: 3px solid #facc15;
  outline-offset: 3px;
}

.btn-accion:active {
  transform: scale(0.96);
}`
    }
  },

  {
    id: 88,
    stage: 9,
    title: 'Selectores por posición en la lista',
    vocab: { term: 'Structural Pseudo-classes', category: 'Selectores CSS' },
    hook: '¿Pintar filas alternas y limpiar el último borde sin inventar clases en cada línea del HTML? CSS ya sabe contar.',
    concept: [
      '<code>:first-child</code> selecciona al primer hermano, y <code>:last-child</code> al último.',
      '<code>:nth-child(even)</code> selecciona todas las filas pares (2, 4, 6...) para crear tablas tipo cebra automáticamente.'
    ],
    analogy: 'Es como pasar lista por número de asiento: primero, último o pares, sin ponerles gafete distinto.',
    observe: [
      'Todas las filas de la tabla de puntuaciones se ven idénticas.',
      'La última fila todavía dibuja una línea divisoria abajo que sobra.'
    ],
    mission: 'Destaca la primera fila con :first-child, pinta las pares con :nth-child(even) y quita el borde inferior a :last-child.',
    steps: [
      'Agrega .fila:first-child con color: #facc15; y font-weight: 700;.',
      'Agrega .fila:nth-child(even) con background: rgba(255, 255, 255, 0.04);.',
      'Agrega .fila:last-child con border-bottom: none;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.fila:first-child\\s*\\{',
        hint: 'Agrega .fila:first-child para destacar el primer lugar'
      },
      {
        in: 'css',
        re: '\\.fila:nth-child\\(\\s*even\\s*\\)\\s*\\{',
        hint: 'Agrega .fila:nth-child(even) para las filas pares'
      },
      {
        in: 'css',
        re: '\\.fila:last-child\\s*\\{[^}]*border-bottom\\s*:\\s*none\\s*;',
        hint: 'Agrega .fila:last-child con border-bottom: none;'
      }
    ],
    challenges: [
      'Prueba cambiar even por odd para invertir el rayado de cebra.',
      'Agrega un quinto <li> en HTML y comprueba que todo sigue funcionando solo.'
    ],
    goldenRule: 'Usa pseudo-clases estructurales para estilizar listas dinámicas sin ensuciar el HTML con clases extra.',
    libs: [],
    html: `<ul class="lista-datos">
  <li class="fila">1. Ana — 980 pts</li>
  <li class="fila">2. Leo — 860 pts</li>
  <li class="fila">3. Mia — 790 pts</li>
  <li class="fila">4. Sol — 710 pts</li>
</ul>`,
    css: `.lista-datos {
  width: 300px;
  list-style: none;
  margin: 0;
  padding: 8px 0;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  overflow: hidden;
}

.fila {
  padding: 12px 18px;
  border-bottom: 1px solid #2d344d;
  color: #e2e8f0;
  font-size: 15px;
}`,
    js: ``,
    solution: {
      css: `.lista-datos {
  width: 300px;
  list-style: none;
  margin: 0;
  padding: 8px 0;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
  overflow: hidden;
}

.fila {
  padding: 12px 18px;
  border-bottom: 1px solid #2d344d;
  color: #e2e8f0;
  font-size: 15px;
}

.fila:first-child {
  color: #facc15;
  font-weight: 700;
}

.fila:nth-child(even) {
  background: rgba(255, 255, 255, 0.04);
}

.fila:last-child {
  border-bottom: none;
}`
    }
  },

  {
    id: 89,
    stage: 9,
    title: 'Orden de cascada y jerarquía',
    vocab: { term: 'CSS Cascade & Order', category: 'Código Limpio' },
    hook: 'El CSS de esta tarjeta funciona a medias porque las reglas están revueltas como ropa en una maleta.',
    concept: [
      'Leer CSS se vuelve fácil cuando sigue la misma jerarquía visual del HTML: primero el contenedor, luego sus hijos en orden de aparición y al final sus estados (<code>:hover</code>).',
      'Además, cuando dos reglas empatan en peso, gana la que aparece más abajo en el archivo (la <b>cascada</b>).'
    ],
    analogy: 'Primero construyes las paredes de la casa (.tarjeta), luego pones los muebles (.tarjeta-titulo, .tarjeta-texto, .tarjeta-btn) y al final las luces que reaccionan (:hover).',
    observe: [
      'En el código CSS, .tarjeta-btn:hover está arriba del todo y .tarjeta aparece casi al final.',
      'El orden no coincide con el árbol HTML.'
    ],
    mission: 'Reordena las reglas del CSS en orden jerárquico: .tarjeta -> .tarjeta-titulo -> .tarjeta-texto -> .tarjeta-btn -> .tarjeta-btn:hover.',
    steps: [
      'Mueve la regla .tarjeta al inicio del CSS.',
      'Ordena después .tarjeta-titulo, luego .tarjeta-texto y luego .tarjeta-btn.',
      'Deja .tarjeta-btn:hover al final del archivo.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta\\s*\\{[\\s\\S]*\\.tarjeta-titulo\\s*\\{[\\s\\S]*\\.tarjeta-texto\\s*\\{[\\s\\S]*\\.tarjeta-btn\\s*\\{[\\s\\S]*\\.tarjeta-btn:hover\\s*\\{',
        hint: 'Ordena las reglas así: .tarjeta, luego .tarjeta-titulo, luego .tarjeta-texto, luego .tarjeta-btn y al final .tarjeta-btn:hover'
      }
    ],
    challenges: [
      'Agrega .tarjeta-btn:focus-visible justo debajo de .tarjeta-btn:hover manteniendo la sección de estados al final.',
      'Verifica que cada bloque tiene una línea en blanco de separación.'
    ],
    goldenRule: 'Ordena tu CSS de afuera hacia adentro y de reposo hacia interacción.',
    libs: [],
    html: `<article class="tarjeta">
  <h2 class="tarjeta-titulo">Módulo ordenado</h2>
  <p class="tarjeta-texto">El orden del CSS sigue la jerarquía del HTML.</p>
  <button class="tarjeta-btn">Probar estado</button>
</article>`,
    css: `.tarjeta-btn:hover {
  background: #7dd3fc;
}

.tarjeta-texto {
  margin: 0 0 18px;
  line-height: 1.5;
  color: #94a3b8;
}

.tarjeta-btn {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}

.tarjeta {
  width: 320px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.tarjeta-titulo {
  margin: 0 0 8px;
  font-size: 20px;
  color: #f8fafc;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  width: 320px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.tarjeta-titulo {
  margin: 0 0 8px;
  font-size: 20px;
  color: #f8fafc;
}

.tarjeta-texto {
  margin: 0 0 18px;
  line-height: 1.5;
  color: #94a3b8;
}

.tarjeta-btn {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: #38bdf8;
  color: #0f172a;
  font-weight: 700;
  cursor: pointer;
}

.tarjeta-btn:hover {
  background: #7dd3fc;
}`
    }
  },

  {
    id: 90,
    stage: 9,
    title: 'JEFE: Barra de Botones Ordenada sin Repetición',
    vocab: { term: 'Segmented Button Bar', category: 'Componentes UI' },
    hook: 'Combina display, combinadores, estados de interacción y orden limpio para armar una barra segmentada profesional.',
    concept: [
      'Una barra segmentada agrupa opciones relacionadas dentro de un contenedor compacto con un único botón resaltado.',
      'Aquí aplicas todo lo aprendido en la etapa: hijo directo (<code>&gt;</code>), <code>inline-block</code>, clases reutilizables y estados accesibles.'
    ],
    analogy: 'Es como el selector de vista de una app profesional: una pastilla ordenada donde cada botón sabe cómo verse en reposo, al pasar el cursor y al seleccionarse.',
    observe: [
      'Los tres botones están apilados en vertical dentro de la cápsula.',
      'Ningún botón cambia al pasar el mouse y "Vista" todavía no destaca aunque tiene la clase activo.'
    ],
    mission: 'Convierte .nav-list > li a display: inline-block; y completa los estados .btn:hover, .btn:focus-visible y .btn.activo en orden limpio.',
    steps: [
      'Crea .nav-list > li con display: inline-block; para poner los botones en fila.',
      'Completa .btn:hover con un color de fondo sutil para el hover.',
      'Agrega .btn:focus-visible con outline visible.',
      'Agrega .btn.activo con fondo #38bdf8 y texto #0f172a.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.nav-list\\s*>\\s*li\\s*\\{[^}]*display\\s*:\\s*inline-block\\s*;',
        hint: 'Agrega .nav-list > li con display: inline-block;'
      },
      {
        in: 'css',
        re: '\\.btn:hover\\s*\\{',
        hint: 'Agrega la regla .btn:hover'
      },
      {
        in: 'css',
        re: '\\.btn:focus-visible\\s*\\{[^}]*outline\\s*:',
        hint: 'Agrega .btn:focus-visible con outline'
      },
      {
        in: 'css',
        re: '\\.btn\\.activo\\s*\\{',
        hint: 'Agrega .btn.activo para destacar el botón seleccionado'
      }
    ],
    challenges: [
      'Mueve la clase activo en el HTML de "Vista" a "Código" para probar el cambio de pestaña.',
      'Agrega .btn:active con transform: scale(0.96); para darle respuesta táctil.'
    ],
    goldenRule: 'Un componente sólido nace de HTML semántico, selectores específicos sin excesos y estados completos.',
    libs: [],
    html: `<nav class="barra-seg">
  <ul class="nav-list">
    <li>
      <button class="btn activo">Vista</button>
    </li>
    <li>
      <button class="btn">Código</button>
    </li>
    <li>
      <button class="btn">Ajustes</button>
    </li>
  </ul>
</nav>`,
    css: `.barra-seg {
  padding: 6px;
  border-radius: 14px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}`,
    js: ``,
    solution: {
      css: `.barra-seg {
  padding: 6px;
  border-radius: 14px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-list > li {
  display: inline-block;
}

.btn {
  padding: 10px 18px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #f8fafc;
}

.btn:focus-visible {
  outline: 2px solid #facc15;
  outline-offset: 2px;
}

.btn.activo {
  background: #38bdf8;
  color: #0f172a;
}`
    }
  }
]);
