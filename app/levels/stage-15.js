// Etapa 5 · El Engaño Visual (CSS Transiciones) — niveles 41-50
LAB.addLevels([
  {
    id: 141,
    stage: 15,
    title: 'La caja que respira',
    hook: '¿Por qué este cuadrado se teletransporta en vez de moverse? Arréglalo con UNA sola línea.',
    concept: [
      'Una <b>transición</b> es el viaje entre un estado A y un estado B cuando pasa algo (como pasar el mouse).',
      'Sin <code>transition</code>, el navegador salta de golpe. Con <code>transition</code>, rellena todos los pasos intermedios por ti.'
    ],
    analogy: 'Es como pasar de un interruptor de luz (clac: apagado/encendido) a un regulador que sube el brillo poco a poco.',
    observe: [
      'Pasa el mouse por encima de la caja cyan: crece y gira, pero de golpe.',
      'Quita el mouse: regresa con el mismo salto brusco.'
    ],
    mission: 'Agrega la propiedad transition: 0.4s; dentro de .caja para que el movimiento sea suave.',
    steps: [
      'Busca la regla .caja en el editor de CSS.',
      'Agrega una línea nueva con transition: 0.4s; antes de cerrar la llave }.',
      'Vuelve a pasar el mouse sobre la caja y siente la diferencia.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.caja\\s*\\{[^}]*transition\\s*:\\s*[^;]*(?:\\d|\\.)\\s*m?s',
        hint: 'Agrega transition con un tiempo (por ejemplo transition: 0.4s;) dentro de .caja'
      }
    ],
    challenges: [
      'Cambia 0.4s por 2s: ahora la caja parece moverse debajo del agua.',
      'Pon 0.08s: se vuelve hiperactiva y nerviosa.',
      'En .caja:hover sube scale(1.25) a scale(1.5) y gira 45deg.'
    ],
    goldenRule: 'Siempre pon transition en el estado normal (.caja), nunca solo en :hover, para que también regrese suave.',
    libs: [],
    html: `<div class="caja"><span>Tócame</span></div>`,
    css: `.caja {
  width: 150px;
  height: 150px;
  border-radius: 26px;
  display: grid;
  place-items: center;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #08121a;
  background: linear-gradient(135deg, #22d3ee, #38bdf8);
  box-shadow: 0 12px 35px rgba(34, 211, 238, 0.35);
  cursor: pointer;
  /* 👇 Escribe tu transición aquí */
}

.caja:hover {
  transform: scale(1.22) rotate(12deg);
  border-radius: 44px;
  background: linear-gradient(135deg, #67e8f9, #818cf8);
  box-shadow: 0 20px 50px rgba(129, 140, 248, 0.5);
}`,
    js: ``,
    solution: {
      css: `.caja {
  width: 150px;
  height: 150px;
  border-radius: 26px;
  display: grid;
  place-items: center;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #08121a;
  background: linear-gradient(135deg, #22d3ee, #38bdf8);
  box-shadow: 0 12px 35px rgba(34, 211, 238, 0.35);
  cursor: pointer;
  transition: 0.4s;
}

.caja:hover {
  transform: scale(1.22) rotate(12deg);
  border-radius: 44px;
  background: linear-gradient(135deg, #67e8f9, #818cf8);
  box-shadow: 0 20px 50px rgba(129, 140, 248, 0.5);
}`
    }
  },

  {
    id: 142,
    stage: 15,
    title: 'El tiempo es emoción',
    hook: 'Dos esferas idénticas, el mismo recorrido... ¿puede el tiempo cambiar cómo se sienten?',
    concept: [
      'En animación, la <b>duración</b> decide la emoción: un cambio de <code>0.12s</code> se siente eléctrico y urgente; uno de <code>2s</code> se siente calmado o pesado.',
      'Puedes escribir el tiempo en segundos (<code>1.5s</code>) o milisegundos (<code>1500ms</code>).'
    ],
    analogy: 'Cerrar una puerta en 0.1s es un portazo furioso; cerrarla en 2s es entrar de puntitas para no despertar a nadie.',
    observe: [
      'Pasa el mouse por la pista oscura para mover las dos esferas al mismo tiempo.',
      'Ahora mismo ambas cruzan a la misma velocidad nerviosa (0.12s).'
    ],
    mission: 'Cambia la duración de .perezosa a 2s (o cualquier valor de 1s en adelante) para sentir el contraste contra la esfera nerviosa.',
    steps: [
      'Ubica la regla .perezosa en el CSS.',
      'Cambia transition: 0.12s; por transition: 2s;.',
      'Pasa el mouse por la pista y compara la energía de cada esfera.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.perezosa\\s*\\{[^}]*transition\\s*:\\s*[^;]*(?<![0-9.])(?:[1-9]\\d*(?:\\.\\d+)?s|[1-9]\\d{3,}ms)',
        hint: 'En .perezosa cambia la duración de transition a 1s o más (por ejemplo 2s)'
      }
    ],
    challenges: [
      'Prueba 5s en .perezosa y quita el mouse a mitad de camino: ¡mira cómo da la vuelta sin saltar!',
      'Pon 0.05s en .nerviosa: casi parece un parpadeo.'
    ],
    goldenRule: 'Botones y micro-interacciones viven entre 0.15s y 0.35s; movimientos grandes y dramáticos piden más tiempo.',
    libs: [],
    html: `<div class="pista">
  <div class="carril">
    <span class="label">⚡ Nerviosa (0.12s)</span>
    <div class="bola nerviosa"></div>
  </div>
  <div class="carril">
    <span class="label">🌙 Perezosa</span>
    <div class="bola perezosa"></div>
  </div>
  <p class="tip">Pasa el mouse por aquí</p>
</div>`,
    css: `.pista {
  width: 440px;
  padding: 26px;
  border-radius: 22px;
  background: #181c28;
  border: 1px solid #2b3248;
  display: grid;
  gap: 20px;
  cursor: pointer;
}

.carril {
  display: grid;
  gap: 8px;
}

.label {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 600;
}

.bola {
  width: 46px;
  height: 46px;
  border-radius: 50%;
}

.nerviosa {
  background: linear-gradient(135deg, #facc15, #f97316);
  box-shadow: 0 0 24px rgba(250, 204, 21, 0.45);
  transition: 0.12s;
}

.perezosa {
  background: linear-gradient(135deg, #38bdf8, #a78bfa);
  box-shadow: 0 0 24px rgba(167, 139, 250, 0.45);
  transition: 0.12s; /* 👈 Hazla lenta aquí */
}

.pista:hover .bola {
  transform: translateX(330px) scale(1.1);
}

.tip {
  margin: 4px 0 0;
  text-align: center;
  font-size: 12px;
  color: #64748b;
}`,
    js: ``,
    solution: {
      css: `.pista {
  width: 440px;
  padding: 26px;
  border-radius: 22px;
  background: #181c28;
  border: 1px solid #2b3248;
  display: grid;
  gap: 20px;
  cursor: pointer;
}

.carril {
  display: grid;
  gap: 8px;
}

.label {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 600;
}

.bola {
  width: 46px;
  height: 46px;
  border-radius: 50%;
}

.nerviosa {
  background: linear-gradient(135deg, #facc15, #f97316);
  box-shadow: 0 0 24px rgba(250, 204, 21, 0.45);
  transition: 0.12s;
}

.perezosa {
  background: linear-gradient(135deg, #38bdf8, #a78bfa);
  box-shadow: 0 0 24px rgba(167, 139, 250, 0.45);
  transition: 2s;
}

.pista:hover .bola {
  transform: translateX(330px) scale(1.1);
}

.tip {
  margin: 4px 0 0;
  text-align: center;
  font-size: 12px;
  color: #64748b;
}`
    }
  },

  {
    id: 143,
    stage: 15,
    title: 'Personalidad del movimiento',
    hook: 'Las tres naves tardan exactamente 1.2s en cruzar... pero pueden sentirse totalmente distintas.',
    concept: [
      'La <b>curva de aceleración</b> (timing function) decide cómo reparte el tiempo una animación.',
      '<code>linear</code> va a velocidad constante (robótico). <code>ease-in</code> arranca lento y acelera (despegue). <code>ease-out</code> arranca rápido y frena suave (aterrizaje).'
    ],
    analogy: 'Un ascensor viejo va en linear; un cohete despega en ease-in; un coche frenando en un semáforo hace ease-out.',
    observe: [
      'Pasa el mouse sobre la pista: las 3 cápsulas salen y llegan exactamente juntas.',
      'Nota lo artificial y plano que se ve linear cuando todo se mueve igual.'
    ],
    mission: 'Cambia la curva de .cohete a ease-in y la de .freno a ease-out para ver cómo se adelantan y alcanzan en el camino.',
    steps: [
      'En .cohete cambia linear por ease-in.',
      'En .freno cambia linear por ease-out.',
      'Pasa el mouse sobre la pista y observa quién sale primero y cómo llegan al final.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.cohete\\s*\\{[^}]*ease-in(?!-out)',
        hint: 'En .cohete cambia linear por ease-in'
      },
      {
        in: 'css',
        re: '\\.freno\\s*\\{[^}]*ease-out',
        hint: 'En .freno cambia linear por ease-out'
      }
    ],
    challenges: [
      'Cambia .robot a ease-in-out: arranca suave, acelera en medio y frena suave.',
      'Baja la duración de las tres a 0.5s: ¿cuál se siente más natural para un menú que aparece?'
    ],
    goldenRule: 'En interfaces reales casi nunca uses linear para mover cosas: ease-out hace que todo responda al instante y frene con elegancia.',
    libs: [],
    html: `<div class="pista">
  <div class="fila">
    <span class="tag">linear</span>
    <div class="nave robot">🤖</div>
  </div>
  <div class="fila">
    <span class="tag">ease-in</span>
    <div class="nave cohete">🚀</div>
  </div>
  <div class="fila">
    <span class="tag">ease-out</span>
    <div class="nave freno">🛸</div>
  </div>
</div>`,
    css: `.pista {
  width: 460px;
  padding: 24px;
  border-radius: 22px;
  background: #171b27;
  border: 1px solid #2a3147;
  display: grid;
  gap: 18px;
  cursor: pointer;
}

.fila {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tag {
  width: 72px;
  font-size: 12px;
  font-family: monospace;
  color: #94a3b8;
}

.nave {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 22px;
}

.robot {
  background: #334155;
  transition: transform 1.2s linear;
}

.cohete {
  background: linear-gradient(135deg, #f43f5e, #fb923c);
  transition: transform 1.2s linear; /* 👈 Cambia la curva de despegue */
}

.freno {
  background: linear-gradient(135deg, #22d3ee, #34d399);
  transition: transform 1.2s linear; /* 👈 Cambia la curva de aterrizaje */
}

.pista:hover .nave {
  transform: translateX(280px);
}`,
    js: ``,
    solution: {
      css: `.pista {
  width: 460px;
  padding: 24px;
  border-radius: 22px;
  background: #171b27;
  border: 1px solid #2a3147;
  display: grid;
  gap: 18px;
  cursor: pointer;
}

.fila {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tag {
  width: 72px;
  font-size: 12px;
  font-family: monospace;
  color: #94a3b8;
}

.nave {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 22px;
}

.robot {
  background: #334155;
  transition: transform 1.2s linear;
}

.cohete {
  background: linear-gradient(135deg, #f43f5e, #fb923c);
  transition: transform 1.2s ease-in;
}

.freno {
  background: linear-gradient(135deg, #22d3ee, #34d399);
  transition: transform 1.2s ease-out;
}

.pista:hover .nave {
  transform: translateX(280px);
}`
    }
  },

  {
    id: 144,
    stage: 15,
    title: 'Rompe la física',
    hook: '¿Y si le dices al navegador que se pase de la meta y luego regrese rebotando como gelatina?',
    concept: [
      '<code>cubic-bezier(x1, y1, x2, y2)</code> te deja inventar tu propia curva de velocidad con 4 números.',
      'El truco secreto: si <code>y1</code> es negativo (ej. <code>-0.55</code>) coge impulso hacia atrás; si <code>y2</code> pasa de <code>1</code> (ej. <code>1.55</code>) se pasa de largo y rebota.'
    ],
    analogy: 'Es como estirar una liga antes de soltarla: primero retrocede un poquito y al llegar rebota antes de quedarse quieta.',
    observe: [
      'Pasa el mouse sobre el botón BOOM: sube y crece, pero frena muy serio con ease.',
      'Fíjate que todavía no tiene vida ni elasticidad.'
    ],
    mission: 'Reemplaza ease en .gelatina por cubic-bezier(0.68, -0.55, 0.27, 1.55) para darle un rebote elástico.',
    steps: [
      'Encuentra transition: transform 0.6s ease; dentro de .gelatina.',
      'Sustituye ease por cubic-bezier(0.68, -0.55, 0.27, 1.55).',
      'Pasa y quita el mouse varias veces: siente el tirón elástico.'
    ],
    checks: [
      {
        in: 'css',
        re: 'cubic-bezier\\s*\\([^)]+\\)',
        hint: 'Usa la función cubic-bezier(...) dentro de transition en .gelatina'
      },
      {
        in: 'css',
        re: 'cubic-bezier\\s*\\([^)]*(?:-[0-9.]+|[1-9]\\.[0-9]+|[2-9])',
        hint: 'Usa al menos un número fuera del rango 0 a 1 (negativo o mayor que 1, como -0.55 o 1.55)'
      }
    ],
    challenges: [
      'Sube 1.55 a 2.1: ¡rebote de caricatura!',
      'Prueba cubic-bezier(0.34, 1.56, 0.64, 1): sin retroceso al inicio, solo rebote al final (súper limpio para botones reales).'
    ],
    goldenRule: 'Un valor mayor a 1 en cubic-bezier crea el efecto "overshoot": pasarse un poco y volver hace que el objeto parezca vivo.',
    libs: [],
    html: `<button class="gelatina">💥 BOOM</button>`,
    css: `.gelatina {
  border: 0;
  padding: 22px 44px;
  border-radius: 999px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #fff;
  background: linear-gradient(135deg, #ec4899, #f97316);
  box-shadow: 0 14px 35px rgba(236, 72, 153, 0.45);
  cursor: pointer;
  transition: transform 0.6s ease; /* 👈 Reemplaza ease por cubic-bezier */
}

.gelatina:hover {
  transform: translateY(-14px) scale(1.25);
}`,
    js: ``,
    solution: {
      css: `.gelatina {
  border: 0;
  padding: 22px 44px;
  border-radius: 999px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 1px;
  color: #fff;
  background: linear-gradient(135deg, #ec4899, #f97316);
  box-shadow: 0 14px 35px rgba(236, 72, 153, 0.45);
  cursor: pointer;
  transition: transform 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55);
}

.gelatina:hover {
  transform: translateY(-14px) scale(1.25);
}`
    }
  },

  {
    id: 145,
    stage: 15,
    title: 'Cada cosa a su ritmo',
    hook: '¿Por qué el color tiene que tardar lo mismo que el tamaño? Sepáralos y el diseño sube de nivel al instante.',
    concept: [
      'Escribir <code>transition: all 0.5s;</code> obliga a todas las propiedades a ir al mismo ritmo.',
      'Puedes separar cada propiedad con una coma: por ejemplo, <code>background</code> súper rápido y <code>transform</code> lento y elástico.'
    ],
    analogy: 'Cuando enciendes un coche, las luces prenden al instante (0.15s), pero el motor tarda un segundo en acelerar.',
    observe: [
      'Pasa el mouse sobre el portal: el color y la forma cambian a la misma velocidad.',
      'Cuando el color tarda mucho se siente lento, pero si el tamaño es muy rápido pierde elegancia.'
    ],
    mission: 'Quita "all" en .portal y anima background rápido (0.15s) y transform lento (0.8s) separados por coma.',
    steps: [
      'Localiza transition: all 0.5s ease; en .portal.',
      'Reemplázala por: transition: background 0.15s ease, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);.',
      'Pasa el mouse y nota cómo el color reacciona al instante mientras la forma crece con calma.'
    ],
    checks: [
      {
        in: 'css',
        re: 'transition\\s*:[^;]*background[^;]*,[^;]*transform|transition\\s*:[^;]*transform[^;]*,[^;]*background',
        hint: 'Escribe background y transform separados por una coma dentro de transition'
      },
      {
        in: 'css',
        re: 'transition\\s*:[^;]*\\ball\\b',
        not: true,
        hint: 'Elimina la palabra all de transition para controlar cada propiedad por separado'
      }
    ],
    challenges: [
      'Agrega una tercera coma para border-radius 0.9s ease y mira cómo se redondea después de cambiar de color.',
      'Invierte los tiempos: background en 1.2s y transform en 0.15s. ¿Cuál se siente mejor?'
    ],
    goldenRule: 'Evita transition: all en proyectos reales; nombrar cada propiedad te da control fino y mejor rendimiento.',
    libs: [],
    html: `<div class="portal">PORTAL</div>`,
    css: `.portal {
  width: 170px;
  height: 110px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  font-weight: 800;
  letter-spacing: 2px;
  color: #e2e8f0;
  background: #1e293b;
  border: 2px solid #22d3ee;
  box-shadow: 0 0 25px rgba(34, 211, 238, 0.25);
  cursor: pointer;
  transition: all 0.5s ease; /* 👈 Separa background y transform */
}

.portal:hover {
  background: #06b6d4;
  color: #08121a;
  border-radius: 60px;
  transform: scale(1.28) rotate(-4deg);
  box-shadow: 0 0 45px rgba(34, 211, 238, 0.65);
}`,
    js: ``,
    solution: {
      css: `.portal {
  width: 170px;
  height: 110px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  font-weight: 800;
  letter-spacing: 2px;
  color: #e2e8f0;
  background: #1e293b;
  border: 2px solid #22d3ee;
  box-shadow: 0 0 25px rgba(34, 211, 238, 0.25);
  cursor: pointer;
  transition: background 0.15s ease, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), border-radius 0.8s ease;
}

.portal:hover {
  background: #06b6d4;
  color: #08121a;
  border-radius: 60px;
  transform: scale(1.28) rotate(-4deg);
  box-shadow: 0 0 45px rgba(34, 211, 238, 0.65);
}`
    }
  },

  {
    id: 146,
    stage: 15,
    title: 'Efecto dominó',
    hook: 'Cinco barras moviéndose juntas aburren. Cinco barras con 0.08s de diferencia hipnotizan.',
    concept: [
      '<code>transition-delay</code> le dice a un elemento cuántos segundos esperar antes de arrancar.',
      'Si das un retraso un poquito mayor a cada elemento (<code>0.08s</code>, <code>0.16s</code>, <code>0.24s</code>...), creas una <b>ola en cascada</b>.'
    ],
    analogy: 'Es la ola en un estadio: nadie hace nada complicado, solo se levanta una fracción de segundo después del vecino.',
    observe: [
      'Pasa el mouse sobre el ecualizador: las 5 barras suben como un bloque rígido.',
      'Imagina lo genial que se vería si subieran una detrás de otra.'
    ],
    mission: 'Agrega transition-delay escalonado a .barra:nth-child(2), (3), (4) y (5) para crear una ola.',
    steps: [
      'Al final del CSS, agrega reglas para .barra:nth-child(2), .barra:nth-child(3), .barra:nth-child(4) y .barra:nth-child(5).',
      'Pon transition-delay: 0.08s; en la 2, 0.16s en la 3, 0.24s en la 4 y 0.32s en la 5.',
      'Pasa el mouse sobre el bloque y disfruta la ola.'
    ],
    checks: [
      {
        in: 'css',
        re: 'transition-delay\\s*:',
        hint: 'Usa la propiedad transition-delay en las barras'
      },
      {
        in: 'css',
        re: ':nth-child\\s*\\(\\s*2\\s*\\)[^{]*\\{[^}]*transition-delay',
        hint: 'Agrega transition-delay dentro de .barra:nth-child(2)'
      },
      {
        in: 'css',
        re: ':nth-child\\s*\\(\\s*3\\s*\\)[^{]*\\{[^}]*transition-delay',
        hint: 'Agrega transition-delay dentro de .barra:nth-child(3) (y sigue con la 4 y 5)'
      }
    ],
    challenges: [
      'Invierte los delays (la 1 con 0.32s y la 5 con 0s): la ola ahora corre de derecha a izquierda.',
      'Pon el delay más pequeño en la barra 3 (el centro) y más grande en los extremos: ¡ola desde el centro!'
    ],
    goldenRule: 'Pequeños retrasos de 0.05s a 0.1s entre elementos transforman una animación simple en coreografía.',
    libs: [],
    html: `<div class="ecualizador">
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
  <div class="barra"></div>
</div>`,
    css: `.ecualizador {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  height: 180px;
  padding: 28px 34px;
  border-radius: 24px;
  background: #171b27;
  border: 1px solid #2a3147;
  cursor: pointer;
}

.barra {
  width: 28px;
  height: 44px;
  border-radius: 10px;
  background: linear-gradient(180deg, #22d3ee, #6366f1);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease;
}

.ecualizador:hover .barra {
  transform: scaleY(2.6);
  transform-origin: bottom;
  background: linear-gradient(180deg, #f472b6, #22d3ee);
}

/* 👇 Agrega aquí .barra:nth-child(2), (3), (4), (5) con transition-delay */`,
    js: ``,
    solution: {
      css: `.ecualizador {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  height: 180px;
  padding: 28px 34px;
  border-radius: 24px;
  background: #171b27;
  border: 1px solid #2a3147;
  cursor: pointer;
}

.barra {
  width: 28px;
  height: 44px;
  border-radius: 10px;
  background: linear-gradient(180deg, #22d3ee, #6366f1);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease;
}

.ecualizador:hover .barra {
  transform: scaleY(2.6);
  transform-origin: bottom;
  background: linear-gradient(180deg, #f472b6, #22d3ee);
}

.barra:nth-child(2) { transition-delay: 0.08s; }
.barra:nth-child(3) { transition-delay: 0.16s; }
.barra:nth-child(4) { transition-delay: 0.24s; }
.barra:nth-child(5) { transition-delay: 0.32s; }`
    }
  },

  {
    id: 147,
    stage: 15,
    title: 'El botón que se hunde',
    hook: 'Un buen botón no solo brilla al tocarlo: se siente físico cuando haces click y respeta a quien navega con teclado.',
    concept: [
      '<code>:active</code> se activa justo en el instante en que mantienes presionado el click.',
      '<code>:focus-visible</code> aparece solo cuando alguien llega al botón usando la tecla <b>Tab</b>, sin ensuciar el click con mouse.'
    ],
    analogy: 'Es una tecla mecánica: al acercar el dedo la ves (:hover), al aplastarla baja físicamente (:active) y si vas a oscuras se ilumina su borde (:focus-visible).',
    observe: [
      'Pasa el mouse sobre el botón PLAY: se ilumina ligeramente.',
      'Haz click y mantén presionado: ¡todavía no se hunde! Y si pulsas Tab, no ves ningún contorno claro.'
    ],
    mission: 'Agrega .btn:active para hundir el botón con transform y .btn:focus-visible con un outline brillante.',
    steps: [
      'Crea la regla .btn:active con transform: translateY(6px); y una sombra más baja (box-shadow: 0 2px 0 #0e7490;).',
      'Crea la regla .btn:focus-visible con outline: 3px solid #facc15; y outline-offset: 5px;.',
      'Prueba hacer click sostenido y luego presiona la tecla Tab dentro de la vista previa.'
    ],
    checks: [
      {
        in: 'css',
        re: ':active\\s*\\{[^}]*transform\\s*:',
        hint: 'Agrega una regla .btn:active con transform (ej. translateY(6px)) para hundirlo al hacer click'
      },
      {
        in: 'css',
        re: ':focus-visible\\s*\\{[^}]*(?:outline|box-shadow)',
        hint: 'Agrega una regla .btn:focus-visible con outline o box-shadow para teclado'
      }
    ],
    challenges: [
      'En .btn:active agrega también scale(0.97) para que se sienta aún más gomoso.',
      'Cambia la duración de .btn a 0.08s: ¿se siente más rápido el click?'
    ],
    goldenRule: 'Hover invita, active confirma el golpe, y focus-visible hace tu botón usable con teclado.',
    libs: [],
    html: `<button class="btn">▶ PLAY</button>`,
    css: `.btn {
  border: 0;
  padding: 18px 46px;
  border-radius: 18px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #08121a;
  background: linear-gradient(180deg, #67e8f9, #22d3ee);
  box-shadow: 0 8px 0 #0e7490, 0 14px 28px rgba(34, 211, 238, 0.35);
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease;
}

.btn:hover {
  filter: brightness(1.08);
  transform: translateY(-2px);
  box-shadow: 0 10px 0 #0e7490, 0 18px 34px rgba(34, 211, 238, 0.5);
}

/* 👇 Agrega aquí .btn:active y .btn:focus-visible */`,
    js: ``,
    solution: {
      css: `.btn {
  border: 0;
  padding: 18px 46px;
  border-radius: 18px;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #08121a;
  background: linear-gradient(180deg, #67e8f9, #22d3ee);
  box-shadow: 0 8px 0 #0e7490, 0 14px 28px rgba(34, 211, 238, 0.35);
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease;
}

.btn:hover {
  filter: brightness(1.08);
  transform: translateY(-2px);
  box-shadow: 0 10px 0 #0e7490, 0 18px 34px rgba(34, 211, 238, 0.5);
}

.btn:active {
  transform: translateY(6px);
  box-shadow: 0 2px 0 #0e7490, 0 4px 12px rgba(34, 211, 238, 0.3);
}

.btn:focus-visible {
  outline: 3px solid #facc15;
  outline-offset: 5px;
}`
    }
  },

  {
    id: 148,
    stage: 15,
    title: 'El padre manda',
    hook: '¿Puedes tocar una tarjeta en la esquina y hacer que el cohete de adentro despegue solo?',
    concept: [
      'Con el selector <code>.card:hover .cohete</code>, el hover ocurre en el <b>padre</b> (<code>.card</code>), pero el que se mueve es el <b>hijo</b> (<code>.cohete</code>).',
      'Así puedes coordinar varios elementos dentro de una tarjeta con un solo gesto del mouse.'
    ],
    analogy: 'Es como abrir la puerta de una tienda: tú empujas la puerta (el padre), pero la campanita de arriba es la que suena (el hijo).',
    observe: [
      'Pasa el mouse sobre la tarjeta: el borde se ilumina y sube ligeramente.',
      'El cohete y la flecha todavía están congelados esperando órdenes del padre.'
    ],
    mission: 'Crea la regla .card:hover .cohete y muévelo con transform (por ejemplo translateY(-14px) rotate(-12deg) scale(1.2)).',
    steps: [
      'Al final del CSS escribe .card:hover .cohete { ... }.',
      'Dentro, agrega transform: translateY(-14px) rotate(-12deg) scale(1.2);.',
      'Pasa el mouse por cualquier rincón de la tarjeta y mira despegar el cohete.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.card:hover\\s+\\.cohete\\s*\\{[^}]*transform\\s*:',
        hint: 'Escribe .card:hover .cohete con una propiedad transform dentro'
      }
    ],
    challenges: [
      'Agrega también .card:hover .flecha { transform: translateX(8px); } para que la flecha te invite a entrar.',
      'Pon un transition-delay: 0.08s; en .flecha para que reaccione justo después del cohete.'
    ],
    goldenRule: 'Escucha el :hover en el contenedor padre y anima a sus hijos: evitarás saltos incómodos cuando el objeto se mueve lejos del cursor.',
    libs: [],
    html: `<div class="card">
  <div class="cohete">🚀</div>
  <div>
    <h3>Misión Órbita</h3>
    <p>Pasa el mouse por la tarjeta</p>
  </div>
  <span class="flecha">→</span>
</div>`,
    css: `.card {
  width: 340px;
  padding: 22px 24px;
  border-radius: 22px;
  background: linear-gradient(145deg, #1b2132, #141824);
  border: 1px solid #2c3550;
  display: flex;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  transition: transform 0.35s ease, border-color 0.3s ease, box-shadow 0.35s ease;
}

.card:hover {
  transform: translateY(-6px);
  border-color: #22d3ee;
  box-shadow: 0 18px 40px rgba(34, 211, 238, 0.2);
}

.cohete {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(34, 211, 238, 0.14);
  display: grid;
  place-items: center;
  font-size: 28px;
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}

h3 { margin: 0 0 4px; font-size: 18px; }
p  { margin: 0; font-size: 13px; color: #94a3b8; }

.flecha {
  margin-left: auto;
  font-size: 22px;
  color: #22d3ee;
  transition: transform 0.3s ease;
}

/* 👇 Haz que .card:hover mueva a .cohete */`,
    js: ``,
    solution: {
      css: `.card {
  width: 340px;
  padding: 22px 24px;
  border-radius: 22px;
  background: linear-gradient(145deg, #1b2132, #141824);
  border: 1px solid #2c3550;
  display: flex;
  align-items: center;
  gap: 18px;
  cursor: pointer;
  transition: transform 0.35s ease, border-color 0.3s ease, box-shadow 0.35s ease;
}

.card:hover {
  transform: translateY(-6px);
  border-color: #22d3ee;
  box-shadow: 0 18px 40px rgba(34, 211, 238, 0.2);
}

.cohete {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(34, 211, 238, 0.14);
  display: grid;
  place-items: center;
  font-size: 28px;
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}

h3 { margin: 0 0 4px; font-size: 18px; }
p  { margin: 0; font-size: 13px; color: #94a3b8; }

.flecha {
  margin-left: auto;
  font-size: 22px;
  color: #22d3ee;
  transition: transform 0.3s ease;
}

.card:hover .cohete {
  transform: translateY(-14px) rotate(-12deg) scale(1.2);
}

.card:hover .flecha {
  transform: translateX(8px);
}`
    }
  },

  {
    id: 149,
    stage: 15,
    title: 'Magia invisible',
    hook: '¿Cómo crear un subrayado animado que nace desde el centro sin agregar ni una sola etiqueta extra al HTML?',
    concept: [
      '<code>::before</code> y <code>::after</code> crean elementos fantasma dentro de un elemento usando solo CSS. Siempre necesitan <code>content: ""</code> para existir.',
      'Si dibujas una línea con <code>transform: scaleX(0)</code> y en hover la pasas a <code>scaleX(1)</code>, crece suavemente desde el centro.'
    ],
    analogy: 'Son como bolsillos ocultos en una chaqueta: por fuera el HTML se ve limpio, pero guardas un truco listo para salir.',
    observe: [
      'Mira el HTML: solo hay un enlace limpio sin divs extra.',
      'Pasa el mouse sobre el texto: hoy solo cambia de color, sin línea luminosa debajo.'
    ],
    mission: 'Crea .link::after con content: "", escóndelo con transform: scaleX(0) y despliégalo en .link:hover::after con transform: scaleX(1).',
    steps: [
      'Agrega .link::after con content: "", position: absolute, left: 0, bottom: 0, width: 100%, height: 4px, background: #22d3ee y transform: scaleX(0).',
      'Añade transition: transform 0.35s ease; dentro de .link::after.',
      'Agrega .link:hover::after con transform: scaleX(1);.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.link::?(?:after|before)\\s*\\{[^}]*content\\s*:',
        hint: 'Crea .link::after con la propiedad content: ""'
      },
      {
        in: 'css',
        re: 'scaleX\\s*\\(\\s*0\\s*\\)',
        hint: 'Esconde la línea inicialmente con transform: scaleX(0)'
      },
      {
        in: 'css',
        re: '\\.link:hover::?(?:after|before)\\s*\\{[^}]*scaleX\\s*\\(\\s*1\\s*\\)',
        hint: 'En .link:hover::after cambia a transform: scaleX(1)'
      }
    ],
    challenges: [
      'Agrega transform-origin: left; en .link::after: ahora la línea barre de izquierda a derecha.',
      'Cambia background por linear-gradient(90deg, #22d3ee, #f472b6) para un subrayado neón.'
    ],
    goldenRule: 'Sin content: "" un ::before o ::after no existe; con position: absolute y scaleX haces subrayados y brillos sin ensuciar el HTML.',
    libs: [],
    html: `<a class="link" href="#" onclick="return false">Explorar el futuro</a>`,
    css: `.link {
  position: relative;
  display: inline-block;
  padding: 10px 4px;
  font-size: 32px;
  font-weight: 800;
  text-decoration: none;
  color: #e2e8f0;
  transition: color 0.25s ease;
}

.link:hover {
  color: #67e8f9;
}

/* 👇 Crea aquí .link::after y .link:hover::after */`,
    js: ``,
    solution: {
      css: `.link {
  position: relative;
  display: inline-block;
  padding: 10px 4px;
  font-size: 32px;
  font-weight: 800;
  text-decoration: none;
  color: #e2e8f0;
  transition: color 0.25s ease;
}

.link:hover {
  color: #67e8f9;
}

.link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 4px;
  border-radius: 99px;
  background: linear-gradient(90deg, #22d3ee, #a78bfa);
  transform: scaleX(0);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.link:hover::after {
  transform: scaleX(1);
}`
    }
  },

  {
    id: 150,
    stage: 15,
    title: 'JEFE: El botón premium',
    hook: 'Hora del jefe final de la Etapa 1: construye un botón nivel agencia con relleno deslizante, rebote y click físico.',
    concept: [
      'Vas a combinar todo lo aprendido: <b>transiciones</b> con <code>cubic-bezier</code>, un telón oculto con <code>::before</code>, <code>overflow: hidden</code> para recortarlo y <code>:active</code> para el golpe al hacer click.',
      'El texto va dentro de un <code>&lt;span&gt;</code> con <code>z-index: 1</code> para quedar siempre encima del relleno deslizante.'
    ],
    analogy: 'Es como una cortina luminosa que cruza por detrás del vidrio de un letrero justo cuando acercas la mano.',
    observe: [
      'El botón ya tiene su forma, borde neón y brillo base, pero al pasar el mouse y hacer click aún no cobra vida.',
      'Fíjate que .pro-btn ya tiene position: relative y overflow: hidden listos para el telón ::before.'
    ],
    mission: 'Completa el botón: 1) agrega transition con cubic-bezier elástico, 2) anima el telón .pro-btn:hover::before con transform, y 3) hunde el botón en .pro-btn:active.',
    steps: [
      'En .pro-btn agrega transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, color 0.25s ease;.',
      'Agrega .pro-btn:hover::before { transform: translateX(0); } para deslizar el relleno.',
      'Agrega .pro-btn:active { transform: translateY(2px) scale(0.96); } para el golpe táctil.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.pro-btn\\s*\\{[^}]*cubic-bezier\\s*\\(',
        hint: 'Agrega transition con cubic-bezier(...) dentro de .pro-btn para darle rebote elástico'
      },
      {
        in: 'css',
        re: ':hover::?(?:before|after)\\s*\\{[^}]*transform\\s*:',
        hint: 'Desliza el relleno en .pro-btn:hover::before usando transform'
      },
      {
        in: 'css',
        re: ':active\\s*\\{[^}]*transform\\s*:',
        hint: 'Agrega .pro-btn:active con transform para que el botón se hunda al hacer click'
      }
    ],
    challenges: [
      'Cambia translateX(-100%) por translateY(100%) en ::before: ahora el líquido llena el botón desde abajo.',
      'Inclina el telón con skewX(-20deg) para un barrido diagonal tipo videojuego.'
    ],
    goldenRule: 'Un botón memorable junta tres momentos: anticipación suave (hover), sorpresa visual (::before) y respuesta firme (active).',
    libs: [],
    html: `<button class="pro-btn"><span>⚡ Desbloquear</span></button>`,
    css: `.pro-btn {
  position: relative;
  overflow: hidden;
  border: 2px solid #22d3ee;
  padding: 18px 44px;
  border-radius: 16px;
  background: #141926;
  color: #67e8f9;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.8px;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(34, 211, 238, 0.2);
  /* 👇 1. Agrega aquí transition con cubic-bezier */
}

.pro-btn span {
  position: relative;
  z-index: 1;
}

.pro-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #22d3ee, #818cf8);
  transform: translateX(-100%);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.pro-btn:hover {
  color: #08121a;
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 18px 42px rgba(34, 211, 238, 0.5);
}

/* 👇 2. Desliza el telón con .pro-btn:hover::before */

/* 👇 3. Hunde el botón con .pro-btn:active */`,
    js: ``,
    solution: {
      css: `.pro-btn {
  position: relative;
  overflow: hidden;
  border: 2px solid #22d3ee;
  padding: 18px 44px;
  border-radius: 16px;
  background: #141926;
  color: #67e8f9;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.8px;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(34, 211, 238, 0.2);
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, color 0.25s ease;
}

.pro-btn span {
  position: relative;
  z-index: 1;
}

.pro-btn::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #22d3ee, #818cf8);
  transform: translateX(-100%);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.pro-btn:hover {
  color: #08121a;
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 18px 42px rgba(34, 211, 238, 0.5);
}

.pro-btn:hover::before {
  transform: translateX(0);
}

.pro-btn:active {
  transform: translateY(2px) scale(0.96);
  box-shadow: 0 6px 18px rgba(34, 211, 238, 0.35);
}`
    }
  }
]);
