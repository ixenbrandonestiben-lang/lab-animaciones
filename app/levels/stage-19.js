// Etapa 9 · Pensar en Código (JS · Cero absoluto) — niveles 81-90
LAB.addLevels([
  {
    id: 181,
    stage: 19,
    title: 'Tu primera caja de memoria: let y const',
    hook: '¿Cómo recuerda un videojuego tu nombre y cuánta vida te queda sin olvidarlo al segundo?',
    concept: [
      'En JavaScript, una <b>variable</b> es una caja con nombre donde guardas un dato para usarlo después.',
      'Usa <code>const</code> para cajas que <b>nunca cambian</b> (como tu nombre) y <code>let</code> para cajas que <b>sí cambian</b> (como tu energía o puntaje).'
    ],
    analogy: 'Imagina dos frascos: <code>const</code> tiene la tapa sellada con pegamento; <code>let</code> tiene tapa de rosca para cambiar lo de adentro cuando quieras.',
    observe: [
      'En la tarjeta ves al piloto "Novato" con <code>40%</code> de energía en la barra.',
      'Mira el código JS: tanto <code>piloto</code> como <code>energia</code> usan <code>let</code> arriba.'
    ],
    mission: 'Cambia <code>let piloto</code> por <code>const piloto</code> con tu propio nombre y reasigna <code>energia = 95;</code> en una línea nueva (sin repetir <code>let</code>).',
    steps: [
      'En la primera línea, cambia <code>let piloto = \'Novato\';</code> por <code>const piloto = \'Nova\';</code> (o el nombre que quieras).',
      'Debajo de <code>let energia = 40;</code>, escribe <code>energia = 95;</code> sin volver a escribir la palabra <code>let</code>.',
      'Mira cómo sube la barra y cambia tu tarjeta al instante.'
    ],
    checks: [
      { in: 'js', re: '\\bconst\\s+piloto\\s*=', hint: 'Usa const piloto = "..." para que el nombre quede fijo' },
      { in: 'js', re: '\\n\\s*energia\\s*=\\s*\\d+', hint: 'Cambia el valor escribiendo energia = 95; en una línea aparte (sin repetir let)' }
    ],
    challenges: [
      'Intenta escribir <code>piloto = \'Otro\';</code> después de usar <code>const</code> y observa en la consola por qué JS te protege de cambiarlo.',
      'Prueba poner <code>energia = 15;</code> para ver la barra casi vacía, o <code>100</code> para llenarla al máximo.'
    ],
    goldenRule: 'Usa const por defecto para todo; usa let solo cuando el valor vaya a cambiar después.',
    libs: [],
    html: `<div class="ficha">
  <div class="arriba">
    <div class="avatar">🧑‍🚀</div>
    <div>
      <div class="etiqueta">PILOTO ACTIVO</div>
      <div class="piloto">---</div>
    </div>
  </div>
  <div class="fila-dato">
    <span>Energía de traje</span>
    <span class="energia">0%</span>
  </div>
  <div class="pista"><div class="barra"></div></div>
</div>`,
    css: `.ficha {
  width: 340px;
  padding: 24px;
  border-radius: 22px;
  background: linear-gradient(160deg, #1b2030, #131622);
  border: 1px solid rgba(250, 204, 21, 0.35);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
}
.arriba {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}
.avatar {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-size: 30px;
  background: rgba(250, 204, 21, 0.14);
  border: 1px solid rgba(250, 204, 21, 0.4);
}
.etiqueta {
  font-size: 11px;
  letter-spacing: 0.12em;
  color: #facc15;
  font-weight: 700;
}
.piloto {
  font-size: 24px;
  font-weight: 800;
  color: #f8fafc;
}
.fila-dato {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #cbd5e1;
  margin-bottom: 8px;
}
.energia {
  font-weight: 800;
  color: #22d3ee;
}
.pista {
  height: 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.barra {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #facc15, #22d3ee);
  transition: width 0.5s ease;
}`,
    js: `let piloto = 'Novato';
let energia = 40;

// Reasigna energia aquí abajo con un número nuevo (sin escribir let otra vez):


// Conexión con la tarjeta en pantalla
document.querySelector('.piloto').textContent = piloto;
document.querySelector('.energia').textContent = energia + '%';
document.querySelector('.barra').style.width = energia + '%';`,
    solution: {
      js: `const piloto = 'Nova';
let energia = 40;

energia = 95;

// Conexión con la tarjeta en pantalla
document.querySelector('.piloto').textContent = piloto;
document.querySelector('.energia').textContent = energia + '%';
document.querySelector('.barra').style.width = energia + '%';`
    }
  },

  {
    id: 182,
    stage: 19,
    title: 'Sumar puntos en vivo: puntos = puntos + 1 (++)',
    hook: '¿Por qué en código se vale escribir algo tan raro como "puntos = puntos + 1"?',
    concept: [
      'En matemáticas <code>x = x + 1</code> es imposible, pero en programación el signo <code>=</code> significa <b>"guarda esto en la caja"</b>.',
      'Primero JavaScript lee lo que ya había en <code>puntos</code>, le suma 1, y guarda el resultado nuevo. Para sumar exactamente 1 existe el atajo <code>puntos++</code>.'
    ],
    analogy: 'Es como un marcador manual de estadio: tomas el número actual, lo giras +1 y lo dejas puesto en el mismo lugar.',
    observe: [
      'El marcador arcade empieza en <code>10</code> puntos y la barra llega solo a la mitad.',
      'Queremos subir el marcador sumando sobre el valor que ya teníamos.'
    ],
    mission: 'Súmale puntos a la variable usando <code>puntos = puntos + 5;</code> (o cualquier número) y luego suma 1 punto extra con el atajo <code>puntos++;</code>.',
    steps: [
      'Debajo de <code>let puntos = 10;</code>, escribe <code>puntos = puntos + 5;</code>.',
      'En la línea siguiente escribe <code>puntos++;</code> para subir 1 más.',
      'Observa cómo el número y la barra avanzan juntos.'
    ],
    checks: [
      { in: 'js', re: 'puntos\\s*=\\s*puntos\\s*\\+\\s*\\d+|puntos\\s*\\+=\\s*\\d+', hint: 'Suma puntos sobre el valor actual: puntos = puntos + 5;' },
      { in: 'js', re: 'puntos\\s*\\+\\+|\\+\\+\\s*puntos', hint: 'Usa el atajo puntos++ para sumar 1 punto extra' }
    ],
    challenges: [
      'Escribe <code>puntos++;</code> tres veces seguidas y mira cómo sube el combo.',
      'Prueba restar puntos con <code>puntos = puntos - 3;</code> o el atajo <code>puntos--;</code>.'
    ],
    goldenRule: 'El signo = no compara: toma el resultado de la derecha y lo guarda en la caja de la izquierda.',
    libs: [],
    html: `<div class="arcade">
  <div class="titulo">ARCADE SCORE</div>
  <div class="puntos">0</div>
  <div class="meta">Meta: 20 pts</div>
  <div class="pista"><div class="barra"></div></div>
</div>`,
    css: `.arcade {
  width: 310px;
  padding: 26px;
  border-radius: 22px;
  text-align: center;
  background: radial-gradient(circle at top, #221c3a, #131520);
  border: 2px solid #a78bfa;
  box-shadow: 0 0 36px rgba(167, 139, 250, 0.25);
}
.titulo {
  font-size: 12px;
  letter-spacing: 0.2em;
  color: #facc15;
  font-weight: 800;
}
.puntos {
  font-size: 68px;
  font-weight: 900;
  line-height: 1.1;
  margin: 10px 0;
  color: #38bdf8;
  text-shadow: 0 0 24px rgba(56, 189, 248, 0.5);
}
.meta {
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 12px;
}
.pista {
  height: 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.barra {
  height: 100%;
  width: 0%;
  border-radius: 999px;
  background: linear-gradient(90deg, #a78bfa, #38bdf8, #34d399);
}`,
    js: `let puntos = 10;

// Suma más puntos usando la misma variable y luego usa el atajo de +1:


// Conexión con el marcador en pantalla
document.querySelector('.puntos').textContent = puntos;
document.querySelector('.barra').style.width = Math.min(puntos * 5, 100) + '%';`,
    solution: {
      js: `let puntos = 10;

puntos = puntos + 5;
puntos++;

// Conexión con el marcador en pantalla
document.querySelector('.puntos').textContent = puntos;
document.querySelector('.barra').style.width = Math.min(puntos * 5, 100) + '%';`
    }
  },

  {
    id: 183,
    stage: 19,
    title: 'Textos con variables dentro: template strings',
    hook: '¿Cansado de pegar textos y variables con decenas de signos + y espacios perdidos?',
    concept: [
      'Si usas comillas invertidas <code>` `</code> (<b>backticks</b>) en lugar de comillas normales, puedes meter cualquier variable directo dentro del texto con <code>\${nombre}</code>.',
      'A esto se le llama <b>template string</b> (plantilla de texto): lees la frase tal cual aparecerá en pantalla.'
    ],
    analogy: 'Es como un diploma impreso con espacios en blanco: solo rellenas el hueco con el nombre y listo.',
    observe: [
      'La pantalla de la nave dice un genérico <code>"Hola viajero"</code>.',
      'Arriba ya tienes listas las variables <code>rango</code>, <code>nombre</code> y <code>misiones</code>, pero nadie las está usando.'
    ],
    mission: 'Cambia el valor de <code>saludo</code> por un template string con backticks (<code>` `</code>) que incluya <code>\${nombre}</code> junto con <code>\${rango}</code> o <code>\${misiones}</code>.',
    steps: [
      'Borra <code>\'Hola viajero\'</code> y pon dos comillas invertidas: <code>``</code>.',
      'Escribe dentro una frase personalizada, por ejemplo: <code>\`Bienvenida \${rango} \${nombre}, llevas \${misiones} misiones\`</code>.',
      'Mira cómo la consola espacial muestra tus datos combinados.'
    ],
    checks: [
      { in: 'js', re: '\\`[^`]*\\$\\{[^}]+\\}[^`]*\\`', hint: 'Usa comillas invertidas (` `) con al menos una variable dentro usando ${...}' },
      { in: 'js', re: '\\$\\{\\s*nombre\\s*\\}', hint: 'Incluye ${nombre} dentro de tu template string' }
    ],
    challenges: [
      'Cambia el valor de <code>nombre</code> arriba y mira cómo la frase completa se actualiza sola.',
      'Prueba hacer operaciones dentro de las llaves, como <code>\${misiones + 1}</code>.'
    ],
    goldenRule: 'Siempre que mezcles texto y variables, usa backticks (` `) y ${variable}.',
    libs: [],
    html: `<div class="consola">
  <div class="barra-top"><span>●</span><span>●</span><span>●</span> TRANSMISIÓN ENTRANTE</div>
  <div class="saludo">...</div>
</div>`,
    css: `.consola {
  width: 390px;
  border-radius: 18px;
  overflow: hidden;
  background: #0f172a;
  border: 1px solid rgba(56, 189, 248, 0.4);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
}
.barra-top {
  padding: 10px 16px;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.1);
  display: flex;
  align-items: center;
  gap: 6px;
}
.barra-top span {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22d3ee;
}
.saludo {
  padding: 26px 20px;
  font-size: 20px;
  line-height: 1.5;
  font-weight: 700;
  color: #f8fafc;
}`,
    js: `const rango = 'Capitana';
const nombre = 'Lyra';
const misiones = 7;

// Cambia este texto fijo por una plantilla con backticks y variables dentro:
const saludo = 'Hola viajero';

document.querySelector('.saludo').textContent = saludo;`,
    solution: {
      js: `const rango = 'Capitana';
const nombre = 'Lyra';
const misiones = 7;

const saludo = \`Bienvenida \${rango} \${nombre}, llevas \${misiones} misiones.\`;

document.querySelector('.saludo').textContent = saludo;`
    }
  },

  {
    id: 184,
    stage: 19,
    title: 'Tomar decisiones: if / else',
    hook: '¿Cómo sabe un semáforo o una alarma de reactor cuándo ponerse en rojo?',
    concept: [
      'Con <code>if (condición) { ... }</code> tu código hace una pregunta de Sí o No antes de actuar.',
      'Si la respuesta es verdadera, ejecuta lo que está dentro de <code>if</code>. Si es falsa, salta al bloque <code>else { ... }</code>.'
    ],
    analogy: 'Es como salir de casa: <b>si</b> está lloviendo (<code>if</code>) llevas paraguas; <b>si no</b> (<code>else</code>) llevas lentes de sol.',
    observe: [
      'El reactor marca <code>85°C</code>, pero la etiqueta sigue diciendo "Normal" en verde.',
      'Falta que el código decida qué mostrar cuando la temperatura supera los <code>70</code> grados.'
    ],
    mission: 'Escribe un <code>if / else</code> que revise si <code>temperatura &gt; 70</code>: si se cumple, pon <code>estado = \'¡PELIGRO!\'</code> y <code>color = \'#f87171\'</code>; en el <code>else</code>, pon <code>estado = \'SEGURO\'</code> y <code>color = \'#34d399\'</code>.',
    steps: [
      'Escribe <code>if (temperatura &gt; 70) { ... }</code> y dentro cambia <code>estado</code> a <code>\'¡PELIGRO!\'</code> y <code>color</code> a <code>\'#f87171\'</code>.',
      'Justo después agrega <code>else { ... }</code> con <code>estado = \'SEGURO\'</code> y <code>color = \'#34d399\'</code>.',
      'Prueba cambiar <code>temperatura</code> de <code>85</code> a <code>40</code> para ver ambos caminos.'
    ],
    checks: [
      { in: 'js', re: '\\bif\\s*\\([^)]*>[^)]*\\)', hint: 'Escribe una condición con if (temperatura > 70) { ... }' },
      { in: 'js', re: '\\belse\\s*\\{', hint: 'Agrega un bloque else { ... } para el caso contrario' }
    ],
    challenges: [
      'Cambia <code>const temperatura = 85</code> a <code>45</code> para comprobar que entra en el <code>else</code>.',
      'Agrega un <code>else if (temperatura &gt; 50)</code> en medio para tener un estado amarillo <code>"PRECAUCIÓN"</code>.'
    ],
    goldenRule: 'if evalúa una pregunta: si da verdadero entra al primer bloque; si da falso entra al else.',
    libs: [],
    html: `<div class="reactor">
  <div class="etiqueta">NÚCLEO TÉRMICO</div>
  <div class="temp">0°C</div>
  <div class="estado">---</div>
</div>`,
    css: `.reactor {
  width: 280px;
  padding: 28px;
  border-radius: 24px;
  text-align: center;
  background: #161925;
  border: 3px solid #34d399;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
  transition: border-color 0.3s ease;
}
.etiqueta {
  font-size: 11px;
  letter-spacing: 0.16em;
  color: #94a3b8;
  font-weight: 700;
}
.temp {
  font-size: 56px;
  font-weight: 900;
  margin: 10px 0 6px;
  color: #f8fafc;
}
.estado {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.1em;
}`,
    js: `const temperatura = 85;
let estado = 'Normal';
let color = '#34d399';

// Escribe aquí tu decisión según el valor de temperatura:


// Conexión con la pantalla del reactor
document.querySelector('.temp').textContent = temperatura + '°C';
document.querySelector('.estado').textContent = estado;
document.querySelector('.estado').style.color = color;
document.querySelector('.reactor').style.borderColor = color;`,
    solution: {
      js: `const temperatura = 85;
let estado = 'Normal';
let color = '#34d399';

if (temperatura > 70) {
  estado = '¡PELIGRO!';
  color = '#f87171';
} else {
  estado = 'SEGURO';
  color = '#34d399';
}

// Conexión con la pantalla del reactor
document.querySelector('.temp').textContent = temperatura + '°C';
document.querySelector('.estado').textContent = estado;
document.querySelector('.estado').style.color = color;
document.querySelector('.reactor').style.borderColor = color;`
    }
  },

  {
    id: 185,
    stage: 19,
    title: 'Tu primer poder reutilizable: function',
    hook: '¿Para qué escribir el mismo código 5 veces si puedes empaquetarlo en una sola palabra?',
    concept: [
      'Una <b>función</b> es un bloque de código con nombre que guardas para usarlo todas las veces que quieras.',
      'Primero la <b>creas</b> con <code>function nombre() { ... }</code> y luego la <b>llamas</b> escribiendo <code>nombre()</code>.'
    ],
    analogy: 'Es como grabar un macro o un hechizo: lo escribes una vez en tu libro y luego solo dices su nombre para lanzarlo.',
    observe: [
      'En el cielo nocturno solo hay una estrella inicial.',
      'Si creas una función que agregue una estrella cada vez que la llamas, podrás llenar el cielo en 3 líneas.'
    ],
    mission: 'Crea una función llamada <code>agregarEstrella()</code> que sume <code>\'⭐ \'</code> a <code>estrellas</code>, y luego llámala al menos dos veces debajo.',
    steps: [
      'Declara <code>function agregarEstrella() { estrellas = estrellas + \'⭐ \'; }</code>.',
      'Fuera y debajo de la función, escribe <code>agregarEstrella();</code> dos o tres veces.',
      'Mira cómo se multiplica la lluvia de estrellas en pantalla.'
    ],
    checks: [
      { in: 'js', re: 'function\\s+agregarEstrella\\s*\\(\\s*\\)', hint: 'Declara la función escribiendo function agregarEstrella() { ... }' },
      { in: 'js', re: '\\n\\s*agregarEstrella\\s*\\(\\s*\\)', hint: 'Llama a tu función en una nueva línea con agregarEstrella()' }
    ],
    challenges: [
      'Llama a <code>agregarEstrella()</code> 5 veces seguidas para llenar la constelación.',
      'Cambia el emoji por <code>\'⚡ \'</code> o mezcla dos líneas dentro de tu función.'
    ],
    goldenRule: 'Crear una función no la ejecuta: tienes que llamarla por su nombre con () para que actúe.',
    libs: [],
    html: `<div class="panel">
  <div class="titulo">CONSTELACIÓN</div>
  <div class="cielo"></div>
</div>`,
    css: `.panel {
  width: 360px;
  padding: 26px;
  border-radius: 22px;
  text-align: center;
  background: radial-gradient(circle at top, #1e293b, #0f172a);
  border: 1px solid rgba(250, 204, 21, 0.35);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.5);
}
.titulo {
  font-size: 12px;
  letter-spacing: 0.18em;
  color: #facc15;
  font-weight: 800;
  margin-bottom: 14px;
}
.cielo {
  min-height: 64px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.3);
  font-size: 30px;
  letter-spacing: 4px;
  display: grid;
  place-items: center;
}`,
    js: `let estrellas = '⭐ ';

// 1. Crea aquí la función agregarEstrella para sumar una estrella a la variable:


// 2. Invoca tu función varias veces aquí abajo:


document.querySelector('.cielo').textContent = estrellas;`,
    solution: {
      js: `let estrellas = '⭐ ';

function agregarEstrella() {
  estrellas = estrellas + '⭐ ';
}

agregarEstrella();
agregarEstrella();
agregarEstrella();

document.querySelector('.cielo').textContent = estrellas;`
    }
  },

  {
    id: 186,
    stage: 19,
    title: 'Recetas con ingredientes: parámetros y return',
    hook: '¿Cómo hace una misma función para calcular un golpe suave y un golpe crítico distinto?',
    concept: [
      'Los <b>parámetros</b> son los ingredientes que recibe una función entre paréntesis: <code>function calcularDano(fuerza, multiplicador)</code>.',
      'La palabra <code>return</code> devuelve el resultado final hacia afuera para que puedas guardarlo en una variable.'
    ],
    analogy: 'Una licuadora es una función: los parámetros son la fruta que metes arriba, y <code>return</code> es el jugo que sale en el vaso.',
    observe: [
      'Las dos tarjetas de ataque muestran <code>10</code> de daño fijo.',
      'Queremos una función reutilizable que multiplique cualquier fuerza por cualquier multiplicador.'
    ],
    mission: 'Crea <code>function calcularDano(fuerza, multiplicador)</code> que devuelva <code>return fuerza * multiplicador;</code> y úsala para calcular <code>golpeBasico</code> y <code>golpeCritico</code>.',
    steps: [
      'Escribe <code>function calcularDano(fuerza, multiplicador) { return fuerza * multiplicador; }</code>.',
      'Cambia <code>const golpeBasico = 10;</code> por <code>const golpeBasico = calcularDano(15, 2);</code>.',
      'Cambia <code>const golpeCritico = 10;</code> por <code>const golpeCritico = calcularDano(15, 5);</code>.'
    ],
    checks: [
      { in: 'js', re: 'function\\s+calcularDano\\s*\\([^)]+,[^)]+\\)', hint: 'Crea function calcularDano(fuerza, multiplicador) con dos parámetros' },
      { in: 'js', re: '\\breturn\\b', hint: 'Usa return dentro de la función para devolver el resultado' },
      { in: 'js', re: '=\\s*calcularDano\\s*\\(', hint: 'Guarda el resultado de llamar a calcularDano(...) en tus variables' }
    ],
    challenges: [
      'Cambia los números que pasas a <code>calcularDano(25, 4)</code> y mira cómo cambia la tarjeta al instante.',
      'Suma <code>+ 10</code> dentro del <code>return</code> para dar un bono fijo a todos los ataques.'
    ],
    goldenRule: 'Los parámetros entran por los paréntesis (); el resultado sale por return.',
    libs: [],
    html: `<div class="tablero">
  <div class="carta">
    <div class="tipo">⚔️ GOLPE BÁSICO</div>
    <div class="valor basico">0</div>
  </div>
  <div class="carta crit">
    <div class="tipo">💥 GOLPE CRÍTICO</div>
    <div class="valor critico">0</div>
  </div>
</div>`,
    css: `.tablero {
  display: flex;
  gap: 18px;
}
.carta {
  width: 170px;
  padding: 22px 16px;
  border-radius: 20px;
  text-align: center;
  background: #161b2a;
  border: 2px solid #38bdf8;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4);
}
.carta.crit {
  border-color: #f43f5e;
  box-shadow: 0 16px 32px rgba(244, 63, 94, 0.22);
}
.tipo {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: #cbd5e1;
  margin-bottom: 10px;
}
.valor {
  font-size: 52px;
  font-weight: 900;
  color: #38bdf8;
}
.carta.crit .valor {
  color: #fb7185;
}`,
    js: `// Crea aquí tu función con dos ingredientes (fuerza, multiplicador) y devuelve la multiplicación:


// Usa tu función en estas dos líneas:
const golpeBasico = 10;
const golpeCritico = 10;

document.querySelector('.basico').textContent = golpeBasico;
document.querySelector('.critico').textContent = golpeCritico;`,
    solution: {
      js: `function calcularDano(fuerza, multiplicador) {
  return fuerza * multiplicador;
}

const golpeBasico = calcularDano(15, 2);
const golpeCritico = calcularDano(15, 5);

document.querySelector('.basico').textContent = golpeBasico;
document.querySelector('.critico').textContent = golpeCritico;`
    }
  },

  {
    id: 187,
    stage: 19,
    title: 'Listas de cosas: Array ([ ... ])',
    hook: '¿Tienes 50 objetos en tu mochila? No crees 50 variables distintas.',
    concept: [
      'Un <b>Array</b> (lista) guarda muchos datos ordenados dentro de una sola variable usando corchetes <code>[ ]</code> y comas.',
      'Cuidado: JavaScript empieza a contar desde <b>0</b>! Así que el primer elemento es <code>mochila[0]</code> y el total de elementos se lee con <code>mochila.length</code>.'
    ],
    analogy: 'Un array es un pastillero semanal con casillas numeradas: la primera casilla es la número 0, la segunda la 1, y así.',
    observe: [
      'La barra de inventario muestra 3 ranuras usando variables sueltas (<code>item1</code>, <code>item2</code>, <code>item3</code>).',
      'El contador de abajo aún no usa el tamaño real de una lista.'
    ],
    mission: 'Crea un array llamado <code>mochila</code> con al menos 3 objetos entre corchetes <code>[...]</code>, muestra <code>mochila[0]</code> y <code>mochila[1]</code> en las ranuras, y usa <code>mochila.length</code> en <code>.total</code>.',
    steps: [
      'Reemplaza las 3 variables sueltas por: <code>const mochila = [\'🗡️ Espada\', \'🛡️ Escudo\', \'🧪 Poción\'];</code>.',
      'Asigna <code>mochila[0]</code> a <code>.slot-0</code> y <code>mochila[1]</code> a <code>.slot-1</code> (y <code>mochila[2]</code> a <code>.slot-2</code>).',
      'En <code>.total</code>, muestra <code>mochila.length + \' objetos en mochila\'</code>.'
    ],
    checks: [
      { in: 'js', re: '\\bmochila\\s*=\\s*\\[[^\\]]+,[^\\]]+\\]', hint: 'Crea el array mochila = ["...", "...", "..."] con corchetes' },
      { in: 'js', re: 'mochila\\s*\\[\\s*0\\s*\\]', hint: 'Lee el primer elemento de la lista usando mochila[0]' },
      { in: 'js', re: 'mochila\\.length', hint: 'Usa mochila.length para contar cuántos elementos hay en el array' }
    ],
    challenges: [
      'Agrega un cuarto objeto a <code>mochila</code> (como <code>\'💎 Gema\'</code>) y mira cómo <code>mochila.length</code> sube solo a 4.',
      'Usa <code>mochila.push(\'🗝️ Llave\')</code> debajo del array para meter un objeto extra en vivo.'
    ],
    goldenRule: 'Un array agrupa listas entre [ ]; el primer lugar siempre es [0] y el tamaño es .length.',
    libs: [],
    html: `<div class="inventario">
  <div class="titulo">MOCHILA DEL HÉROE</div>
  <div class="slots">
    <div class="slot slot-0">---</div>
    <div class="slot slot-1">---</div>
    <div class="slot slot-2">---</div>
  </div>
  <div class="total">0 objetos</div>
</div>`,
    css: `.inventario {
  width: 400px;
  padding: 22px;
  border-radius: 20px;
  background: #151926;
  border: 1px solid rgba(250, 204, 21, 0.35);
  text-align: center;
}
.titulo {
  font-size: 12px;
  letter-spacing: 0.16em;
  color: #facc15;
  font-weight: 800;
  margin-bottom: 14px;
}
.slots {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}
.slot {
  padding: 14px 8px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 14px;
  font-weight: 700;
  color: #f8fafc;
}
.total {
  font-size: 13px;
  color: #38bdf8;
  font-weight: 700;
}`,
    js: `// Reemplaza estas variables sueltas por un único array llamado mochila:
const item1 = '🗡️ Espada';
const item2 = '🛡️ Escudo';
const item3 = '🧪 Poción';

document.querySelector('.slot-0').textContent = item1;
document.querySelector('.slot-1').textContent = item2;
document.querySelector('.slot-2').textContent = item3;
document.querySelector('.total').textContent = '3 objetos (variables sueltas)';`,
    solution: {
      js: `const mochila = ['🗡️ Espada', '🛡️ Escudo', '🧪 Poción'];

document.querySelector('.slot-0').textContent = mochila[0];
document.querySelector('.slot-1').textContent = mochila[1];
document.querySelector('.slot-2').textContent = mochila[2];
document.querySelector('.total').textContent = mochila.length + ' objetos en mochila';`
    }
  },

  {
    id: 188,
    stage: 19,
    title: 'Recorrer toda la lista: forEach',
    hook: '¿Y si tu lista tiene 200 poderes? No vas a escribir [0], [1], [2]... a mano.',
    concept: [
      'El método <code>.forEach()</code> recorre un array de principio a fin y ejecuta tu código una vez por cada elemento.',
      'Tú le das un nombre temporal al elemento actual (por ejemplo <code>poder</code>) y JavaScript se encarga de pasar por todos sin saltarse ninguno.'
    ],
    analogy: 'Es como pasar lista en el salón de clases: el profesor llama a cada alumno uno por uno hasta terminar la fila.',
    observe: [
      'El array <code>poderes</code> tiene 4 elementos, pero en pantalla solo aparece <code>🔥 Fuego</code>.',
      'Eso pasa porque abajo solo llamamos a <code>agregarChip(poderes[0])</code> a mano.'
    ],
    mission: 'Reemplaza la línea <code>agregarChip(poderes[0]);</code> usando <code>poderes.forEach((poder) => { agregarChip(poder); });</code> para dibujar los 4 poderes automáticamente.',
    steps: [
      'Borra la línea <code>agregarChip(poderes[0]);</code>.',
      'Escribe <code>poderes.forEach((poder) => { agregarChip(poder); });</code>.',
      'Comprueba que aparecen los 4 chips de colores en la lista.'
    ],
    checks: [
      { in: 'js', re: 'poderes\\.forEach\\s*\\(', hint: 'Recorre el array llamando a poderes.forEach((poder) => { ... })' },
      { in: 'js', re: 'agregarChip\\s*\\(\\s*[a-zA-Z_][a-zA-Z0-9_]*\\s*\\)', hint: 'Dentro del recorrido, llama a agregarChip(poder)' }
    ],
    challenges: [
      'Agrega más poderes al array <code>poderes</code> (como <code>\'🌑 Sombra\'</code> y <code>\'✨ Luz\'</code>) y mira que aparecen solos sin tocar el resto del código.',
      'Cambia el color de los <code>.chip</code> en CSS para darles otro estilo.'
    ],
    goldenRule: 'Siempre que quieras hacer lo mismo con cada elemento de una lista, usa .forEach().',
    libs: [],
    html: `<div class="caja-poderes">
  <div class="titulo">PODERES DESBLOQUEADOS</div>
  <div class="lista"></div>
</div>`,
    css: `.caja-poderes {
  width: 390px;
  padding: 24px;
  border-radius: 20px;
  background: #151927;
  border: 1px solid rgba(56, 189, 248, 0.35);
  text-align: center;
}
.titulo {
  font-size: 12px;
  letter-spacing: 0.16em;
  color: #38bdf8;
  font-weight: 800;
  margin-bottom: 16px;
}
.lista {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.chip {
  padding: 10px 16px;
  border-radius: 999px;
  background: rgba(250, 204, 21, 0.14);
  border: 1px solid rgba(250, 204, 21, 0.45);
  color: #fef08a;
  font-weight: 700;
  font-size: 15px;
}`,
    js: `const poderes = ['🔥 Fuego', '❄️ Hielo', '⚡ Rayo', '🌪️ Viento'];

// Ahora solo dibujamos el primero a mano. Recorre toda la lista automáticamente:
agregarChip(poderes[0]);

// --- Ayudante visual (no necesitas modificar esto) ---
function agregarChip(texto) {
  const span = document.createElement('span');
  span.className = 'chip';
  span.textContent = texto;
  document.querySelector('.lista').appendChild(span);
}`,
    solution: {
      js: `const poderes = ['🔥 Fuego', '❄️ Hielo', '⚡ Rayo', '🌪️ Viento'];

poderes.forEach((poder) => {
  agregarChip(poder);
});

// --- Ayudante visual (no necesitas modificar esto) ---
function agregarChip(texto) {
  const span = document.createElement('span');
  span.className = 'chip';
  span.textContent = texto;
  document.querySelector('.lista').appendChild(span);
}`
    }
  },

  {
    id: 189,
    stage: 19,
    title: 'Fichas completas: Object ({ nombre, poder })',
    hook: 'Un array guarda una lista, pero ¿cómo guardas todos los datos de un personaje juntos?',
    concept: [
      'Un <b>Object</b> (objeto) agrupa propiedades con nombre y valor usando llaves <code>{ clave: valor }</code>.',
      'Para leer un dato del objeto usas un punto: <code>heroe.nombre</code> o <code>heroe.nivel</code>. ¡Súper limpio y fácil de leer!'
    ],
    analogy: 'Si un array es una fila de casilleros numerados, un objeto es una ficha de personaje con etiquetas: Nombre, Poder y Nivel.',
    observe: [
      'La carta del héroe Kael funciona, pero sus datos están regados en 3 variables separadas.',
      'Si tuvieras 10 héroes así, el código sería un desastre.'
    ],
    mission: 'Agrupa los datos en un objeto llamado <code>heroe</code> con propiedades <code>nombre</code>, <code>poder</code> y <code>nivel</code>, y léelos abajo con <code>heroe.nombre</code>, <code>heroe.poder</code> y <code>heroe.nivel</code>.',
    steps: [
      'Crea <code>const heroe = { nombre: \'Kael\', poder: \'Rayo Solar\', nivel: 12 };</code>.',
      'En las líneas de pantalla, reemplaza <code>nombre</code> por <code>heroe.nombre</code>, <code>poder</code> por <code>heroe.poder</code> y <code>nivel</code> por <code>heroe.nivel</code>.',
      'Comprueba que la ficha sigue luciendo perfecta.'
    ],
    checks: [
      { in: 'js', re: '\\bheroe\\s*=\\s*\\{[^}]*nombre\\s*:', hint: 'Crea el objeto heroe = { nombre: "...", poder: "...", nivel: 12 }' },
      { in: 'js', re: 'heroe\\.nombre', hint: 'Lee el nombre usando notación de punto: heroe.nombre' },
      { in: 'js', re: 'heroe\\.poder', hint: 'Lee el poder usando heroe.poder' }
    ],
    challenges: [
      'Agrega una cuarta propiedad <code>icono: \'⚡\'</code> dentro de <code>heroe</code> y muéstrala en <code>.icono</code>.',
      'Sube <code>heroe.nivel++</code> antes de mostrarlo en pantalla.'
    ],
    goldenRule: 'Usa objetos { clave: valor } para describir una cosa completa y léela con objeto.clave.',
    libs: [],
    html: `<div class="carta">
  <div class="icono">⚡</div>
  <div class="nombre">---</div>
  <div class="poder">---</div>
  <div class="nivel">Nv. 0</div>
</div>`,
    css: `.carta {
  width: 270px;
  padding: 26px 22px;
  border-radius: 22px;
  text-align: center;
  background: linear-gradient(165deg, #1e2438, #121521);
  border: 2px solid #facc15;
  box-shadow: 0 20px 45px rgba(250, 204, 21, 0.16);
}
.icono {
  font-size: 46px;
  margin-bottom: 10px;
}
.nombre {
  font-size: 26px;
  font-weight: 900;
  color: #f8fafc;
}
.poder {
  font-size: 14px;
  color: #38bdf8;
  font-weight: 700;
  margin: 6px 0 16px;
}
.nivel {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  background: #facc15;
  color: #11131a;
  font-weight: 900;
  font-size: 13px;
}`,
    js: `// Variables sueltas: júntalas en un solo objeto llamado "heroe"
const nombre = 'Kael';
const poder = 'Rayo Solar';
const nivel = 12;

document.querySelector('.nombre').textContent = nombre;
document.querySelector('.poder').textContent = poder;
document.querySelector('.nivel').textContent = 'Nv. ' + nivel;`,
    solution: {
      js: `const heroe = {
  nombre: 'Kael',
  poder: 'Rayo Solar',
  nivel: 12
};

document.querySelector('.nombre').textContent = heroe.nombre;
document.querySelector('.poder').textContent = heroe.poder;
document.querySelector('.nivel').textContent = 'Nv. ' + heroe.nivel;`
    }
  },

  {
    id: 190,
    stage: 19,
    title: 'JEFE: Generador de escuadrón en pantalla',
    hook: 'Es hora de juntar todo: variables, objetos, listas, decisiones y funciones en una pantalla real.',
    concept: [
      'En aplicaciones reales casi nunca dibujas tarjetas a mano: guardas un <b>array de objetos</b> <code>[ {...}, {...} ]</code> y lo recorres con <code>forEach</code>.',
      'Con un <code>if / else</code> dentro del recorrido, cada tarjeta decide sola si merece una insignia especial de <b>Élite</b>.'
    ],
    analogy: 'Es como una imprenta automática de credenciales: metes la lista del equipo y la máquina imprime todas las tarjetas con su rango.',
    observe: [
      'En pantalla aparece solo la capitana Nova como ejemplo.',
      'El ayudante <code>dibujarTarjeta(miembro, rango)</code> ya está conectado y listo para recibir cada objeto.'
    ],
    mission: 'Crea un array de objetos llamado <code>escuadron</code> con al menos 3 personajes (<code>{ icono, nombre, rol, nivel }</code>), recórrelo con <code>escuadron.forEach(...)</code>, usa un <code>if</code> para dar el rango <code>"⭐ Élite"</code> si <code>nivel >= 10</code>, y llama a <code>dibujarTarjeta(miembro, rango)</code>.',
    steps: [
      'Crea <code>const escuadron = [ { icono: \'🚀\', nombre: \'Nova\', rol: \'Piloto\', nivel: 12 }, ... ];</code> con 3 integrantes.',
      'Recorre el array con <code>escuadron.forEach((miembro) => { ... });</code>.',
      'Dentro, decide el rango con <code>if (miembro.nivel >= 10)</code> y llama a <code>dibujarTarjeta(miembro, rango)</code>.'
    ],
    checks: [
      { in: 'js', re: '\\bescuadron\\s*=\\s*\\[\\s*\\{', hint: 'Crea un array de objetos llamado escuadron = [ { ... }, { ... } ]' },
      { in: 'js', re: 'escuadron\\.forEach\\s*\\(', hint: 'Recorre la lista completa con escuadron.forEach((miembro) => { ... })' },
      { in: 'js', re: '\\bif\\s*\\(', hint: 'Usa if para decidir si el miembro es Élite según su nivel' }
    ],
    challenges: [
      'Agrega un cuarto miembro al array <code>escuadron</code> y mira cómo se acomoda en el grid.',
      'Muestra el total de integrantes en el título usando <code>escuadron.length</code> y un template string.'
    ],
    goldenRule: 'Array de objetos + forEach + if/else es la fórmula base para construir cualquier lista en la web.',
    libs: [],
    html: `<div class="panel">
  <div class="cabecera">ESCUADRÓN ESTELAR</div>
  <div class="grid"></div>
</div>`,
    css: `.panel {
  width: 500px;
  text-align: center;
}
.cabecera {
  font-size: 13px;
  letter-spacing: 0.2em;
  color: #facc15;
  font-weight: 900;
  margin-bottom: 18px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}
.card {
  padding: 18px 12px;
  border-radius: 18px;
  background: linear-gradient(165deg, #1b2235, #121623);
  border: 1px solid rgba(56, 189, 248, 0.35);
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.4);
}
.card.elite {
  border-color: #facc15;
  box-shadow: 0 14px 30px rgba(250, 204, 21, 0.18);
}
.ico { font-size: 36px; margin-bottom: 8px; }
.nom { font-size: 17px; font-weight: 800; color: #f8fafc; }
.rol { font-size: 12px; color: #94a3b8; margin: 4px 0 10px; }
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  background: rgba(56, 189, 248, 0.16);
  color: #38bdf8;
}
.card.elite .badge {
  background: rgba(250, 204, 21, 0.2);
  color: #facc15;
}`,
    js: `// Por ahora solo dibujamos un personaje suelto.
// Cámbialo por un array "escuadron" de 3 objetos, recórrelo y decide su rango:
const ejemplo = { icono: '🚀', nombre: 'Nova', rol: 'Piloto', nivel: 12 };
dibujarTarjeta(ejemplo, '⭐ Élite · Nv. ' + ejemplo.nivel);

// --- Ayudante visual (no necesitas modificar esto) ---
function dibujarTarjeta(miembro, textoRango) {
  const card = document.createElement('div');
  card.className = miembro.nivel >= 10 ? 'card elite' : 'card';
  card.innerHTML = \`
    <div class="ico">\${miembro.icono}</div>
    <div class="nom">\${miembro.nombre}</div>
    <div class="rol">\${miembro.rol}</div>
    <div class="badge">\${textoRango}</div>
  \`;
  document.querySelector('.grid').appendChild(card);
}`,
    solution: {
      js: `const escuadron = [
  { icono: '🚀', nombre: 'Nova', rol: 'Piloto', nivel: 12 },
  { icono: '🛡️', nombre: 'Titan', rol: 'Defensa', nivel: 8 },
  { icono: '⚡', nombre: 'Spark', rol: 'Ingeniera', nivel: 15 }
];

escuadron.forEach((miembro) => {
  let rango = '';
  if (miembro.nivel >= 10) {
    rango = \`⭐ Élite · Nv. \${miembro.nivel}\`;
  } else {
    rango = \`Recluta · Nv. \${miembro.nivel}\`;
  }
  dibujarTarjeta(miembro, rango);
});

// --- Ayudante visual (no necesitas modificar esto) ---
function dibujarTarjeta(miembro, textoRango) {
  const card = document.createElement('div');
  card.className = miembro.nivel >= 10 ? 'card elite' : 'card';
  card.innerHTML = \`
    <div class="ico">\${miembro.icono}</div>
    <div class="nom">\${miembro.nombre}</div>
    <div class="rol">\${miembro.rol}</div>
    <div class="badge">\${textoRango}</div>
  \`;
  document.querySelector('.grid').appendChild(card);
}`
    }
  }
]);
