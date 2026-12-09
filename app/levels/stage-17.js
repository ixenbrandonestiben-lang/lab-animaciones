// Etapa 7 · El Motor Autónomo (CSS Keyframes) — niveles 61-70
LAB.addLevels([
  {
    id: 161,
    stage: 17,
    title: 'El fantasma que flota',
    hook: 'Hasta ahora tus cosas solo se mueven si las tocas. ¿Y si cobran vida solas?',
    concept: [
      'Con <code>@keyframes</code> escribes el guion de una película cuadro por cuadro (de <code>0%</code> a <code>100%</code>).',
      'Luego le pegas ese guion a un elemento con la propiedad <code>animation</code> y ya tiene motor propio.'
    ],
    analogy: 'Es como un juguete de cuerda: defines los pasos una vez y se mueve sin que le pongas el dedo encima.',
    observe: [
      'Mira al fantasma: brilla y reacciona si le pasas el mouse, pero está quieto en el aire.',
      'Fíjate en la sombra debajo: está esperando a que empiece a levitar.'
    ],
    mission: 'Crea un <code>@keyframes flotar</code> que mueva el fantasma arriba y abajo con <code>translateY</code>, y aplícalo a <code>.fantasma</code> con <code>animation</code>.',
    steps: [
      'Al final del CSS, escribe <code>@keyframes flotar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-22px); } }</code>.',
      'Dentro de <code>.fantasma</code>, agrega <code>animation: flotar 2.4s ease-in-out infinite;</code>.'
    ],
    checks: [
      { in: 'css', re: '@keyframes\\s+[\\w-]+', hint: 'Define una regla @keyframes con un nombre (ej. @keyframes flotar)' },
      { in: 'css', re: 'animation\\s*:', hint: 'Aplica la propiedad animation dentro de .fantasma' },
      { in: 'css', re: 'translateY\\s*\\(', hint: 'Usa translateY(...) dentro de tus @keyframes para que suba y baje' }
    ],
    challenges: [
      'Cambia <code>-22px</code> por <code>-45px</code> y agrega un leve <code>rotate(6deg)</code> en el <code>50%</code>.',
      'Anima también <code>.sombra</code> para que se haga más chica cuando el fantasma sube.'
    ],
    goldenRule: 'transition reacciona a ti; @keyframes + animation vive solo.',
    libs: [],
    html: `<div class="escena">
  <div class="fantasma">
    <div class="ojos"><span></span><span></span></div>
    <div class="cola"><i></i><i></i><i></i></div>
  </div>
  <div class="sombra"></div>
</div>`,
    css: `.escena {
  display: grid;
  place-items: center;
  gap: 26px;
}

.fantasma {
  position: relative;
  width: 110px;
  height: 126px;
  border-radius: 55px 55px 18px 18px;
  background: linear-gradient(180deg, #fff 0%, #f9a8d4 100%);
  box-shadow: 0 0 36px rgba(244, 114, 182, 0.55);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: filter 0.3s;
}

.fantasma:hover {
  filter: brightness(1.15);
}

.ojos {
  display: flex;
  gap: 20px;
  margin-top: -18px;
}

.ojos span {
  width: 15px;
  height: 20px;
  border-radius: 50%;
  background: #11131a;
  box-shadow: inset 3px 3px 0 #fff;
}

.cola {
  position: absolute;
  bottom: -10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
}

.cola i {
  width: 36px;
  height: 24px;
  border-radius: 50%;
  background: #f9a8d4;
}

.sombra {
  width: 84px;
  height: 16px;
  border-radius: 50%;
  background: rgba(244, 114, 182, 0.25);
  filter: blur(4px);
}`,
    js: ``,
    solution: {
      css: `.escena {
  display: grid;
  place-items: center;
  gap: 26px;
}

.fantasma {
  position: relative;
  width: 110px;
  height: 126px;
  border-radius: 55px 55px 18px 18px;
  background: linear-gradient(180deg, #fff 0%, #f9a8d4 100%);
  box-shadow: 0 0 36px rgba(244, 114, 182, 0.55);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: filter 0.3s;
  animation: flotar 2.4s ease-in-out infinite;
}

.fantasma:hover {
  filter: brightness(1.15);
}

.ojos {
  display: flex;
  gap: 20px;
  margin-top: -18px;
}

.ojos span {
  width: 15px;
  height: 20px;
  border-radius: 50%;
  background: #11131a;
  box-shadow: inset 3px 3px 0 #fff;
}

.cola {
  position: absolute;
  bottom: -10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
}

.cola i {
  width: 36px;
  height: 24px;
  border-radius: 50%;
  background: #f9a8d4;
}

.sombra {
  width: 84px;
  height: 16px;
  border-radius: 50%;
  background: rgba(244, 114, 182, 0.25);
  filter: blur(4px);
}

@keyframes flotar {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-22px); }
}`
    }
  },
  {
    id: 162,
    stage: 17,
    title: 'Latido de corazón',
    hook: 'Un corazón real no crece y se encoge aburrido: hace "¡pum-pum... pausa!".',
    concept: [
      'En <code>@keyframes</code> no estás limitado a principio y fin: puedes poner todos los porcentajes que quieras (<code>14%</code>, <code>28%</code>, <code>42%</code>, <code>70%</code>...).',
      'Cada porcentaje es una parada exacta en el tiempo. Así creas ritmos con personalidad.'
    ],
    analogy: 'Es como una partitura musical: los porcentajes dicen exactamente en qué golpe suena el tambor y cuándo hay silencio.',
    observe: [
      'Mira el corazón ahora: solo tiene <code>0%</code> y <code>100%</code>, así que se infla lento y regresa de golpe.',
      'Imagina el ritmo real: golpe rápido, baja un poco, segundo golpe más fuerte y descanso largo.'
    ],
    mission: 'Agrega paradas intermedias (como <code>14%</code>, <code>28%</code>, <code>42%</code> y <code>70%</code>) en <code>@keyframes latir</code> para lograr el doble latido con pausa.',
    steps: [
      'En <code>@keyframes latir</code>, deja <code>0%</code> y <code>100%</code> en <code>scale(1)</code>.',
      'Agrega <code>14% { transform: scale(1.25); }</code> y <code>28% { transform: scale(1); }</code> para el primer golpe.',
      'Agrega <code>42% { transform: scale(1.32); }</code> y <code>70% { transform: scale(1); }</code> para el segundo golpe y el descanso.'
    ],
    checks: [
      { in: 'css', re: '(1[0-9]|2[0-9]|3[0-9])%', hint: 'Agrega un porcentaje temprano (ej. 14% o 25%) dentro de @keyframes latir' },
      { in: 'css', re: '(4[0-9]|5[0-9]|6[0-9]|7[0-9])%', hint: 'Agrega otro porcentaje intermedio (ej. 42% o 70%) para el segundo golpe y la pausa' }
    ],
    challenges: [
      'Baja la duración de <code>1.3s</code> a <code>0.6s</code>: ¡taquicardia instantánea!',
      'Aumenta el <code>drop-shadow</code> justo en el <code>42%</code> para que brille con cada latido.'
    ],
    goldenRule: 'Los porcentajes intermedios convierten un movimiento robótico en un ritmo vivo.',
    libs: [],
    html: `<div class="monitor">
  <div class="corazon"></div>
  <span class="bpm">72 BPM</span>
</div>`,
    css: `.monitor {
  display: grid;
  place-items: center;
  gap: 34px;
}

.corazon {
  position: relative;
  width: 84px;
  height: 84px;
  background: #f43f5e;
  transform: rotate(-45deg);
  filter: drop-shadow(0 0 24px rgba(244, 63, 94, 0.7));
  animation: latir 1.3s ease-in-out infinite;
}

.corazon::before,
.corazon::after {
  content: '';
  position: absolute;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: #f43f5e;
}

.corazon::before { top: -42px; left: 0; }
.corazon::after  { top: 0; left: 42px; }

.bpm {
  font-size: 14px;
  letter-spacing: 3px;
  color: #fda4af;
  font-weight: 700;
}

@keyframes latir {
  0%   { transform: rotate(-45deg) scale(1); }
  100% { transform: rotate(-45deg) scale(1.28); }
}`,
    js: ``,
    solution: {
      css: `.monitor {
  display: grid;
  place-items: center;
  gap: 34px;
}

.corazon {
  position: relative;
  width: 84px;
  height: 84px;
  background: #f43f5e;
  transform: rotate(-45deg);
  filter: drop-shadow(0 0 24px rgba(244, 63, 94, 0.7));
  animation: latir 1.3s ease-in-out infinite;
}

.corazon::before,
.corazon::after {
  content: '';
  position: absolute;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: #f43f5e;
}

.corazon::before { top: -42px; left: 0; }
.corazon::after  { top: 0; left: 42px; }

.bpm {
  font-size: 14px;
  letter-spacing: 3px;
  color: #fda4af;
  font-weight: 700;
}

@keyframes latir {
  0%, 100% { transform: rotate(-45deg) scale(1); }
  14%      { transform: rotate(-45deg) scale(1.24); }
  28%      { transform: rotate(-45deg) scale(1); }
  42%      { transform: rotate(-45deg) scale(1.32); }
  70%      { transform: rotate(-45deg) scale(1); }
}`
    }
  },
  {
    id: 163,
    stage: 17,
    title: 'Ping-pong sin teletransporte',
    hook: '¿Ves ese salto feo cuando la esfera llega al final? Arreglémoslo en dos palabras.',
    concept: [
      '<code>animation-iteration-count</code> decide cuántas veces se repite la animación: un número (como <code>3</code>) o <code>infinite</code> para siempre.',
      '<code>animation-direction: alternate</code> hace que en las vueltas pares se reproduzca al revés: ida y vuelta suave, sin cortar.'
    ],
    analogy: 'Sin alternate es un tren que se teletransporta a la estación inicial; con alternate es una pelota de ping-pong.',
    observe: [
      'Observa la esfera neón: cruza la pista 3 veces, se teletransporta al inicio en cada vuelta y luego se rinde.',
      'Fíjate en lo brusco que se ve el corte al llegar a la derecha.'
    ],
    mission: 'Haz que la esfera rebote de lado a lado para siempre usando <code>infinite</code> y <code>alternate</code> en <code>.esfera</code>.',
    steps: [
      'En <code>.esfera</code>, cambia <code>animation-iteration-count: 3;</code> por <code>infinite</code>.',
      'Agrega <code>animation-direction: alternate;</code> (o escríbelo todo junto en <code>animation</code>).'
    ],
    checks: [
      { in: 'css', re: 'infinite', hint: 'Cambia el número de repeticiones a infinite' },
      { in: 'css', re: 'alternate', hint: 'Agrega alternate para que regrese suavemente de derecha a izquierda' }
    ],
    challenges: [
      'Prueba <code>alternate-reverse</code>: ahora arranca desde la derecha.',
      'Cambia <code>ease-in-out</code> por <code>cubic-bezier(0.68, -0.4, 0.32, 1.4)</code> para que rebote contra los topes.'
    ],
    goldenRule: 'infinite mantiene el motor encendido; alternate elimina el salto al volver.',
    libs: [],
    html: `<div class="pista">
  <div class="esfera"></div>
</div>`,
    css: `.pista {
  position: relative;
  width: 320px;
  height: 54px;
  padding: 7px;
  border-radius: 999px;
  background: #1b1f2e;
  border: 2px solid #313854;
  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.6);
}

.esfera {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fff, #f472b6 55%, #a855f7);
  box-shadow: 0 0 22px #f472b6;
  animation-name: cruzar;
  animation-duration: 1.1s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: 3;
}

@keyframes cruzar {
  from { transform: translateX(0); }
  to   { transform: translateX(266px); }
}`,
    js: ``,
    solution: {
      css: `.pista {
  position: relative;
  width: 320px;
  height: 54px;
  padding: 7px;
  border-radius: 999px;
  background: #1b1f2e;
  border: 2px solid #313854;
  box-shadow: inset 0 0 18px rgba(0, 0, 0, 0.6);
}

.esfera {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #fff, #f472b6 55%, #a855f7);
  box-shadow: 0 0 22px #f472b6;
  animation-name: cruzar;
  animation-duration: 1.1s;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

@keyframes cruzar {
  from { transform: translateX(0); }
  to   { transform: translateX(266px); }
}`
    }
  },
  {
    id: 164,
    stage: 17,
    title: 'Quedarse en la meta',
    hook: 'La medalla entra triunfal... y al segundo siguiente se cae de vuelta. ¿Por qué?',
    concept: [
      'Cuando una animación termina, CSS le quita los estilos del <code>@keyframes</code> y el elemento regresa a como estaba antes.',
      'Con <code>animation-fill-mode: forwards</code> le dices: "cuando llegues al 100%, quédate ahí".'
    ],
    analogy: 'Es como ponerle freno de mano al estacionarte en una subida: sin él, el auto se desliza hacia atrás.',
    observe: [
      'Presiona el botón "Repetir" y mira cómo la medalla sube y brilla... pero al terminar vuelve a caerse apagada.',
      'Ese "regreso" ocurre porque falta <code>fill-mode</code>.'
    ],
    mission: 'Agrega <code>animation-fill-mode: forwards;</code> (o <code>forwards</code> en <code>animation</code>) a <code>.medalla</code> para que se quede arriba al terminar.',
    steps: [
      'Ubica la regla <code>.medalla</code> en el CSS.',
      'Agrega <code>animation-fill-mode: forwards;</code> y pulsa "Repetir" para verla quedarse en la cima.'
    ],
    checks: [
      { in: 'css', re: 'forwards|both', hint: 'Agrega forwards (en animation-fill-mode o dentro de animation) para mantener el final' }
    ],
    challenges: [
      'Agrega <code>animation-delay: 0.6s;</code> y cambia <code>forwards</code> por <code>both</code>: ahora también respeta el <code>0%</code> durante la espera.',
      'Añade un giro de <code>rotate(-6deg)</code> a <code>rotate(0deg)</code> en <code>@keyframes aparecer</code>.'
    ],
    goldenRule: 'Sin forwards, toda animación de entrada se deshace sola al terminar.',
    libs: [],
    html: `<div class="wrap">
  <div class="medalla" id="medalla">
    <span class="icono">🏆</span>
    <strong>¡NIVEL SUPERADO!</strong>
  </div>
  <button id="btn">↻ Repetir</button>
</div>`,
    css: `.wrap {
  display: grid;
  place-items: center;
  gap: 28px;
}

.medalla {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 28px;
  border-radius: 18px;
  background: linear-gradient(135deg, #ec4899, #8b5cf6);
  box-shadow: 0 14px 36px rgba(236, 72, 153, 0.45);
  font-size: 18px;
  opacity: 0.2;
  transform: translateY(36px) scale(0.85);
  animation: aparecer 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.icono { font-size: 28px; }

button {
  padding: 10px 20px;
  border: 1px solid #3f4663;
  border-radius: 999px;
  background: #1b1f2e;
  color: #e8e8f0;
  font-weight: 600;
  cursor: pointer;
}

button:hover { background: #262c42; }

@keyframes aparecer {
  from { opacity: 0; transform: translateY(40px) scale(0.8); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}`,
    js: `const m = document.getElementById('medalla');
document.getElementById('btn').onclick = () => {
  m.style.animation = 'none';
  m.offsetHeight;
  m.style.animation = '';
};`,
    solution: {
      css: `.wrap {
  display: grid;
  place-items: center;
  gap: 28px;
}

.medalla {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 28px;
  border-radius: 18px;
  background: linear-gradient(135deg, #ec4899, #8b5cf6);
  box-shadow: 0 14px 36px rgba(236, 72, 153, 0.45);
  font-size: 18px;
  opacity: 0.2;
  transform: translateY(36px) scale(0.85);
  animation: aparecer 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.icono { font-size: 28px; }

button {
  padding: 10px 20px;
  border: 1px solid #3f4663;
  border-radius: 999px;
  background: #1b1f2e;
  color: #e8e8f0;
  font-weight: 600;
  cursor: pointer;
}

button:hover { background: #262c42; }

@keyframes aparecer {
  from { opacity: 0; transform: translateY(40px) scale(0.8); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}`
    }
  },
  {
    id: 165,
    stage: 17,
    title: 'Loader de 3 puntos',
    hook: 'Tres bolitas saltando a la vez aburren. Desfásalas una décima de segundo y nace la magia.',
    concept: [
      'Con <code>animation-delay</code> haces que cada elemento arranque un poquito después del anterior, creando un efecto ola.',
      'Truco pro: un delay <b>negativo</b> (ej. <code>-0.3s</code>) arranca la animación ya empezada, sin que el usuario espere al principio.'
    ],
    analogy: 'Es como la ola en un estadio: todos hacen el mismo salto, pero cada fila espera una fracción de segundo.',
    observe: [
      'Mira los 3 puntos neón: suben y bajan al mismo tiempo como soldados.',
      'Fíjate que cada punto ya tiene su clase: <code>.p1</code>, <code>.p2</code> y <code>.p3</code>.'
    ],
    mission: 'Agrega <code>animation-delay</code> distintos a <code>.p2</code> y <code>.p3</code> (por ejemplo <code>0.15s</code> y <code>0.3s</code>, o negativos) para convertirlos en una ola.',
    steps: [
      'En <code>.p2</code>, agrega <code>animation-delay: 0.15s;</code> (o <code>-0.3s</code>).',
      'En <code>.p3</code>, agrega <code>animation-delay: 0.3s;</code> (o <code>-0.15s</code>).'
    ],
    checks: [
      { in: 'css', re: 'animation-delay\\s*:', hint: 'Agrega animation-delay para desfasar los puntos' },
      { in: 'css', re: 'animation-delay\\s*:[^;]+;[\\s\\S]*animation-delay\\s*:', hint: 'Usa animation-delay en al menos dos puntos (.p2 y .p3)' }
    ],
    challenges: [
      'Prueba delays negativos: <code>-0.4s</code> en <code>.p1</code>, <code>-0.2s</code> en <code>.p2</code> y <code>0s</code> en <code>.p3</code>. ¡Arranca en movimiento al instante!',
      'Cambia la duración a <code>0.5s</code> para un loader hiperactivo.'
    ],
    goldenRule: 'La misma animación con delays escalonados crea ritmo de grupo; con delays negativos arranca sin pausa inicial.',
    libs: [],
    html: `<div class="loader">
  <span class="punto p1"></span>
  <span class="punto p2"></span>
  <span class="punto p3"></span>
</div>`,
    css: `.loader {
  display: flex;
  gap: 16px;
  padding: 22px 34px;
  border-radius: 999px;
  background: #1a1e2e;
  border: 1px solid #2d344e;
}

.punto {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  animation: saltar 0.8s ease-in-out infinite alternate;
}

.p1 {
  background: #f472b6;
  box-shadow: 0 0 18px #f472b6;
}

.p2 {
  background: #a78bfa;
  box-shadow: 0 0 18px #a78bfa;
}

.p3 {
  background: #22d3ee;
  box-shadow: 0 0 18px #22d3ee;
}

@keyframes saltar {
  from { transform: translateY(0) scale(0.9); opacity: 0.55; }
  to   { transform: translateY(-20px) scale(1.15); opacity: 1; }
}`,
    js: ``,
    solution: {
      css: `.loader {
  display: flex;
  gap: 16px;
  padding: 22px 34px;
  border-radius: 999px;
  background: #1a1e2e;
  border: 1px solid #2d344e;
}

.punto {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  animation: saltar 0.8s ease-in-out infinite alternate;
}

.p1 {
  background: #f472b6;
  box-shadow: 0 0 18px #f472b6;
  animation-delay: -0.3s;
}

.p2 {
  background: #a78bfa;
  box-shadow: 0 0 18px #a78bfa;
  animation-delay: -0.15s;
}

.p3 {
  background: #22d3ee;
  box-shadow: 0 0 18px #22d3ee;
  animation-delay: 0s;
}

@keyframes saltar {
  from { transform: translateY(0) scale(0.9); opacity: 0.55; }
  to   { transform: translateY(-20px) scale(1.15); opacity: 1; }
}`
    }
  },
  {
    id: 166,
    stage: 17,
    title: 'Máquina de escribir con steps()',
    hook: '¿Y si en vez de suavizar el movimiento, lo cortamos en saltos exactos?',
    concept: [
      'Normalmente CSS suaviza todo entre 0% y 100%. Pero <code>steps(N)</code> divide la animación en <b>N saltos secos</b>, sin puntos intermedios.',
      'Es el secreto detrás de textos tipo máquina de escribir, cursores que parpadean y sprites de videojuegos retro.'
    ],
    analogy: 'Es la diferencia entre una rampa suave y una escalera: con steps() bajas escalón por escalón.',
    observe: [
      'Mira la terminal: las letras aparecen cortadas por la mitad como si corrieran una cortina.',
      'La frase <code>> HOLA, CIBERMUNDO</code> tiene exactamente 18 caracteres (contando espacios).'
    ],
    mission: 'Cambia <code>linear</code> por <code>steps(18)</code> en la animación de <code>.texto</code> para que aparezca letra por letra.',
    steps: [
      'En <code>.texto</code>, busca <code>escribir 2.6s linear infinite alternate</code>.',
      'Reemplaza <code>linear</code> por <code>steps(18)</code> y mira cómo cada letra entra entera.'
    ],
    checks: [
      { in: 'css', re: 'steps\\s*\\(\\s*\\d+', hint: 'Usa steps(18) (u otro número de pasos) en la animación de .texto' }
    ],
    challenges: [
      'Cambia también el cursor (<code>parpadear</code>) para que use <code>steps(2)</code> en vez de <code>ease</code>.',
      'Prueba <code>steps(4)</code> en <code>.texto</code> y mira cómo escribe por bloques de palabras.'
    ],
    goldenRule: 'Usa steps(N) cuando quieras saltos discretos en lugar de deslizamiento suave.',
    libs: [],
    html: `<div class="terminal">
  <div class="barra"><i></i><i></i><i></i></div>
  <div class="linea">
    <span class="texto">&gt; HOLA, CIBERMUNDO</span>
  </div>
</div>`,
    css: `.terminal {
  width: 340px;
  border-radius: 14px;
  background: #0d1017;
  border: 1px solid #2b324a;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
  overflow: hidden;
}

.barra {
  display: flex;
  gap: 8px;
  padding: 12px 14px;
  background: #171b26;
}

.barra i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #3b425e;
}
.barra i:first-child { background: #f43f5e; }
.barra i:nth-child(2) { background: #fbbf24; }
.barra i:nth-child(3) { background: #34d399; }

.linea {
  padding: 26px 20px;
}

.texto {
  display: inline-block;
  font-family: ui-monospace, monospace;
  font-size: 20px;
  font-weight: 700;
  color: #f472b6;
  white-space: nowrap;
  overflow: hidden;
  border-right: 3px solid #22d3ee;
  width: 0;
  animation: escribir 2.6s linear infinite alternate;
}

@keyframes escribir {
  from { width: 0; }
  to   { width: 18ch; }
}`,
    js: ``,
    solution: {
      css: `.terminal {
  width: 340px;
  border-radius: 14px;
  background: #0d1017;
  border: 1px solid #2b324a;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
  overflow: hidden;
}

.barra {
  display: flex;
  gap: 8px;
  padding: 12px 14px;
  background: #171b26;
}

.barra i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #3b425e;
}
.barra i:first-child { background: #f43f5e; }
.barra i:nth-child(2) { background: #fbbf24; }
.barra i:nth-child(3) { background: #34d399; }

.linea {
  padding: 26px 20px;
}

.texto {
  display: inline-block;
  font-family: ui-monospace, monospace;
  font-size: 20px;
  font-weight: 700;
  color: #f472b6;
  white-space: nowrap;
  overflow: hidden;
  border-right: 3px solid #22d3ee;
  width: 0;
  animation: escribir 2.6s steps(18) infinite alternate;
}

@keyframes escribir {
  from { width: 0; }
  to   { width: 18ch; }
}`
    }
  },
  {
    id: 167,
    stage: 17,
    title: 'Dos motores en una pieza',
    hook: '¿Y si una gema flota lento... mientras su aura cambia de color rápido?',
    concept: [
      'Un mismo elemento puede correr <b>varias animaciones a la vez</b>: solo sepáralas con una coma dentro de <code>animation</code>.',
      'Regla clave: que cada animación toque propiedades distintas (por ejemplo, una <code>transform</code> y otra <code>filter</code>) para no pelearse.'
    ],
    analogy: 'Es como caminar y mascar chicle al mismo tiempo: cada acción lleva su propio ritmo sin estorbarse.',
    observe: [
      'La gema ya flota suavemente gracias a <code>@keyframes flotar</code>.',
      'Abajo en el CSS ya existe <code>@keyframes aura</code>, pero todavía nadie la está usando.'
    ],
    mission: 'Combina <code>flotar</code> y <code>aura</code> en la propiedad <code>animation</code> de <code>.gema</code> separándolas con una coma.',
    steps: [
      'En <code>.gema</code>, busca la línea <code>animation: flotar 2.4s ease-in-out infinite alternate;</code>.',
      'Antes del punto y coma, agrega <code>, aura 3s linear infinite</code>.'
    ],
    checks: [
      { in: 'css', re: 'animation\\s*:[^;]*(flotar[^;]*,[^;]*aura|aura[^;]*,[^;]*flotar)', hint: 'Combina flotar y aura en animation separadas por coma (,)' }
    ],
    challenges: [
      'Crea una tercera animación <code>@keyframes borde</code> que cambie <code>border-radius</code> y súmala con otra coma.',
      'Pon duraciones que no sean múltiplos (ej. <code>2.3s</code> y <code>3.7s</code>) para que el movimiento nunca se sienta repetitivo.'
    ],
    goldenRule: 'Separa animaciones con coma y dales propiedades distintas para sumar movimientos con ritmos independientes.',
    libs: [],
    html: `<div class="gema"></div>`,
    css: `.gema {
  width: 116px;
  height: 116px;
  border-radius: 26px;
  background: linear-gradient(135deg, #f472b6, #a855f7 55%, #22d3ee);
  box-shadow: 0 0 38px rgba(244, 114, 182, 0.75);
  animation: flotar 2.4s ease-in-out infinite alternate;
}

@keyframes flotar {
  from { transform: translateY(14px) rotate(45deg) scale(0.95); }
  to   { transform: translateY(-18px) rotate(45deg) scale(1.06); }
}

@keyframes aura {
  from { filter: hue-rotate(0deg) brightness(1); }
  to   { filter: hue-rotate(360deg) brightness(1.2); }
}`,
    js: ``,
    solution: {
      css: `.gema {
  width: 116px;
  height: 116px;
  border-radius: 26px;
  background: linear-gradient(135deg, #f472b6, #a855f7 55%, #22d3ee);
  box-shadow: 0 0 38px rgba(244, 114, 182, 0.75);
  animation:
    flotar 2.4s ease-in-out infinite alternate,
    aura 3s linear infinite;
}

@keyframes flotar {
  from { transform: translateY(14px) rotate(45deg) scale(0.95); }
  to   { transform: translateY(-18px) rotate(45deg) scale(1.06); }
}

@keyframes aura {
  from { filter: hue-rotate(0deg) brightness(1); }
  to   { filter: hue-rotate(360deg) brightness(1.2); }
}`
    }
  },
  {
    id: 168,
    stage: 17,
    title: 'Congelar el tiempo con hover',
    hook: 'Pon tu mano sobre el vinilo y detenlo justo donde va, sin reiniciar nada.',
    concept: [
      '<code>animation-play-state</code> es el botón de pausa de CSS: solo tiene dos valores, <code>running</code> y <code>paused</code>.',
      'A diferencia de quitar la animación, pausarla congela el cuadro exacto y continúa desde ahí al soltar.'
    ],
    analogy: 'Es como presionar pausa en un video: no te devuelve al minuto 0:00, solo congela la imagen.',
    observe: [
      'El vinilo neón gira sin parar.',
      'Pasa el mouse encima: brilla un poco más, pero sigue girando sin hacerte caso.'
    ],
    mission: 'Agrega <code>animation-play-state: paused;</code> dentro de <code>.vinilo:hover</code> para congelar el disco al pasar el mouse.',
    steps: [
      'Encuentra la regla <code>.vinilo:hover</code> en el CSS.',
      'Agrega <code>animation-play-state: paused;</code> y prueba pasar y quitar el mouse sobre el disco.'
    ],
    checks: [
      { in: 'css', re: ':hover[\\s\\S]*?animation-play-state\\s*:\\s*paused', hint: 'Agrega animation-play-state: paused; dentro de .vinilo:hover' }
    ],
    challenges: [
      'Invierte la idea: pon <code>animation-play-state: paused;</code> en <code>.vinilo</code> y <code>running</code> en <code>:hover</code> (solo gira si lo tocas).',
      'Cambia la duración a <code>0.8s</code> para un modo turbo difícil de atrapar.'
    ],
    goldenRule: 'animation-play-state: paused congela cualquier animación en su cuadro exacto.',
    libs: [],
    html: `<div class="toca">
  <div class="vinilo">
    <div class="etiqueta">DJ</div>
  </div>
  <p>Pasa el mouse para pausar</p>
</div>`,
    css: `.toca {
  display: grid;
  place-items: center;
  gap: 18px;
}

.vinilo {
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background:
    radial-gradient(circle, #111 0 28%, transparent 29%),
    repeating-radial-gradient(circle, #1d2233 0 4px, #121521 4px 8px);
  border: 3px solid #f472b6;
  box-shadow: 0 0 30px rgba(244, 114, 182, 0.4);
  display: grid;
  place-items: center;
  cursor: pointer;
  animation: girar 3.5s linear infinite;
}

.vinilo::before {
  content: '';
  position: absolute;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border-top: 3px solid rgba(34, 211, 238, 0.8);
  border-right: 3px solid transparent;
}

.vinilo:hover {
  box-shadow: 0 0 44px rgba(34, 211, 238, 0.75);
}

.etiqueta {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f472b6, #a855f7);
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #11131a;
  letter-spacing: 1px;
}

p {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}

@keyframes girar {
  to { transform: rotate(360deg); }
}`,
    js: ``,
    solution: {
      css: `.toca {
  display: grid;
  place-items: center;
  gap: 18px;
}

.vinilo {
  width: 170px;
  height: 170px;
  border-radius: 50%;
  background:
    radial-gradient(circle, #111 0 28%, transparent 29%),
    repeating-radial-gradient(circle, #1d2233 0 4px, #121521 4px 8px);
  border: 3px solid #f472b6;
  box-shadow: 0 0 30px rgba(244, 114, 182, 0.4);
  display: grid;
  place-items: center;
  cursor: pointer;
  animation: girar 3.5s linear infinite;
}

.vinilo::before {
  content: '';
  position: absolute;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border-top: 3px solid rgba(34, 211, 238, 0.8);
  border-right: 3px solid transparent;
}

.vinilo:hover {
  box-shadow: 0 0 44px rgba(34, 211, 238, 0.75);
  animation-play-state: paused;
}

.etiqueta {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f472b6, #a855f7);
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #11131a;
  letter-spacing: 1px;
}

p {
  margin: 0;
  font-size: 13px;
  color: #94a3b8;
}

@keyframes girar {
  to { transform: rotate(360deg); }
}`
    }
  },
  {
    id: 169,
    stage: 17,
    title: 'Ecualizador con --i y calc()',
    hook: '¿Escribir 8 reglas de delay a mano? Jamás. Una sola fórmula lo hace por ti.',
    concept: [
      'En el HTML cada barra tiene su número de turno en una variable CSS: <code>style="--i:0"</code>, <code>--i:1</code>, <code>--i:2</code>...',
      'Con <code>calc(var(--i) * 0.1s)</code> CSS multiplica el turno de cada barra automáticamente. ¡Sirve igual para 8 o para 80 elementos!'
    ],
    analogy: 'Es como dar boletos numerados en la fila: con una sola instrucción ("espera tu número × 1 segundo") todos saben cuándo salir.',
    observe: [
      'Mira las 8 barras del ecualizador: suben y bajan todas juntas como un muro plano.',
      'Revisa el HTML: cada <code>&lt;span&gt;</code> ya trae su propio <code>--i</code> del 0 al 7.'
    ],
    mission: 'Agrega <code>animation-delay: calc(var(--i) * -0.12s);</code> (o positivo, ej. <code>0.1s</code>) dentro de <code>.barra</code> para convertir el muro en una ola musical.',
    steps: [
      'Ubica la regla <code>.barra</code> en el CSS.',
      'Agrega <code>animation-delay: calc(var(--i) * -0.12s);</code> y observa cómo las 8 barras cobran ritmo.'
    ],
    checks: [
      { in: 'css', re: 'animation-delay\\s*:\\s*calc\\s*\\(', hint: 'Usa animation-delay: calc(...) dentro de .barra' },
      { in: 'css', re: 'var\\s*\\(\\s*--i\\s*\\)', hint: 'Usa var(--i) dentro de calc() para escalonar cada barra' }
    ],
    challenges: [
      'Cambia <code>-0.12s</code> por <code>-0.25s</code> para una onda más abierta.',
      'Usa <code>filter: hue-rotate(calc(var(--i) * 24deg));</code> en <code>.barra</code> para crear un arcoíris automático.'
    ],
    goldenRule: 'Una variable --i + calc() reemplaza decenas de reglas repetitivas.',
    libs: [],
    html: `<div class="eq">
  <span class="barra" style="--i:0"></span>
  <span class="barra" style="--i:1"></span>
  <span class="barra" style="--i:2"></span>
  <span class="barra" style="--i:3"></span>
  <span class="barra" style="--i:4"></span>
  <span class="barra" style="--i:5"></span>
  <span class="barra" style="--i:6"></span>
  <span class="barra" style="--i:7"></span>
</div>`,
    css: `.eq {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 150px;
  padding: 24px 28px;
  border-radius: 20px;
  background: #171b28;
  border: 1px solid #2b324a;
}

.barra {
  width: 18px;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(to top, #f472b6, #a78bfa, #22d3ee);
  box-shadow: 0 0 14px rgba(244, 114, 182, 0.45);
  transform-origin: bottom;
  animation: pulso 0.9s ease-in-out infinite alternate;
}

@keyframes pulso {
  from { transform: scaleY(0.18); opacity: 0.6; }
  to   { transform: scaleY(1); opacity: 1; }
}`,
    js: ``,
    solution: {
      css: `.eq {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  height: 150px;
  padding: 24px 28px;
  border-radius: 20px;
  background: #171b28;
  border: 1px solid #2b324a;
}

.barra {
  width: 18px;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(to top, #f472b6, #a78bfa, #22d3ee);
  box-shadow: 0 0 14px rgba(244, 114, 182, 0.45);
  transform-origin: bottom;
  animation: pulso 0.9s ease-in-out infinite alternate;
  animation-delay: calc(var(--i) * -0.12s);
}

@keyframes pulso {
  from { transform: scaleY(0.18); opacity: 0.6; }
  to   { transform: scaleY(1); opacity: 1; }
}`
    }
  },
  {
    id: 170,
    stage: 17,
    title: 'JEFE: Escena espacial viva',
    hook: 'Hora de juntar todo el motor autónomo: cohete, estrellas escalonadas y botón de pausa.',
    concept: [
      'En una escena real cada elemento tiene su propio ritmo: el planeta flota lento, la llama parpadea rápido y las estrellas titilan desfasadas con <code>--i</code>.',
      'Y con <code>.escena:hover *</code> puedes congelar todo el universo de golpe.'
    ],
    analogy: 'Eres el director de un diorama vivo: cada pieza tiene su cuerda, y tu mouse es el interruptor maestro.',
    observe: [
      'Mira la ventana espacial: el planeta ya orbita y la llama del cohete ya parpadea.',
      'Pero el cohete está inmóvil, las estrellas parpadean todas igual y pasar el mouse no congela la escena.'
    ],
    mission: 'Completa la escena: 1) anima <code>.cohete</code> para que flote, 2) desfasa <code>.estrella</code> con <code>calc(var(--i) * ...)</code> y 3) pausa todo en <code>.escena:hover *</code> con <code>animation-play-state: paused</code>.',
    steps: [
      'En <code>.cohete</code>, agrega <code>animation: navegar 2.2s ease-in-out infinite alternate;</code> (ya tienes <code>@keyframes navegar</code> listo abajo).',
      'En <code>.estrella</code>, agrega <code>animation-delay: calc(var(--i) * -0.4s);</code>.',
      'Agrega la regla <code>.escena:hover * { animation-play-state: paused; }</code>.'
    ],
    checks: [
      { in: 'css', re: '\\.cohete[\\s\\S]*?animation\\s*:', hint: 'Aplica animation a .cohete para que flote por el espacio' },
      { in: 'css', re: 'calc\\s*\\([^)]*var\\s*\\(\\s*--i\\s*\\)', hint: 'Usa calc(var(--i) * ...) en .estrella para desfasar su parpadeo' },
      { in: 'css', re: 'animation-play-state\\s*:\\s*paused', hint: 'Pausa la escena al pasar el mouse con animation-play-state: paused' }
    ],
    challenges: [
      'Agrega una estrella fugaz que cruce la ventana cada 4 segundos usando un nuevo <code>@keyframes</code>.',
      'Haz que la llama use <code>steps(3)</code> para un fuego estilo pixel-art.'
    ],
    goldenRule: 'Una gran escena animada es solo varias piezas simples con ritmos distintos trabajando juntas.',
    libs: [],
    html: `<div class="escena">
  <span class="estrella" style="--i:0; top:18%; left:16%"></span>
  <span class="estrella" style="--i:1; top:28%; left:76%"></span>
  <span class="estrella" style="--i:2; top:68%; left:22%"></span>
  <span class="estrella" style="--i:3; top:78%; left:78%"></span>
  <span class="estrella" style="--i:4; top:14%; left:54%"></span>
  <span class="estrella" style="--i:5; top:52%; left:86%"></span>

  <div class="planeta"></div>

  <div class="cohete">
    <div class="cuerpo"><span class="ventana"></span></div>
    <div class="llama"></div>
  </div>
</div>`,
    css: `.escena {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #1e1b4b, #0b0e18 72%);
  border: 3px solid #313958;
  box-shadow: 0 0 50px rgba(244, 114, 182, 0.25);
  overflow: hidden;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.estrella {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 10px #fff;
  animation: titilar 1.8s ease-in-out infinite alternate;
}

.planeta {
  position: absolute;
  top: 44px;
  right: 48px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, #22d3ee, #6366f1);
  box-shadow: 0 0 20px rgba(34, 211, 238, 0.5);
  animation: orbitar 4s ease-in-out infinite alternate;
}

.planeta::after {
  content: '';
  position: absolute;
  inset: 14px -14px;
  border: 3px solid rgba(244, 114, 182, 0.75);
  border-radius: 50%;
  transform: rotate(-22deg);
}

.cohete {
  position: relative;
  display: grid;
  place-items: center;
}

.cuerpo {
  width: 54px;
  height: 92px;
  border-radius: 50% 50% 18px 18px;
  background: linear-gradient(180deg, #f472b6 0 24%, #f8fafc 24% 100%);
  box-shadow: 0 0 24px rgba(244, 114, 182, 0.45);
  display: grid;
  place-items: center;
}

.ventana {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #22d3ee;
  border: 4px solid #334155;
  margin-top: 8px;
}

.llama {
  width: 24px;
  height: 36px;
  margin-top: -4px;
  border-radius: 0 0 50% 50%;
  background: linear-gradient(180deg, #fde047, #fb923c, #f43f5e);
  filter: blur(1px);
  transform-origin: top;
  animation: fuego 0.22s ease-in-out infinite alternate;
}

@keyframes titilar {
  from { opacity: 0.2; transform: scale(0.6); }
  to   { opacity: 1; transform: scale(1.3); }
}

@keyframes orbitar {
  from { transform: translateY(-6px); }
  to   { transform: translateY(10px); }
}

@keyframes navegar {
  from { transform: translateY(12px) rotate(-4deg); }
  to   { transform: translateY(-16px) rotate(4deg); }
}

@keyframes fuego {
  from { transform: scaleY(0.75) scaleX(0.9); }
  to   { transform: scaleY(1.2) scaleX(1.05); }
}`,
    js: ``,
    solution: {
      css: `.escena {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #1e1b4b, #0b0e18 72%);
  border: 3px solid #313958;
  box-shadow: 0 0 50px rgba(244, 114, 182, 0.25);
  overflow: hidden;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.escena:hover * {
  animation-play-state: paused;
}

.estrella {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 10px #fff;
  animation: titilar 1.8s ease-in-out infinite alternate;
  animation-delay: calc(var(--i) * -0.4s);
}

.planeta {
  position: absolute;
  top: 44px;
  right: 48px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, #22d3ee, #6366f1);
  box-shadow: 0 0 20px rgba(34, 211, 238, 0.5);
  animation: orbitar 4s ease-in-out infinite alternate;
}

.planeta::after {
  content: '';
  position: absolute;
  inset: 14px -14px;
  border: 3px solid rgba(244, 114, 182, 0.75);
  border-radius: 50%;
  transform: rotate(-22deg);
}

.cohete {
  position: relative;
  display: grid;
  place-items: center;
  animation: navegar 2.2s ease-in-out infinite alternate;
}

.cuerpo {
  width: 54px;
  height: 92px;
  border-radius: 50% 50% 18px 18px;
  background: linear-gradient(180deg, #f472b6 0 24%, #f8fafc 24% 100%);
  box-shadow: 0 0 24px rgba(244, 114, 182, 0.45);
  display: grid;
  place-items: center;
}

.ventana {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #22d3ee;
  border: 4px solid #334155;
  margin-top: 8px;
}

.llama {
  width: 24px;
  height: 36px;
  margin-top: -4px;
  border-radius: 0 0 50% 50%;
  background: linear-gradient(180deg, #fde047, #fb923c, #f43f5e);
  filter: blur(1px);
  transform-origin: top;
  animation: fuego 0.22s ease-in-out infinite alternate;
}

@keyframes titilar {
  from { opacity: 0.2; transform: scale(0.6); }
  to   { opacity: 1; transform: scale(1.3); }
}

@keyframes orbitar {
  from { transform: translateY(-6px); }
  to   { transform: translateY(10px); }
}

@keyframes navegar {
  from { transform: translateY(12px) rotate(-4deg); }
  to   { transform: translateY(-16px) rotate(4deg); }
}

@keyframes fuego {
  from { transform: scaleY(0.75) scaleX(0.9); }
  to   { transform: scaleY(1.2) scaleX(1.05); }
}`
    }
  }
]);
