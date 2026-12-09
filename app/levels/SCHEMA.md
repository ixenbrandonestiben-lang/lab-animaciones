# Formato de un nivel · Lab Animaciones

Cada archivo `app/levels/stage-XX.js` llama UNA vez a `LAB.addLevels([...])` con 10 niveles.
Archivo JavaScript plano (no módulos, no import). Usa template literals (backticks) para el código;
si el código del alumno contiene backticks o `${`, escápalos (`\``, `\${`).

```js
LAB.addLevels([
  {
    id: 1,                 // 1..100, global
    stage: 1,              // 1..10
    title: 'La caja que respira',          // corto, con gancho
    hook: 'Una línea que provoque curiosidad o reto ("¿Puedes hacer que un botón sienta miedo?")',
    concept: [             // 1 a 3 párrafos MUY cortos. Lenguaje de calle, cero jerga sin explicar.
      'Una <b>transición</b> es ir del punto A al punto B cuando pasa algo.',
      'Sin transición el cambio es teletransportación. Con transición es un viaje.'
    ],                     // se permite <b>, <code>, <i> dentro del texto
    analogy: 'Imagínalo como un interruptor de luz con regulador: no salta, se desliza.',
    observe: [             // fase MIRAR (5 min): 2-3 cosas concretas que mirar en la vista previa
      'Pasa el mouse sobre la caja y fíjate cuánto tarda en crecer.',
      'Quita el mouse: ¿regresa igual de suave?'
    ],
    mission: 'Instrucción ÚNICA y exacta de lo que debe cambiar/escribir para superar el nivel.',
    steps: ['Paso 1 concreto', 'Paso 2 concreto'],   // 2-4 pasos, opcional pero recomendado
    checks: [              // TODOS deben cumplirse para superar el nivel. Se evalúan sobre el código del alumno.
      { in: 'css', re: 'transition\\s*:', hint: 'Agrega la propiedad transition a .caja' }
      // in: 'html' | 'css' | 'js'   re: regex como string (flags 'i' por defecto; usa flags:'' si necesitas sensible)
      // not: true  -> el check pasa si el regex NO aparece
    ],
    challenges: [          // 2-3 retos anti-aburrimiento: "rompe la física", exagera, sorprende
      'Cambia ease por cubic-bezier(0.68,-0.55,0.27,1.55): ¡rebota como gelatina!'
    ],
    goldenRule: 'La regla de oro del nivel en UNA frase memorable.',
    libs: [],              // '' | 'anime' | 'gsap' | 'ScrollTrigger' | 'Flip' | 'Draggable' | 'MotionPathPlugin'
                           // | 'SplitText' | 'DrawSVGPlugin' | 'MorphSVGPlugin' | 'TextPlugin' | 'CustomEase'
                           // | 'Observer' | 'InertiaPlugin' | 'ScrambleTextPlugin'
                           // Para plugins GSAP incluye también 'gsap' y llama gsap.registerPlugin(X) en tu js.
    html: `<div class="caja"></div>`,     // contenido del <body> (sin <html>, <head>, <body>)
    css: `.caja { ... }`,                 // código inicial (punto de partida para "romper")
    js: ``,                               // código inicial JS (puede ir vacío)
    solution: {            // OBLIGATORIO. Solo los campos que cambian. Con la solución aplicada, TODOS los checks pasan.
      css: `...código completo resuelto...`
    }
  },
]);
```

## Reglas de contenido (MUY importantes)

1. Público: aprende **mirando y haciendo**, se aburre antes de 30 min. Cada nivel = sprint de 20 min
   (5 min MIRAR + 15 min ROMPER/RECONSTRUIR). Explicación ultra corta, cero redundancia, cero ambigüedad.
2. Español neutro/latino, tono de mentor cercano y motivador, lenguaje simple. Nada de nivel técnico alto.
   Si aparece un término técnico, se explica en la misma frase con una comparación cotidiana.
3. El código inicial DEBE funcionar y verse bien desde el primer segundo (recompensa inmediata),
   pero NO debe cumplir los checks: la misión obliga a escribir/cambiar algo.
4. Los checks deben ser tolerantes (espacios opcionales `\\s*`, mayúsculas/minúsculas) y verificar
   la idea clave del nivel, no un formato exacto. 1 a 3 checks por nivel.
5. Cada nivel enseña UNA idea nueva y se apoya en la anterior. Progresión estricta, de lo trivial a lo
   difícil. El último nivel de cada etapa (10, 20, 30...) es un **"JEFE"**: mini proyecto que combina la etapa
   (título empieza con "JEFE: ").
6. La vista previa es un iframe de ~600x500 px. Ya trae este CSS base (puedes sobrescribirlo):
   `*{box-sizing:border-box} body{margin:0;min-height:100vh;display:grid;place-items:center;
   background:#11131a;color:#e8e8f0;font-family:system-ui,sans-serif}`.
   Para niveles de scroll, cambia `body{display:block}` y crea contenido alto.
7. Todo 100% offline: nada de URLs externas, fuentes web, imágenes remotas. Usa formas CSS, SVG inline, emojis.
8. Usa colores vivos sobre fondo oscuro. Cada demo debe dar ganas de tocarla.
9. Librerías (ya incluidas localmente, se inyectan según `libs`):
   - **anime.js v5** (global `anime`, API moderna estilo v4): `anime.animate(targets, { x: 200, rotate: '1turn',
     duration: 800, ease: 'outElastic(1, .5)', loop: true, alternate: true, delay: anime.stagger(100) })`,
     `anime.createTimeline({ loop: true }).add('.a', { x: 100 }).add('.b', { y: 50 }, '-=200')`,
     `anime.createDraggable`, `anime.onScroll`, `anime.splitText`, `anime.svg.createDrawable`/`createDrawable`, `anime.morphTo`, `anime.createSpring`.
     Antes de usar una función, verifica que existe en
     `/home/gmg/.gemini/antigravity/scratch/lab-animaciones/node_modules/animejs/dist/bundles/anime.umd.js`
     (grep `exports.nombre`) y revisa su firma en `node_modules/animejs/dist/modules` si dudas.
   - **GSAP 3.15** (global `gsap`) + todos sus plugins (gratuitos, incluidos SplitText, MorphSVG, DrawSVG).
10. Las cadenas de texto (concept, mission...) NO contienen código largo; el código va en html/css/js.
```
