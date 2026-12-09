// Etapa 4 · Capas y Estados (CSS · Posición y :hover) — niveles 31-40
LAB.addLevels([
  {
    id: 131,
    stage: 14,
    title: 'Ancla y satélite',
    hook: '¿Cómo logran las apps clavar una insignia flotante justo en la esquina de una tarjeta?',
    concept: [
      '<code>position: absolute;</code> saca una pieza del flujo normal para ponerla en las coordenadas exactas que digas (<code>top</code>, <code>right</code>...).',
      'Pero necesita un ancla: el padre debe tener <code>position: relative;</code> para que el hijo orbite dentro de él y no por toda la pantalla.'
    ],
    analogy: 'El padre con position: relative es un planeta; el hijo con position: absolute es su satélite midiendo distancia desde sus bordes.',
    observe: [
      'La estrella .pin está encerrada dentro de .tarjeta debajo del texto.',
      'Todavía no puede salirse a flotar sobre la esquina.'
    ],
    mission: 'Agrega position: relative; en .tarjeta y position: absolute; top: -12px; right: -12px; en .pin.',
    steps: [
      'En .tarjeta, agrega position: relative;.',
      'En .pin, agrega position: absolute; top: -12px; right: -12px;.',
      'Mira cómo la estrella se clava en la esquina superior derecha.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta\\s*\\{[^}]*position\\s*:\\s*relative',
        hint: 'Agrega position: relative; dentro de .tarjeta'
      },
      {
        in: 'css',
        re: '\\.pin\\s*\\{[^}]*position\\s*:\\s*absolute',
        hint: 'Agrega position: absolute; dentro de .pin'
      }
    ],
    challenges: [
      'Cambia top y right por bottom: -12px; left: -12px; para mover el satélite a otra esquina.',
      'Borra position: relative; de .tarjeta y mira adónde escapa la estrella.'
    ],
    goldenRule: 'Padre relative + hijo absolute = libertad total dentro de una caja.',
    libs: [],
    html: `<div class="tarjeta">
  <h3>MISIÓN ESTELAR</h3>
  <div class="pin">★</div>
</div>`,
    css: `.tarjeta {
  width: 220px;
  padding: 28px 20px;
  border-radius: 18px;
  background: #1b1f2e;
  border: 2px solid #f472b6;
  text-align: center;
}
.pin {
  width: 36px; height: 36px;
  display: grid; place-items: center;
  border-radius: 50%;
  background: #f472b6;
  color: #11131a;
  font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  position: relative;
  width: 220px;
  padding: 28px 20px;
  border-radius: 18px;
  background: #1b1f2e;
  border: 2px solid #f472b6;
  text-align: center;
}
.pin {
  position: absolute; top: -12px; right: -12px;
  width: 36px; height: 36px;
  display: grid; place-items: center;
  border-radius: 50%;
  background: #f472b6;
  color: #11131a;
  font-weight: 800;
}`
    }
  },

  {
    id: 132,
    stage: 14,
    title: 'Quién va encima',
    hook: 'Dos tarjetas se cruzan y la azul tapa a la rosa. Decide quién manda en la profundidad.',
    concept: [
      'Cuando dos capas posicionadas se enciman, la que aparece después en el HTML gana y tapa a la anterior.',
      'Con <code>z-index</code> le das un piso numérico: el número más alto siempre queda arriba.'
    ],
    analogy: 'Es como un mazo de cartas sobre la mesa: z-index es el número de piso donde pones cada carta.',
    observe: [
      'La capa azul (2) está tapando parcialmente a la capa rosa (1).',
      'Ambas usan position: absolute; dentro de .escena.'
    ],
    mission: 'Agrega z-index: 2; dentro de .a para traer la tarjeta rosa al frente.',
    steps: [
      'Busca la regla .a en el editor CSS.',
      'Agrega z-index: 2; antes de cerrar la llave }.',
      'Observa cómo la tarjeta 1 salta por encima de la 2.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.a\\s*\\{[^}]*z-index\\s*:\\s*[1-9]\\d*',
        hint: 'Agrega z-index: 2; dentro de .a'
      }
    ],
    challenges: [
      'Pon z-index: 5; en .b para volver a poner la azul arriba sin borrar nada de .a.',
      'Prueba z-index: -1; en .a para mandarla detrás incluso del fondo de .escena.'
    ],
    goldenRule: 'z-index solo funciona en elementos con position (relative, absolute, etc.) y gana el número mayor.',
    libs: [],
    html: `<div class="escena">
  <div class="capa a">1</div>
  <div class="capa b">2</div>
</div>`,
    css: `.escena {
  position: relative;
  width: 190px;
  height: 150px;
}
.capa {
  position: absolute;
  width: 110px; height: 110px;
  display: grid; place-items: center;
  border-radius: 18px;
  font-size: 28px; font-weight: 800; color: #11131a;
}
.a { top: 0; left: 0; background: #f472b6; }
.b { top: 36px; left: 56px; background: #38bdf8; }`,
    js: ``,
    solution: {
      css: `.escena {
  position: relative;
  width: 190px;
  height: 150px;
}
.capa {
  position: absolute;
  width: 110px; height: 110px;
  display: grid; place-items: center;
  border-radius: 18px;
  font-size: 28px; font-weight: 800; color: #11131a;
}
.a { top: 0; left: 0; background: #f472b6; z-index: 2; }
.b { top: 36px; left: 56px; background: #38bdf8; }`
    }
  },

  {
    id: 133,
    stage: 14,
    title: 'Tijera invisible',
    hook: 'El brillo circular se escapa fuera de los bordes de la tarjeta. Recórtalo al instante.',
    concept: [
      'Todo lo que sobresale de una caja sigue viéndose por defecto, rompiendo tus esquinas redondeadas.',
      'Con <code>overflow: hidden;</code> en el padre, todo lo que salga de su marco queda cortado como con tijera.'
    ],
    analogy: 'Es como mirar por la ventana de un tren: el paisaje es enorme, pero solo ves el trozo que cabe en el marco.',
    observe: [
      'El círculo naranja-rosa .orbe sobresale por arriba y la derecha de .ventana.',
      'El resultado se ve desordenado fuera de la tarjeta.'
    ],
    mission: 'Agrega overflow: hidden; dentro de .ventana para recortar el orbe exactamente en el borde.',
    steps: [
      'Ubica .ventana en el CSS.',
      'Agrega overflow: hidden; debajo de border-radius: 20px;.',
      'Mira cómo el círculo se recorta siguiendo la curva exacta de la esquina.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.ventana\\s*\\{[^}]*overflow\\s*:\\s*hidden',
        hint: 'Agrega overflow: hidden; dentro de .ventana'
      }
    ],
    challenges: [
      'Mueve .orbe a top: -50px; right: -50px; para convertirlo en un reflejo sutil en la esquina.',
      'Cambia border-radius de .ventana a 99px y mira cómo el recorte se adapta solo.'
    ],
    goldenRule: 'overflow: hidden en el padre recorta brillos, imágenes y adornos exactamente al borde.',
    libs: [],
    html: `<div class="ventana">
  <div class="orbe"></div>
  <span>VENTANA</span>
</div>`,
    css: `.ventana {
  position: relative;
  width: 230px; height: 120px;
  display: grid; place-items: center;
  border-radius: 20px;
  background: #1b1f2e;
  border: 2px solid #334155;
  font-weight: 800;
}
.orbe {
  position: absolute; top: -30px; right: -30px;
  width: 110px; height: 110px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f472b6, #fb923c);
}`,
    js: ``,
    solution: {
      css: `.ventana {
  position: relative;
  overflow: hidden;
  width: 230px; height: 120px;
  display: grid; place-items: center;
  border-radius: 20px;
  background: #1b1f2e;
  border: 2px solid #334155;
  font-weight: 800;
}
.orbe {
  position: absolute; top: -30px; right: -30px;
  width: 110px; height: 110px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f472b6, #fb923c);
}`
    }
  },

  {
    id: 134,
    stage: 14,
    title: 'Reaccionar al mouse',
    hook: 'Este botón está dormido: pasas el mouse por encima y ni se entera.',
    concept: [
      'El selector <code>:hover</code> aplica estilos extra únicamente mientras el puntero está encima del elemento.',
      'Al quitar el mouse, el botón vuelve solo a su diseño original (en la próxima etapa aprenderás a hacerlo suave).'
    ],
    analogy: 'Es como un sensor de luz en un pasillo: se enciende en cuanto entras y se apaga al salir.',
    observe: [
      'Pasa el mouse sobre el botón rosa.',
      'No cambia de color ni da ninguna señal de estar vivo.'
    ],
    mission: 'Crea la regla .btn:hover al final del CSS y cambia su background a #22d3ee;.',
    steps: [
      'Sitúate al final del archivo CSS, debajo de .btn.',
      'Escribe .btn:hover { background: #22d3ee; color: #11131a; }.',
      'Pasa el mouse encima del botón para verlo encenderse.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.btn:hover\\s*\\{[^}]*background',
        hint: 'Crea una regla .btn:hover y cambia la propiedad background'
      }
    ],
    challenges: [
      'Agrega transform: scale(1.08); dentro de .btn:hover para que también crezca.',
      'Cambia border-radius a 99px dentro de :hover.'
    ],
    goldenRule: ':hover despierta cualquier elemento al instante cuando el usuario se acerca con el mouse.',
    libs: [],
    html: `<button class="btn">
  ¡Pasa el mouse!
</button>`,
    css: `.btn {
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  background: #f472b6;
  color: #11131a;
  font-size: 16px;
  font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.btn {
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  background: #f472b6;
  color: #11131a;
  font-size: 16px;
  font-weight: 800;
}
.btn:hover {
  background: #22d3ee;
}`
    }
  },

  {
    id: 135,
    stage: 14,
    title: 'Sensación física',
    hook: 'Un buen botón no solo cambia de color: muestra la manita y se hunde cuando lo presionas.',
    concept: [
      '<code>cursor: pointer;</code> cambia la flecha por una mano para avisar que se puede hacer clic.',
      'Y el estado <code>:active</code> se activa durante el instante exacto en que mantienes presionado el botón.'
    ],
    analogy: 'Es la tecla de un teclado mecánico: primero invitas a tocarla y al pulsarla baja unos milímetros.',
    observe: [
      'Al pasar el mouse sobre .tecla sigue apareciendo la flecha normal.',
      'Si haces clic, el botón no se hunde hacia su sombra inferior.'
    ],
    mission: 'Agrega cursor: pointer; en .tecla y crea .tecla:active con transform: translateY(4px); y box-shadow: 0 2px 0 #9d174d;.',
    steps: [
      'Dentro de .tecla, agrega cursor: pointer;.',
      'Al final del CSS escribe .tecla:active { transform: translateY(4px); box-shadow: 0 2px 0 #9d174d; }.',
      'Haz clic y siente cómo se hunde físicamente.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tecla\\s*\\{[^}]*cursor\\s*:\\s*pointer',
        hint: 'Agrega cursor: pointer; dentro de .tecla'
      },
      {
        in: 'css',
        re: '\\.tecla:active\\s*\\{[^}]*(transform|box-shadow)',
        hint: 'Crea .tecla:active con transform: translateY(4px);'
      }
    ],
    challenges: [
      'En :active cambia también background a #f9a8d4 para un destello al pulsar.',
      'Prueba translateY(6px) con box-shadow: none para hundirlo hasta el fondo.'
    ],
    goldenRule: 'cursor: pointer invita al clic; :active recompensa la presión en el momento exacto.',
    libs: [],
    html: `<button class="tecla">
  PRESIONA
</button>`,
    css: `.tecla {
  padding: 14px 30px;
  border: none;
  border-radius: 14px;
  background: #ec4899;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  box-shadow: 0 6px 0 #9d174d;
}`,
    js: ``,
    solution: {
      css: `.tecla {
  cursor: pointer;
  padding: 14px 30px;
  border: none;
  border-radius: 14px;
  background: #ec4899;
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  box-shadow: 0 6px 0 #9d174d;
}
.tecla:active {
  transform: translateY(4px);
  box-shadow: 0 2px 0 #9d174d;
}`
    }
  },

  {
    id: 136,
    stage: 14,
    title: 'Variables CSS',
    hook: '¿Cansado de cambiar el mismo color en diez sitios distintos? Guárdalo en un solo nombre.',
    concept: [
      'Una <b>variable CSS</b> empieza con doble guion, por ejemplo <code>--color: #22d3ee;</code>.',
      'Luego la reutilizas en cualquier regla con <code>var(--color)</code>. Si cambias la variable una vez, todo el diseño cambia a la vez.'
    ],
    analogy: 'Es como guardar un número en los contactos del teléfono: cambias el contacto una vez y sirve en todas partes.',
    observe: [
      'Tanto el borde de .ficha como el fondo del botón repiten el color #f472b6 a mano.',
      'Si quieres cambiar de tema, hoy tendrías que editar dos líneas.'
    ],
    mission: 'Define --color: #22d3ee; dentro de .ficha y úsalo con var(--color) en el border de .ficha y el background del botón.',
    steps: [
      'Agrega --color: #22d3ee; al inicio de .ficha.',
      'Reemplaza #f472b6 por var(--color) en border y en .ficha button.',
      'Cambia #22d3ee por otro color y mira cómo todo obedece a la vez.'
    ],
    checks: [
      {
        in: 'css',
        re: '--color\\s*:\\s*[^;]+',
        hint: 'Declara la variable --color: #22d3ee; en .ficha'
      },
      {
        in: 'css',
        re: 'var\\(\\s*--color\\s*\\)',
        hint: 'Usa var(--color) en el borde y el botón'
      }
    ],
    challenges: [
      'Cambia --color a #facc15 y comprueba que borde y botón se vuelven amarillos juntos.',
      'Crea una segunda variable --radio: 16px; y úsala con var(--radio).'
    ],
    goldenRule: 'Guarda tus colores principales en --variables para cambiar el tema entero desde una sola línea.',
    libs: [],
    html: `<div class="ficha">
  <h3>TEMA DINÁMICO</h3>
  <button>Activar</button>
</div>`,
    css: `.ficha {
  padding: 22px;
  border-radius: 18px;
  background: #1b1f2e;
  border: 2px solid #f472b6;
  text-align: center;
}
.ficha button {
  padding: 8px 18px; border: none; border-radius: 10px;
  background: #f472b6; color: #11131a; font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.ficha {
  --color: #22d3ee;
  padding: 22px;
  border-radius: 18px;
  background: #1b1f2e;
  border: 2px solid var(--color);
  text-align: center;
}
.ficha button {
  padding: 8px 18px; border: none; border-radius: 10px;
  background: var(--color); color: #11131a; font-weight: 800;
}`
    }
  },

  {
    id: 137,
    stage: 14,
    title: 'Adornos fantasma',
    hook: '¿Puedes dibujar estrellas decorativas antes y después de un título sin tocar el HTML?',
    concept: [
      'Los pseudoelementos <code>::before</code> y <code>::after</code> fabrican cajas fantasma desde CSS al principio o al final de un elemento.',
      'Regla obligatoria: si no escribes <code>content: "...";</code> (aunque sea vacío <code>""</code>), el fantasma nunca aparece.'
    ],
    analogy: 'Son como comillas o destellos que pintas alrededor de un letrero sin volver a imprimir la madera.',
    observe: [
      'El título "PODER CSS" está limpio dentro de su caja.',
      'El HTML no tiene iconos ni spans extra.'
    ],
    mission: 'Agrega .titulo::before con content: "✦ "; y color: #f472b6; para insertar una estrella brillante sin editar el HTML.',
    steps: [
      'Debajo de .titulo, escribe la regla .titulo::before { ... }.',
      'Pon dentro content: "✦ "; y color: #f472b6;.',
      'Agrega también .titulo::after si quieres cerrar el marco con otra estrella.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.titulo::?(before|after)\\s*\\{[^}]*content\\s*:',
        hint: 'Crea .titulo::before con la propiedad content: "✦ ";'
      }
    ],
    challenges: [
      'Agrega .titulo::after { content: " ✦"; color: #22d3ee; } para tener brillo bicolor.',
      'Haz una barra decorativa con content: ""; display: block; height: 3px; background: #f472b6;.'
    ],
    goldenRule: '::before y ::after crean adornos puros en CSS, pero siempre necesitan content.',
    libs: [],
    html: `<h2 class="titulo">
  PODER CSS
</h2>`,
    css: `.titulo {
  padding: 14px 24px;
  border-radius: 14px;
  background: #1b1f2e;
  border: 1px solid #334155;
  letter-spacing: 2px;
}`,
    js: ``,
    solution: {
      css: `.titulo {
  padding: 14px 24px;
  border-radius: 14px;
  background: #1b1f2e;
  border: 1px solid #334155;
  letter-spacing: 2px;
}
.titulo::before {
  content: "✦ ";
  color: #f472b6;
}
.titulo::after {
  content: " ✦";
  color: #22d3ee;
}`
    }
  },

  {
    id: 138,
    stage: 14,
    title: 'Filtros visuales',
    hook: 'Igual que en un editor de fotos, CSS puede desenfocar cajas o proyectar brillos con la silueta exacta.',
    concept: [
      '<code>filter: blur(5px);</code> vuelve borroso cualquier elemento completo, texto incluido.',
      '<code>filter: drop-shadow(0 0 12px color);</code> ilumina la forma real (ideal para iconos o estrellas, no solo un rectángulo).'
    ],
    analogy: 'box-shadow dibuja la sombra de la caja cuadrada; drop-shadow dibuja la sombra de las puntas reales de la estrella.',
    observe: [
      'La estrella amarilla se ve plana sin aura.',
      'La etiqueta "SECRETO" se lee perfectamente nítida.'
    ],
    mission: 'Agrega filter: drop-shadow(0 0 14px #facc15); en .estrella y filter: blur(5px); en .niebla.',
    steps: [
      'En .estrella, agrega filter: drop-shadow(0 0 14px #facc15);.',
      'En .niebla, agrega filter: blur(5px);.',
      'Opcional: crea .niebla:hover { filter: blur(0); } para revelarlo al pasar el mouse.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.estrella\\s*\\{[^}]*filter\\s*:\\s*[^;]*drop-shadow\\(',
        hint: 'Agrega filter: drop-shadow(0 0 14px #facc15); en .estrella'
      },
      {
        in: 'css',
        re: '\\.niebla\\s*\\{[^}]*filter\\s*:\\s*[^;]*blur\\(',
        hint: 'Agrega filter: blur(5px); en .niebla'
      }
    ],
    challenges: [
      'Agrega .niebla:hover { filter: blur(0); } para revelar el texto secreto al pasar el mouse.',
      'Prueba hue-rotate(90deg) dentro de filter para cambiar la paleta al instante.'
    ],
    goldenRule: 'Usa filter: drop-shadow() para iluminar iconos con forma irregular y blur() para desenfocar.',
    libs: [],
    html: `<div class="duo">
  <div class="estrella">★</div>
  <div class="niebla">SECRETO</div>
</div>`,
    css: `.duo {
  display: flex; gap: 28px; align-items: center;
}
.estrella {
  font-size: 64px; color: #facc15;
}
.niebla {
  padding: 14px 22px; border-radius: 14px;
  background: #ec4899; font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.duo {
  display: flex; gap: 28px; align-items: center;
}
.estrella {
  font-size: 64px; color: #facc15;
  filter: drop-shadow(0 0 14px #facc15);
}
.niebla {
  padding: 14px 22px; border-radius: 14px;
  background: #ec4899; font-weight: 800;
  filter: blur(5px);
}`
    }
  },

  {
    id: 139,
    stage: 14,
    title: 'Selectores inteligentes',
    hook: 'Toca la caja grande y haz que sus hijos reaccionen sin ponerles clases extra.',
    concept: [
      'Un selector compuesto como <code>.padre:hover .hijo</code> significa: "cuando el mouse entre en el padre, cambia a los hijos".',
      'Y <code>:nth-child(2)</code> elige por posición al segundo hermano de la lista sin inventar otra clase.'
    ],
    analogy: 'Es como dar una orden por radio: "cuando toquen el edificio (.padre:hover), enciendan las ventanas (.hijo)".',
    observe: [
      'Hay tres cubos numerados 1, 2 y 3 dentro de .padre.',
      'Al pasar el mouse por la caja contenedora no ocurre nada.'
    ],
    mission: 'Agrega .padre:hover .hijo para pintarlos de #f472b6, y .hijo:nth-child(2) para resaltar el número 2 en #22d3ee.',
    steps: [
      'Crea .padre:hover .hijo { background: #f472b6; color: #11131a; }.',
      'Debajo escribe .hijo:nth-child(2) { background: #22d3ee; color: #11131a; }.',
      'Pasa el mouse por el contenedor y fíjate cómo el segundo vuelve a mandar.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.padre:hover\\s+\\.hijo\\s*\\{',
        hint: 'Escribe la regla .padre:hover .hijo { ... }'
      },
      {
        in: 'css',
        re: '\\.hijo:nth-child\\(\\s*\\d+\\s*\\)\\s*\\{',
        hint: 'Escribe la regla .hijo:nth-child(2) { ... }'
      }
    ],
    challenges: [
      'Cambia :nth-child(2) por :nth-child(odd) para pintar solo los impares (1 y 3).',
      'Prueba .padre:hover .hijo:nth-child(2) para mover solo al segundo cuando entras al padre.'
    ],
    goldenRule: '.padre:hover .hijo conecta cajas entre sí; :nth-child() apunta por número de orden.',
    libs: [],
    html: `<div class="padre">
  <div class="hijo">1</div>
  <div class="hijo">2</div>
  <div class="hijo">3</div>
</div>`,
    css: `.padre {
  display: flex; gap: 12px; padding: 20px;
  border-radius: 18px; background: #1b1f2e;
  cursor: pointer;
}
.hijo {
  width: 56px; height: 56px;
  display: grid; place-items: center;
  border-radius: 12px; background: #334155;
  font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.padre {
  display: flex; gap: 12px; padding: 20px;
  border-radius: 18px; background: #1b1f2e;
  cursor: pointer;
}
.hijo {
  width: 56px; height: 56px;
  display: grid; place-items: center;
  border-radius: 12px; background: #334155;
  font-weight: 800;
}
.padre:hover .hijo { background: #f472b6; color: #11131a; }
.hijo:nth-child(2) { background: #22d3ee; color: #11131a; }`
    }
  },

  {
    id: 140,
    stage: 14,
    title: 'JEFE: Tarjeta con medalla flotante',
    hook: '¡Jefe de Capas y Estados! Flota la medalla en la esquina y enciende toda la tarjeta al pasar el mouse.',
    concept: [
      'Aquí juntas todo el bloque: variable <code>--acento</code>, ancla <code>relative</code> + satélite <code>absolute</code> con <code>z-index</code> y reacción con <code>:hover</code>.',
      'Además combinamos <code>.card:hover .medalla</code> para que el brillo del sello responda cuando tocas cualquier parte de la tarjeta.'
    ],
    analogy: 'Una insignia de coleccionista: la placa flota sobre el marco y todo el conjunto brilla cuando la tomas.',
    observe: [
      'La medalla ★ PRO está metida dentro del flujo normal arriba del título.',
      'Pasar el mouse sobre la tarjeta todavía no enciende ningún brillo.'
    ],
    mission: 'Ancla .card con position: relative;, flota .medalla en la esquina con position: absolute; y z-index: 2;, y añade .card:hover más .card:hover .medalla.',
    steps: [
      'Agrega position: relative; dentro de .card.',
      'En .medalla añade position: absolute; top: -12px; right: 16px; z-index: 2;.',
      'Al final crea .card:hover { box-shadow: 0 0 30px var(--acento); } y .card:hover .medalla { filter: drop-shadow(0 0 10px #fff); }.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.card\\s*\\{[^}]*position\\s*:\\s*relative',
        hint: 'Agrega position: relative; dentro de .card'
      },
      {
        in: 'css',
        re: '\\.medalla\\s*\\{[^}]*position\\s*:\\s*absolute',
        hint: 'Agrega position: absolute; dentro de .medalla'
      },
      {
        in: 'css',
        re: '\\.card:hover',
        hint: 'Agrega la regla .card:hover para iluminar la tarjeta al pasar el mouse'
      }
    ],
    challenges: [
      'Cambia --acento a #22d3ee o #facc15: ¡toda la tarjeta y la medalla cambian de facción!',
      'Agrega .card:active { transform: translateY(3px); } para que también se hunda al clic.'
    ],
    goldenRule: 'Capas precisas + variables + :hover convierten código simple en componentes vivos de interfaz.',
    libs: [],
    html: `<div class="card">
  <span class="medalla">★ PRO</span>
  <h3>NIVEL 40</h3>
  <p>Maestro de capas</p>
</div>`,
    css: `.card {
  --acento: #f472b6;
  width: 230px; padding: 26px 22px;
  border-radius: 20px; background: #1c2133;
  border: 2px solid var(--acento);
  cursor: pointer;
}
.medalla {
  background: var(--acento); color: #11131a;
  padding: 4px 12px; border-radius: 99px;
  font-weight: 800; font-size: 13px;
}`,
    js: ``,
    solution: {
      css: `.card {
  --acento: #f472b6;
  position: relative;
  width: 230px; padding: 26px 22px;
  border-radius: 20px; background: #1c2133;
  border: 2px solid var(--acento);
  cursor: pointer;
}
.medalla {
  position: absolute; top: -12px; right: 16px; z-index: 2;
  background: var(--acento); color: #11131a;
  padding: 4px 12px; border-radius: 99px;
  font-weight: 800; font-size: 13px;
}
.card:hover { box-shadow: 0 0 30px var(--acento); }
.card:hover .medalla { filter: drop-shadow(0 0 10px #fff); }`
    }
  }
]);
