// Etapa 7 · Color, Contraste y Fondos (Mundo 2: CSS) — niveles 61-70
LAB.addLevels([
  {
    id: 61,
    stage: 7,
    title: 'Colores por nombre y código HEX',
    vocab: { term: 'Color HEX', category: 'Color CSS' },
    hook: 'Tu tarjeta usa colores grises aburridos. ¿Le inyectamos luz eléctrica usando códigos hexadecimales?',
    concept: [
      'En CSS puedes elegir colores con palabras en inglés (como <code>tomato</code> o <code>cyan</code>), pero los diseños reales usan <b>códigos HEX</b> como <code>#38bdf8</code>.',
      'Un código HEX empieza con <code>#</code> seguido de 6 caracteres que mezclan cuánta luz roja, verde y azul tiene el color.'
    ],
    analogy: 'Escribir un nombre de color es pedir "pintura azul"; usar HEX es llevar la fórmula exacta de la tienda para que salga idéntica en cualquier pantalla.',
    observe: [
      'Mira la tarjeta en la vista previa: el título y el párrafo se ven apagados porque usan colores grises.',
      'La propiedad <code>color</code> solo cambia el color del texto, nunca el fondo.'
    ],
    mission: 'Cambia el color de h2 a #38bdf8 y el de .nota a #f8fafc usando códigos HEX.',
    steps: [
      'Ve a la pestaña CSS y busca la regla h2 { ... }.',
      'Reemplaza color: gray; por color: #38bdf8;.',
      'En .nota { ... }, reemplaza color: dimgray; por color: #f8fafc;.'
    ],
    checks: [
      {
        in: 'css',
        re: 'h2\\s*\\{[^}]*color\\s*:\\s*#38bdf8\\b',
        hint: 'En h2 cambia color: gray; por color: #38bdf8;'
      },
      {
        in: 'css',
        re: '\\.nota\\s*\\{[^}]*color\\s*:\\s*#f8fafc\\b',
        hint: 'En .nota cambia color: dimgray; por color: #f8fafc;'
      }
    ],
    challenges: [
      'Prueba otros HEX vibrantes en h2 como #f472b6 (rosa neón) o #facc15 (amarillo solar).',
      'Escribe color: coral; para comprobar cómo funcionan los nombres de color en CSS.'
    ],
    goldenRule: 'color pinta el texto y los códigos HEX (#rrggbb) te dan millones de tonos exactos.',
    libs: [],
    html: `<article class="ficha">
  <h2>Sistema de Color</h2>
  <p class="nota">Los códigos hexadecimales mantienen la misma tinta en todo tu sitio.</p>
</article>`,
    css: `.ficha {
  width: 300px;
  padding: 24px;
  border-radius: 16px;
  background-color: #1e293b;
  border: 1px solid #334155;
}

h2 {
  margin: 0 0 10px 0;
  font-size: 22px;
  color: gray;
}

.nota {
  margin: 0;
  line-height: 1.5;
  color: dimgray;
}`,
    js: ``,
    solution: {
      css: `.ficha {
  width: 300px;
  padding: 24px;
  border-radius: 16px;
  background-color: #1e293b;
  border: 1px solid #334155;
}

h2 {
  margin: 0 0 10px 0;
  font-size: 22px;
  color: #38bdf8;
}

.nota {
  margin: 0;
  line-height: 1.5;
  color: #f8fafc;
}`
    }
  },

  {
    id: 62,
    stage: 7,
    title: 'Pintar superficies con background-color',
    vocab: { term: 'Surface Color', category: 'Color CSS' },
    hook: 'La tarjeta y su botón flotan transparentes sobre el vacío. ¿Les damos cuerpo pintando sus superficies?',
    concept: [
      'Mientras <code>color</code> pinta las letras, <code>background-color</code> pinta toda la superficie detrás del elemento.',
      'En interfaces modernas se usa un tono oscuro suave para la tarjeta (superficie) y un color vibrante para el botón principal.'
    ],
    analogy: 'Si color es la tinta del bolígrafo, background-color es el color de la cartulina sobre la que escribes.',
    observe: [
      'Ahora mismo .tarjeta y .btn solo muestran sus bordes porque su fondo es transparente.',
      'Fíjate en la línea del botón: cuando lo pintes, separará claramente la acción del fondo.'
    ],
    mission: 'Agrega background-color: #1e293b; a .tarjeta y background-color: #6366f1; a .btn.',
    steps: [
      'En CSS, abre una línea dentro de .tarjeta { ... } y escribe background-color: #1e293b;.',
      'En .btn { ... }, agrega background-color: #6366f1;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta\\s*\\{[^}]*background-color\\s*:\\s*#1e293b\\b',
        hint: 'Agrega background-color: #1e293b; dentro de .tarjeta'
      },
      {
        in: 'css',
        re: '\\.btn\\s*\\{[^}]*background-color\\s*:\\s*#6366f1\\b',
        hint: 'Agrega background-color: #6366f1; dentro de .btn'
      }
    ],
    challenges: [
      'Cambia el color del botón a #0ea5e9 o #ec4899 y mira cuál llama más la atención.',
      'Prueba darle a .tarjeta el color #0f172a para crear una tarjeta más nocturna.'
    ],
    goldenRule: 'background-color construye las capas visuales que separan tarjetas y botones del fondo.',
    libs: [],
    html: `<div class="tarjeta">
  <h3>Pase Estelar</h3>
  <p>Acceso completo a todos los laboratorios visuales.</p>
  <button class="btn">Activar Pase</button>
</div>`,
    css: `.tarjeta {
  width: 290px;
  padding: 24px;
  border: 1px solid #334155;
  border-radius: 16px;
}

.tarjeta h3 {
  margin: 0 0 8px 0;
  color: #f8fafc;
}

.tarjeta p {
  margin: 0 0 18px 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

.btn {
  padding: 10px 18px;
  border: 1px solid #818cf8;
  border-radius: 10px;
  color: #f8fafc;
  font-weight: 700;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `.tarjeta {
  width: 290px;
  padding: 24px;
  border: 1px solid #334155;
  border-radius: 16px;
  background-color: #1e293b;
}

.tarjeta h3 {
  margin: 0 0 8px 0;
  color: #f8fafc;
}

.tarjeta p {
  margin: 0 0 18px 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

.btn {
  padding: 10px 18px;
  border: 1px solid #818cf8;
  border-radius: 10px;
  background-color: #6366f1;
  color: #f8fafc;
  font-weight: 700;
  cursor: pointer;
}`
    }
  },

  {
    id: 63,
    stage: 7,
    title: 'Transparencia con rgb() y rgba()',
    vocab: { term: 'RGBA Alpha', category: 'Color CSS' },
    hook: 'Hay una esfera brillante detrás del panel, pero el fondo sólido la tapa por completo. ¿La volvemos de cristal?',
    concept: [
      '<code>rgb(rojo, verde, azul)</code> mezcla luz usando números del <code>0</code> al <code>255</code>.',
      'Si agregas una <b>a</b> de <i>alpha</i> —<code>rgba(r, g, b, opacidad)</code>— el cuarto número va de <code>0</code> (invisible) a <code>1</code> (sólido) y deja pasar la luz de atrás.'
    ],
    analogy: 'rgba() es como ponerle un vidrio polarizado a una ventana: sigues viendo la forma de afuera, pero suavizada.',
    observe: [
      'En la vista previa hay un círculo neón detrás de .panel, pero no puedes verlo porque .panel es sólido.',
      'También fíjate en .badge: ahora mismo parece una etiqueta pesada en lugar de una insignia ligera.'
    ],
    mission: 'Cambia el fondo de .panel y .badge para usar rgba() con transparencia (alpha menor a 1).',
    steps: [
      'En .panel, cambia background-color: #1e293b; por background-color: rgba(30, 41, 59, 0.72);.',
      'En .badge, cambia background-color: #0284c7; por background-color: rgba(56, 189, 248, 0.2);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.panel\\s*\\{[^}]*background(?:-color)?\\s*:\\s*rgba\\s*\\([^)]+,\\s*0?\\.\\d+\\s*\\)',
        hint: 'Usa rgba(30, 41, 59, 0.72) en el fondo de .panel'
      },
      {
        in: 'css',
        re: '\\.badge\\s*\\{[^}]*background(?:-color)?\\s*:\\s*rgba\\s*\\([^)]+,\\s*0?\\.\\d+\\s*\\)',
        hint: 'Usa rgba(56, 189, 248, 0.2) en el fondo de .badge'
      }
    ],
    challenges: [
      'Baja el alpha de .panel a 0.35 para ver brillar con fuerza el orbe detrás.',
      'Agrega backdrop-filter: blur(12px); a .panel para conseguir un efecto vidrio esmerilado.'
    ],
    goldenRule: 'En rgba(r, g, b, a), el cuarto número controla qué tan translúcida es la pintura del fondo.',
    libs: [],
    html: `<div class="escena">
  <div class="orbe"></div>
  <div class="panel">
    <span class="badge">EN VIVO</span>
    <h3>Capa Translúcida</h3>
    <p>Cuando el fondo respira transparencia, las capas detrás cobran vida.</p>
  </div>
</div>`,
    css: `.escena {
  position: relative;
  width: 320px;
  padding: 20px;
}

.orbe {
  position: absolute;
  top: -10px;
  right: 10px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: #ec4899;
}

.panel {
  position: relative;
  padding: 22px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background-color: #1e293b;
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: #0284c7;
  color: #38bdf8;
  font-size: 12px;
  font-weight: 800;
}

.panel h3 {
  margin: 12px 0 8px 0;
  color: #f8fafc;
}

.panel p {
  margin: 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.escena {
  position: relative;
  width: 320px;
  padding: 20px;
}

.orbe {
  position: absolute;
  top: -10px;
  right: 10px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: #ec4899;
}

.panel {
  position: relative;
  padding: 22px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background-color: rgba(30, 41, 59, 0.72);
}

.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
  font-size: 12px;
  font-weight: 800;
}

.panel h3 {
  margin: 12px 0 8px 0;
  color: #f8fafc;
}

.panel p {
  margin: 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}`
    }
  },

  {
    id: 64,
    stage: 7,
    title: 'Escalas limpias con hsl()',
    vocab: { term: 'HSL Color Model', category: 'Color CSS' },
    hook: 'Adivinar tonos claros y oscuros con códigos HEX es un dolor de cabeza. ¿Y si controlas el color con tres perillas humanas?',
    concept: [
      '<code>hsl(tono, saturación%, luminosidad%)</code> es el formato más amigable para diseñar paletas.',
      'El <b>tono</b> va de <code>0</code> a <code>360</code> grados en la rueda de color; dejando el mismo tono y cambiando la <b>luminosidad</b> creas versiones clara, base y oscura al instante.'
    ],
    analogy: 'Es como tener un foco inteligente con tres diales: color (0-360), intensidad (0%-100%) y brillo de luz (0%-100%).',
    observe: [
      'Tienes tres franjas grises llamadas Claro, Base y Oscuro.',
      'Usando el mismo tono 200 (azul cielo), solo ajustaremos el tercer valor (%) para construir una familia coherente.'
    ],
    mission: 'Pinta .tono-claro, .tono-base y .tono-oscuro usando hsl() con el mismo tono 200 y distinta luminosidad.',
    steps: [
      'En .tono-claro cambia background-color por hsl(200, 90%, 75%);.',
      'En .tono-base cambia background-color por hsl(200, 90%, 50%);.',
      'En .tono-oscuro cambia background-color por hsl(200, 85%, 24%);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tono-claro\\s*\\{[^}]*background(?:-color)?\\s*:\\s*hsl\\s*\\(',
        hint: 'Usa hsl(...) en el fondo de .tono-claro'
      },
      {
        in: 'css',
        re: '\\.tono-base\\s*\\{[^}]*background(?:-color)?\\s*:\\s*hsl\\s*\\(',
        hint: 'Usa hsl(...) en el fondo de .tono-base'
      },
      {
        in: 'css',
        re: '\\.tono-oscuro\\s*\\{[^}]*background(?:-color)?\\s*:\\s*hsl\\s*\\(',
        hint: 'Usa hsl(...) en el fondo de .tono-oscuro'
      }
    ],
    challenges: [
      'Cambia el primer número (200) por 280 en las tres clases para transformar toda la paleta a violeta.',
      'Prueba bajar la saturación al 20% para ver cómo los colores se vuelven tonos apagados tipo pizarra.'
    ],
    goldenRule: 'hsl(tono, saturación%, luminosidad%) te permite sacar variantes claras y oscuras sin adivinar.',
    libs: [],
    html: `<div class="paleta">
  <div class="muestra tono-claro">Claro 75%</div>
  <div class="muestra tono-base">Base 50%</div>
  <div class="muestra tono-oscuro">Oscuro 24%</div>
</div>`,
    css: `.paleta {
  width: 280px;
  display: grid;
  gap: 12px;
}

.muestra {
  padding: 16px 20px;
  border-radius: 12px;
  font-weight: 800;
  text-align: center;
}

.tono-claro {
  background-color: #475569;
  color: #0f172a;
}

.tono-base {
  background-color: #334155;
  color: #0f172a;
}

.tono-oscuro {
  background-color: #1e293b;
  color: #f8fafc;
}`,
    js: ``,
    solution: {
      css: `.paleta {
  width: 280px;
  display: grid;
  gap: 12px;
}

.muestra {
  padding: 16px 20px;
  border-radius: 12px;
  font-weight: 800;
  text-align: center;
}

.tono-claro {
  background-color: hsl(200, 90%, 75%);
  color: #0f172a;
}

.tono-base {
  background-color: hsl(200, 90%, 50%);
  color: #0f172a;
}

.tono-oscuro {
  background-color: hsl(200, 85%, 24%);
  color: #f8fafc;
}`
    }
  },

  {
    id: 65,
    stage: 7,
    title: 'Contraste legible entre fondo y texto',
    vocab: { term: 'Color Contrast', category: 'Accesibilidad A11y' },
    hook: 'Estos dos avisos tienen un mensaje importante, pero nadie puede leerlos sin forzar la vista. ¡Rescata su legibilidad!',
    concept: [
      'Un diseño bonito no sirve si cuesta leerlo. La regla básica de <b>contraste</b> es simple: fondo claro lleva texto oscuro, y fondo oscuro lleva texto claro.',
      'Evita poner texto blanco o pastel sobre fondos neón brillantes, y nunca pongas letras gris oscuro sobre fondos negros.'
    ],
    analogy: 'Es la diferencia entre escribir con tiza amarilla sobre papel blanco o usar marcador negro bien cargado.',
    observe: [
      'En la primera caja (.alerta-neon), las letras claras casi desaparecen sobre el amarillo eléctrico.',
      'En la segunda caja (.alerta-noche), el texto gris oscuro se pierde dentro del fondo nocturno.'
    ],
    mission: 'Corrige el contraste: pon texto oscuro (#0f172a) en .alerta-neon y texto claro (#f8fafc) en .alerta-noche.',
    steps: [
      'En .alerta-neon, cambia color: #fef9c3; por color: #0f172a;.',
      'En .alerta-noche, cambia color: #1e293b; por color: #f8fafc;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.alerta-neon\\s*\\{[^}]*#fef9c3',
        not: true,
        hint: 'Quita el texto claro #fef9c3 de .alerta-neon'
      },
      {
        in: 'css',
        re: '\\.alerta-neon\\s*\\{[^}]*color\\s*:\\s*(?:#0f172a|#000000|#000|#111827|#020617|black)\\b',
        hint: 'Usa un color oscuro como #0f172a en .alerta-neon'
      },
      {
        in: 'css',
        re: '\\.alerta-noche\\s*\\{[^}]*color\\s*:\\s*(?:#f8fafc|#ffffff|#fff|#f1f5f9|white)\\b',
        hint: 'Usa un color claro como #f8fafc en .alerta-noche'
      }
    ],
    challenges: [
      'Prueba cambiar el fondo de .alerta-neon a #22d3ee (cian brillante) y comprueba cómo #0f172a sigue leyéndose perfecto.',
      'En .alerta-noche, cambia #f8fafc por #38bdf8 para lograr alto contraste con identidad de marca.'
    ],
    goldenRule: 'Fondo neón o claro = texto muy oscuro. Fondo oscuro = texto bien claro.',
    libs: [],
    html: `<div class="avisos">
  <div class="alerta-neon">⚡ Energía al máximo: listo para despegar.</div>
  <div class="alerta-noche">🌙 Modo nocturno activado correctamente.</div>
</div>`,
    css: `.avisos {
  width: 320px;
  display: grid;
  gap: 14px;
}

.alerta-neon {
  padding: 16px 20px;
  border-radius: 12px;
  background-color: #fde047;
  color: #fef9c3;
  font-weight: 700;
}

.alerta-noche {
  padding: 16px 20px;
  border-radius: 12px;
  background-color: #0f172a;
  border: 1px solid #334155;
  color: #1e293b;
  font-weight: 700;
}`,
    js: ``,
    solution: {
      css: `.avisos {
  width: 320px;
  display: grid;
  gap: 14px;
}

.alerta-neon {
  padding: 16px 20px;
  border-radius: 12px;
  background-color: #fde047;
  color: #0f172a;
  font-weight: 700;
}

.alerta-noche {
  padding: 16px 20px;
  border-radius: 12px;
  background-color: #0f172a;
  border: 1px solid #334155;
  color: #f8fafc;
  font-weight: 700;
}`
    }
  },

  {
    id: 66,
    stage: 7,
    title: 'Degradados en diagonal con linear-gradient()',
    vocab: { term: 'Linear Gradient', category: 'Fondos CSS' },
    hook: 'Un solo color plano se queda corto. ¿Mezclamos dos y tres colores en diagonal como un póster profesional?',
    concept: [
      '<code>linear-gradient(ángulo, color1, color2)</code> crea una transición suave en línea recta entre dos o más colores.',
      'El ángulo <code>135deg</code> traza la mezcla en diagonal, desde la esquina superior izquierda hacia abajo a la derecha, y puedes añadir tantas paradas de color como quieras.'
    ],
    analogy: 'Es como pintar el cielo del atardecer: arriba empieza violeta, en medio pasa por rosa y abajo termina en naranja sin cortes bruscos.',
    observe: [
      'Tienes dos tarjetas grises esperando su mezcla: una de 2 colores y otra de 3 colores.',
      'Nota que los degradados se escriben en la propiedad background.'
    ],
    mission: 'Aplica linear-gradient con ángulo 135deg de 2 paradas a .grad-dos y de 3 paradas a .grad-tres.',
    steps: [
      'En .grad-dos reemplaza background-color: #1e293b; por background: linear-gradient(135deg, #38bdf8, #6366f1);.',
      'En .grad-tres reemplaza background-color: #1e293b; por background: linear-gradient(135deg, #f472b6, #a855f7, #22d3ee);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.grad-dos\\s*\\{[^}]*background\\s*:\\s*linear-gradient\\s*\\(\\s*135deg\\s*,[^,]+,[^)]+\\)',
        hint: 'En .grad-dos usa background: linear-gradient(135deg, #38bdf8, #6366f1);'
      },
      {
        in: 'css',
        re: '\\.grad-tres\\s*\\{[^}]*background\\s*:\\s*linear-gradient\\s*\\(\\s*135deg\\s*,[^,]+,[^,]+,[^)]+\\)',
        hint: 'En .grad-tres usa linear-gradient con 135deg y 3 colores separados por comas'
      }
    ],
    challenges: [
      'Cambia 135deg por 90deg para hacer un degradado horizontal de izquierda a derecha.',
      'Agrega un cuarto color al final de .grad-tres para crear un arcoíris eléctrico.'
    ],
    goldenRule: 'linear-gradient(135deg, c1, c2, ...) mezcla colores en línea recta usando la propiedad background.',
    libs: [],
    html: `<div class="galeria">
  <div class="carta grad-dos">2 Paradas · 135deg</div>
  <div class="carta grad-tres">3 Paradas · 135deg</div>
</div>`,
    css: `.galeria {
  width: 300px;
  display: grid;
  gap: 16px;
}

.carta {
  padding: 28px 20px;
  border-radius: 16px;
  color: #ffffff;
  font-weight: 800;
  text-align: center;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}

.grad-dos {
  background-color: #1e293b;
}

.grad-tres {
  background-color: #1e293b;
}`,
    js: ``,
    solution: {
      css: `.galeria {
  width: 300px;
  display: grid;
  gap: 16px;
}

.carta {
  padding: 28px 20px;
  border-radius: 16px;
  color: #ffffff;
  font-weight: 800;
  text-align: center;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}

.grad-dos {
  background: linear-gradient(135deg, #38bdf8, #6366f1);
}

.grad-tres {
  background: linear-gradient(135deg, #f472b6, #a855f7, #22d3ee);
}`
    }
  },

  {
    id: 67,
    stage: 7,
    title: 'Halos de luz con radial-gradient()',
    vocab: { term: 'Radial Gradient', category: 'Fondos CSS' },
    hook: 'En lugar de una línea recta, ¿qué tal si encendemos un foco de luz que nace desde el centro de la tarjeta?',
    concept: [
      '<code>radial-gradient()</code> irradia colores en forma de círculo u óvalo desde un punto central hacia afuera.',
      'Si pones un color brillante con transparencia en el centro y el color oscuro de fondo alrededor (por ejemplo al <code>70%</code>), creas un halo ambiental elegante.'
    ],
    analogy: 'Es como apuntar una linterna hacia el centro de una pared oscura: brilla fuerte en medio y se difumina en los bordes.',
    observe: [
      'La tarjeta .tarjeta-foco se ve plana porque solo tiene background: #0f172a;.',
      'Cuando cambies a radial-gradient, aparecerá una atmósfera luminosa detrás del texto.'
    ],
    mission: 'Reemplaza el fondo plano de .tarjeta-foco por un radial-gradient() que cree un foco de luz central.',
    steps: [
      'Ve a .tarjeta-foco en CSS.',
      'Reemplaza background: #0f172a; por background: radial-gradient(circle at center, rgba(56, 189, 248, 0.35), #0f172a 70%);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta-foco\\s*\\{[^}]*background\\s*:\\s*radial-gradient\\s*\\([^)]+,[^)]+\\)',
        hint: 'Usa background: radial-gradient(...) dentro de .tarjeta-foco'
      }
    ],
    challenges: [
      'Cambia circle at center por circle at top right para mover el foco de luz a una esquina.',
      'Prueba usar rgba(244, 114, 182, 0.38) en el centro para un halo rosa neón.'
    ],
    goldenRule: 'radial-gradient() expande la luz desde un centro hacia los bordes, ideal para halos y atmósferas.',
    libs: [],
    html: `<div class="tarjeta-foco">
  <h3>Núcleo Activo</h3>
  <p>Un foco radial dirige la mirada del usuario directo al centro del componente.</p>
</div>`,
    css: `.tarjeta-foco {
  width: 310px;
  padding: 30px 24px;
  border-radius: 18px;
  border: 1px solid #334155;
  background: #0f172a;
  text-align: center;
}

.tarjeta-foco h3 {
  margin: 0 0 10px 0;
  color: #f8fafc;
  font-size: 20px;
}

.tarjeta-foco p {
  margin: 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.tarjeta-foco {
  width: 310px;
  padding: 30px 24px;
  border-radius: 18px;
  border: 1px solid #334155;
  background: radial-gradient(circle at center, rgba(56, 189, 248, 0.35), #0f172a 70%);
  text-align: center;
}

.tarjeta-foco h3 {
  margin: 0 0 10px 0;
  color: #f8fafc;
  font-size: 20px;
}

.tarjeta-foco p {
  margin: 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}`
    }
  },

  {
    id: 68,
    stage: 7,
    title: 'opacity vs rgba(): el error clásico',
    vocab: { term: 'Element Opacity', category: 'Color CSS' },
    hook: 'Ambas tarjetas quieren tener un fondo suave, pero una volvió fantasma a su propio texto. ¿Sabes por qué?',
    concept: [
      '<code>opacity: 0.35</code> desvanece la caja completa: fondo, bordes y <b>todo el texto que lleva dentro</b>.',
      'Si solo quieres un fondo semitransparente manteniendo las letras al 100% de nitidez, quita <code>opacity</code> y usa <code>rgba()</code> en <code>background-color</code>.'
    ],
    analogy: 'opacity baja el brillo de toda la televisión; rgba() solo vuelve translúcido el marco de atrás mientras los subtítulos siguen brillantes.',
    observe: [
      'Compara las dos cajas: ambas se ven borrosas porque tienen opacity: 0.35;.',
      'Dejaremos .caja-opacity como ejemplo del problema y arreglaremos .caja-rgba para que su texto brille nítido.'
    ],
    mission: 'En .caja-rgba elimina opacity: 0.35; y cambia background-color: #38bdf8; por rgba(56, 189, 248, 0.22).',
    steps: [
      'En .caja-rgba borra la línea opacity: 0.35;.',
      'En .caja-rgba cambia background-color: #38bdf8; por background-color: rgba(56, 189, 248, 0.22);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.caja-rgba\\s*\\{[^}]*opacity\\s*:\\s*0\\.',
        not: true,
        hint: 'Elimina opacity: 0.35; de .caja-rgba para que el texto no se desvanezca'
      },
      {
        in: 'css',
        re: '\\.caja-rgba\\s*\\{[^}]*background(?:-color)?\\s*:\\s*rgba\\s*\\([^)]+,\\s*0?\\.\\d+\\s*\\)',
        hint: 'En .caja-rgba usa background-color: rgba(56, 189, 248, 0.22);'
      }
    ],
    challenges: [
      'Cambia el alpha de .caja-rgba a 0.12 y nota cómo el texto #f8fafc jamás pierde fuerza.',
      'Prueba poner opacity: 0.1; en .caja-opacity para ver cómo desaparecen hasta sus letras.'
    ],
    goldenRule: 'opacity afecta a toda la caja y sus hijos; rgba() solo vuelve transparente la propiedad donde lo pongas.',
    libs: [],
    html: `<div class="comparativa">
  <div class="caja caja-opacity">
    <strong>Con opacity: 0.35</strong>
    <span>El texto también se vuelve fantasma.</span>
  </div>
  <div class="caja caja-rgba">
    <strong>Con rgba()</strong>
    <span>Solo el fondo es suave; el texto queda nítido.</span>
  </div>
</div>`,
    css: `.comparativa {
  width: 310px;
  display: grid;
  gap: 14px;
}

.caja {
  padding: 18px 20px;
  border-radius: 14px;
  border: 1px solid #38bdf8;
  color: #f8fafc;
}

.caja strong {
  display: block;
  margin-bottom: 4px;
}

.caja span {
  font-size: 13px;
}

.caja-opacity {
  background-color: #38bdf8;
  opacity: 0.35;
}

.caja-rgba {
  background-color: #38bdf8;
  opacity: 0.35;
}`,
    js: ``,
    solution: {
      css: `.comparativa {
  width: 310px;
  display: grid;
  gap: 14px;
}

.caja {
  padding: 18px 20px;
  border-radius: 14px;
  border: 1px solid #38bdf8;
  color: #f8fafc;
}

.caja strong {
  display: block;
  margin-bottom: 4px;
}

.caja span {
  font-size: 13px;
}

.caja-opacity {
  background-color: #38bdf8;
  opacity: 0.35;
}

.caja-rgba {
  background-color: rgba(56, 189, 248, 0.22);
}`
    }
  },

  {
    id: 69,
    stage: 7,
    title: 'Texto con degradado usando background-clip',
    vocab: { term: 'Gradient Text', category: 'Estética UI' },
    hook: 'Ahora mismo el degradado es una barra detrás de las letras blancas. ¿Lo recortamos exactamente con la forma del texto?',
    concept: [
      'CSS no permite poner un <code>linear-gradient</code> directo en <code>color</code>, pero hay un truco famoso de 3 líneas.',
      'Pones el degradado en <code>background</code>, recortas el fondo al contorno de las letras con <code>background-clip: text</code> y vuelves el relleno original de la letra invisible con <code>color: transparent</code>.'
    ],
    analogy: 'Es como colocar un papel arcoíris detrás de una cartulina negra y recortar la silueta de las letras para que el color brille solo a través de ellas.',
    observe: [
      'El título .titulo-degradado ya tiene el linear-gradient puesto, pero se ve como una caja pintada detrás de texto blanco.',
      'Al aplicar el recorte de texto y color transparente, la caja desaparecerá y solo quedarán las letras degradadas.'
    ],
    mission: 'Agrega -webkit-background-clip: text;, background-clip: text; y cambia color a transparent en .titulo-degradado.',
    steps: [
      'Dentro de .titulo-degradado agrega -webkit-background-clip: text;.',
      'Agrega debajo background-clip: text;.',
      'Cambia color: #f8fafc; por color: transparent;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.titulo-degradado\\s*\\{[^}]*-webkit-background-clip\\s*:\\s*text',
        hint: 'Agrega -webkit-background-clip: text; en .titulo-degradado'
      },
      {
        in: 'css',
        re: '\\.titulo-degradado\\s*\\{[^}]*\\bbackground-clip\\s*:\\s*text',
        hint: 'Agrega background-clip: text; en .titulo-degradado'
      },
      {
        in: 'css',
        re: '\\.titulo-degradado\\s*\\{[^}]*color\\s*:\\s*transparent',
        hint: 'Cambia color a transparent en .titulo-degradado para dejar ver el fondo recortado'
      }
    ],
    challenges: [
      'Cambia los colores del linear-gradient a tonos fuego: #facc15, #f97316, #ef4444.',
      'Cambia 90deg por 135deg para inclinar el brillo del degradado sobre las letras.'
    ],
    goldenRule: 'Gradiente en texto = background: linear-gradient(...) + background-clip: text + color: transparent.',
    libs: [],
    html: `<div class="hero">
  <h1 class="titulo-degradado">MODO NEÓN</h1>
  <p>Tipografía protagonista sin usar imágenes ni archivos pesados.</p>
</div>`,
    css: `.hero {
  width: 340px;
  padding: 28px 24px;
  border-radius: 18px;
  background-color: #0f172a;
  border: 1px solid #1e293b;
  text-align: center;
}

.titulo-degradado {
  margin: 0 0 10px 0;
  font-size: 38px;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(90deg, #22d3ee, #c084fc, #f472b6);
  color: #f8fafc;
}

.hero p {
  margin: 0;
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.5;
}`,
    js: ``,
    solution: {
      css: `.hero {
  width: 340px;
  padding: 28px 24px;
  border-radius: 18px;
  background-color: #0f172a;
  border: 1px solid #1e293b;
  text-align: center;
}

.titulo-degradado {
  margin: 0 0 10px 0;
  font-size: 38px;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(90deg, #22d3ee, #c084fc, #f472b6);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero p {
  margin: 0;
  color: #94a3b8;
  font-size: 14px;
  line-height: 1.5;
}`
    }
  },

  {
    id: 70,
    stage: 7,
    title: 'JEFE: Tarjeta de Marca con Paleta Completa',
    vocab: { term: 'Brand Card Palette', category: 'Sistemas de Diseño' },
    hook: '¡Jefe de la Etapa 7! Convierte este boceto gris en una tarjeta de marca de alto nivel combinando todas las técnicas de color.',
    concept: [
      'Un sistema de color profesional combina cuatro piezas: fondo con degradado en <code>hsl()</code>, insignia translúcida en <code>rgba()</code>, título recortado con degradado y botón de alto contraste.',
      'Ya tienes la estructura y medidas listas; tu misión es darle toda la identidad cromática.'
    ],
    analogy: 'Es vestir el chasis de un auto deportivo con pintura metálica bicapa, insignias translúcidas y faros de alto contraste.',
    observe: [
      'La tarjeta .brand-card se ve apagada y su botón .brand-cta tiene bajo contraste.',
      'Aplica cada técnica en su selector correspondiente y observa cómo cobra vida la marca.'
    ],
    mission: 'Completa la paleta: fondo linear-gradient con hsl() en .brand-card, rgba() en .brand-badge, texto degradado en .brand-title y alto contraste (#22d3ee / #0f172a) en .brand-cta.',
    steps: [
      'En .brand-card cambia background-color por background: linear-gradient(145deg, hsl(225, 35%, 16%), hsl(255, 38%, 11%));.',
      'En .brand-badge usa background-color: rgba(56, 189, 248, 0.18); y color: #38bdf8;.',
      'En .brand-title agrega background: linear-gradient(90deg, #38bdf8, #c084fc);, -webkit-background-clip: text;, background-clip: text; y color: transparent;.',
      'En .brand-cta usa background-color: #22d3ee; y color: #0f172a;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.brand-card\\s*\\{[^}]*linear-gradient\\s*\\([^)]*hsl\\s*\\(',
        hint: 'Usa linear-gradient con colores hsl(...) en el background de .brand-card'
      },
      {
        in: 'css',
        re: '\\.brand-badge\\s*\\{[^}]*background(?:-color)?\\s*:\\s*rgba\\s*\\([^)]+,\\s*0?\\.\\d+\\s*\\)',
        hint: 'Dale un fondo translúcido con rgba(...) a .brand-badge'
      },
      {
        in: 'css',
        re: '\\.brand-title\\s*\\{[^}]*background-clip\\s*:\\s*text[^}]*color\\s*:\\s*transparent',
        hint: 'Recorta el degradado en .brand-title con background-clip: text; y color: transparent;'
      },
      {
        in: 'css',
        re: '\\.brand-cta\\s*\\{[^}]*background(?:-color)?\\s*:\\s*#22d3ee[^}]*color\\s*:\\s*#0f172a',
        hint: 'En .brand-cta pon background-color: #22d3ee; y texto oscuro color: #0f172a;'
      }
    ],
    challenges: [
      'Cambia los tonos hsl() del fondo de la tarjeta a 320 y 280 para crear una edición magenta nocturna.',
      'Agrega un radial-gradient sutil o un box-shadow: 0 20px 50px rgba(56, 189, 248, 0.2); a .brand-card.'
    ],
    goldenRule: 'Paleta pro = superficie HSL en gradiente + acentos RGBA + texto degradado + botones de contraste alto.',
    libs: [],
    html: `<article class="brand-card">
  <span class="brand-badge">PRO EDITION</span>
  <h2 class="brand-title">AURORA STUDIO</h2>
  <p class="brand-desc">Diseño visual con armonía cromática, capas translúcidas y contraste accesible.</p>
  <button class="brand-cta">Explorar paleta</button>
</article>`,
    css: `.brand-card {
  width: 320px;
  padding: 26px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background-color: #1e293b;
}

.brand-badge {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #334155;
  color: #cbd5e1;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
}

.brand-title {
  margin: 14px 0 8px 0;
  font-size: 26px;
  font-weight: 900;
  color: #cbd5e1;
}

.brand-desc {
  margin: 0 0 20px 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

.brand-cta {
  width: 100%;
  padding: 12px 18px;
  border: none;
  border-radius: 12px;
  background-color: #334155;
  color: #475569;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`,
    js: ``,
    solution: {
      css: `.brand-card {
  width: 320px;
  padding: 26px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: linear-gradient(145deg, hsl(225, 35%, 16%), hsl(255, 38%, 11%));
}

.brand-badge {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: rgba(56, 189, 248, 0.18);
  color: #38bdf8;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.8px;
}

.brand-title {
  margin: 14px 0 8px 0;
  font-size: 26px;
  font-weight: 900;
  background: linear-gradient(90deg, #38bdf8, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.brand-desc {
  margin: 0 0 20px 0;
  color: #cbd5e1;
  font-size: 14px;
  line-height: 1.5;
}

.brand-cta {
  width: 100%;
  padding: 12px 18px;
  border: none;
  border-radius: 12px;
  background-color: #22d3ee;
  color: #0f172a;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
}`
    }
  }
]);
