// Etapa 2 · Pintar y Dar Forma (CSS · Cero absoluto) — niveles 11-20
LAB.addLevels([
  {
    id: 111,
    stage: 12,
    title: 'Tu primer hechizo CSS',
    hook: 'Esta caja solo tiene una línea punteada pidiendo color. ¿La rellenas con una sola línea de CSS?',
    concept: [
      'CSS funciona así: eliges una pieza por su nombre (como <code>.caja</code>) y entre llaves <code>{ ... }</code> le das órdenes.',
      'Cada orden termina en punto y coma <code>;</code>. La propiedad <code>background</code> pinta el fondo.'
    ],
    analogy: 'El selector (.caja) es señalar con el dedo qué mueble quieres pintar; background es elegir el bote de pintura.',
    observe: [
      'Mira la vista previa: ves un recuadro transparente con borde punteado que dice "¡Píntame!".',
      'En HTML ya no tocas nada: ahora tu poder vive en la pestaña CSS.'
    ],
    mission: 'Agrega background: #6366f1; dentro de .caja para rellenarla de color índigo.',
    steps: [
      'Ve a la pestaña CSS y haz clic dentro de .caja { ... }.',
      'Agrega una línea nueva con background: #6366f1; antes de cerrar }.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.caja\\s*\\{[^}]*background(?:-color)?\\s*:\\s*[^;\\s}]+',
        hint: 'Agrega background: #6366f1; dentro de .caja { ... }'
      }
    ],
    challenges: [
      'Prueba cambiar #6366f1 por crimson, gold o #22d3ee.',
      'Cambia el color del texto (color: #0f172a;) si el fondo queda muy claro.'
    ],
    goldenRule: 'Toda regla CSS tiene tres partes: selector { propiedad: valor; }.',
    libs: [],
    html: `<div class="caja">¡Píntame!</div>`,
    css: `.caja {
  padding: 24px 36px;
  border: 2px dashed #6366f1;
  color: #e2e8f0;
}`,
    js: ``,
    solution: {
      css: `.caja {
  padding: 24px 36px;
  border: 2px dashed #6366f1;
  color: #e2e8f0;
  background: #6366f1;
}`
    }
  },

  {
    id: 112,
    stage: 12,
    title: 'Tamaño real',
    hook: 'Tu caja mide lo mismo que la palabra que lleva adentro. ¿Cómo la hacemos tan grande como queramos?',
    concept: [
      'Por defecto, una caja se estira o encoge según su contenido. Tú puedes mandar sobre su tamaño exacto.',
      '<code>width</code> controla el ancho (de izquierda a derecha) y <code>height</code> controla el alto (de arriba a abajo).'
    ],
    analogy: 'Es como cortar una lámina de madera con cinta métrica: tantos centímetros de ancho y tantos de alto.',
    observe: [
      'Ahora mismo el bloque morado se ve apretado alrededor de la palabra "Bloque".',
      'Nota cómo cambia por completo su presencia cuando le das dimensiones fijas en píxeles (px).'
    ],
    mission: 'Agrega width: 220px; y height: 140px; dentro de .caja.',
    steps: [
      'En CSS, abre una línea dentro de .caja { ... }.',
      'Escribe width: 220px; y debajo height: 140px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.caja\\s*\\{[^}]*width\\s*:\\s*\\d+px',
        hint: 'Agrega width: 220px; dentro de .caja'
      },
      {
        in: 'css',
        re: '\\.caja\\s*\\{[^}]*height\\s*:\\s*\\d+px',
        hint: 'Agrega height: 140px; dentro de .caja'
      }
    ],
    challenges: [
      'Pon el mismo número en width y height (por ejemplo 160px) para crear un cuadrado perfecto.',
      'Exagera width: 340px; y height: 60px; para convertirla en una barra.'
    ],
    goldenRule: 'width manda en lo horizontal y height manda en lo vertical.',
    libs: [],
    html: `<div class="caja">Bloque</div>`,
    css: `.caja {
  background: #818cf8;
  color: #0f172a;
  font-weight: 700;
  display: grid;
  place-items: center;
}`,
    js: ``,
    solution: {
      css: `.caja {
  width: 220px;
  height: 140px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 700;
  display: grid;
  place-items: center;
}`
    }
  },

  {
    id: 113,
    stage: 12,
    title: 'Texto legible',
    hook: 'El texto "NIVEL DESBLOQUEADO" parece letra pequeña de contrato. ¡Démosle presencia de cartel!',
    concept: [
      'Para vestir cualquier texto en CSS casi siempre usas tres propiedades juntas.',
      '<code>color</code> pinta las letras, <code>font-size</code> define su tamaño y <code>font-weight</code> controla qué tan gruesas son (de 400 normal a 800 muy gruesa).'
    ],
    analogy: 'Es elegir el color de la tinta, el tamaño de la brocha y cuánta presión pones al escribir.',
    observe: [
      'Mira la vista previa: la caja oscura tiene buen marco, pero el texto adentro pasa desapercibido.',
      'En CSS ya dejamos creada la regla .titulo esperando tus tres propiedades.'
    ],
    mission: 'Dentro de .titulo agrega color: #a5b4fc;, font-size: 28px; y font-weight: 800;.',
    steps: [
      'Ubica la regla .titulo { ... } en CSS.',
      'Agrega color: #a5b4fc;.',
      'Agrega font-size: 28px; y font-weight: 800;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.titulo\\s*\\{[^}]*color\\s*:\\s*[^;\\s}]+',
        hint: 'Agrega color: #a5b4fc; dentro de .titulo'
      },
      {
        in: 'css',
        re: '\\.titulo\\s*\\{[^}]*font-size\\s*:\\s*\\d+(px|rem|em)',
        hint: 'Agrega font-size: 28px; dentro de .titulo'
      },
      {
        in: 'css',
        re: '\\.titulo\\s*\\{[^}]*font-weight\\s*:\\s*(\\d+|bold)',
        hint: 'Agrega font-weight: 800; (o bold) dentro de .titulo'
      }
    ],
    challenges: [
      'Cambia font-weight: 800 por 300 para ver cómo adelgaza la letra.',
      'Prueba letter-spacing: 3px; para separar las letras como título de cine.'
    ],
    goldenRule: 'Buen tamaño + peso claro + alto contraste contra el fondo = texto legible.',
    libs: [],
    html: `<div class="cartel">
  <p class="titulo">NIVEL DESBLOQUEADO</p>
</div>`,
    css: `.cartel {
  background: #1e1b4b;
  padding: 28px 36px;
  border: 2px solid #818cf8;
}
.titulo {
  margin: 0;
}`,
    js: ``,
    solution: {
      css: `.cartel {
  background: #1e1b4b;
  padding: 28px 36px;
  border: 2px solid #818cf8;
}
.titulo {
  margin: 0;
  color: #a5b4fc;
  font-size: 28px;
  font-weight: 800;
}`
    }
  },

  {
    id: 114,
    stage: 12,
    title: 'Esquinas suaves',
    hook: 'En HTML todas las cajas nacen cuadradas. ¿Y si queremos un círculo perfecto sin tocar ningún programa de dibujo?',
    concept: [
      'La propiedad <code>border-radius</code> lija y redondea las cuatro esquinas de una caja.',
      'Con valores pequeños (<code>12px</code>) haces tarjetas suaves; si la caja es cuadrada y pones <code>50%</code>, ¡obtienes un círculo perfecto!'
    ],
    analogy: 'Es como pasar una lija por las puntas filosas de una mesa hasta volverlas redondas.',
    observe: [
      'Ves un cuadrado perfecto de 150×150 con la palabra "ORBE".',
      'Observa qué ocurre cuando el redondeo llega a la mitad del ancho.'
    ],
    mission: 'Agrega border-radius: 50%; dentro de .esfera para transformarla en un círculo.',
    steps: [
      'En CSS, ubica el final de .esfera { ... }.',
      'Agrega la línea border-radius: 50%; antes de cerrar }.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.esfera\\s*\\{[^}]*border-radius\\s*:\\s*(50%|999px|\\d{2,}px)',
        hint: 'Agrega border-radius: 50%; dentro de .esfera'
      }
    ],
    challenges: [
      'Prueba border-radius: 24px; para hacer un botón redondeado en vez de círculo.',
      'Pon cuatro valores distintos: border-radius: 40px 8px 40px 8px; para crear forma de hoja.'
    ],
    goldenRule: 'Cuadrado + border-radius: 50% = círculo perfecto en una línea.',
    libs: [],
    html: `<div class="esfera">ORBE</div>`,
    css: `.esfera {
  width: 150px;
  height: 150px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 800;
  display: grid;
  place-items: center;
}`,
    js: ``,
    solution: {
      css: `.esfera {
  width: 150px;
  height: 150px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 800;
  display: grid;
  place-items: center;
  border-radius: 50%;
}`
    }
  },

  {
    id: 115,
    stage: 12,
    title: 'Aire por dentro',
    hook: 'El texto está pegado contra la pared del borde y casi se asfixia. ¡Dale espacio para respirar!',
    concept: [
      '<code>padding</code> es el relleno interior entre el contenido (texto o imagen) y el borde de su propia caja.',
      'Si escribes dos números, como <code>padding: 18px 28px;</code>, el primero empuja arriba/abajo y el segundo a los lados.'
    ],
    analogy: 'Es la espuma acolchada dentro de la caja de un paquete: protege lo que hay adentro para que no choque con las paredes.',
    observe: [
      'Fíjate en la etiqueta "Nuevo mensaje sin leer": las letras tocan la línea morada del borde.',
      'Siente cómo cambia de "apretado" a "diseño profesional" en cuanto agregues padding.'
    ],
    mission: 'Agrega padding: 18px 28px; dentro de .etiqueta para darle aire por dentro.',
    steps: [
      'Abre una línea nueva dentro de .etiqueta { ... } en CSS.',
      'Escribe padding: 18px 28px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.etiqueta\\s*\\{[^}]*padding(?:-(?:top|right|bottom|left))?\\s*:\\s*[^;\\s}]+',
        hint: 'Agrega padding: 18px 28px; dentro de .etiqueta'
      }
    ],
    challenges: [
      'Prueba padding: 40px; para hacer una tarjeta súper espaciosa.',
      'Cambia border-radius a 999px junto con padding: 12px 26px; para volverla una píldora.'
    ],
    goldenRule: 'El padding siempre empuja hacia adentro: separa el contenido de su propio borde.',
    libs: [],
    html: `<div class="etiqueta">
  Nuevo mensaje sin leer
</div>`,
    css: `.etiqueta {
  background: #312e81;
  color: #e0e7ff;
  border-radius: 14px;
  border: 2px solid #818cf8;
  font-weight: 600;
}`,
    js: ``,
    solution: {
      css: `.etiqueta {
  background: #312e81;
  color: #e0e7ff;
  border-radius: 14px;
  border: 2px solid #818cf8;
  font-weight: 600;
  padding: 18px 28px;
}`
    }
  },

  {
    id: 116,
    stage: 12,
    title: 'Distancia por fuera',
    hook: 'Estos dos bloques están pegados hombro con hombro sin nada de espacio entre ellos. ¡Sepáralos!',
    concept: [
      'Si <code>padding</code> es el aire por dentro, <code>margin</code> es la distancia por fuera de la caja.',
      'Sirve para empujar a los vecinos y que tus elementos no queden aplastados unos contra otros.'
    ],
    analogy: 'Es el espacio personal alrededor de una persona en una fila: nadie se te pega porque mantienes tu margen.',
    observe: [
      'Mira la vista previa: "Uno" y "Dos" están pegados sin un solo píxel de aire entre ellos.',
      'Al agregar margin en .bloque, cada bloque empuja al otro y también se separa del contenedor oscuro.'
    ],
    mission: 'Agrega margin: 12px; dentro de .bloque para separar las piezas por fuera.',
    steps: [
      'Ve a la regla .bloque { ... } en CSS.',
      'Agrega margin: 12px; al final de sus propiedades.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.bloque\\s*\\{[^}]*margin(?:-(?:top|right|bottom|left))?\\s*:\\s*[1-9]\\d*px',
        hint: 'Agrega margin: 12px; dentro de .bloque'
      }
    ],
    challenges: [
      'Cambia margin: 12px; por margin-bottom: 16px; para empujar solo hacia abajo.',
      'Sube el margen a 28px y mira cómo crece la separación.'
    ],
    goldenRule: 'padding = espacio por dentro del borde; margin = espacio por fuera del borde.',
    libs: [],
    html: `<div class="barra">
  <div class="bloque">Uno</div>
  <div class="bloque">Dos</div>
</div>`,
    css: `.barra {
  width: 220px;
  background: #1e1b4b;
  padding: 12px;
  border-radius: 16px;
}
.bloque {
  padding: 14px 20px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 700;
  border-radius: 10px;
  text-align: center;
}`,
    js: ``,
    solution: {
      css: `.barra {
  width: 220px;
  background: #1e1b4b;
  padding: 12px;
  border-radius: 16px;
}
.bloque {
  padding: 14px 20px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 700;
  border-radius: 10px;
  text-align: center;
  margin: 12px;
}`
    }
  },

  {
    id: 117,
    stage: 12,
    title: 'Marcos neón',
    hook: 'Sobre fondo oscuro, un marco brillante convierte cualquier bloque simple en una placa futurista.',
    concept: [
      'La propiedad <code>border</code> dibuja el contorno de tu caja usando tres datos seguidos: grosor, estilo y color.',
      'Por ejemplo: <code>border: 3px solid #22d3ee;</code> (3 píxeles, línea sólida, color cyan neón).'
    ],
    analogy: 'Es elegir qué tan grueso es el marco de un cuadro, si es línea continua o punteada, y de qué color pintarlo.',
    observe: [
      'El letrero "SISTEMA ONLINE" se pierde un poco contra el fondo oscuro porque no tiene contorno.',
      'Observa cómo resalta al instante cuando le enciendes un borde cyan.'
    ],
    mission: 'Agrega border: 3px solid #22d3ee; dentro de .neon.',
    steps: [
      'Entra a la regla .neon { ... } en CSS.',
      'Escribe border: 3px solid #22d3ee; antes de cerrar }.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.neon\\s*\\{[^}]*border\\s*:\\s*\\d+px\\s+(solid|dashed|dotted|double)\\s+[^;\\s}]+',
        hint: 'Agrega border con grosor, estilo y color (ej: border: 3px solid #22d3ee;)'
      }
    ],
    challenges: [
      'Cambia solid por dashed o double para ver estilos distintos de marco.',
      'Agrega box-shadow: 0 0 24px rgba(34, 211, 238, 0.4); para que el neón ilumine alrededor.'
    ],
    goldenRule: 'border siempre pide tres ingredientes: grosor + tipo de línea + color.',
    libs: [],
    html: `<div class="neon">SISTEMA ONLINE</div>`,
    css: `.neon {
  padding: 18px 32px;
  border-radius: 14px;
  background: #151929;
  color: #818cf8;
  font-weight: 800;
  letter-spacing: 1px;
}`,
    js: ``,
    solution: {
      css: `.neon {
  padding: 18px 32px;
  border-radius: 14px;
  background: #151929;
  color: #818cf8;
  font-weight: 800;
  letter-spacing: 1px;
  border: 3px solid #22d3ee;
}`
    }
  },

  {
    id: 118,
    stage: 12,
    title: 'Pintura doble',
    hook: 'Un solo color plano está bien... pero mezclar dos colores en diagonal hace que todo parezca diseño de agencia.',
    concept: [
      'Con <code>linear-gradient(ángulo, color1, color2)</code> dentro de <code>background</code> creas un degradado suave entre dos o más colores.',
      '<code>135deg</code> significa diagonal de arriba-izquierda hacia abajo-derecha.'
    ],
    analogy: 'Es pintar una pared empezando con pintura morada arriba, rosa abajo y mezclando el centro con rodillo para que se fundan.',
    observe: [
      'Ahora mismo .tarjeta tiene un fondo morado plano (#4f46e5).',
      'En cuanto cambies ese color por linear-gradient, la tarjeta cobrará profundidad y energía.'
    ],
    mission: 'Cambia el valor de background en .tarjeta por linear-gradient(135deg, #6366f1, #ec4899).',
    steps: [
      'Ubica la línea background: #4f46e5; en CSS.',
      'Reemplaza #4f46e5 por linear-gradient(135deg, #6366f1, #ec4899).'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta\\s*\\{[^}]*background(?:-image)?\\s*:\\s*linear-gradient\\([^)]+,[^)]+\\)',
        hint: 'Usa linear-gradient(135deg, #6366f1, #ec4899) en background'
      }
    ],
    challenges: [
      'Agrega un tercer color al final: linear-gradient(135deg, #6366f1, #ec4899, #facc15).',
      'Cambia 135deg por 90deg (horizontal) o 180deg (vertical).'
    ],
    goldenRule: 'linear-gradient necesita un ángulo y al menos dos colores separados por coma.',
    libs: [],
    html: `<div class="tarjeta">ENERGÍA AL 100%</div>`,
    css: `.tarjeta {
  padding: 28px 36px;
  border-radius: 18px;
  background: #4f46e5;
  color: #ffffff;
  font-weight: 800;
  letter-spacing: 1px;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  padding: 28px 36px;
  border-radius: 18px;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  color: #ffffff;
  font-weight: 800;
  letter-spacing: 1px;
}`
    }
  },

  {
    id: 119,
    stage: 12,
    title: 'Centrar texto dentro de un botón',
    hook: '¿Por qué este <span> ignora su width de 220px? Dale cuerpo de bloque y centra su texto.',
    concept: [
      'Un <code>&lt;span&gt;</code> nace en modo en-línea e ignora <code>width</code>. Con <code>display: inline-block;</code> ya respeta ancho y alto sin romper la fila.',
      'Una vez que tiene ancho real, <code>text-align: center;</code> centra sus letras justo a la mitad.'
    ],
    analogy: 'Es darle cuerpo sólido a una calcomanía de texto para convertirla en placa fija con el nombre centrado.',
    observe: [
      'Mira la vista previa: aunque CSS dice width: 220px, el botón "JUGAR AHORA" se encoge al tamaño del texto.',
      'Cuando agregues display: inline-block; se estirará a 220px, y con text-align: center; el texto saltará al centro.'
    ],
    mission: 'Agrega display: inline-block; y text-align: center; dentro de .boton.',
    steps: [
      'Ubica la regla .boton { ... } en CSS.',
      'Agrega display: inline-block;.',
      'Agrega text-align: center;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.boton\\s*\\{[^}]*display\\s*:\\s*inline-block',
        hint: 'Agrega display: inline-block; dentro de .boton'
      },
      {
        in: 'css',
        re: '\\.boton\\s*\\{[^}]*text-align\\s*:\\s*center',
        hint: 'Agrega text-align: center; dentro de .boton'
      }
    ],
    challenges: [
      'Quita por un segundo text-align: center; para ver cómo el texto se queda pegado a la izquierda.',
      'Cambia width: 220px; por 280px; para hacer un botón ancho de pantalla de inicio.'
    ],
    goldenRule: 'display: inline-block desbloquea el tamaño en elementos de texto; text-align: center centra lo que hay adentro.',
    libs: [],
    html: `<div class="caja">
  <span class="boton">JUGAR AHORA</span>
</div>`,
    css: `.caja {
  padding: 24px;
  background: #181c2a;
  border-radius: 16px;
}
.boton {
  width: 220px;
  padding: 14px 20px;
  border-radius: 12px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.caja {
  padding: 24px;
  background: #181c2a;
  border-radius: 16px;
}
.boton {
  display: inline-block;
  text-align: center;
  width: 220px;
  padding: 14px 20px;
  border-radius: 12px;
  background: #818cf8;
  color: #0f172a;
  font-weight: 800;
}`
    }
  },

  {
    id: 120,
    stage: 12,
    title: 'JEFE: Insignia Gamer estilizada desde cero',
    hook: '¡Jefe de la Etapa 2! Transforma esta placa simple en una insignia épica usando degradado, esquinas y neón.',
    concept: [
      'Un componente atractivo rara vez usa un truco mágico raro: casi siempre combina <code>border-radius</code>, <code>border</code> y <code>linear-gradient</code> bien elegidos.',
      'Ya tienes el tamaño, los textos y la píldora dorada listos; solo falta vestir el cuerpo de <code>.insignia</code>.'
    ],
    analogy: 'Es tomar el chasis gris de un trofeo y darle el acabado metálico degradado, las esquinas pulidas y el borde luminoso.',
    observe: [
      'La placa de "CYBER TITAN" se ve plana y con esquinas afiladas.',
      'Combina las tres propiedades dentro de .insignia y mira cómo sube de nivel al instante.'
    ],
    mission: 'En .insignia agrega esquinas suaves (border-radius: 24px;), marco neón (border: 3px solid #818cf8;) y fondo con linear-gradient(...).',
    steps: [
      'En .insignia agrega border-radius: 24px;.',
      'Agrega border: 3px solid #818cf8;.',
      'Cambia background: #1e1b4b; por background: linear-gradient(135deg, #1e1b4b, #312e81);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.insignia\\s*\\{[^}]*border-radius\\s*:\\s*\\d+(px|%)',
        hint: 'Agrega border-radius: 24px; dentro de .insignia'
      },
      {
        in: 'css',
        re: '\\.insignia\\s*\\{[^}]*border\\s*:\\s*\\d+px\\s+solid\\s+[^;\\s}]+',
        hint: 'Agrega un marco neón a .insignia (ej: border: 3px solid #818cf8;)'
      },
      {
        in: 'css',
        re: '\\.insignia\\s*\\{[^}]*linear-gradient\\([^)]+,[^)]+\\)',
        hint: 'Usa linear-gradient(135deg, #1e1b4b, #312e81) en el background de .insignia'
      }
    ],
    challenges: [
      'Cambia los colores del degradado a tonos fuego (#450a0a, #9f1239) y el borde a #fb7185.',
      'Prueba agregar box-shadow: 0 18px 40px rgba(129, 140, 248, 0.35); para hacerla flotar.'
    ],
    goldenRule: 'Forma (width, padding, border-radius) + marco (border) + luz (linear-gradient) = UI lista para lucir.',
    libs: [],
    html: `<div class="insignia">
  <div class="rango">RANGO S+</div>
  <p class="nombre">CYBER TITAN</p>
  <span class="nivel">LVL 99</span>
</div>`,
    css: `.insignia {
  width: 260px;
  padding: 24px;
  background: #1e1b4b;
  text-align: center;
}
.rango { color: #38bdf8; font-weight: 800; margin: 0 0 8px; }
.nombre { color: #f8fafc; font-size: 22px; font-weight: 800; margin: 0 0 12px; }
.nivel {
  display: inline-block; padding: 6px 16px; border-radius: 999px;
  background: #facc15; color: #0f172a; font-weight: 800;
}`,
    js: ``,
    solution: {
      css: `.insignia {
  width: 260px;
  padding: 24px;
  border-radius: 24px;
  border: 3px solid #818cf8;
  background: linear-gradient(135deg, #1e1b4b, #312e81);
  text-align: center;
}
.rango { color: #38bdf8; font-weight: 800; margin: 0 0 8px; }
.nombre { color: #f8fafc; font-size: 22px; font-weight: 800; margin: 0 0 12px; }
.nivel {
  display: inline-block; padding: 6px 16px; border-radius: 999px;
  background: #facc15; color: #0f172a; font-weight: 800;
}`
    }
  }
]);
