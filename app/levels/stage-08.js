// Etapa 8 · Modelo de Caja (Box Model) (Mundo 2: CSS) — niveles 71-80
LAB.addLevels([
  {
    id: 71,
    stage: 8,
    title: 'Dimensiones exactas con width y height',
    vocab: { term: 'Width & Height', category: 'Box Model' },
    hook: 'Tu caja mide apenas lo que ocupa su texto. ¿Le damos un tamaño fijo en píxeles para que domine el espacio?',
    concept: [
      'Todo elemento en HTML es una caja rectangular. Por defecto, muchas cajas se ajustan al tamaño mínimo de su contenido.',
      'Con <code>width</code> fijas el ancho horizontal y con <code>height</code> fijas la altura vertical en píxeles (<code>px</code>).'
    ],
    analogy: 'Es como cortar un panel de vidrio a medida: tú decides exactamente cuántos píxeles mide de ancho y cuántos de alto.',
    observe: [
      'En la vista previa, .modulo está apretado alrededor de las palabras "MÓDULO A1".',
      'Fíjate cómo el contenedor crece al instante cuando escribes medidas explícitas.'
    ],
    mission: 'Agrega width: 240px; y height: 120px; dentro de .modulo.',
    steps: [
      'Ve a la pestaña CSS y haz clic dentro de .modulo { ... }.',
      'Agrega la línea width: 240px;.',
      'Agrega debajo la línea height: 120px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.modulo\\s*\\{[^}]*width\\s*:\\s*\\d+px',
        hint: 'Agrega width: 240px; dentro de .modulo'
      },
      {
        in: 'css',
        re: '\\.modulo\\s*\\{[^}]*height\\s*:\\s*\\d+px',
        hint: 'Agrega height: 120px; dentro de .modulo'
      }
    ],
    challenges: [
      'Pon el mismo valor en width y height (por ejemplo 160px) para formar un cuadrado exacto.',
      'Prueba width: 340px; y height: 56px; para convertir la caja en un banner alargado.'
    ],
    goldenRule: 'width controla el ancho (eje X) y height controla el alto (eje Y) de la caja.',
    libs: [],
    html: `<div class="modulo">MÓDULO A1</div>`,
    css: `.modulo {
  display: grid;
  place-items: center;
  border-radius: 14px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  letter-spacing: 1px;
}`,
    js: ``,
    solution: {
      css: `.modulo {
  width: 240px;
  height: 120px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  letter-spacing: 1px;
}`
    }
  },

  {
    id: 72,
    stage: 8,
    title: 'Aire interior con padding uniforme',
    vocab: { term: 'Inner Padding', category: 'Box Model' },
    hook: 'El texto está pegado contra el borde como si no pudiera respirar. ¿Le abrimos un colchón interior?',
    concept: [
      '<code>padding</code> es el espacio interior entre el borde de la caja y el contenido que vive dentro.',
      'Cuando pones un solo valor, como <code>padding: 24px;</code>, agregas exactamente el mismo aire arriba, abajo, a la izquierda y a la derecha.'
    ],
    analogy: 'El padding es el relleno de espuma dentro de una caja de envío: protege el contenido para que no choque contra las paredes.',
    observe: [
      'Mira cómo las letras de .aviso rozan el borde azul por los cuatro lados.',
      'Observa cómo cambia la sensación de orden en cuanto le das aire interior.'
    ],
    mission: 'Agrega padding: 24px; dentro de .aviso para darle espacio interior uniforme.',
    steps: [
      'Abre la pestaña CSS y entra en .aviso { ... }.',
      'Agrega la propiedad padding: 24px; antes de cerrar la llave.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.aviso\\s*\\{[^}]*padding\\s*:\\s*[1-9]\\d*px',
        hint: 'Agrega padding: 24px; dentro de .aviso'
      }
    ],
    challenges: [
      'Sube el valor a padding: 40px; para crear una tarjeta con mucho aire minimalista.',
      'Bájalo a padding: 4px; y comprueba lo incómodo que se vuelve leer sin espacio interior.'
    ],
    goldenRule: 'padding crea aire por DENTRO de la caja, separando el contenido de su borde.',
    libs: [],
    html: `<div class="aviso">Sistema en línea y funcionando al 100%.</div>`,
    css: `.aviso {
  width: 280px;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  background-color: #1e293b;
  color: #f8fafc;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.aviso {
  width: 280px;
  padding: 24px;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  background-color: #1e293b;
  color: #f8fafc;
  line-height: 1.5;
}`
    }
  },

  {
    id: 73,
    stage: 8,
    title: 'padding abreviado: vertical y horizontal',
    vocab: { term: 'Padding Shorthand', category: 'Box Model' },
    hook: 'Un botón necesita más aire a los lados que arriba y abajo. ¿Cómo lo escribimos en una sola línea?',
    concept: [
      'Cuando escribes <b>dos valores</b> en <code>padding: 12px 28px;</code>, el primero manda arriba/abajo (vertical) y el segundo a izquierda/derecha (horizontal).',
      'Este atajo evita escribir cuatro líneas separadas (<code>padding-top</code>, <code>padding-right</code>, etc.) y deja botones mucho más proporcionados.'
    ],
    analogy: 'Es como cortar un sándwich rectangular: poco borde arriba y abajo, pero buen espacio cómodo a los costados.',
    observe: [
      'El botón .pildora tiene padding: 6px; parejo, por eso se ve apretado en los extremos.',
      'Con dos valores distintos se estirará lateralmente con elegancia.'
    ],
    mission: 'Cambia el padding de .pildora a dos valores: 12px vertical y 28px horizontal (padding: 12px 28px;).',
    steps: [
      'En CSS busca la regla .pildora { ... }.',
      'Reemplaza padding: 6px; por padding: 12px 28px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.pildora\\s*\\{[^}]*padding\\s*:\\s*\\d+px\\s+\\d+px',
        hint: 'Usa dos valores en .pildora, por ejemplo padding: 12px 28px;'
      }
    ],
    challenges: [
      'Prueba cuatro valores en sentido horario (arriba, derecha, abajo, izquierda): padding: 10px 32px 14px 32px;.',
      'Prueba invertirlos: padding: 28px 12px; y observa por qué casi nunca se usa en botones.'
    ],
    goldenRule: 'padding: V H; asigna aire vertical primero y horizontal después en una sola línea.',
    libs: [],
    html: `<button class="pildora">Activar Escudo</button>`,
    css: `.pildora {
  padding: 6px;
  border: none;
  border-radius: 999px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `.pildora {
  padding: 12px 28px;
  border: none;
  border-radius: 999px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`
    }
  },

  {
    id: 74,
    stage: 8,
    title: 'Separar cajas vecinas con margin',
    vocab: { term: 'Outer Margin', category: 'Box Model' },
    hook: 'Estos tres elementos están pegados bloque contra bloque. ¿Les damos espacio personal por fuera?',
    concept: [
      'Si <code>padding</code> empuja hacia adentro, <code>margin</code> empuja hacia afuera para separar una caja de sus vecinas.',
      'Puedes usar <code>margin-bottom: 16px;</code> para separar hacia abajo, o <code>margin: 16px 0;</code> para dar espacio arriba y abajo.'
    ],
    analogy: 'El margin es la distancia de seguridad entre coches estacionados: no cambia el tamaño del coche, solo evita que choquen entre sí.',
    observe: [
      'Las tres tarjetas .item se tocan borde con borde formando un bloque pegado.',
      'El espacio exterior es transparente: deja ver el fondo oscuro detrás.'
    ],
    mission: 'Agrega margin-bottom: 16px; (o margin: 16px 0;) dentro de .item para separar los elementos.',
    steps: [
      'Ve a la pestaña CSS y entra en .item { ... }.',
      'Agrega la línea margin-bottom: 16px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.item\\s*\\{[^}]*margin(?:-bottom|-top)?\\s*:\\s*[1-9]\\d*px',
        hint: 'Agrega margin-bottom: 16px; dentro de .item'
      }
    ],
    challenges: [
      'Prueba usar margin: 16px 24px; y observa cómo también se encogen respecto a los lados.',
      'Usa .item:last-child { margin-bottom: 0; } para quitar el margen sobrante del último elemento.'
    ],
    goldenRule: 'padding separa por dentro; margin separa por fuera entre cajas vecinas.',
    libs: [],
    html: `<div class="lista">
  <div class="item">Elemento 1 · Sensor térmico</div>
  <div class="item">Elemento 2 · Escudo orbital</div>
  <div class="item">Elemento 3 · Propulsor iónico</div>
</div>`,
    css: `.lista {
  width: 300px;
}

.item {
  padding: 14px 18px;
  border: 1px solid #334155;
  border-radius: 10px;
  background-color: #1e293b;
  color: #e2e8f0;
  font-weight: 600;
}`,
    js: ``,
    solution: {
      css: `.lista {
  width: 300px;
}

.item {
  padding: 14px 18px;
  margin-bottom: 16px;
  border: 1px solid #334155;
  border-radius: 10px;
  background-color: #1e293b;
  color: #e2e8f0;
  font-weight: 600;
}`
    }
  },

  {
    id: 75,
    stage: 8,
    title: 'Centrado clásico con margin: 0 auto',
    vocab: { term: 'Auto Centering', category: 'Box Model' },
    hook: 'El bloque mide 220px dentro de una caja más ancha, pero está pegado a la izquierda. ¿Cómo lo centras sin Flexbox?',
    concept: [
      'Cuando una caja de bloque tiene un <code>width</code> definido menor que su contenedor, sobra espacio libre a la derecha.',
      'Al escribir <code>margin: 0 auto;</code>, le dices al navegador: <code>0</code> arriba y abajo, y reparte automáticamente el espacio sobrante por igual a izquierda y derecha.'
    ],
    analogy: 'Es como colgar un cuadro de 50 cm en una pared de 1 metro calculando que quede exactamente el mismo margen vacío a ambos lados.',
    observe: [
      'Mira la caja punteada .contenedor: dentro vive .bloque con width: 220px; pegado a la izquierda.',
      'Sin width definido, margin: 0 auto no tendría espacio sobrante que repartir.'
    ],
    mission: 'Agrega margin: 0 auto; dentro de .bloque para centrarlo horizontalmente.',
    steps: [
      'Abre la pestaña CSS y ubica .bloque { ... }.',
      'Agrega la línea margin: 0 auto; dentro de .bloque.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.bloque\\s*\\{[^}]*margin\\s*:\\s*0(?:px)?\\s+auto\\b',
        hint: 'Agrega margin: 0 auto; dentro de .bloque'
      }
    ],
    challenges: [
      'Cambia margin: 0 auto; por margin: 24px auto; para centrar y además dar aire arriba y abajo.',
      'Prueba quitar width: 220px; temporalmente para comprobar que sin ancho fijo no se centra.'
    ],
    goldenRule: 'Un bloque con width fijo se centra horizontalmente en una línea con margin: 0 auto;.',
    libs: [],
    html: `<div class="contenedor">
  <div class="bloque">Centrado clásico</div>
</div>`,
    css: `.contenedor {
  width: 420px;
  padding: 24px;
  border: 2px dashed #475569;
  border-radius: 16px;
}

.bloque {
  width: 220px;
  padding: 16px;
  border-radius: 12px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  text-align: center;
}`,
    js: ``,
    solution: {
      css: `.contenedor {
  width: 420px;
  padding: 24px;
  border: 2px dashed #475569;
  border-radius: 16px;
}

.bloque {
  width: 220px;
  padding: 16px;
  margin: 0 auto;
  border-radius: 12px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 800;
  text-align: center;
}`
    }
  },

  {
    id: 76,
    stage: 8,
    title: 'Estilos de borde con border y border-left',
    vocab: { term: 'Border Stroke', category: 'Box Model' },
    hook: 'Tus tres cajas no tienen marco. ¿Probamos línea sólida, zona punteada y barra lateral de acento?',
    concept: [
      '<code>border</code> lleva tres datos en orden: grosor, estilo y color (ejemplo: <code>2px solid #22d3ee</code>).',
      'Además de <code>solid</code> (continuo), existen estilos como <code>dashed</code> (guiones), y puedes pintar un solo lado con <code>border-left</code>.'
    ],
    analogy: 'Un borde puede ser un marco completo de cuadro, la línea punteada de un cupón recortable o una franja señalizadora en un solo costado.',
    observe: [
      'Las tres cajas tienen fondo y padding, pero todavía no muestran bordes.',
      'Verás en vivo cómo un mismo Box Model cambia de propósito según el estilo de su borde.'
    ],
    mission: 'Agrega border: 2px solid #22d3ee; a .caja-solida, border: 2px dashed #a855f7; a .caja-punteada y border-left: 5px solid #facc15; a .nota-acento.',
    steps: [
      'En .caja-solida agrega border: 2px solid #22d3ee;.',
      'En .caja-punteada agrega border: 2px dashed #a855f7;.',
      'En .nota-acento agrega border-left: 5px solid #facc15;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.caja-solida\\s*\\{[^}]*border\\s*:\\s*\\d+px\\s+solid\\s+[^;\\s}]+',
        hint: 'Agrega border: 2px solid #22d3ee; en .caja-solida'
      },
      {
        in: 'css',
        re: '\\.caja-punteada\\s*\\{[^}]*border\\s*:\\s*\\d+px\\s+dashed\\s+[^;\\s}]+',
        hint: 'Agrega border: 2px dashed #a855f7; en .caja-punteada'
      },
      {
        in: 'css',
        re: '\\.nota-acento\\s*\\{[^}]*border-left\\s*:\\s*\\d+px\\s+solid\\s+[^;\\s}]+',
        hint: 'Agrega border-left: 5px solid #facc15; en .nota-acento'
      }
    ],
    challenges: [
      'Prueba cambiar dashed por dotted en .caja-punteada para ver puntos redondos en lugar de guiones.',
      'Cambia border-left en .nota-acento a 8px solid #34d399 y crea un aviso de éxito.'
    ],
    goldenRule: 'border: grosor estilo color; dibuja marcos completos, o usa border-left para acentos laterales.',
    libs: [],
    html: `<div class="muro">
  <div class="pieza caja-solida">Borde sólido 2px</div>
  <div class="pieza caja-punteada">Zona punteada dashed</div>
  <div class="pieza nota-acento">Aviso con barra lateral</div>
</div>`,
    css: `.muro {
  width: 300px;
  display: grid;
  gap: 14px;
}

.pieza {
  padding: 16px 20px;
  background-color: #1e293b;
  color: #f8fafc;
  font-weight: 700;
}

.caja-solida {
  border-radius: 10px;
}

.caja-punteada {
  border-radius: 10px;
}

.nota-acento {
  border-radius: 6px;
}`,
    js: ``,
    solution: {
      css: `.muro {
  width: 300px;
  display: grid;
  gap: 14px;
}

.pieza {
  padding: 16px 20px;
  background-color: #1e293b;
  color: #f8fafc;
  font-weight: 700;
}

.caja-solida {
  border-radius: 10px;
  border: 2px solid #22d3ee;
}

.caja-punteada {
  border-radius: 10px;
  border: 2px dashed #a855f7;
}

.nota-acento {
  border-radius: 6px;
  border-left: 5px solid #facc15;
}`
    }
  },

  {
    id: 77,
    stage: 8,
    title: 'Esquinas, píldoras y círculos con border-radius',
    vocab: { term: 'Border Radius', category: 'Estética UI' },
    hook: 'Todas las cajas nacen con esquinas de 90 grados. ¿Las transformamos en tarjeta suave, píldora y círculo perfecto?',
    concept: [
      '<code>border-radius</code> redondea las cuatro esquinas de una caja.',
      'Con <code>16px</code> logras tarjetas modernas; con <code>999px</code> creas píldoras redondeadas; y con <code>50%</code> sobre un cuadrado exacto obtienes un círculo perfecto.'
    ],
    analogy: 'Es como pasar una lija por las esquinas de una madera: un poco suaviza la punta, mucho la vuelve cápsula, y al 50% en un cuadrado hace una moneda.',
    observe: [
      'Las tres figuras tienen esquinas filosas ahora mismo.',
      'Fíjate en .circulo: ya tiene width: 90px; y height: 90px; iguales para que 50% forme un círculo real.'
    ],
    mission: 'Redondea .tarjeta con 16px, .pildora con 999px y .circulo con 50% usando border-radius.',
    steps: [
      'En .tarjeta agrega border-radius: 16px;.',
      'En .pildora agrega border-radius: 999px;.',
      'En .circulo agrega border-radius: 50%;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta\\s*\\{[^}]*border-radius\\s*:\\s*16px',
        hint: 'Agrega border-radius: 16px; dentro de .tarjeta'
      },
      {
        in: 'css',
        re: '\\.pildora\\s*\\{[^}]*border-radius\\s*:\\s*999px',
        hint: 'Agrega border-radius: 999px; dentro de .pildora'
      },
      {
        in: 'css',
        re: '\\.circulo\\s*\\{[^}]*border-radius\\s*:\\s*50%',
        hint: 'Agrega border-radius: 50%; dentro de .circulo'
      }
    ],
    challenges: [
      'Cambia .tarjeta a border-radius: 28px 4px 28px 4px; para redondear solo dos esquinas opuestas.',
      'Prueba cambiar el height de .circulo a 50px dejando 50% para ver cómo nace un óvalo.'
    ],
    goldenRule: '16px = tarjeta amigable, 999px = píldora infinita, 50% en un cuadrado = círculo perfecto.',
    libs: [],
    html: `<div class="galeria">
  <div class="tarjeta">Tarjeta 16px</div>
  <div class="pildora">Píldora 999px</div>
  <div class="circulo">50%</div>
</div>`,
    css: `.galeria {
  display: grid;
  justify-items: center;
  gap: 16px;
}

.tarjeta {
  width: 240px;
  padding: 18px;
  background-color: #1e293b;
  border: 2px solid #38bdf8;
  color: #f8fafc;
  font-weight: 700;
  text-align: center;
}

.pildora {
  padding: 10px 26px;
  background-color: #a855f7;
  color: #f8fafc;
  font-weight: 800;
}

.circulo {
  width: 90px;
  height: 90px;
  display: grid;
  place-items: center;
  background-color: #22d3ee;
  color: #0f172a;
  font-weight: 900;
}`,
    js: ``,
    solution: {
      css: `.galeria {
  display: grid;
  justify-items: center;
  gap: 16px;
}

.tarjeta {
  width: 240px;
  padding: 18px;
  border-radius: 16px;
  background-color: #1e293b;
  border: 2px solid #38bdf8;
  color: #f8fafc;
  font-weight: 700;
  text-align: center;
}

.pildora {
  padding: 10px 26px;
  border-radius: 999px;
  background-color: #a855f7;
  color: #f8fafc;
  font-weight: 800;
}

.circulo {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background-color: #22d3ee;
  color: #0f172a;
  font-weight: 900;
}`
    }
  },

  {
    id: 78,
    stage: 8,
    title: 'Medidas fieles con box-sizing: border-box',
    vocab: { term: 'Border-Box Sizing', category: 'Box Model' },
    hook: 'Ambas cajas dicen medir 240px, pero la de abajo sobresale como si estuviera rota. ¿Quién la infló?',
    concept: [
      'Con el modo clásico <code>content-box</code>, el <code>padding</code> y el <code>border</code> se <b>suman por fuera</b> del <code>width</code>, agrandando tu caja sin avisar.',
      'Con <code>box-sizing: border-box</code>, el padding y el borde crecen hacia adentro: si pides <code>240px</code>, medirá exactamente <code>240px</code> totales.'
    ],
    analogy: 'content-box es una maleta a la que le sumas el grosor de las ruedas por fuera; border-box es medir la maleta entera de borde a borde para que quepa en el estante.',
    observe: [
      'La barra superior .regla mide exactamente 240px.',
      'La caja .caja-exacta también dice width: 240px;, pero mide 300px reales porque tiene content-box + 24px de padding + 6px de borde por cada lado.'
    ],
    mission: 'Cambia box-sizing: content-box; por box-sizing: border-box; en .caja-exacta para alinearla exactamente a 240px.',
    steps: [
      'Ve a la pestaña CSS y busca .caja-exacta { ... }.',
      'Reemplaza box-sizing: content-box; por box-sizing: border-box;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.caja-exacta\\s*\\{[^}]*box-sizing\\s*:\\s*content-box',
        not: true,
        hint: 'Quita content-box de .caja-exacta'
      },
      {
        in: 'css',
        re: '\\.caja-exacta\\s*\\{[^}]*box-sizing\\s*:\\s*border-box',
        hint: 'Escribe box-sizing: border-box; dentro de .caja-exacta'
      }
    ],
    challenges: [
      'Aumenta el padding de .caja-exacta a 36px y observa cómo sigue midiendo exactamente 240px de ancho.',
      'Aumenta el border a 14px solid #f472b6 y comprueba que jamás se desborda de la regla.'
    ],
    goldenRule: 'box-sizing: border-box hace que padding y border vivan DENTRO del width declarado.',
    libs: [],
    html: `<div class="medidor">
  <div class="regla">Regla exacta: 240px</div>
  <div class="caja-exacta">width: 240px + padding + border</div>
</div>`,
    css: `.medidor {
  width: 320px;
  display: grid;
  gap: 14px;
}

.regla {
  box-sizing: border-box;
  width: 240px;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 13px;
  font-weight: 800;
}

.caja-exacta {
  box-sizing: content-box;
  width: 240px;
  padding: 24px;
  border: 6px solid #f472b6;
  border-radius: 12px;
  background-color: #1e293b;
  color: #f8fafc;
  font-size: 13px;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      css: `.medidor {
  width: 320px;
  display: grid;
  gap: 14px;
}

.regla {
  box-sizing: border-box;
  width: 240px;
  padding: 10px 12px;
  border-radius: 8px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 13px;
  font-weight: 800;
}

.caja-exacta {
  box-sizing: border-box;
  width: 240px;
  padding: 24px;
  border: 6px solid #f472b6;
  border-radius: 12px;
  background-color: #1e293b;
  color: #f8fafc;
  font-size: 13px;
  font-weight: 700;
}`
    }
  },

  {
    id: 79,
    stage: 8,
    title: 'Anillo externo sin empujar nada: outline',
    vocab: { term: 'Focus Outline', category: 'Accesibilidad A11y' },
    hook: 'Si agregas un borde grueso al seleccionar un botón, los vecinos saltan de lugar. ¿Cómo dibujamos un anillo de foco sin mover 1 píxel?',
    concept: [
      'A diferencia de <code>border</code>, la propiedad <code>outline</code> dibuja un contorno por fuera de la caja <b>sin ocupar espacio en el layout</b>.',
      'Con <code>outline-offset</code> separas ese anillo unos píxeles hacia afuera: es la técnica ideal para estados de foco (<code>:focus-visible</code>) accesibles por teclado.'
    ],
    analogy: 'border engorda el cuerpo del botón y empuja a sus vecinos; outline es un halo de luz flotando alrededor sin tocar a nadie.',
    observe: [
      'Tienes dos botones lado a lado: .btn-activo representa el botón seleccionado por teclado.',
      'Fíjate en el botón vecino: cuando añadas outline y outline-offset, el vecino no se moverá ni un milímetro.'
    ],
    mission: 'Agrega outline: 3px solid #facc15; y outline-offset: 4px; dentro de .btn-activo.',
    steps: [
      'En la pestaña CSS busca la regla .btn-activo { ... }.',
      'Agrega la línea outline: 3px solid #facc15;.',
      'Agrega debajo la línea outline-offset: 4px;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.btn-activo\\s*\\{[^}]*outline\\s*:\\s*\\d+px\\s+solid\\s+[^;\\s}]+',
        hint: 'Agrega outline: 3px solid #facc15; dentro de .btn-activo'
      },
      {
        in: 'css',
        re: '\\.btn-activo\\s*\\{[^}]*outline-offset\\s*:\\s*\\d+px',
        hint: 'Agrega outline-offset: 4px; dentro de .btn-activo'
      }
    ],
    challenges: [
      'Prueba poner outline-offset: -5px; (negativo) para meter el anillo luminoso por dentro del botón.',
      'Cambia el color del outline a #38bdf8 y úsalo en una regla .btn:focus-visible en tus propios proyectos.'
    ],
    goldenRule: 'outline + outline-offset muestran dónde está el foco sin empujar ningún elemento vecino.',
    libs: [],
    html: `<div class="barra-botones">
  <button class="btn btn-activo">Botón Enfoque</button>
  <button class="btn">Botón Vecino</button>
</div>`,
    css: `.barra-botones {
  display: flex;
  gap: 16px;
}

.btn {
  padding: 12px 20px;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  background-color: #0f172a;
  color: #f8fafc;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.btn-activo {
  background-color: #1e293b;
}`,
    js: ``,
    solution: {
      css: `.barra-botones {
  display: flex;
  gap: 16px;
}

.btn {
  padding: 12px 20px;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  background-color: #0f172a;
  color: #f8fafc;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.btn-activo {
  background-color: #1e293b;
  outline: 3px solid #facc15;
  outline-offset: 4px;
}`
    }
  },

  {
    id: 80,
    stage: 8,
    title: 'JEFE: Tarjeta Box Model con Medidas Exactas',
    vocab: { term: 'UI Card Component', category: 'Componentes UI' },
    hook: '¡Jefe de la Etapa 8! Toma esta estructura sin forma y construye un componente tarjeta exacto al píxel.',
    concept: [
      'Todo componente UI profesional domina las cuatro capas del Box Model: contenido con <code>width</code>, aire con <code>padding</code>, marco con <code>border</code> + <code>border-radius</code> y separación con <code>margin</code>.',
      'Si además sumas <code>box-sizing: border-box</code> y una sombra <code>box-shadow</code>, la tarjeta se mantendrá fiel a su ancho y despegará del fondo.'
    ],
    analogy: 'Es ensamblar una vitrina de museo: medidas exactas (border-box + width), espacio interior cómodo (padding), cristal enmarcado (border + radius) y pedestal centrado (margin + box-shadow).',
    observe: [
      '.card-pro empieza con box-sizing: content-box;, pegada a la izquierda y sin padding, borde ni sombra.',
      'Cuando completes las propiedades dentro de .card-pro, quedará centrada dentro de .escena con medidas exactas.'
    ],
    mission: 'En .card-pro aplica box-sizing: border-box;, width: 320px;, padding: 24px;, margin: 0 auto;, border: 2px solid #38bdf8;, border-radius: 20px; y box-shadow.',
    steps: [
      'Cambia box-sizing: content-box; por box-sizing: border-box; y agrega width: 320px;.',
      'Agrega padding: 24px; y margin: 0 auto; para darle aire interior y centrarla.',
      'Agrega border: 2px solid #38bdf8;, border-radius: 20px; y box-shadow: 0 20px 45px rgba(56, 189, 248, 0.22);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.card-pro\\s*\\{[^}]*box-sizing\\s*:\\s*border-box[^}]*width\\s*:\\s*320px',
        hint: 'En .card-pro usa box-sizing: border-box; y width: 320px;'
      },
      {
        in: 'css',
        re: '\\.card-pro\\s*\\{[^}]*padding\\s*:\\s*24px[^}]*margin\\s*:\\s*0(?:px)?\\s+auto',
        hint: 'Agrega padding: 24px; y margin: 0 auto; en .card-pro'
      },
      {
        in: 'css',
        re: '\\.card-pro\\s*\\{[^}]*border\\s*:\\s*2px\\s+solid\\s+#38bdf8[^}]*border-radius\\s*:\\s*20px',
        hint: 'Agrega border: 2px solid #38bdf8; y border-radius: 20px; en .card-pro'
      },
      {
        in: 'css',
        re: '\\.card-pro\\s*\\{[^}]*box-shadow\\s*:\\s*[^;\\s}]+',
        hint: 'Agrega una sombra box-shadow a .card-pro'
      }
    ],
    challenges: [
      'Agrega outline: 2px solid rgba(56, 189, 248, 0.4); y outline-offset: 6px; para crear un doble marco flotante.',
      'Prueba subir padding a 32px y comprueba que gracias a border-box el ancho total sigue siendo 320px exactos.'
    ],
    goldenRule: 'border-box + width + padding + margin + border + border-radius + box-shadow = componente UI preciso.',
    libs: [],
    html: `<div class="escena">
  <article class="card-pro">
    <span class="tag">BOX MODEL</span>
    <h2>Componente Maestro</h2>
    <p>Medidas exactas, aire interior, borde sutil y sombra profunda.</p>
    <button class="accion">Confirmar diseño</button>
  </article>
</div>`,
    css: `.escena {
  width: 420px;
  padding: 20px;
  border: 1px dashed #334155;
  border-radius: 24px;
}

.card-pro {
  box-sizing: content-box;
  background-color: #1e293b;
}

.tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(56, 189, 248, 0.18);
  color: #38bdf8;
  font-size: 11px;
  font-weight: 800;
}

.card-pro h2 {
  margin: 12px 0 8px 0;
  color: #f8fafc;
  font-size: 22px;
}

.card-pro p {
  margin: 0 0 18px 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

.accion {
  width: 100%;
  padding: 12px 18px;
  border: none;
  border-radius: 12px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `.escena {
  width: 420px;
  padding: 20px;
  border: 1px dashed #334155;
  border-radius: 24px;
}

.card-pro {
  box-sizing: border-box;
  width: 320px;
  padding: 24px;
  margin: 0 auto;
  border: 2px solid #38bdf8;
  border-radius: 20px;
  background-color: #1e293b;
  box-shadow: 0 20px 45px rgba(56, 189, 248, 0.22);
}

.tag {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(56, 189, 248, 0.18);
  color: #38bdf8;
  font-size: 11px;
  font-weight: 800;
}

.card-pro h2 {
  margin: 12px 0 8px 0;
  color: #f8fafc;
  font-size: 22px;
}

.card-pro p {
  margin: 0 0 18px 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

.accion {
  width: 100%;
  padding: 12px 18px;
  border: none;
  border-radius: 12px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}`
    }
  }
]);
