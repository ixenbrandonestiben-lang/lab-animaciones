// Etapa 3 · Acomodar Todo (CSS · Flexbox y Grid) — niveles 21-30
LAB.addLevels([
  {
    id: 121,
    stage: 13,
    title: 'Fila mágica',
    hook: '¿Por qué estas tres fichas se apilan una debajo de otra si deberían viajar juntas en fila?',
    concept: [
      'Por defecto, las cajas HTML son <b>egoístas</b>: cada <code>&lt;div&gt;</code> ocupa todo el renglón y empuja al siguiente abajo.',
      'Al poner <code>display: flex;</code> en el contenedor padre, sus hijos directos se alinean en una fila horizontal automática.'
    ],
    analogy: 'Es como pasar de gente haciendo fila india en un pasillo a amigos sentados hombro con hombro en un sillón.',
    observe: [
      'Mira el panel oscuro: los tres chips de colores están apilados en vertical.',
      'Fíjate que cada chip mide solo lo que necesita su texto, pero no deja a nadie ponerse a su lado.'
    ],
    mission: 'Agrega display: flex; dentro de .fila para colocar los tres chips uno al lado del otro.',
    steps: [
      'Ubica la regla .fila en el editor CSS.',
      'Escribe display: flex; debajo de border-radius: 18px;.',
      'Mira cómo saltan al instante a una fila horizontal.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.fila\\s*\\{[^}]*display\\s*:\\s*flex',
        hint: 'Agrega display: flex; dentro de la regla .fila'
      }
    ],
    challenges: [
      'Cambia flex por inline-flex y mira si el borde del contenedor se ajusta al contenido.',
      'Agrega un cuarto chip en el HTML: ¡se acomoda solo sin tocar el CSS!'
    ],
    goldenRule: 'display: flex siempre va en el padre, nunca en los hijos que quieres acomodar.',
    libs: [],
    html: `<div class="fila">
  <div class="chip a">HTML</div>
  <div class="chip b">CSS</div>
  <div class="chip c">FLEX</div>
</div>`,
    css: `.fila {
  padding: 16px;
  border: 2px solid #334155;
  border-radius: 18px;
}
.chip {
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 700;
  color: #11131a;
}
.a { background: #38bdf8; }
.b { background: #c084fc; }
.c { background: #f472b6; }`,
    js: ``,
    solution: {
      css: `.fila {
  display: flex;
  padding: 16px;
  border: 2px solid #334155;
  border-radius: 18px;
}
.chip {
  padding: 10px 18px;
  border-radius: 10px;
  font-weight: 700;
  color: #11131a;
}
.a { background: #38bdf8; }
.b { background: #c084fc; }
.c { background: #f472b6; }`
    }
  },

  {
    id: 122,
    stage: 13,
    title: 'Respirar entre piezas',
    hook: 'Ya están en fila, pero quedaron pegados como sardinas. Sepáralos con UNA sola propiedad.',
    concept: [
      'Antes había que pelearse con <code>margin</code> en cada hijo y luego quitárselo al último.',
      'Con <code>gap</code> en el contenedor flex, creas un pasillo limpio únicamente <b>entre</b> los elementos.'
    ],
    analogy: 'Es como poner separadores de espuma entre vasos en una caja: solo hay espacio donde dos cosas se tocan.',
    observe: [
      'Los tres botones ya forman una fila gracias a display: flex.',
      'Pero sus bordes se tocan sin ningún espacio entre sí.'
    ],
    mission: 'Agrega gap: 16px; dentro de .barra para dar aire entre los botones.',
    steps: [
      'Busca la regla .barra en el CSS.',
      'Debajo de display: flex;, agrega gap: 16px;.',
      'Comprueba que el espacio aparece solo entre botones, sin empujar los bordes exteriores.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.barra\\s*\\{[^}]*gap\\s*:\\s*\\d+\\s*(px|rem|em)',
        hint: 'Agrega gap: 16px; dentro de .barra'
      }
    ],
    challenges: [
      'Prueba gap: 4px; y luego gap: 36px; para sentir cómo cambia el ritmo visual.',
      'Quita padding de .barra para confirmar que gap nunca agrega margen afuera.'
    ],
    goldenRule: 'Para separar hijos de un flex o grid, usa gap en el padre en lugar de margin en cada hijo.',
    libs: [],
    html: `<div class="barra">
  <div class="pill">Inicio</div>
  <div class="pill">Juegos</div>
  <div class="pill">Perfil</div>
</div>`,
    css: `.barra {
  display: flex;
  padding: 14px;
  background: #1b1f2e;
  border-radius: 16px;
}
.pill {
  padding: 10px 18px;
  border-radius: 99px;
  background: linear-gradient(135deg, #c084fc, #818cf8);
  color: #11131a;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      css: `.barra {
  display: flex;
  gap: 16px;
  padding: 14px;
  background: #1b1f2e;
  border-radius: 16px;
}
.pill {
  padding: 10px 18px;
  border-radius: 99px;
  background: linear-gradient(135deg, #c084fc, #818cf8);
  color: #11131a;
  font-weight: 700;
}`
    }
  },

  {
    id: 123,
    stage: 13,
    title: 'Repartir a lo ancho',
    hook: 'Tienes espacio de sobra a la derecha y tus botones están amontonados a la izquierda.',
    concept: [
      '<code>justify-content</code> controla cómo se reparten los hijos a lo largo del <b>eje principal</b> (horizontal en una fila).',
      'Con <code>space-between</code> mandas el primero al borde izquierdo, el último al derecho y repartes el resto.'
    ],
    analogy: 'Es como acomodar 3 cuadros en una pared ancha: juntos en una esquina, centrados o repartidos de punta a punta.',
    observe: [
      'La barra .menu mide 360px de ancho, pero los tres ítems están pegados a la izquierda.',
      'Sobra un hueco vacío enorme a la derecha.'
    ],
    mission: 'Agrega justify-content: space-between; dentro de .menu para repartir los ítems de extremo a extremo.',
    steps: [
      'Localiza .menu en el CSS.',
      'Agrega justify-content: space-between; después de display: flex;.',
      'Mira cómo el primer y último ítem tocan los extremos del menú.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.menu\\s*\\{[^}]*justify-content\\s*:\\s*(space-between|space-around|space-evenly|center|flex-end)',
        hint: 'Agrega justify-content: space-between; en .menu'
      }
    ],
    challenges: [
      'Cambia space-between por center para juntarlos todos al medio.',
      'Prueba space-evenly para dejar exactamente el mismo aire a los lados y en el centro.'
    ],
    goldenRule: 'justify-content reparte el espacio sobrante en la dirección de la fila.',
    libs: [],
    html: `<nav class="menu">
  <span class="item">⚡ Logo</span>
  <span class="item">Explorar</span>
  <span class="item">Entrar</span>
</nav>`,
    css: `.menu {
  display: flex;
  width: 360px;
  padding: 14px 18px;
  background: #1b1f2e;
  border: 1px solid #334155;
  border-radius: 16px;
}
.item {
  padding: 8px 14px;
  border-radius: 10px;
  background: #38bdf8;
  color: #11131a;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      css: `.menu {
  display: flex;
  justify-content: space-between;
  width: 360px;
  padding: 14px 18px;
  background: #1b1f2e;
  border: 1px solid #334155;
  border-radius: 16px;
}
.item {
  padding: 8px 14px;
  border-radius: 10px;
  background: #38bdf8;
  color: #11131a;
  font-weight: 700;
}`
    }
  },

  {
    id: 124,
    stage: 13,
    title: 'Alinear en vertical',
    hook: '¿Por qué todas las tarjetas se estiraron hasta tocar el techo y el piso del contenedor?',
    concept: [
      'En Flexbox, <code>align-items</code> alinea los elementos en el eje cruzado (arriba, centro o abajo).',
      'Su valor por defecto es <code>stretch</code> (estirar), por eso llenan toda la altura a menos que indiques <code>center</code>.'
    ],
    analogy: 'Imagina personas de distintas estaturas posando para una foto: align-items: center alinea sus cinturas al mismo nivel.',
    observe: [
      'La caja .escena tiene 180px de alto.',
      'Los tres bloques se estiran de arriba a abajo ocupando toda la caja.'
    ],
    mission: 'Agrega align-items: center; dentro de .escena para centrar los bloques verticalmente con su tamaño real.',
    steps: [
      'Busca .escena en el editor CSS.',
      'Agrega align-items: center; debajo de gap: 14px;.',
      'Observa cómo recuperan su tamaño propio y flotan al centro vertical.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.escena\\s*\\{[^}]*align-items\\s*:\\s*(center|flex-start|flex-end)',
        hint: 'Agrega align-items: center; dentro de .escena'
      }
    ],
    challenges: [
      'Cambia center por flex-end para apoyarlos en el suelo de la caja.',
      'Prueba flex-start para pegarlos todos al techo.'
    ],
    goldenRule: 'justify-content mueve a lo ancho; align-items alinea arriba, al centro o abajo.',
    libs: [],
    html: `<div class="escena">
  <div class="bloque">Corto</div>
  <div class="bloque alto">Más alto</div>
  <div class="bloque">Corto</div>
</div>`,
    css: `.escena {
  display: flex;
  justify-content: center;
  gap: 14px;
  width: 340px;
  height: 180px;
  border: 2px dashed #475569;
  border-radius: 18px;
}
.bloque {
  padding: 12px 18px;
  border-radius: 12px;
  background: #c084fc;
  color: #11131a;
  font-weight: 700;
}
.alto { padding: 34px 18px; background: #22d3ee; }`,
    js: ``,
    solution: {
      css: `.escena {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  width: 340px;
  height: 180px;
  border: 2px dashed #475569;
  border-radius: 18px;
}
.bloque {
  padding: 12px 18px;
  border-radius: 12px;
  background: #c084fc;
  color: #11131a;
  font-weight: 700;
}
.alto { padding: 34px 18px; background: #22d3ee; }`
    }
  },

  {
    id: 125,
    stage: 13,
    title: 'Apilar o girar la fila',
    hook: 'Flexbox no solo sirve para filas: con una línea giras toda la lista en torre vertical.',
    concept: [
      '<code>flex-direction</code> decide hacia dónde apunta el tren de elementos: en fila (<code>row</code>) o en columna (<code>column</code>).',
      'Al usar <code>column</code> mantienes el superpoder de <code>gap</code> y centrado sin perder orden.'
    ],
    analogy: 'Es como girar una estantería 90 grados: lo que iba de izquierda a derecha ahora baja de arriba hacia abajo.',
    observe: [
      'Las tres tarjetas de pasos aparecen una al lado de la otra en horizontal.',
      'En pantallas pequeñas o listas de pasos se lee mejor en vertical.'
    ],
    mission: 'Agrega flex-direction: column; dentro de .pila para apilar las tarjetas una debajo de otra.',
    steps: [
      'Abre la regla .pila en el CSS.',
      'Escribe flex-direction: column; debajo de display: flex;.',
      'Observa cómo la fila gira en una columna ordenada con gap intacto.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.pila\\s*\\{[^}]*flex-direction\\s*:\\s*column',
        hint: 'Agrega flex-direction: column; dentro de .pila'
      }
    ],
    challenges: [
      'Prueba column-reverse: ¡el paso 3 sube arriba del todo!',
      'Agrega align-items: center; en .pila para centrar la columna.'
    ],
    goldenRule: 'flex-direction: column convierte una fila flex en una pila vertical sin perder gap ni alineación.',
    libs: [],
    html: `<div class="pila">
  <div class="paso">1. Elegir color</div>
  <div class="paso">2. Dar forma</div>
  <div class="paso">3. ¡Animar!</div>
</div>`,
    css: `.pila {
  display: flex;
  gap: 12px;
  width: 240px;
  padding: 16px;
  background: #1b1f2e;
  border-radius: 18px;
}
.paso {
  padding: 12px 16px;
  border-radius: 12px;
  background: linear-gradient(90deg, #38bdf8, #818cf8);
  color: #11131a;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      css: `.pila {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 240px;
  padding: 16px;
  background: #1b1f2e;
  border-radius: 18px;
}
.paso {
  padding: 12px 16px;
  border-radius: 12px;
  background: linear-gradient(90deg, #38bdf8, #818cf8);
  color: #11131a;
  font-weight: 700;
}`
    }
  },

  {
    id: 126,
    stage: 13,
    title: 'Tu primera cuadrícula',
    hook: 'Flexbox domina una dirección; Grid domina filas Y columnas al mismo tiempo.',
    concept: [
      'Con <code>display: grid;</code> activas una rejilla de dos dimensiones dentro del padre.',
      'Luego defines cuántas columnas quieres con <code>grid-template-columns: 1fr 1fr;</code> (dos columnas de igual fracción).'
    ],
    analogy: '1fr significa "una fracción del espacio disponible": poner 1fr 1fr es partir un pastel en dos mitades exactas.',
    observe: [
      'Las cuatro celdas A, B, C y D están amontonadas en una sola columna.',
      'Ni siquiera el gap funciona todavía porque el contenedor no es grid.'
    ],
    mission: 'Agrega display: grid; y grid-template-columns: 1fr 1fr; dentro de .malla para formar una cuadrícula 2x2.',
    steps: [
      'Ubica .malla en el CSS.',
      'Agrega display: grid; arriba de gap: 12px;.',
      'Debajo escribe grid-template-columns: 1fr 1fr;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.malla\\s*\\{[^}]*display\\s*:\\s*grid',
        hint: 'Agrega display: grid; dentro de .malla'
      },
      {
        in: 'css',
        re: '\\.malla\\s*\\{[^}]*grid-template-columns\\s*:\\s*[^;]+',
        hint: 'Define las columnas con grid-template-columns: 1fr 1fr;'
      }
    ],
    challenges: [
      'Cambia 1fr 1fr por 1fr 2fr: la segunda columna ahora mide el doble.',
      'Prueba repeat(4, 1fr) para poner las cuatro tarjetas en una sola fila.'
    ],
    goldenRule: 'display: grid + grid-template-columns arma tableros y galerías en dos líneas.',
    libs: [],
    html: `<div class="malla">
  <div class="celda">A</div>
  <div class="celda">B</div>
  <div class="celda">C</div>
  <div class="celda">D</div>
</div>`,
    css: `.malla {
  gap: 12px;
  width: 260px;
  padding: 16px;
  background: #1b1f2e;
  border-radius: 18px;
}
.celda {
  padding: 22px;
  border-radius: 12px;
  background: linear-gradient(135deg, #f472b6, #c084fc);
  color: #11131a;
  font-weight: 800;
  text-align: center;
}`,
    js: ``,
    solution: {
      css: `.malla {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  width: 260px;
  padding: 16px;
  background: #1b1f2e;
  border-radius: 18px;
}
.celda {
  padding: 22px;
  border-radius: 12px;
  background: linear-gradient(135deg, #f472b6, #c084fc);
  color: #11131a;
  font-weight: 800;
  text-align: center;
}`
    }
  },

  {
    id: 127,
    stage: 13,
    title: 'El truco de 2 líneas',
    hook: 'Centrar algo en horizontal y vertical solía ser un dolor de cabeza en CSS. Hoy toma 2 líneas.',
    concept: [
      'Cuando activas <code>display: grid;</code> en una caja, puedes usar <code>place-items: center;</code>.',
      'Ese atajo centra el contenido en los dos ejes (horizontal y vertical) de un solo golpe.'
    ],
    analogy: 'Es como colocar una mira láser en el centro exacto de una diana y soltar ahí el objeto.',
    observe: [
      'El núcleo brillante está atrapado en la esquina superior izquierda de .marco.',
      'Queremos que flote justo en el centro de la caja punteada.'
    ],
    mission: 'Agrega display: grid; y place-items: center; dentro de .marco para centrar el núcleo.',
    steps: [
      'Encuentra .marco en el editor CSS.',
      'Agrega display: grid; y en la línea siguiente place-items: center;.',
      'Mira cómo el rayo queda clavado en el centro exacto.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.marco\\s*\\{[^}]*display\\s*:\\s*grid',
        hint: 'Agrega display: grid; dentro de .marco'
      },
      {
        in: 'css',
        re: '\\.marco\\s*\\{[^}]*place-items\\s*:\\s*center',
        hint: 'Agrega place-items: center; dentro de .marco'
      }
    ],
    challenges: [
      'Cambia center por end para mandar el núcleo a la esquina inferior derecha.',
      'Prueba start center (arriba al centro) o end start (abajo a la izquierda).'
    ],
    goldenRule: 'display: grid; place-items: center; es el hechizo más rápido para centrar cualquier cosa.',
    libs: [],
    html: `<div class="marco">
  <div class="nucleo">⚡</div>
</div>`,
    css: `.marco {
  width: 240px;
  height: 190px;
  border: 2px dashed #c084fc;
  border-radius: 22px;
}
.nucleo {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #22d3ee, #c084fc);
  font-size: 30px;
}`,
    js: ``,
    solution: {
      css: `.marco {
  display: grid;
  place-items: center;
  width: 240px;
  height: 190px;
  border: 2px dashed #c084fc;
  border-radius: 22px;
}
.nucleo {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: linear-gradient(135deg, #22d3ee, #c084fc);
  font-size: 30px;
}`
    }
  },

  {
    id: 128,
    stage: 13,
    title: 'Profundidad real',
    hook: 'Esta tarjeta se ve plana y pegada al fondo. Hazla levitar con luz y sombra.',
    concept: [
      '<code>box-shadow</code> proyecta una sombra (o un brillo neón en fondos oscuros) detrás de cualquier caja.',
      'Sus números significan: <code>desplazamiento-X  desplazamiento-Y  difuminado  color</code>.'
    ],
    analogy: 'Si levantas una hoja sobre la mesa y le apuntas con una linterna de color, la distancia se nota por la sombra debajo.',
    observe: [
      'La tarjeta .carta parece pegada al fondo #11131a.',
      'Falta sensación de altura y energía.'
    ],
    mission: 'Agrega box-shadow: 0 18px 40px rgba(192, 132, 252, 0.45); dentro de .carta.',
    steps: [
      'Ubica .carta en el editor CSS.',
      'Añade box-shadow: 0 18px 40px rgba(192, 132, 252, 0.45); antes de cerrar la llave.',
      'Mira cómo la tarjeta se despega del fondo con un aura violeta.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.carta\\s*\\{[^}]*box-shadow\\s*:\\s*[^;]+',
        hint: 'Agrega box-shadow dentro de .carta'
      }
    ],
    challenges: [
      'Pon 0 0 35px #22d3ee: al centrar X e Y en 0 obtienes un brillo neón parejo.',
      'Agrega inset al inicio de box-shadow para meter la sombra hacia adentro.'
    ],
    goldenRule: 'En interfaces oscuras, box-shadow con colores semitransparentes crea brillos neón y profundidad real.',
    libs: [],
    html: `<div class="carta">
  <h3>MODO TURBO</h3>
  <p>Energía al 100%</p>
</div>`,
    css: `.carta {
  width: 230px;
  padding: 24px;
  border-radius: 20px;
  background: #1b1f2e;
  border: 1px solid #c084fc;
  text-align: center;
}
.carta h3 { margin: 0 0 8px; color: #f472b6; }
.carta p { margin: 0; color: #cbd5e1; }`,
    js: ``,
    solution: {
      css: `.carta {
  width: 230px;
  padding: 24px;
  border-radius: 20px;
  background: #1b1f2e;
  border: 1px solid #c084fc;
  box-shadow: 0 18px 40px rgba(192, 132, 252, 0.45);
  text-align: center;
}
.carta h3 { margin: 0 0 8px; color: #f472b6; }
.carta p { margin: 0; color: #cbd5e1; }`
    }
  },

  {
    id: 129,
    stage: 13,
    title: 'Cristal translúcido',
    hook: 'Convierte este bloque sólido en vidrio esmerilado que deje ver y borre lo que tiene detrás.',
    concept: [
      '<code>rgba(r, g, b, alpha)</code> pinta un fondo con transparencia (alpha de 0 a 1), mientras <code>opacity</code> vuelve semitransparente toda la caja.',
      'Con <code>backdrop-filter: blur(10px);</code> difuminas exactamente lo que queda detrás del panel: el famoso efecto cristal.'
    ],
    analogy: 'Es como mirar unas luces de neón a través de la puerta de una ducha con vidrio esmerilado.',
    observe: [
      'Detrás hay franjas de colores vivos en .fondo, pero .cristal tiene un gris sólido que las tapa por completo.',
      'Necesita transparencia en el fondo y desenfoque detrás.'
    ],
    mission: 'Cambia el background de .cristal a rgba(17, 19, 26, 0.45) y agrega backdrop-filter: blur(10px); y opacity: 0.95;.',
    steps: [
      'En .cristal, reemplaza #1b1f2e por rgba(17, 19, 26, 0.45).',
      'Agrega debajo backdrop-filter: blur(10px);.',
      'Añade opacity: 0.95; y observa el efecto vidrio.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.cristal\\s*\\{[^}]*rgba\\(',
        hint: 'Usa un fondo semitransparente con rgba(...) en .cristal'
      },
      {
        in: 'css',
        re: '\\.cristal\\s*\\{[^}]*backdrop-filter\\s*:\\s*blur\\(',
        hint: 'Agrega backdrop-filter: blur(10px); en .cristal'
      },
      {
        in: 'css',
        re: '\\.cristal\\s*\\{[^}]*opacity\\s*:',
        hint: 'Agrega opacity: 0.95; en .cristal'
      }
    ],
    challenges: [
      'Sube blur(10px) a blur(24px) y baja el alpha a 0.25.',
      'Baja opacity a 0.3 y nota la diferencia: opacity también atenúa el texto, rgba() solo el fondo.'
    ],
    goldenRule: 'rgba() hace transparente solo el fondo; backdrop-filter: blur() difumina lo que está detrás.',
    libs: [],
    html: `<div class="fondo">
  <div class="cristal">GLASS UI</div>
</div>`,
    css: `.fondo {
  padding: 28px;
  border-radius: 22px;
  background: linear-gradient(135deg, #ec4899 30%, #38bdf8 70%);
}
.cristal {
  padding: 24px 36px;
  border-radius: 16px;
  background: #1b1f2e;
  border: 1px solid rgba(255, 255, 255, 0.35);
  font-weight: 800;
  letter-spacing: 2px;
}`,
    js: ``,
    solution: {
      css: `.fondo {
  padding: 28px;
  border-radius: 22px;
  background: linear-gradient(135deg, #ec4899 30%, #38bdf8 70%);
}
.cristal {
  padding: 24px 36px;
  border-radius: 16px;
  background: rgba(17, 19, 26, 0.45);
  backdrop-filter: blur(10px);
  opacity: 0.95;
  border: 1px solid rgba(255, 255, 255, 0.35);
  font-weight: 800;
  letter-spacing: 2px;
}`
    }
  },

  {
    id: 130,
    stage: 13,
    title: 'JEFE: Panel de nave espacial',
    hook: '¡Misión final de la etapa! El tablero de la Nave Orión está desarmado. Ordénalo con Flex y Grid.',
    concept: [
      'Un panel profesional combina <b>Flexbox</b> para barras superiores (título a la izquierda, estado a la derecha) y <b>Grid</b> para tarjetas de datos.',
      'Rematamos con <code>gap</code> y <code>box-shadow</code> para que el tablero brille como cabina futurista.'
    ],
    analogy: 'Flex es la barra de instrumentos superior; Grid es la matriz de botones cuadrados debajo.',
    observe: [
      'El encabezado .top tiene el nombre y el estado pegados a la izquierda.',
      'Los cuatro módulos .mod están apilados en una sola columna sin separación.'
    ],
    mission: 'Convierte .top en fila Flex repartida (display: flex; justify-content: space-between; align-items: center;) y .paneles en cuadrícula 2x2 con gap: 12px;.',
    steps: [
      'En .top agrega display: flex; justify-content: space-between; align-items: center;.',
      'En .paneles agrega display: grid; grid-template-columns: 1fr 1fr; gap: 12px;.',
      'Comprueba cómo todo el tablero encaja con precisión.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.top\\s*\\{[^}]*display\\s*:\\s*flex',
        hint: 'Agrega display: flex; en .top'
      },
      {
        in: 'css',
        re: '\\.top\\s*\\{[^}]*justify-content\\s*:\\s*space-between',
        hint: 'Agrega justify-content: space-between; en .top'
      },
      {
        in: 'css',
        re: '\\.paneles\\s*\\{[^}]*display\\s*:\\s*grid[^}]*grid-template-columns\\s*:|\\.paneles\\s*\\{[^}]*grid-template-columns\\s*:[^}]*display\\s*:\\s*grid',
        hint: 'Agrega display: grid; y grid-template-columns: 1fr 1fr; en .paneles'
      }
    ],
    challenges: [
      'Cambia grid-template-columns a 1fr 1fr 1fr 1fr y ensancha .nave a 480px.',
      'Añade backdrop-filter: blur(8px) y sombra neón verde a .estado.'
    ],
    goldenRule: 'Flex para barras en una línea; Grid para tableros en dos dimensiones.',
    libs: [],
    html: `<div class="nave">
  <div class="top">
    <span>🚀 ORIÓN-9</span>
    <span class="estado">ONLINE</span>
  </div>
  <div class="paneles">
    <div class="mod">⚡ Motor 98%</div>
    <div class="mod">🛡️ Escudo 84%</div>
    <div class="mod">🛰️ Radar OK</div>
    <div class="mod">🔋 Núcleo 100%</div>
  </div>
</div>`,
    css: `.nave {
  width: 310px; padding: 18px; border-radius: 20px;
  background: #191d2b; border: 1px solid #334155;
  box-shadow: 0 20px 45px rgba(56, 189, 248, 0.25);
}
.top { margin-bottom: 14px; font-weight: 800; }
.estado {
  padding: 4px 10px; border-radius: 99px; font-size: 12px;
  background: #22c55e; color: #052e16;
}
.paneles { margin-top: 8px; }
.mod {
  padding: 14px; border-radius: 12px; font-weight: 600;
  background: #252b3d; border: 1px solid #475569;
}`,
    js: ``,
    solution: {
      css: `.nave {
  width: 310px; padding: 18px; border-radius: 20px;
  background: #191d2b; border: 1px solid #334155;
  box-shadow: 0 20px 45px rgba(56, 189, 248, 0.25);
}
.top {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 14px; font-weight: 800;
}
.estado {
  padding: 4px 10px; border-radius: 99px; font-size: 12px;
  background: #22c55e; color: #052e16;
}
.paneles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.mod {
  padding: 14px; border-radius: 12px; font-weight: 600;
  background: #252b3d; border: 1px solid #475569;
}`
    }
  }
]);
