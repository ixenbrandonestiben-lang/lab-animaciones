// Etapa 6 · Doblar el Espacio (Transform y 3D) — niveles 51-60
LAB.addLevels([
  {
    id: 151,
    stage: 16,
    title: 'Teletransportación suave',
    hook: '¿Cómo mover una tarjeta sin empujar ni despeinar nada de lo que tiene alrededor?',
    concept: [
      '<code>transform: translate(X, Y)</code> desliza un elemento en horizontal (X) y vertical (Y) sin alterar el espacio que ocupa en la página.',
      'Valores negativos suben (<code>translateY(-14px)</code>) o van a la izquierda; positivos bajan o van a la derecha.'
    ],
    analogy: 'Es como levantar una ficha de ajedrez del tablero: su casilla sigue ahí, pero la ficha flota donde tú quieras.',
    observe: [
      'Pasa el mouse sobre la notificación: el borde violeta brilla, pero la tarjeta sigue pegada al suelo.',
      'La sombra ya está lista para acompañar el efecto de levitación.'
    ],
    mission: 'En .toast:hover agrega transform: translateY(-14px); (o translate con X e Y) para que la tarjeta levite.',
    steps: [
      'Busca la regla .toast:hover en el CSS.',
      'Agrega transform: translateY(-14px); dentro de .toast:hover.',
      'Pasa el mouse y mira cómo flota suavemente sobre su sombra.'
    ],
    checks: [
      {
        in: 'css',
        re: ':hover\\s*\\{[^}]*transform\\s*:[^;]*translate(?:X|Y)?\\s*\\(',
        hint: 'En .toast:hover agrega transform con translate(), translateX() o translateY()'
      }
    ],
    challenges: [
      'Prueba translate(18px, -14px): ahora despega en diagonal.',
      'Usa porcentajes como translateY(-50%): se mueve exactamente la mitad de su propia altura.'
    ],
    goldenRule: 'Para mover elementos con fluidez usa siempre translate(), nunca margin o top/left: es mucho más rápido para el navegador.',
    libs: [],
    html: `<div class="toast">
  <div class="icono">⚡</div>
  <div>
    <strong>Nuevo logro desbloqueado</strong>
    <p>Maestro del movimiento en el eje Y</p>
  </div>
</div>`,
    css: `.toast {
  width: 340px;
  padding: 20px 22px;
  border-radius: 20px;
  background: linear-gradient(145deg, #1d1b33, #151726);
  border: 1px solid #3b3663;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.3s ease;
}

.toast:hover {
  border-color: #a78bfa;
  box-shadow: 0 26px 45px rgba(167, 139, 250, 0.28);
  /* 👇 Hazla flotar hacia arriba aquí */
}

.icono {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, #a78bfa, #ec4899);
  display: grid;
  place-items: center;
  font-size: 22px;
}

strong { display: block; font-size: 15px; margin-bottom: 3px; }
p { margin: 0; font-size: 13px; color: #94a3b8; }`,
    js: ``,
    solution: {
      css: `.toast {
  width: 340px;
  padding: 20px 22px;
  border-radius: 20px;
  background: linear-gradient(145deg, #1d1b33, #151726);
  border: 1px solid #3b3663;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.3s ease;
}

.toast:hover {
  border-color: #a78bfa;
  box-shadow: 0 26px 45px rgba(167, 139, 250, 0.28);
  transform: translateY(-14px);
}

.icono {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, #a78bfa, #ec4899);
  display: grid;
  place-items: center;
  font-size: 22px;
}

strong { display: block; font-size: 15px; margin-bottom: 3px; }
p { margin: 0; font-size: 13px; color: #94a3b8; }`
    }
  },

  {
    id: 152,
    stage: 16,
    title: 'Zoom sin romper nada',
    hook: 'Agranda una insignia frente a tus ojos sin empujar ni un milímetro a sus vecinas.',
    concept: [
      '<code>transform: scale(1.25)</code> multiplica el tamaño visual del elemento: <code>1</code> es normal, mayor que <code>1</code> agranda y menor que <code>1</code> encoge.',
      'A diferencia de cambiar <code>width</code> o <code>height</code>, <code>scale</code> no mueve a los elementos de al lado.'
    ],
    analogy: 'Es acercar una lupa sobre una estampilla: la ves gigante, pero las demás estampillas de la mesa ni se enteran.',
    observe: [
      'Pasa el mouse sobre cada una de las 3 medallas: hoy solo cambia el color del borde.',
      'Fíjate en la distancia entre ellas: cuando apliques scale, las vecinas se quedarán quietas.'
    ],
    mission: 'En .badge:hover agrega transform: scale(1.25); (cualquier número mayor a 1) para hacer zoom limpio.',
    steps: [
      'Ubica .badge:hover en el editor CSS.',
      'Agrega transform: scale(1.25); dentro de .badge:hover.',
      'Pasa el mouse de una medalla a otra y disfruta el efecto lupa.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.badge:hover\\s*\\{[^}]*transform\\s*:[^;]*scale(?:X|Y)?\\s*\\(\\s*(?:1\\.[0-9]*[1-9]|[2-9])',
        hint: 'En .badge:hover usa transform: scale(...) con un número mayor que 1 (por ejemplo 1.25)'
      }
    ],
    challenges: [
      'Prueba scale(1.3, 0.85): se aplasta a lo ancho como un personaje de dibujos animados.',
      'Prueba scale(-1, 1): ¡voltea el ícono como un espejo!'
    ],
    goldenRule: 'Usa scale() para zoom y énfasis: nunca empuja el layout y corre a 60 cuadros por segundo.',
    libs: [],
    html: `<div class="fila">
  <div class="badge">🔥</div>
  <div class="badge">💎</div>
  <div class="badge">👾</div>
</div>`,
    css: `.fila {
  display: flex;
  gap: 24px;
}

.badge {
  width: 92px;
  height: 92px;
  border-radius: 24px;
  background: linear-gradient(145deg, #221f3b, #151726);
  border: 2px solid #3b3663;
  display: grid;
  place-items: center;
  font-size: 38px;
  cursor: pointer;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.4);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s ease, box-shadow 0.3s ease;
}

.badge:hover {
  border-color: #c084fc;
  box-shadow: 0 18px 40px rgba(192, 132, 252, 0.4);
  /* 👇 Haz zoom a la insignia aquí */
}`,
    js: ``,
    solution: {
      css: `.fila {
  display: flex;
  gap: 24px;
}

.badge {
  width: 92px;
  height: 92px;
  border-radius: 24px;
  background: linear-gradient(145deg, #221f3b, #151726);
  border: 2px solid #3b3663;
  display: grid;
  place-items: center;
  font-size: 38px;
  cursor: pointer;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.4);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s ease, box-shadow 0.3s ease;
}

.badge:hover {
  border-color: #c084fc;
  box-shadow: 0 18px 40px rgba(192, 132, 252, 0.4);
  transform: scale(1.25);
}`
    }
  },

  {
    id: 153,
    stage: 16,
    title: 'El poder del giro',
    hook: 'Este vinilo neón está listo para sonar, pero necesita que lo pongas a girar.',
    concept: [
      '<code>transform: rotate(360deg)</code> gira un elemento como las agujas del reloj (números negativos giran al revés).',
      'También puedes escribir vueltas completas con <code>turn</code>: <code>1turn</code> es igual a <code>360deg</code> y <code>0.5turn</code> es media vuelta.'
    ],
    analogy: 'Es un tocadiscos: 90deg es un cuarto de vuelta, 180deg lo pone cabeza abajo y 1turn da la vuelta completa.',
    observe: [
      'Pasa el mouse sobre el disco: el aro exterior brilla, pero los surcos y el sello siguen quietos.',
      'Fíjate en la marca blanca del sello: te ayudará a notar claramente cuántas vueltas da.'
    ],
    mission: 'En .disco:hover agrega transform: rotate(360deg); (o 1turn) para hacer girar el vinilo.',
    steps: [
      'Encuentra .disco:hover en el CSS.',
      'Agrega transform: rotate(360deg); dentro de las llaves.',
      'Pasa el mouse y mira cómo da una vuelta completa; quítalo para verlo rebobinar.'
    ],
    checks: [
      {
        in: 'css',
        re: ':hover\\s*\\{[^}]*transform\\s*:[^;]*rotate\\s*\\(\\s*-?(?:[1-9]\\d*|0\\.\\d*[1-9])\\s*(?:deg|turn|rad)',
        hint: 'En .disco:hover agrega transform: rotate(...) con un ángulo distinto de 0 (ej. 360deg o 1turn)'
      }
    ],
    challenges: [
      'Cambia 360deg por 3turn: ¡arranca como turbina!',
      'Prueba -180deg para verlo girar al revés.'
    ],
    goldenRule: 'Usa deg para ángulos precisos (15deg, 90deg) y turn cuando pienses en vueltas completas (1turn, 2turn).',
    libs: [],
    html: `<div class="disco">
  <div class="sello">
    <span class="marca"></span>
    <span class="agujero"></span>
  </div>
</div>`,
    css: `.disco {
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: repeating-radial-gradient(
    circle,
    #181825 0px,
    #181825 5px,
    #25253a 6px,
    #181825 8px
  );
  border: 3px solid #3b3663;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
}

.disco:hover {
  border-color: #a78bfa;
  box-shadow: 0 0 42px rgba(167, 139, 250, 0.45);
  /* 👇 Pon a girar el disco aquí */
}

.sello {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #a78bfa, #f472b6);
  display: grid;
  place-items: center;
}

.marca {
  position: absolute;
  top: 8px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fff;
}

.agujero {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #11131a;
}`,
    js: ``,
    solution: {
      css: `.disco {
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: repeating-radial-gradient(
    circle,
    #181825 0px,
    #181825 5px,
    #25253a 6px,
    #181825 8px
  );
  border: 3px solid #3b3663;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
}

.disco:hover {
  border-color: #a78bfa;
  box-shadow: 0 0 42px rgba(167, 139, 250, 0.45);
  transform: rotate(360deg);
}

.sello {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, #a78bfa, #f472b6);
  display: grid;
  place-items: center;
}

.marca {
  position: absolute;
  top: 8px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fff;
}

.agujero {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #11131a;
}`
    }
  },

  {
    id: 154,
    stage: 16,
    title: 'Velocidad inclinada',
    hook: '¿Por qué los logos deportivos y de carreras siempre están inclinados? Porque skew grita velocidad.',
    concept: [
      '<code>transform: skewX(-16deg)</code> inclina un rectángulo empujando su parte superior hacia un lado y la inferior hacia el otro, convirtiéndolo en un paralelogramo.',
      'También existe <code>skewY()</code> para inclinar en vertical y <code>skew(X, Y)</code> para ambos ejes.'
    ],
    analogy: 'Es como empujar de costado una pila de cartas: las cartas siguen rectas, pero la pila entera se inclina hacia adelante.',
    observe: [
      'Pasa el mouse sobre el cartel TURBO MODE: se ilumina, pero sigue demasiado cuadrado y quieto.',
      'Cuando lo inclines, parecerá que acaba de arrancar a toda velocidad.'
    ],
    mission: 'En .etiqueta:hover inclina el cartel usando transform: skewX(-16deg); (o skew / skewY).',
    steps: [
      'Encuentra .etiqueta:hover en el editor CSS.',
      'Agrega transform: skewX(-16deg); dentro de la regla.',
      'Pasa el mouse sobre la placa y siente el efecto cómic/deportivo.'
    ],
    checks: [
      {
        in: 'css',
        re: ':hover\\s*\\{[^}]*transform\\s*:[^;]*skew(?:X|Y)?\\s*\\(',
        hint: 'En .etiqueta:hover agrega transform con skewX(), skewY() o skew()'
      }
    ],
    challenges: [
      'Combina skewX(-16deg) con scale(1.08) en la misma línea de transform.',
      'Prueba skewY(8deg) para crear un letrero estilo cómic inclinado hacia arriba.'
    ],
    goldenRule: 'Un skewX sutil (-10deg a -18deg) transmite velocidad y energía; si te pasas de 30deg el texto cuesta leerlo.',
    libs: [],
    html: `<div class="etiqueta">⚡ TURBO MODE</div>`,
    css: `.etiqueta {
  padding: 20px 44px;
  border-radius: 14px;
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 2px;
  color: #fff;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  box-shadow: 0 14px 34px rgba(139, 92, 246, 0.4);
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
}

.etiqueta:hover {
  box-shadow: 0 18px 44px rgba(236, 72, 153, 0.55);
  /* 👇 Inclina el cartel aquí */
}`,
    js: ``,
    solution: {
      css: `.etiqueta {
  padding: 20px 44px;
  border-radius: 14px;
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 2px;
  color: #fff;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  box-shadow: 0 14px 34px rgba(139, 92, 246, 0.4);
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
}

.etiqueta:hover {
  box-shadow: 0 18px 44px rgba(236, 72, 153, 0.55);
  transform: skewX(-16deg);
}`
    }
  },

  {
    id: 155,
    stage: 16,
    title: 'La bisagra secreta',
    hook: 'Esta puerta gira desde el centro como un molino loco. Mueve su bisagra al borde izquierdo.',
    concept: [
      'Por defecto, todo gira y escala desde su <b>centro exacto</b> (<code>50% 50%</code>).',
      '<code>transform-origin</code> mueve ese punto de apoyo donde tú quieras: <code>left center</code>, <code>top right</code>, <code>bottom</code> o coordenadas como <code>0 50%</code>.'
    ],
    analogy: 'Es poner la chincheta en una esquina de una hoja en vez de clavarla en el medio: al girarla se abre como una puerta.',
    observe: [
      'Pasa el mouse sobre el marco oscuro: la puerta gira, pero rota sobre su propio centro y se sale del marco.',
      'Mira la pequeña bisagra brillante a la izquierda: ahí debería estar el eje de giro.'
    ],
    mission: 'Agrega transform-origin: left center; (o left / 0 50%) dentro de .puerta para que abra desde su borde izquierdo.',
    steps: [
      'Busca la regla .puerta en el CSS.',
      'Agrega transform-origin: left center; dentro de .puerta.',
      'Vuelve a pasar el mouse sobre el marco y mira cómo ahora gira sobre la bisagra.'
    ],
    checks: [
      {
        in: 'css',
        re: 'transform-origin\\s*:\\s*(?:left|0(?:px|%)?)',
        hint: 'Agrega transform-origin: left center; (o left) dentro de .puerta'
      }
    ],
    challenges: [
      'Cambia left center por right center: ahora abre hacia el otro lado.',
      'Prueba bottom left y gira -25deg: parece una tarjeta cayendo por su esquina.'
    ],
    goldenRule: 'Antes de rotar o escalar algo que "nace" de un borde (puertas, agujas de reloj, menús), fija su transform-origin.',
    libs: [],
    html: `<div class="marco">
  <div class="puerta">
    <span class="bisagra"></span>
    <span class="manija"></span>
  </div>
</div>`,
    css: `.marco {
  width: 150px;
  height: 210px;
  padding: 10px;
  border-radius: 18px;
  background: #0d1018;
  border: 2px dashed #475569;
  cursor: pointer;
}

.puerta {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(155deg, #a78bfa, #6366f1);
  box-shadow: 0 14px 30px rgba(99, 102, 241, 0.4);
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  /* 👇 Coloca el punto de bisagra en el borde izquierdo */
}

.marco:hover .puerta {
  transform: rotate(-42deg);
}

.bisagra {
  position: absolute;
  left: -4px;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 36px;
  border-radius: 99px;
  background: #facc15;
}

.manija {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fef08a;
  box-shadow: 0 0 12px rgba(254, 240, 138, 0.8);
}`,
    js: ``,
    solution: {
      css: `.marco {
  width: 150px;
  height: 210px;
  padding: 10px;
  border-radius: 18px;
  background: #0d1018;
  border: 2px dashed #475569;
  cursor: pointer;
}

.puerta {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 12px;
  background: linear-gradient(155deg, #a78bfa, #6366f1);
  box-shadow: 0 14px 30px rgba(99, 102, 241, 0.4);
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-origin: left center;
}

.marco:hover .puerta {
  transform: rotate(-42deg);
}

.bisagra {
  position: absolute;
  left: -4px;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 36px;
  border-radius: 99px;
  background: #facc15;
}

.manija {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fef08a;
  box-shadow: 0 0 12px rgba(254, 240, 138, 0.8);
}`
    }
  },

  {
    id: 156,
    stage: 16,
    title: 'El orden sí altera el producto',
    hook: 'Mismo giro, misma distancia... ¿cómo pueden dos naves terminar en lugares completamente distintos?',
    concept: [
      'En <code>transform</code> puedes encadenar funciones separadas por espacio, pero <b>el orden importa muchísimo</b>.',
      '<code>translateX(120px) rotate(45deg)</code> avanza recto y luego gira en su sitio. <code>rotate(45deg) translateX(120px)</code> gira primero y avanza en diagonal.'
    ],
    analogy: 'No es lo mismo caminar 5 pasos al frente y voltear a la derecha, que voltear a la derecha primero y caminar 5 pasos.',
    observe: [
      'Pasa el mouse sobre el radar: ambas naves (A y B) hacen exactamente el mismo recorrido horizontal.',
      'Observa qué pasará cuando la nave B gire ANTES de avanzar.'
    ],
    mission: 'En .radar:hover .nave-b invierte el orden para escribir primero rotate(45deg) y después translateX(120px).',
    steps: [
      'Localiza .radar:hover .nave-b al final del CSS.',
      'Cambia transform: translateX(120px) rotate(45deg); por transform: rotate(45deg) translateX(120px);.',
      'Pasa el mouse por el radar y mira cómo la nave B sale disparada en diagonal.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.nave-b[^{]*\\{[^}]*transform\\s*:\\s*rotate\\s*\\([^)]+\\)\\s+translate(?:X|Y)?\\s*\\(',
        hint: 'En .radar:hover .nave-b escribe primero rotate(...) y después translateX(...)'
      }
    ],
    challenges: [
      'Cambia 45deg por -45deg en .nave-b: ahora sale volando hacia arriba.',
      'Agrega scale(1.3) al final de .nave-b para que además crezca al despegar.'
    ],
    goldenRule: 'CSS aplica las funciones de transform en cadena: si quieres moverte en línea recta, pon translate antes de rotate.',
    libs: [],
    html: `<div class="radar">
  <div class="pista">
    <span class="etiq">A · translate → rotate</span>
    <div class="nave nave-a">➤</div>
  </div>
  <div class="pista">
    <span class="etiq">B · rotate → translate</span>
    <div class="nave nave-b">➤</div>
  </div>
</div>`,
    css: `.radar {
  width: 440px;
  height: 260px;
  padding: 24px 28px;
  border-radius: 22px;
  background: #161926;
  border: 1px solid #2e3450;
  display: grid;
  align-content: space-between;
  cursor: pointer;
}

.pista {
  position: relative;
  height: 80px;
}

.etiq {
  display: block;
  font-size: 12px;
  font-family: monospace;
  color: #94a3b8;
  margin-bottom: 10px;
}

.nave {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 20px;
  color: #fff;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.nave-a {
  background: linear-gradient(135deg, #22d3ee, #3b82f6);
}

.nave-b {
  background: linear-gradient(135deg, #a78bfa, #ec4899);
}

.radar:hover .nave-a {
  transform: translateX(120px) rotate(45deg);
}

.radar:hover .nave-b {
  transform: translateX(120px) rotate(45deg); /* 👈 Invierte el orden aquí */
}`,
    js: ``,
    solution: {
      css: `.radar {
  width: 440px;
  height: 260px;
  padding: 24px 28px;
  border-radius: 22px;
  background: #161926;
  border: 1px solid #2e3450;
  display: grid;
  align-content: space-between;
  cursor: pointer;
}

.pista {
  position: relative;
  height: 80px;
}

.etiq {
  display: block;
  font-size: 12px;
  font-family: monospace;
  color: #94a3b8;
  margin-bottom: 10px;
}

.nave {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-size: 20px;
  color: #fff;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.nave-a {
  background: linear-gradient(135deg, #22d3ee, #3b82f6);
}

.nave-b {
  background: linear-gradient(135deg, #a78bfa, #ec4899);
}

.radar:hover .nave-a {
  transform: translateX(120px) rotate(45deg);
}

.radar:hover .nave-b {
  transform: rotate(45deg) translateX(120px);
}`
    }
  },

  {
    id: 157,
    stage: 16,
    title: 'La cámara 3D',
    hook: 'Este panel ya está girando en 3D... pero se ve aplastado como papel. Enciende la cámara con UNA línea.',
    concept: [
      '<code>rotateX()</code> y <code>rotateY()</code> inclinan un elemento en el espacio 3D, pero sin <b>perspectiva</b> el navegador lo dibuja plano.',
      '<code>perspective: 700px;</code> en el contenedor padre define a qué distancia está tu ojo: números más chicos (<code>300px</code>) exageran el 3D; más grandes (<code>1200px</code>) lo hacen sutil.'
    ],
    analogy: 'Es acercar o alejar una cámara fotográfica: muy cerca (250px) todo se deforma dramáticamente como un lente gran angular.',
    observe: [
      'Pasa el mouse sobre el panel holográfico: se aplasta raro, sin sensación real de profundidad.',
      'Fíjate que .panel ya tiene rotateX(38deg) rotateY(-24deg) en hover; solo falta la cámara en .escena.'
    ],
    mission: 'Agrega perspective: 700px; dentro de .escena para activar la profundidad 3D real.',
    steps: [
      'Encuentra la regla .escena al principio del CSS.',
      'Agrega perspective: 700px; dentro de .escena.',
      'Pasa el mouse sobre el panel y mira cómo ahora sí se inclina hacia el fondo.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.escena\\s*\\{[^}]*perspective\\s*:\\s*\\d+px',
        hint: 'Agrega perspective (por ejemplo perspective: 700px;) dentro de .escena'
      }
    ],
    challenges: [
      'Baja perspective a 250px: ¡efecto cine IMAX extremo!',
      'Súbelo a 1600px: el 3D se vuelve mucho más elegante y discreto.'
    ],
    goldenRule: 'Sin perspective en el padre no hay 3D real; entre 600px y 1000px es el punto dulce para interfaces.',
    libs: [],
    html: `<div class="escena">
  <div class="panel">
    <span class="chip">HOLO · 3D</span>
    <h2>Profundidad</h2>
    <p>Pasa el mouse para inclinar</p>
  </div>
</div>`,
    css: `.escena {
  cursor: pointer;
  /* 👇 Enciende la cámara 3D aquí */
}

.panel {
  width: 270px;
  height: 170px;
  padding: 24px;
  border-radius: 24px;
  background: linear-gradient(135deg, #6d28d9, #a855f7 55%, #ec4899);
  box-shadow: 0 22px 48px rgba(139, 92, 246, 0.45);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.escena:hover .panel {
  transform: rotateX(38deg) rotateY(-24deg);
}

.chip {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  padding: 5px 10px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.2);
}

h2 { margin: 0; font-size: 26px; }
p  { margin: 0; font-size: 13px; color: rgba(255, 255, 255, 0.8); }`,
    js: ``,
    solution: {
      css: `.escena {
  cursor: pointer;
  perspective: 700px;
}

.panel {
  width: 270px;
  height: 170px;
  padding: 24px;
  border-radius: 24px;
  background: linear-gradient(135deg, #6d28d9, #a855f7 55%, #ec4899);
  box-shadow: 0 22px 48px rgba(139, 92, 246, 0.45);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.escena:hover .panel {
  transform: rotateX(38deg) rotateY(-24deg);
}

.chip {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  padding: 5px 10px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.2);
}

h2 { margin: 0; font-size: 26px; }
p  { margin: 0; font-size: 13px; color: rgba(255, 255, 255, 0.8); }`
    }
  },

  {
    id: 158,
    stage: 16,
    title: 'La moneda de dos caras',
    hook: 'Una tarjeta con secreto oculto en la espalda. Voltéala 180° en el aire sin que se transparente al revés.',
    concept: [
      'Para voltear una tarjeta necesitas dos caras pegadas espalda con espalda: el <code>.reverso</code> empieza ya girado con <code>rotateY(180deg)</code>.',
      '<code>backface-visibility: hidden</code> esconde cualquier cara cuando te da la espalda, evitando ver texto invertido como en espejo.'
    ],
    analogy: 'Son dos cartas pegadas por detrás: cuando giras la mano, la de adelante desaparece de tu vista y aparece la de atrás.',
    observe: [
      'Ahora mismo ves el reverso atravesando el frente (¡y al revés!) porque falta backface-visibility: hidden.',
      'Además, al pasar el mouse todavía no gira 180deg en Y.'
    ],
    mission: 'Agrega backface-visibility: hidden; en .cara y gira .flip-card con transform: rotateY(180deg); en .escena:hover .flip-card.',
    steps: [
      'En .cara agrega backface-visibility: hidden;.',
      'En .escena:hover .flip-card agrega transform: rotateY(180deg);.',
      'Pasa el mouse sobre la carta para revelar el mensaje secreto.'
    ],
    checks: [
      {
        in: 'css',
        re: 'backface-visibility\\s*:\\s*hidden',
        hint: 'Agrega backface-visibility: hidden; dentro de .cara'
      },
      {
        in: 'css',
        re: ':hover[^{]*\\{[^}]*rotateY\\s*\\(\\s*-?180deg\\s*\\)',
        hint: 'En .escena:hover .flip-card gira con transform: rotateY(180deg);'
      }
    ],
    challenges: [
      'Cambia rotateY(180deg) por rotateX(180deg) tanto en .reverso como en :hover: ahora voltea hacia arriba como un calendario.',
      'Usa cubic-bezier(0.68, -0.4, 0.32, 1.4) en .flip-card para que el giro tenga rebote.'
    ],
    goldenRule: 'Toda tarjeta volteable usa el trío mágico: perspective en la escena, preserve-3d en la tarjeta y backface-visibility: hidden en cada cara.',
    libs: [],
    html: `<div class="escena">
  <div class="flip-card">
    <div class="cara frente">
      <span class="emoji">🃏</span>
      <strong>CARTA MISTERIOSA</strong>
      <small>Pasa el mouse</small>
    </div>
    <div class="cara reverso">
      <span class="emoji">🏆</span>
      <strong>¡NIVEL PRO!</strong>
      <small>Dominas el flip 3D</small>
    </div>
  </div>
</div>`,
    css: `.escena {
  perspective: 900px;
  cursor: pointer;
}

.flip-card {
  position: relative;
  width: 220px;
  height: 280px;
  transform-style: preserve-3d;
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.escena:hover .flip-card {
  /* 👇 Gira la tarjeta media vuelta en el eje Y */
}

.cara {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);
  /* 👇 Esconde la cara trasera cuando dé la espalda */
}

.frente {
  background: linear-gradient(155deg, #2e1065, #6d28d9);
  border: 2px solid #a78bfa;
}

.reverso {
  background: linear-gradient(155deg, #0f766e, #22d3ee);
  color: #08121a;
  transform: rotateY(180deg);
}

.emoji { font-size: 48px; }
strong { font-size: 17px; letter-spacing: 1px; }
small  { opacity: 0.8; }`,
    js: ``,
    solution: {
      css: `.escena {
  perspective: 900px;
  cursor: pointer;
}

.flip-card {
  position: relative;
  width: 220px;
  height: 280px;
  transform-style: preserve-3d;
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}

.escena:hover .flip-card {
  transform: rotateY(180deg);
}

.cara {
  position: absolute;
  inset: 0;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);
  backface-visibility: hidden;
}

.frente {
  background: linear-gradient(155deg, #2e1065, #6d28d9);
  border: 2px solid #a78bfa;
}

.reverso {
  background: linear-gradient(155deg, #0f766e, #22d3ee);
  color: #08121a;
  transform: rotateY(180deg);
}

.emoji { font-size: 48px; }
strong { font-size: 17px; letter-spacing: 1px; }
small  { opacity: 0.8; }`
    }
  },

  {
    id: 159,
    stage: 16,
    title: 'El cubo imposible',
    hook: 'Seis cuadrados planos que al activar el espacio 3D se arman solos en un cubo holográfico real.',
    concept: [
      '<code>translateZ(65px)</code> empuja un elemento hacia ti (fuera de la pantalla). Así colocas cada cara de un cubo a la mitad de su tamaño desde el centro.',
      'Sin <code>transform-style: preserve-3d</code> en el contenedor <code>.cubo</code>, el navegador aplasta todas las caras como una calcomanía.'
    ],
    analogy: 'Es doblar una caja de cartón: translateZ separa las paredes del centro y preserve-3d evita que alguien la pise y la vuelva plana.',
    observe: [
      'Ahora el cubo se ve aplastado y raro porque .cubo aún no preserva el 3D de sus caras.',
      'Además, la cara .frente todavía está hundida en el centro: le falta avanzar 65px hacia ti.'
    ],
    mission: 'Agrega transform-style: preserve-3d; en .cubo y empuja .frente hacia ti con transform: translateZ(65px);.',
    steps: [
      'En .cubo agrega transform-style: preserve-3d;.',
      'En .frente agrega transform: translateZ(65px);.',
      'Pasa el mouse sobre la escena para girar tu cubo 3D en el aire.'
    ],
    checks: [
      {
        in: 'css',
        re: 'transform-style\\s*:\\s*preserve-3d',
        hint: 'Agrega transform-style: preserve-3d; dentro de .cubo'
      },
      {
        in: 'css',
        re: '\\.frente\\s*\\{[^}]*translateZ\\s*\\(\\s*[1-9]\\d*px\\s*\\)',
        hint: 'En .frente agrega transform: translateZ(65px);'
      }
    ],
    challenges: [
      'Sube translateZ(65px) a 95px en todas las caras: ¡el cubo explota y las 6 caras flotan separadas!',
      'En .escena:hover .cubo cambia el ángulo a rotateX(340deg) rotateY(380deg) para una voltereta completa.'
    ],
    goldenRule: 'Siempre que un objeto 3D tenga hijos posicionados en profundidad (translateZ), su padre directo necesita transform-style: preserve-3d.',
    libs: [],
    html: `<div class="escena">
  <div class="cubo">
    <div class="cara frente">1</div>
    <div class="cara atras">2</div>
    <div class="cara derecha">3</div>
    <div class="cara izquierda">4</div>
    <div class="cara arriba">5</div>
    <div class="cara abajo">6</div>
  </div>
</div>`,
    css: `.escena {
  perspective: 800px;
  padding: 50px;
  cursor: pointer;
}

.cubo {
  position: relative;
  width: 130px;
  height: 130px;
  transform: rotateX(-22deg) rotateY(-30deg);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
  /* 👇 1. Activa el espacio 3D para las caras hijas */
}

.escena:hover .cubo {
  transform: rotateX(200deg) rotateY(220deg);
}

.cara {
  position: absolute;
  inset: 0;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 36px;
  font-weight: 800;
  color: #fff;
  background: rgba(139, 92, 246, 0.32);
  border: 2px solid #c4b5fd;
  box-shadow: inset 0 0 24px rgba(167, 139, 250, 0.35);
}

.frente    { /* 👇 2. Empuja esta cara 65px hacia ti */ }
.atras     { transform: rotateY(180deg) translateZ(65px); }
.derecha   { transform: rotateY(90deg)  translateZ(65px); }
.izquierda { transform: rotateY(-90deg) translateZ(65px); }
.arriba    { transform: rotateX(90deg)  translateZ(65px); }
.abajo     { transform: rotateX(-90deg) translateZ(65px); }`,
    js: ``,
    solution: {
      css: `.escena {
  perspective: 800px;
  padding: 50px;
  cursor: pointer;
}

.cubo {
  position: relative;
  width: 130px;
  height: 130px;
  transform: rotateX(-22deg) rotateY(-30deg);
  transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1);
  transform-style: preserve-3d;
}

.escena:hover .cubo {
  transform: rotateX(200deg) rotateY(220deg);
}

.cara {
  position: absolute;
  inset: 0;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 36px;
  font-weight: 800;
  color: #fff;
  background: rgba(139, 92, 246, 0.32);
  border: 2px solid #c4b5fd;
  box-shadow: inset 0 0 24px rgba(167, 139, 250, 0.35);
}

.frente    { transform: translateZ(65px); }
.atras     { transform: rotateY(180deg) translateZ(65px); }
.derecha   { transform: rotateY(90deg)  translateZ(65px); }
.izquierda { transform: rotateY(-90deg) translateZ(65px); }
.arriba    { transform: rotateX(90deg)  translateZ(65px); }
.abajo     { transform: rotateX(-90deg) translateZ(65px); }`
    }
  },

  {
    id: 160,
    stage: 16,
    title: 'JEFE: Tarjeta 3D con capas flotantes',
    hook: 'Jefe final de la Etapa 2: una tarjeta de perfil que se voltea en 3D con su avatar flotando fuera del vidrio.',
    concept: [
      'Cuando pones <code>transform-style: preserve-3d</code> tanto en la tarjeta como en cada cara, sus elementos internos (avatar, título, insignia) pueden despegarse con <code>translateZ()</code>.',
      'Al girar <code>180deg</code> en Y verás la magia: las capas flotan en distintos planos de profundidad.'
    ],
    analogy: 'Es una tarjeta holográfica coleccionable dentro de un cubo de cristal: el personaje flota por delante del fondo.',
    observe: [
      'La escena ya tiene perspective: 1000px y las caras ya ocultan su espalda con backface-visibility: hidden.',
      'Pero la tarjeta todavía está plana y congelada: le falta activar preserve-3d, elevar las capas con translateZ y voltear 180deg en hover.'
    ],
    mission: 'Activa el 3D completo: 1) agrega transform-style: preserve-3d en .perfil-card y .cara, 2) eleva .avatar con transform: translateZ(50px), y 3) voltea la tarjeta con rotateY(180deg) en .escena:hover .perfil-card.',
    steps: [
      'Agrega transform-style: preserve-3d; en .perfil-card y también en .cara.',
      'En .avatar agrega transform: translateZ(50px); (y si quieres, translateZ(30px) en .nombre).',
      'En .escena:hover .perfil-card agrega transform: rotateY(180deg); y observa cómo flotan las capas al girar.'
    ],
    checks: [
      {
        in: 'css',
        re: 'transform-style\\s*:\\s*preserve-3d',
        hint: 'Agrega transform-style: preserve-3d; en .perfil-card y en .cara'
      },
      {
        in: 'css',
        re: 'translateZ\\s*\\(\\s*[1-9]\\d*px\\s*\\)',
        hint: 'Eleva una capa interna (como .avatar) usando transform: translateZ(50px);'
      },
      {
        in: 'css',
        re: ':hover[^{]*\\{[^}]*rotateY\\s*\\(\\s*-?180deg\\s*\\)',
        hint: 'En .escena:hover .perfil-card gira con transform: rotateY(180deg);'
      }
    ],
    challenges: [
      'Agrega transform: translateZ(45px) también a .stats en el reverso para que las estadísticas floten por detrás.',
      'Cambia rotateY(180deg) por rotateY(180deg) rotateX(8deg) para un ángulo cinematográfico.'
    ],
    goldenRule: 'Combinar preserve-3d + capas con distintos translateZ convierte una tarjeta normal en un objeto 3D inolvidable.',
    libs: [],
    html: `<div class="escena">
  <div class="perfil-card">
    <div class="cara frente">
      <div class="avatar">🦊</div>
      <h2 class="nombre">Alex Nova</h2>
      <span class="rol">Motion Designer</span>
    </div>
    <div class="cara reverso">
      <h3>Stats 3D</h3>
      <div class="stats">
        <span>⚡ Velocidad · 99</span>
        <span>🎨 Estilo · 100</span>
        <span>🧊 3D · Pro</span>
      </div>
      <span class="badge">ETAPA 2 SUPERADA</span>
    </div>
  </div>
</div>`,
    css: `.escena {
  perspective: 1000px;
  cursor: pointer;
}

.perfil-card {
  position: relative;
  width: 250px;
  height: 310px;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  /* 👇 1. Activa el espacio 3D para las caras */
}

.escena:hover .perfil-card {
  /* 👇 3. Gira la tarjeta media vuelta en Y */
}

.cara {
  position: absolute;
  inset: 0;
  padding: 26px;
  border-radius: 26px;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
  /* 👇 1b. Preserva el 3D también para las capas internas */
}

.frente {
  background: linear-gradient(155deg, #1e1b4b, #4c1d95 60%, #7c3aed);
  border: 2px solid #a78bfa;
}

.reverso {
  background: linear-gradient(155deg, #111827, #312e81);
  border: 2px solid #22d3ee;
  transform: rotateY(180deg);
}

.avatar {
  width: 86px;
  height: 86px;
  border-radius: 24px;
  background: linear-gradient(135deg, #f472b6, #a78bfa);
  display: grid;
  place-items: center;
  font-size: 44px;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
  /* 👇 2. Eleva el avatar en el eje Z para que flote */
}

.nombre {
  margin: 4px 0 0;
  font-size: 22px;
}

.rol {
  font-size: 13px;
  color: #ddd6fe;
  padding: 5px 12px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.14);
}

h3 { margin: 0; color: #67e8f9; font-size: 20px; }

.stats {
  width: 100%;
  display: grid;
  gap: 8px;
  margin: 8px 0;
}

.stats span {
  padding: 8px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 13px;
  text-align: center;
}

.badge {
  margin-top: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 6px 12px;
  border-radius: 99px;
  background: #22d3ee;
  color: #08121a;
}`,
    js: ``,
    solution: {
      css: `.escena {
  perspective: 1000px;
  cursor: pointer;
}

.perfil-card {
  position: relative;
  width: 250px;
  height: 310px;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transform-style: preserve-3d;
}

.escena:hover .perfil-card {
  transform: rotateY(180deg);
}

.cara {
  position: absolute;
  inset: 0;
  padding: 26px;
  border-radius: 26px;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
  transform-style: preserve-3d;
}

.frente {
  background: linear-gradient(155deg, #1e1b4b, #4c1d95 60%, #7c3aed);
  border: 2px solid #a78bfa;
}

.reverso {
  background: linear-gradient(155deg, #111827, #312e81);
  border: 2px solid #22d3ee;
  transform: rotateY(180deg);
}

.avatar {
  width: 86px;
  height: 86px;
  border-radius: 24px;
  background: linear-gradient(135deg, #f472b6, #a78bfa);
  display: grid;
  place-items: center;
  font-size: 44px;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.45);
  transform: translateZ(50px);
}

.nombre {
  margin: 4px 0 0;
  font-size: 22px;
  transform: translateZ(30px);
}

.rol {
  font-size: 13px;
  color: #ddd6fe;
  padding: 5px 12px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.14);
  transform: translateZ(20px);
}

h3 { margin: 0; color: #67e8f9; font-size: 20px; transform: translateZ(35px); }

.stats {
  width: 100%;
  display: grid;
  gap: 8px;
  margin: 8px 0;
  transform: translateZ(45px);
}

.stats span {
  padding: 8px 12px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  font-size: 13px;
  text-align: center;
}

.badge {
  margin-top: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 6px 12px;
  border-radius: 99px;
  background: #22d3ee;
  color: #08121a;
  transform: translateZ(30px);
}`
    }
  }
]);
