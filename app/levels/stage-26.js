// Etapa 16 · El Atajo (anime.js v5) — niveles 151-160
LAB.addLevels([
  {
    id: 251,
    stage: 26,
    title: 'Tu primer hechizo con anime.js',
    hook: 'Acabas de sufrir con matemáticas a mano... ¿y si ahora movieras cosas con 3 líneas?',
    concept: [
      '<b>anime.js</b> es una librería que hace el trabajo pesado por ti: tú solo le dices <b>qué</b> elemento mover y <b>a dónde</b>.',
      'Su comando base es <code>anime.animate(".selector", { x: 220 })</code>. Sin <code>@keyframes</code>, sin <code>requestAnimationFrame</code>.'
    ],
    analogy: 'Si JavaScript puro es armar un motor pieza por pieza, anime.js es apretar el botón de piloto automático.',
    observe: [
      'Mira la cápsula espacial en la pista: su motor brilla, pero todavía no despega.',
      'Arriba ya cargamos <code>anime.js</code> por ti, listo para usarse en el panel JS.'
    ],
    mission: 'Usa <code>anime.animate(".capsula", { x: 240 })</code> para lanzar la cápsula hasta la meta.',
    steps: [
      'Escribe <code>anime.animate(".capsula", { x: 240 });</code> en el panel JS.',
      'Haz click en el botón <b>Relanzar</b> si quieres volver a ver el despegue.'
    ],
    checks: [
      { in: 'js', re: 'anime\\.animate\\s*\\(', hint: 'Llama a anime.animate(...) para iniciar la animación' },
      { in: 'js', re: '\\bx\\s*:', hint: 'Incluye la propiedad x: 240 dentro del objeto de opciones' }
    ],
    challenges: [
      'Agrega <code>y: -40</code> junto a <code>x: 240</code> para que despegue en diagonal.',
      'Cambia <code>x: 240</code> por <code>x: "16rem"</code>: anime.js entiende cualquier unidad CSS.'
    ],
    goldenRule: 'anime.animate(objetivo, destino) resume en una línea lo que antes tomaba veinte.',
    libs: ['anime'],
    html: `<div class="escena">
  <div class="pista">
    <div class="capsula">🚀</div>
    <div class="meta">META</div>
  </div>
  <button id="btn">Relanzar</button>
</div>`,
    css: `.escena { display: grid; gap: 18px; place-items: center; }
.pista {
  position: relative;
  width: 360px;
  height: 90px;
  background: #171b29;
  border: 1px solid #2b344f;
  border-radius: 18px;
  display: flex;
  align-items: center;
  padding: 0 20px;
}
.capsula {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  box-shadow: 0 0 24px rgba(96, 165, 250, 0.55);
  display: grid;
  place-items: center;
  font-size: 26px;
}
.meta {
  margin-left: auto;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #60a5fa;
  border: 1px dashed #60a5fa66;
  padding: 8px 12px;
  border-radius: 10px;
}
button {
  background: #2563eb;
  color: #fff;
  border: none;
  padding: 8px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}`,
    js: `function despegar() {
  // TU TURNO: lanza la cápsula hacia la derecha usando anime.js
}

despegar();
document.getElementById('btn').addEventListener('click', despegar);`,
    solution: {
      js: `function despegar() {
  anime.animate('.capsula', {
    x: [0, 240]
  });
}

despegar();
document.getElementById('btn').addEventListener('click', despegar);`
    }
  },

  {
    id: 252,
    stage: 26,
    title: 'Movimiento con personalidad propia',
    hook: 'Mover algo de A a B es aburrido. ¿Qué lo hace sentir vivo? Giro, escala y rebote elástico.',
    concept: [
      'En el mismo objeto puedes mezclar <code>x</code>, <code>y</code>, <code>rotate</code> (ej. <code>"1turn"</code>) y <code>scale</code>.',
      '<code>duration</code> controla los milisegundos y <code>ease</code> le da personalidad: prueba <code>"outElastic(1, .5)"</code> o <code>"outBack"</code>.'
    ],
    analogy: 'Sin <code>ease</code> tu objeto camina como robot; con <code>outElastic</code> aterriza como gelatina viva.',
    observe: [
      'El emblema azul ya se desplaza a la derecha, pero se ve rígido y sin gracia.',
      'Fíjate qué pasa cuando le das más tiempo y una curva con rebote.'
    ],
    mission: 'Agrega <code>rotate</code>, <code>scale</code>, <code>duration</code> y <code>ease</code> dentro de <code>anime.animate</code> para darle una entrada espectacular al emblema.',
    steps: [
      'Dentro del objeto de <code>anime.animate(".emblema", { ... })</code>, añade <code>rotate: "1turn"</code> y <code>scale: 1.35</code>.',
      'Agrega <code>duration: 1200</code> y <code>ease: "outElastic(1, .5)"</code>.'
    ],
    checks: [
      { in: 'js', re: 'rotate\\s*:', hint: 'Agrega la propiedad rotate (por ejemplo rotate: "1turn" o 360)' },
      { in: 'js', re: 'scale\\s*:', hint: 'Agrega la propiedad scale (por ejemplo scale: 1.35)' },
      { in: 'js', re: 'ease\\s*:', hint: 'Agrega la propiedad ease (por ejemplo ease: "outElastic(1, .5)")' }
    ],
    challenges: [
      'Cambia <code>"outElastic(1, .5)"</code> por <code>"outBounce"</code> para que caiga como pelota.',
      'Añade <code>borderRadius: "50%"</code> para que el cuadrado se convierta en círculo durante el vuelo.'
    ],
    goldenRule: 'Combinar transformaciones + un buen ease convierte un simple movimiento en carácter.',
    libs: ['anime'],
    html: `<div class="escena">
  <div class="emblema">★</div>
  <button id="btn">Repetir</button>
</div>`,
    css: `.escena { display: grid; gap: 36px; place-items: center; }
.emblema {
  width: 74px;
  height: 74px;
  border-radius: 18px;
  background: linear-gradient(135deg, #60a5fa, #a78bfa);
  box-shadow: 0 14px 34px rgba(96, 165, 250, 0.45);
  display: grid;
  place-items: center;
  font-size: 34px;
  color: #fff;
  transform: translateX(-100px);
}
button {
  background: #1e293b;
  color: #93c5fd;
  border: 1px solid #3b82f688;
  padding: 8px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}`,
    js: `function correr() {
  anime.animate('.emblema', {
    x: [-100, 100]
    // TU TURNO: agrega rotate, scale, duration y ease
  });
}

correr();
document.getElementById('btn').addEventListener('click', correr);`,
    solution: {
      js: `function correr() {
  anime.animate('.emblema', {
    x: [-100, 100],
    rotate: [0, '1turn'],
    scale: [0.8, 1.35],
    duration: 1200,
    ease: 'outElastic(1, .5)'
  });
}

correr();
document.getElementById('btn').addEventListener('click', correr);`
    }
  },

  {
    id: 253,
    stage: 26,
    title: 'El péndulo infinito',
    hook: '¿Por qué hacer click en "Repetir" si tu animación puede respirar para siempre?',
    concept: [
      '<code>loop: true</code> hace que la animación se repita sin fin (o pon un número como <code>loop: 3</code>).',
      'Si además añades <code>alternate: true</code>, al llegar al final regresa suavemente hacia atrás en vez de saltar de golpe al inicio.'
    ],
    analogy: '<code>loop</code> solo es teletransportarse al principio; <code>loop + alternate</code> es un columpio que va y vuelve.',
    observe: [
      'El orbe luminoso hace un solo viaje hacia la derecha y se queda congelado.',
      'Con solo dos propiedades booleanas lo convertimos en un movimiento hipnótico continuo.'
    ],
    mission: 'Agrega <code>loop: true</code> y <code>alternate: true</code> dentro de <code>anime.animate</code> para que el orbe oscile sin parar.',
    steps: [
      'Dentro del objeto de <code>anime.animate(".orbe", { ... })</code>, agrega <code>loop: true,</code>.',
      'Justo debajo agrega <code>alternate: true</code>.'
    ],
    checks: [
      { in: 'js', re: 'loop\\s*:\\s*true', hint: 'Agrega loop: true para repetir infinitamente' },
      { in: 'js', re: 'alternate\\s*:\\s*true', hint: 'Agrega alternate: true para que regrese suave en cada vuelta' }
    ],
    challenges: [
      'Agrega <code>loopDelay: 250</code> para que haga una pequeña pausa dramática en cada extremo.',
      'Añade <code>y: [-25, 25]</code> para que flote en diagonal.'
    ],
    goldenRule: 'loop repite; alternate elimina el salto brusco y crea movimiento orgánico.',
    libs: ['anime'],
    html: `<div class="riel">
  <div class="orbe"></div>
</div>`,
    css: `.riel {
  width: 340px;
  height: 12px;
  border-radius: 99px;
  background: #1e2538;
  display: flex;
  align-items: center;
  justify-content: center;
}
.orbe {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #93c5fd, #3b82f6 65%, #1d4ed8);
  box-shadow: 0 0 32px rgba(96, 165, 250, 0.75);
}`,
    js: `anime.animate('.orbe', {
  x: [-130, 130],
  scale: [0.85, 1.2],
  duration: 950,
  ease: 'inOutSine'
  // TU TURNO: haz que se repita sin fin y regrese suave en cada vuelta
});`,
    solution: {
      js: `anime.animate('.orbe', {
  x: [-130, 130],
  scale: [0.85, 1.2],
  duration: 950,
  ease: 'inOutSine',
  loop: true,
  alternate: true
});`
    }
  },

  {
    id: 254,
    stage: 26,
    title: 'Ola de barras con stagger',
    hook: 'Cuando 8 barras se mueven a la vez parecen un ladrillo. Con un retraso escalonado parecen música.',
    concept: [
      '<code>anime.stagger(90)</code> calcula automáticamente el retraso de cada elemento: el primero espera 0 ms, el segundo 90 ms, el tercero 180 ms...',
      'Lo colocas en <code>delay: anime.stagger(90)</code> y anime.js crea una ola perfecta sin escribir bucles.'
    ],
    analogy: 'Es la "ola" en un estadio de fútbol: cada persona se levanta una fracción de segundo después de la anterior.',
    observe: [
      'Mira las 9 barras de neón: suben y bajan todas pegadas como un solo bloque.',
      'Solo tenemos que cambiar una línea (<code>delay</code>) para que cobren ritmo.'
    ],
    mission: 'Cambia <code>delay: 0</code> por <code>delay: anime.stagger(85)</code> para crear una ola fluida en el ecualizador.',
    steps: [
      'Ubica la línea <code>delay: 0,</code> en el panel JS.',
      'Cámbiala por <code>delay: anime.stagger(85),</code>.'
    ],
    checks: [
      { in: 'js', re: 'anime\\.stagger\\s*\\(', hint: 'Usa anime.stagger(85) en la propiedad delay' }
    ],
    challenges: [
      'Prueba <code>anime.stagger(85, { from: "center" })</code> para que la ola nazca desde la barra del medio.',
      'Usa <code>anime.stagger(85, { from: "last" })</code> para invertir la dirección de la ola.'
    ],
    goldenRule: 'stagger convierte un grupo aburrido en una coreografía con una sola línea.',
    libs: ['anime'],
    html: `<div class="eq">
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
</div>`,
    css: `.eq {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 180px;
}
.barra {
  width: 22px;
  height: 46px;
  border-radius: 99px;
  background: linear-gradient(180deg, #38bdf8, #6366f1);
  box-shadow: 0 0 18px rgba(96, 165, 250, 0.45);
}`,
    js: `anime.animate('.barra', {
  scaleY: [1, 3.1],
  duration: 600,
  delay: 0, // TU TURNO: reemplaza el 0 por un retraso escalonado
  ease: 'inOutSine',
  loop: true,
  alternate: true
});`,
    solution: {
      js: `anime.animate('.barra', {
  scaleY: [1, 3.1],
  duration: 600,
  delay: anime.stagger(85),
  ease: 'inOutSine',
  loop: true,
  alternate: true
});`
    }
  },

  {
    id: 255,
    stage: 26,
    title: 'Onda expansiva en cuadrícula',
    hook: '¿Y si en vez de una fila, lanzaras una piedra en el centro de un tablero 2D?',
    concept: [
      '<code>anime.stagger</code> entiende cuadrículas reales si le pasas el tamaño en columnas y filas: <code>{ grid: [7, 5], from: "center" }</code>.',
      'Calcula la distancia radial de cada ficha al centro y dispara una onda circular perfecta.'
    ],
    analogy: 'Es exactamente como tirar una gota en un estanque tranquilo: los anillos se abren desde el centro hacia los bordes.',
    observe: [
      'El tablero de 7 columnas por 5 filas ya se anima, pero en fila india de izquierda a derecha.',
      'Mira qué cambia cuando le dices a <code>stagger</code> que es una cuadrícula.'
    ],
    mission: 'Pasa las opciones <code>{ grid: [7, 5], from: "center" }</code> como segundo argumento de <code>anime.stagger(...)</code>.',
    steps: [
      'Busca <code>delay: anime.stagger(40),</code> en el panel JS.',
      'Cámbialo por <code>delay: anime.stagger(75, { grid: [7, 5], from: "center" }),</code>.'
    ],
    checks: [
      { in: 'js', re: 'grid\\s*:\\s*\\[', hint: 'Agrega grid: [7, 5] dentro de las opciones de anime.stagger' },
      { in: 'js', re: 'from\\s*:\\s*[\'"]center[\'"]', hint: 'Agrega from: "center" para que la onda nazca desde el medio' }
    ],
    challenges: [
      'Cambia <code>from: "center"</code> por <code>from: 0</code> (la esquina superior izquierda) o <code>from: 34</code>.',
      'Agrega <code>axis: "x"</code> o <code>axis: "y"</code> dentro de las opciones de stagger para ver olas rectas.'
    ],
    goldenRule: 'Con grid y from: "center", cualquier cuadrícula responde como un estanque vivo.',
    libs: ['anime'],
    html: `<div class="tablero" id="tablero"></div>`,
    css: `.tablero {
  display: grid;
  grid-template-columns: repeat(7, 34px);
  gap: 10px;
}
.ficha {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: linear-gradient(135deg, #60a5fa, #818cf8);
  box-shadow: 0 0 12px rgba(96, 165, 250, 0.35);
}`,
    js: `const tablero = document.getElementById('tablero');
for (let i = 0; i < 35; i++) {
  const div = document.createElement('div');
  div.className = 'ficha';
  tablero.appendChild(div);
}

anime.animate('.ficha', {
  scale: [1, 0.25, 1],
  rotate: [0, 90, 0],
  duration: 900,
  delay: anime.stagger(40), // TU TURNO: configura la cuadrícula 7x5 desde el centro
  ease: 'inOutQuad',
  loop: true
});`,
    solution: {
      js: `const tablero = document.getElementById('tablero');
for (let i = 0; i < 35; i++) {
  const div = document.createElement('div');
  div.className = 'ficha';
  tablero.appendChild(div);
}

anime.animate('.ficha', {
  scale: [1, 0.25, 1],
  rotate: [0, 90, 0],
  duration: 900,
  delay: anime.stagger(75, { grid: [7, 5], from: 'center' }),
  ease: 'inOutQuad',
  loop: true
});`
    }
  },

  {
    id: 256,
    stage: 26,
    title: 'Coreografía paso a paso con keyframes',
    hook: '¿Quieres que un mismo elemento haga 4 acrobacias seguidas sin crear 4 animaciones?',
    concept: [
      'Con la propiedad <code>keyframes: [ ... ]</code> le das a <code>anime.animate</code> una lista de paradas en orden.',
      'Cada parada es un objeto con sus propios cambios y duración: <code>{ x: 140, duration: 500 }</code>.'
    ],
    analogy: 'Es como marcar paradas en un GPS: primero ve a la derecha, luego sube, después gira y al final vuelve a casa.',
    observe: [
      'La nave solo va y viene en línea recta hacia la derecha.',
      'Vamos a darle un recorrido rectangular acrobático alrededor del radar.'
    ],
    mission: 'Reemplaza el movimiento simple por un array <code>keyframes: [ ... ]</code> con al menos 4 paradas para que la nave recorra un circuito completo.',
    steps: [
      'Dentro de <code>anime.animate(".nave", { ... })</code>, reemplaza <code>x: 160</code> por <code>keyframes: [ ... ]</code>.',
      'Escribe 4 paradas: <code>{ x: 140, rotate: 90 }</code>, <code>{ y: 110, rotate: 180 }</code>, <code>{ x: 0, rotate: 270 }</code> y <code>{ y: 0, rotate: 360 }</code>.'
    ],
    checks: [
      { in: 'js', re: 'keyframes\\s*:\\s*\\[', hint: 'Define una lista keyframes: [ { ... }, { ... } ] dentro de anime.animate' }
    ],
    challenges: [
      'Ponle <code>scale: 1.4</code> en una de las paradas para que haga un salto hacia la cámara.',
      'Dale una <code>duration</code> distinta a cada parada (una lenta y otra turbo).'
    ],
    goldenRule: 'keyframes encadena varias paradas del mismo elemento en un solo bloque limpio.',
    libs: ['anime'],
    html: `<div class="radar">
  <div class="nave">▲</div>
</div>`,
    css: `.radar {
  position: relative;
  width: 240px;
  height: 210px;
  border: 1px dashed #3b82f655;
  border-radius: 20px;
  background: radial-gradient(circle, #172038, #0f1320);
  padding: 24px;
}
.nave {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: linear-gradient(135deg, #38bdf8, #3b82f6);
  box-shadow: 0 0 22px rgba(56, 189, 248, 0.6);
  display: grid;
  place-items: center;
  font-size: 20px;
  color: #fff;
}`,
    js: `anime.animate('.nave', {
  // TU TURNO: reemplaza este destino simple por una lista de paradas acrobáticas
  x: 140,
  duration: 1800,
  ease: 'inOutQuad',
  loop: true
});`,
    solution: {
      js: `anime.animate('.nave', {
  keyframes: [
    { x: 145, rotate: 90,  duration: 500 },
    { y: 115, rotate: 180, duration: 500 },
    { x: 0,   rotate: 270, duration: 500 },
    { y: 0,   rotate: 360, duration: 500 }
  ],
  ease: 'inOutQuad',
  loop: true
});`
    }
  },

  {
    id: 257,
    stage: 26,
    title: 'Escenas en fila con Timeline',
    hook: 'Cuando animas 3 cosas distintas a la vez se atropellan. Necesitas un director de escena.',
    concept: [
      '<code>anime.createTimeline()</code> crea una línea de tiempo donde cada <code>.add(selector, opciones)</code> espera a que termine la anterior.',
      'Puedes pasar un tercer parámetro como <code>"-=250"</code> para que una escena empiece 250 ms antes de que acabe la previa y todo fluya sin pausas muertas.'
    ],
    analogy: 'Es como una carrera de relevos: el segundo corredor sale justo cuando llega el primero, no todos al mismo tiempo.',
    observe: [
      'Mira la tarjeta de logro: la medalla, el texto y la barra de progreso aparecen todos atropellados al mismo instante.',
      'Al pasarlos a una timeline, cada pieza tendrá su momento de gloria.'
    ],
    mission: 'Crea una línea de tiempo con <code>anime.createTimeline(...)</code> y encadena las tres animaciones (<code>.medalla</code>, <code>.texto</code> y <code>.progreso</code>) usando <code>.add(...)</code>.',
    steps: [
      'Crea <code>const tl = anime.createTimeline({ defaults: { ease: "outBack", duration: 600 } });</code>.',
      'Encadena <code>tl.add(".medalla", { scale: [0, 1], rotate: [-180, 0] })</code>.',
      'Encadena <code>.add(".texto", { opacity: [0, 1], y: [20, 0] }, "-=250")</code> y <code>.add(".progreso", { scaleX: [0, 1] }, "-=200")</code>.'
    ],
    checks: [
      { in: 'js', re: 'anime\\.createTimeline\\s*\\(', hint: 'Crea una línea de tiempo con anime.createTimeline(...)' },
      { in: 'js', re: '\\.add\\s*\\(', hint: 'Encadena cada escena usando .add(selector, opciones)' }
    ],
    challenges: [
      'Agrega <code>loop: true, loopDelay: 900</code> dentro de <code>createTimeline({ ... })</code> para que la tarjeta se repita sola.',
      'Cambia <code>"-=250"</code> por <code>"+=300"</code> para sentir la diferencia entre solapar y pausar.'
    ],
    goldenRule: 'Una timeline ordena distintos elementos en secuencia y los solapa con "-=ms" para ritmo natural.',
    libs: ['anime'],
    html: `<div class="escena">
  <div class="logro">
    <div class="medalla">🏆</div>
    <div class="texto">
      <strong>¡NIVEL DESBLOQUEADO!</strong>
      <small>Maestro de Timelines</small>
    </div>
    <div class="barra-bg"><div class="progreso"></div></div>
  </div>
  <button id="btn">Repetir intro</button>
</div>`,
    css: `.escena { display: grid; gap: 20px; place-items: center; }
.logro {
  width: 310px;
  padding: 22px;
  border-radius: 20px;
  background: #171c2c;
  border: 1px solid #2e3b5c;
  display: grid;
  gap: 14px;
  justify-items: center;
  text-align: center;
}
.medalla {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: linear-gradient(135deg, #facc15, #f97316);
  display: grid;
  place-items: center;
  font-size: 32px;
  box-shadow: 0 0 26px rgba(250, 204, 21, 0.45);
}
.texto strong { display: block; font-size: 16px; color: #f8fafc; }
.texto small { color: #93c5fd; font-size: 13px; }
.barra-bg {
  width: 100%;
  height: 10px;
  background: #0e121f;
  border-radius: 99px;
  overflow: hidden;
}
.progreso {
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, #60a5fa, #34d399);
  transform-origin: left center;
}
button {
  background: #2563eb;
  color: #fff;
  border: none;
  padding: 8px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}`,
    js: `function reproducir() {
  // TU TURNO: reemplaza estos 3 bloques sueltos por una línea de tiempo encadenada
  anime.animate('.medalla', { scale: [0, 1], rotate: [-180, 0], duration: 600, ease: 'outBack' });
  anime.animate('.texto', { opacity: [0, 1], y: [20, 0], duration: 500, ease: 'outQuad' });
  anime.animate('.progreso', { scaleX: [0, 1], duration: 700, ease: 'outExpo' });
}

reproducir();
document.getElementById('btn').addEventListener('click', reproducir);`,
    solution: {
      js: `function reproducir() {
  anime.createTimeline({
    defaults: { ease: 'outBack', duration: 600 }
  })
    .add('.medalla', { scale: [0, 1], rotate: [-180, 0] })
    .add('.texto', { opacity: [0, 1], y: [20, 0], ease: 'outQuad' }, '-=250')
    .add('.progreso', { scaleX: [0, 1], ease: 'outExpo' }, '-=200');
}

reproducir();
document.getElementById('btn').addEventListener('click', reproducir);`
    }
  },

  {
    id: 258,
    stage: 26,
    title: 'Control remoto del tiempo',
    hook: '¿Y si pudieras pausar, reproducir y rebobinar una animación con el dedo como si fuera un video?',
    concept: [
      'Cada animación que creas con <code>anime.animate</code> devuelve un objeto controlador con métodos <code>.play()</code>, <code>.pause()</code> y <code>.seek(milisegundos)</code>.',
      'Con un slider HTML (<code>&lt;input type="range"&gt;</code>) multiplicas su porcentaje por <code>anim.duration</code> y viajas a cualquier instante exacto.'
    ],
    analogy: 'Es exactamente la barra de tiempo de YouTube: arrastras el punto y la escena salta al milisegundo que elijas.',
    observe: [
      'El cohete cruza de planeta en planeta en bucle.',
      'Abajo tienes botones de Play, Pausa y una barra deslizante, pero todavía no hacen nada.'
    ],
    mission: 'Conecta los botones a <code>anim.play()</code> y <code>anim.pause()</code>, y el evento <code>input</code> del slider a <code>anim.seek(...)</code>.',
    steps: [
      'Al hacer click en <code>#play</code>, llama a <code>anim.play()</code>.',
      'Al hacer click en <code>#pause</code>, llama a <code>anim.pause()</code>.',
      'En el evento <code>input</code> de <code>#slider</code>, llama a <code>anim.pause()</code> y <code>anim.seek(anim.duration * (slider.value / 100))</code>.'
    ],
    checks: [
      { in: 'js', re: '\\.play\\s*\\(', hint: 'Conecta el botón Play usando anim.play()' },
      { in: 'js', re: '\\.pause\\s*\\(', hint: 'Conecta el botón Pausa usando anim.pause()' },
      { in: 'js', re: '\\.seek\\s*\\(', hint: 'Usa anim.seek(...) dentro del evento input del slider' }
    ],
    challenges: [
      'Agrega un botón <b>Reversa</b> que llame a <code>anim.reverse()</code>.',
      'Cambia <code>anim.playbackRate = 2</code> para poner la animación en cámara rápida.'
    ],
    goldenRule: 'Guardar el resultado de anime.animate te da control total del tiempo: play, pause y seek.',
    libs: ['anime'],
    html: `<div class="panel">
  <div class="espacio">
    <span class="planeta">🪐</span>
    <div class="cohete">🛸</div>
    <span class="planeta">🌍</span>
  </div>
  <input id="slider" type="range" min="0" max="100" value="0" />
  <div class="controles">
    <button id="play">▶ Play</button>
    <button id="pause">⏸ Pausa</button>
  </div>
</div>`,
    css: `.panel { display: grid; gap: 18px; width: 380px; }
.espacio {
  position: relative;
  height: 110px;
  border-radius: 18px;
  background: radial-gradient(circle at 50% 50%, #192138, #0c101b);
  border: 1px solid #2b3554;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  overflow: hidden;
}
.planeta { font-size: 32px; }
.cohete {
  position: absolute;
  left: 56px;
  font-size: 34px;
  filter: drop-shadow(0 0 12px #60a5fa);
}
input[type="range"] { width: 100%; accent-color: #60a5fa; cursor: pointer; }
.controles { display: flex; gap: 10px; justify-content: center; }
button {
  background: #1e293b;
  color: #e2e8f0;
  border: 1px solid #3b82f688;
  padding: 8px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}
button:hover { background: #2563eb; }`,
    js: `const slider = document.getElementById('slider');
const btnPlay = document.getElementById('play');
const btnPause = document.getElementById('pause');

const anim = anime.animate('.cohete', {
  x: [0, 230],
  y: [0, -28, 0],
  rotate: [-15, 15, -15],
  duration: 2400,
  ease: 'inOutSine',
  loop: true,
  alternate: true,
  onUpdate: (self) => {
    slider.value = Math.round(self.progress * 100);
  }
});

// TU TURNO: conecta btnPlay, btnPause y slider para controlar el tiempo de anim
`,
    solution: {
      js: `const slider = document.getElementById('slider');
const btnPlay = document.getElementById('play');
const btnPause = document.getElementById('pause');

const anim = anime.animate('.cohete', {
  x: [0, 230],
  y: [0, -28, 0],
  rotate: [-15, 15, -15],
  duration: 2400,
  ease: 'inOutSine',
  loop: true,
  alternate: true,
  onUpdate: (self) => {
    slider.value = Math.round(self.progress * 100);
  }
});

btnPlay.addEventListener('click', () => anim.play());
btnPause.addEventListener('click', () => anim.pause());
slider.addEventListener('input', () => {
  anim.pause();
  anim.seek(anim.duration * (slider.value / 100));
});`
    }
  },

  {
    id: 259,
    stage: 26,
    title: 'Trazos vivos y formas mutantes en SVG',
    hook: '¿Recuerdas sufrir calculando stroke-dasharray? anime.js lo hace con 2 superpoderes SVG.',
    concept: [
      '<code>anime.svg.createDrawable(".trazo")</code> prepara cualquier línea SVG para dibujarse animando <code>draw: ["0 0", "0 1"]</code>.',
      '<code>anime.svg.morphTo("#destino")</code> transforma el atributo <code>d</code> de un <code>&lt;path&gt;</code> en otro suavemente, sin importar cuántos puntos tengan.'
    ],
    analogy: '<code>createDrawable</code> es un marcador invisible que dibuja el contorno; <code>morphTo</code> es plastilina líquida que cambia de figura.',
    observe: [
      'El emblema SVG ya respira con un leve pulso de escala.',
      'Su anillo exterior está fijo y la estrella central nunca cambia de forma (aunque la forma destino ya vive oculta en el SVG).'
    ],
    mission: 'Dibuja el anillo usando <code>anime.svg.createDrawable(".anillo")</code> con <code>draw</code>, y transforma <code>#formaA</code> en <code>#formaB</code> con <code>anime.svg.morphTo("#formaB")</code>.',
    steps: [
      'Llama a <code>anime.animate(anime.svg.createDrawable(".anillo"), { draw: ["0 0", "0 1"], duration: 1600, loop: true, alternate: true, ease: "inOutSine" });</code>.',
      'Llama a <code>anime.animate("#formaA", { d: anime.svg.morphTo("#formaB"), duration: 1400, loop: true, alternate: true, ease: "inOutQuad" });</code>.'
    ],
    checks: [
      { in: 'js', re: 'createDrawable\\s*\\(', hint: 'Usa anime.svg.createDrawable(".anillo") para animar el trazo SVG' },
      { in: 'js', re: 'morphTo\\s*\\(', hint: 'Usa anime.svg.morphTo("#formaB") en la propiedad d de #formaA' }
    ],
    challenges: [
      'Cambia <code>draw: ["0 0", "0 1"]</code> por <code>draw: ["0 0.25", "0.75 1"]</code> para que un segmento luminoso recorra el anillo.',
      'Agrega <code>fill: ["#60a5fa", "#f472b6"]</code> en la animación del morph para que también cambie de color al mutar.'
    ],
    goldenRule: 'createDrawable dibuja trazos sin medir longitudes; morphTo funde cualquier path en otro.',
    libs: ['anime'],
    html: `<svg viewBox="0 0 220 220" width="240" height="240" class="emblema">
  <circle class="anillo" cx="110" cy="110" r="92" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" />
  <path id="formaA" fill="#60a5fa" d="M110 38 L131 82 L180 88 L144 121 L153 170 L110 146 L67 170 L76 121 L40 88 L89 82 Z" />
  <path id="formaB" opacity="0" d="M110 35 L178 110 L110 185 L42 110 Z" />
</svg>`,
    css: `.emblema {
  filter: drop-shadow(0 0 22px rgba(96, 165, 250, 0.45));
}`,
    js: `// Pulso suave inicial
anime.animate('.emblema', {
  scale: [0.96, 1.04],
  duration: 1800,
  ease: 'inOutSine',
  loop: true,
  alternate: true
});

// TU TURNO:
// 1) Dibuja el contorno .anillo usando el helper SVG de dibujo
// 2) Transforma #formaA hacia #formaB usando el helper SVG de morfosis
`,
    solution: {
      js: `anime.animate('.emblema', {
  scale: [0.96, 1.04],
  duration: 1800,
  ease: 'inOutSine',
  loop: true,
  alternate: true
});

anime.animate(anime.svg.createDrawable('.anillo'), {
  draw: ['0 0', '0 1'],
  duration: 1600,
  ease: 'inOutSine',
  loop: true,
  alternate: true
});

anime.animate('#formaA', {
  d: anime.svg.morphTo('#formaB'),
  fill: ['#60a5fa', '#f472b6'],
  duration: 1400,
  ease: 'inOutQuad',
  loop: true,
  alternate: true
});`
    }
  },

  {
    id: 260,
    stage: 26,
    title: 'JEFE: Intro cinematográfica de marca',
    hook: 'Es tu examen final de anime.js: arma una intro de logo digna de estudio de cine.',
    concept: [
      '<code>anime.splitText(".titulo", { chars: true })</code> parte una frase en letras individuales (<code>.chars</code>) para animarlas una por una.',
      'Al juntar <code>createDrawable</code> + <code>splitText</code> + <code>stagger</code> dentro de una <code>createTimeline</code>, logras una intro profesional en menos de 20 líneas.'
    ],
    analogy: 'Es como los créditos de inicio de una película: primero se dibuja el símbolo, luego caen las letras con ritmo y al final aparece el lema.',
    observe: [
      'Mira la pantalla de marca <b>NOVA LAB</b>: el emblema, el título y el subtítulo ya están listos y centrados.',
      'Solo les falta la coreografía de entrada para sentirse vivos.'
    ],
    mission: 'Divide el título con <code>anime.splitText(".titulo", { chars: true })</code> y usa <code>anime.createTimeline</code> + <code>anime.stagger</code> para animar primero el logo SVG, luego las letras una a una y al final el subtítulo.',
    steps: [
      'Divide el texto una sola vez: <code>const { chars } = anime.splitText(".titulo", { chars: true });</code>.',
      'Dentro de <code>reproducir()</code>, crea <code>const tl = anime.createTimeline();</code>.',
      'Encadena: 1) <code>tl.add(anime.svg.createDrawable(".trazo"), { draw: ["0 0", "0 1"], duration: 900, ease: "inOutQuad" })</code>, 2) <code>.add(chars, { y: [40, 0], opacity: [0, 1], delay: anime.stagger(55), ease: "outBack" }, "-=300")</code>, 3) <code>.add(".subtitulo", { opacity: [0, 1], letterSpacing: ["0.6em", "0.25em"] }, "-=200")</code>.'
    ],
    checks: [
      { in: 'js', re: 'splitText\\s*\\(', hint: 'Usa anime.splitText(".titulo", { chars: true }) para separar las letras' },
      { in: 'js', re: 'createTimeline\\s*\\(', hint: 'Orquesta toda la intro dentro de anime.createTimeline()' },
      { in: 'js', re: 'stagger\\s*\\(', hint: 'Usa anime.stagger(...) para que las letras entren una tras otra' }
    ],
    challenges: [
      'Haz que cada letra entre también rotando con <code>rotate: [-25, 0]</code>.',
      'Agrega al final de la timeline un brillo extra en el emblema con <code>scale: [1, 1.12, 1]</code>.'
    ],
    goldenRule: 'Timeline + splitText + stagger + SVG: el combo definitivo de anime.js para intros memorables.',
    libs: ['anime'],
    html: `<div class="intro">
  <svg class="logo" viewBox="0 0 120 120" width="92" height="92">
    <polygon class="trazo" points="60,8 110,36 110,84 60,112 10,84 10,36" fill="none" stroke="#60a5fa" stroke-width="5" stroke-linejoin="round" />
    <path class="trazo" d="M38 78 L38 42 L82 78 L82 42" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  <h1 class="titulo">NOVA LAB</h1>
  <p class="subtitulo">ANIMACIÓN EN VIVO</p>
  <button id="btn">↻ Repetir intro</button>
</div>`,
    css: `.intro {
  display: grid;
  justify-items: center;
  gap: 10px;
  text-align: center;
}
.logo {
  filter: drop-shadow(0 0 22px rgba(96, 165, 250, 0.55));
}
.titulo {
  margin: 4px 0 0;
  font-size: 42px;
  font-weight: 900;
  letter-spacing: 4px;
  color: #f8fafc;
}
.titulo span { display: inline-block; }
.subtitulo {
  margin: 0 0 14px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.25em;
  color: #60a5fa;
}
button {
  background: #1e293b;
  color: #93c5fd;
  border: 1px solid #3b82f688;
  padding: 8px 18px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}
button:hover { background: #2563eb; color: #fff; }`,
    js: `// TU TURNO:
// 1) Separa las letras de .titulo para animarlas una por una
// 2) Orquesta el trazo del logo, las letras escalonadas y el subtítulo en una línea de tiempo

function reproducir() {
  anime.animate('.logo', {
    scale: [0.92, 1],
    duration: 600,
    ease: 'outQuad'
  });
}

reproducir();
document.getElementById('btn').addEventListener('click', reproducir);`,
    solution: {
      js: `const { chars } = anime.splitText('.titulo', { chars: true });

function reproducir() {
  const tl = anime.createTimeline();

  tl.add(anime.svg.createDrawable('.trazo'), {
    draw: ['0 0', '0 1'],
    duration: 900,
    ease: 'inOutQuad'
  })
  .add(chars, {
    y: [40, 0],
    opacity: [0, 1],
    rotate: [-18, 0],
    duration: 550,
    delay: anime.stagger(55),
    ease: 'outBack'
  }, '-=300')
  .add('.subtitulo', {
    opacity: [0, 1],
    y: [12, 0],
    duration: 500,
    ease: 'outQuad'
  }, '-=200');
}

reproducir();
document.getElementById('btn').addEventListener('click', reproducir);`
    }
  }
]);
