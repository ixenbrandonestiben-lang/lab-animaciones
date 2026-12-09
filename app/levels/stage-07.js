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
  }
]);
