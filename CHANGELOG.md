# Changelog

Todos los cambios importantes de **Lab Animaciones** se documentan aquí. El proyecto usa [versionado semántico](https://semver.org/lang/es/).

## [6.2.1] - 2026-12-12

### Corregido
- **Progresión secuencial estricta con candados (`🔒`) desde Nivel 1:** ahora solo el **Nivel 1** inicia desbloqueado (`lab_animaciones_v6`), y los niveles `2..300` (y Mundos `2..5`) aparecen bloqueados con candado visual (`🔒`) en la barra lateral, el Camino Visual, el Mapa de Isla y la vista de Etapas; completar cada nivel `N` desbloquea únicamente el nivel `N + 1`.
- **Protección directa en `openLevel()` y feedback táctil:** ningún acceso directo puede saltar niveles bloqueados, y pulsar un nivel con candado dispara una sacudida GSAP con el aviso del nivel previo requerido.

## [6.2.0] - 2026-12-11

### Agregado
- **Animaciones GSAP y micro-interacciones en todas las pantallas (`app/game/ui-fx.js`, `app/v6-theme.css`):**
  - **Inicio:** tarjetas de los 5 Mundos con miniatura ilustrada del bioma (`assets/map-world-1..5.jpg`), destello luminoso animado sobre los botones 3D protagonistas y entrada escalonada con GSAP.
  - **Pantalla 1 (Teoría):** flotación suave de Bit y el cuaderno de analogía, rebote elástico en las 2 tarjetas de concepto y transición animada al voltear hacia Vista Previa Antes/Meta.
  - **Pantalla 2 (Práctica):** fichas puzzle multicolores con rebote elástico al tocar o arrastrar, foco brillante en el Editor del Capitán, indicador pulsante vivo en el monitor y explosión real de confeti GSAP (`burstConfetti`) al lograr pruebas o reparar bugs.
  - **Caza el Bug, Grimorio RPG, Victoria y Cofres:** sacudida lúdica al fallar línea, pulso radar coral en el bug, cascada GSAP en cartas del Grimorio, resplandor animado en cartas Legendarias, secuencia elástica de 3 estrellas en Victoria y animación de sacudida + explosión dorada en Cofres de Hito.

## [6.1.0] - 2026-12-11

### Agregado
- **5 Mapas de Isla ilustrados de calidad estudio 100% offline (`app/assets/map-world-1..5.jpg`):** reemplazan el óvalo SVG plano por 5 mapas pintados a pantalla completa en formato vertical (`Isla Blueprint HTML`, `Taller Visual CSS`, `Estación Cinética`, `Reactor JavaScript` y `Galaxia Leyenda`), llenando el 100% del panel izquierdo sin espacio vacío.
- **Animaciones cinematográficas con GSAP 3.15 + Partículas Canvas (`app/game/ui-fx.js`):** carga `app/vendor/gsap/gsap.min.js` en la interfaz principal para entradas suaves de pantallas, flotación continua de Bit sobre el nodo activo, halo pulsante, banderas ondeando, cofres brillantes y partículas ambientales por bioma (brillos de mar, pigmentos, chispas cinéticas, brasas y polvo estelar).
- **Posicionamiento limpio sin solapamientos:** los 10 nodos siguen exactamente el camino pintado de cada mundo, con banderas externas, Bit flotando arriba del nodo activo (sin tapar el número) y estrellas doradas debajo.

## [6.0.1] - 2026-12-11

### Corregido
- **Separación real en 2 pantallas (Teoría vs. Práctica) en ambos modos:** abrir cualquier nivel ahora siempre muestra primero **Pantalla 1 · Teoría y Mapa de Isla** (2 columnas limpias: Archipiélago SVG + Bit, 2 tarjetas de concepto, cuaderno *"Imagínalo así"*, `Ver Antes / Ver Meta` y botón `¡Listo! Vamos a la Práctica →`), y al avanzar cambia a **Pantalla 2 · Práctica** en 2 columnas espaciosas (**El Editor del Capitán** + **Tu Creación en Vivo**), sin duplicar `Antes/Meta` ni mostrar una 3.ª columna apretada en Modo Pro.
- **Marco diegético del monitor (`.live-monitor`):** corregido el posicionamiento absoluto de las 4 esquinas metálicas, los LEDs RGB y el emblema superior por bioma, con bisel metálico real dorado/temático alrededor de `#frameWrap`.
- **Marca lateral y barra superior:** `LAB ANIM v6` ya no salta en múltiples líneas y la barra superior mantiene un diseño limpio sin solapamientos.

## [6.0.0] - 2026-12-11

### Agregado
- **Rediseño visual completo tipo videojuego (`app/v6-theme.css`) y Motor de Arte SVG 100% offline (`app/game/art-svg.js`):** paleta azul marino nocturno con acentos cian, botones 3D verde menta, oro, coral y violeta, adaptados dinámicamente a los **5 biomas** (`Isla Blueprint HTML`, `Taller Visual CSS`, `Estación Cinética`, `Reactor JavaScript` y `Galaxia Leyenda`).
- **Pantalla Principal renovada (`#home`):** Hero con acceso directo, **5 tarjetas de Mundos con islas flotantes SVG** y barras de progreso reales (`50 / 50 / 80 / 70 / 50`), sección **Las 3 Reglas del Juego** con íconos SVG y plegado inteligente desde el nivel 4 (`#toggleRulesBtn`), y barra lateral v6 con Bit en la marca + botón `☰ Etapas` en Modo Aventura.
- **Pantalla 1 · Historia y Mapa de Isla (`body.phase-theory`):** archipiélago SVG interactivo de 10 nodos por etapa con banderas, cofres y Bit en el nodo activo; 2 tarjetas dinámicas de concepto (`#conceptCardsHost`); bloque *"Imagínalo así"* con cuaderno SVG (`#analogyIconHost`); y flip instantáneo hacia **Vista Previa Antes / Meta** en vivo.
- **Pantalla 2 · El Editor del Capitán y Tu Creación en Vivo (`body.phase-practice`):** layout espacioso de 2 columnas con título por bioma, **fichas puzzle arrastrables y tocables** sobre CodeMirror (`symbol-bar.js` modo puzzle en retos cortos y modo compacto en niveles largos), botón protagonista `¡Comprobar mi código! ⭐`, marco diegético `.live-monitor` con 5 decoraciones SVG de bioma, banner flotante `¡Prueba lograda! +XP 🏆` y barra inferior de Zoom + Repetir.
- **Caza el Bug Detective y Mi Grimorio RPG:** Bit en nueva expresión `'detective'` con lupa e insignia coral de bug en `bug-hunter.js`; cabecera de Grimorio con libro mágico SVG, barra de progreso `X / 300`, **5 pestañas de filtro por Mundo** y blasones vectoriales de rareza (`Común`, `Raro`, `Épico`, `Legendario`, `Bloqueado`).
- **Modales de Victoria, Cofre y Desbloqueo de Mundo:** Bit celebrando, estrellas 3D doradas SVG, insignia `🛡️ Escudo Dorado +50 XP`, encabezado `Explicador · ¿Qué aprendiste hoy?`, cofre abierto SVG (`+75 XP`) e isla vectorial del nuevo mundo.
- **Validador integral `tools/validate-v6.js`:** verifica el motor SVG offline, los 30 mapas de isla, las 7 expresiones de Bit, balance de `v6-theme.css` y los 28 hooks DOM v6.

## [5.0.1] - 2026-12-10

### Corregido
- **Aislamiento de pestañas en Ronda 3 ("Sin Red" / 3.ª estrella):** al pasar a Ronda 3, las pestañas que no corresponden al reto (por ejemplo `CSS` y `JS` en los niveles iniciales de HTML) ahora conservan su código de fondo pre-cargado y permanecen bloqueadas con `🔒` igual que en el Paso 4.
- **Validación y escáner en Ronda 3:** `evaluateRound3`, `triggerCodeScan` y `LAB.scanner.runScan(..., { skipCalcoMatch: true })` evalúan únicamente las pestañas objetivo, evitando exigir CSS/JS bloqueado o texto idéntico al calco en modo libre Sin Red.
- **Botón Limpiar y cambio de modo:** limpiar código o alternar Modo Aventura / Pro en Ronda 3 conserva el código de fondo intacto y mantiene el foco en la pestaña objetivo.

## [5.0.0] - 2026-12-09

### Agregado
- **Modo Aventura vs. Modo Estudio Pro (`LAB.onboarding` y `#modePickerModal`):** selector de bienvenida en la primera visita + tour guiado de 3 pasos (`#onboardingOverlay`) y cambio instantáneo entre modos sin perder tu progreso ni racha. Modo Aventura simplifica el HUD para que un niño de 10–11 años juegue solo desde el primer minuto; Modo Estudio Pro conserva el panel técnico completo y rigor de industria desde el Nivel 1.
- **Camino Visual estilo Duolingo en curva S (`LAB.pathMap`, `#questPath`):** nodos 3D presionables con mascote posada, jefes `👑` cada 10 niveles y **cofres de hito cada 5 niveles (`+75 XP`)** en modal celebratorio `#chestModal`, alternable con la vista clásica de etapas (`📋 Etapas`).
- **Mascota viva Bit (`LAB.mascot`):** SVG offline con 6 estados de ánimo (`idle`, `happy`, `thinking`, `oops`, `celebrate`, `speaking`) sincronizados con la voz sintetizada, errores del escáner, escudos y victorias.
- **Ciclo de 4 Micro-Retos por nivel (`LAB.quest`):**
  1. **Fichas Magnéticas (`LAB.tiles.mountTiles`)** en Modo Aventura para retos compactos (≤ 16 líneas) o **Antes vs. Meta** (`beforeCode` vs `metaCode` + sliders en vivo) resolviendo la contradicción previa de Ronda 1.
  2. **Completa el Hueco (`LAB.tiles.mountFill`)** con chips tocables y vista previa actualizada al instante.
  3. **Caza el Bug (`LAB.bugHunter`)** determinista para los 300 niveles (detecta la línea rota y elige la reparación correcta).
  4. **Construye en Editor Real** con **aislamiento de pestañas** (`getTargetLangs` / `getBackgroundCode`), **Barra Rápida de Símbolos** (`LAB.symbolBar`: `< >`, `</>`, `{ }`, `;`, `:`, `2 esp`, `↩`) para eliminar la fricción del teclado en español, Calco Fantasma progresivo y Escáner línea por línea.
- **Escudos de Precisión (`🛡️🛡️🛡️`, `#shieldPill`):** los fallos descuentan un escudo sin bloquear intentos; completar el editor con `3/3` otorga **Escudo Dorado (+50 XP)**.
- **Validador integral `tools/validate-v5.js`:** verifica los 300 niveles en ambos modos, aislamiento por pestaña, fichas/huecos/bugs y cero falsos positivos del escáner.

## [4.0.0] - 2026-12-09

### Agregado
- **300 niveles en 5 Mundos y 30 etapas:** 100 niveles nuevos ultra-básicos desde cero absoluto (Mundos 1 y 2: etiquetas HTML básicas y semánticas, textos, listas, formularios, tipografía, color/contraste, Box Model, display/selectores y diseño responsive), desplazando los 200 niveles previos a Mundos 3–5 (`101–300`).
- **5 Mundos desbloqueables con evolución visual (`#worldBackdrop`):** cada mundo cambia la paleta de colores, el tema tipográfico y el escenario animado de fondo (Blueprint Digital → Estudio Neón → Nebulosa Cinética → Reactor Cuántico → Galaxia Legendaria) con modal celebratorio `#worldUnlockModal`.
- **Código Limpio obligatorio de industria (`checkCleanCode`):** bloquea completar en Ronda 2 y Ronda 3 si faltan sangrías de 2 espacios, faltan `;` en CSS (incluso en la última propiedad), hay tabulaciones reales (`\t`) o se amontonan reglas/etiquetas en una sola línea, mostrando alerta explicativa en el escáner.
- **Vocabulario Frontend Real (`LAB.vocab`):** cada nivel, modal post-ejercicio y carta del Grimorio enseña e identifica el nombre profesional del patrón en la industria (*Box Model*, *Navbar*, *Flexbox*, *Hero Typography*, *AABB Collision*, etc.).
- **Grimorio de 300 hechizos y rangos hasta 900⭐** con migración automática de progreso desde `v3` y `v2`.

## [3.2.0] - 2026-12-09

### Corregido
- **Validación al 100% del Calco Fantasma:** exige copiar todas las líneas y estructura del calco completo (no marca ganado cuando falta la última línea o propiedad).

### Agregado
- **Escáner visual línea por línea (`LAB.scanner`):** al completar el código (o al pulsar `🔍 Revisar`) recorre cada línea marcándola en **rojo** mientras la revisa.
- **Pantallita flotante de errores:** si encuentra un fallo (etiqueta sin cerrar, falta `;`, llave sin cerrar, error de escritura o fallo JS), detiene la revisión en esa línea exacta, muestra qué pasó, cómo corregirlo y permite saltar directo a la línea.

## [3.1.0] - 2026-12-09

### Corregido
- **Anti-victoria prematura en Calco Fantasma:** ya no se puede completar un nivel escribiendo solo 1 o 2 líneas ni con etiquetas/llaves sin cerrar; exige completar todas las pestañas requeridas (`HTML` → `CSS` → `JS`) y el umbral real del calco.
- **Errores de ejecución y cambio brusco de pestaña:** los errores en tiempo de ejecución dentro del `iframe` bloquean la victoria y se muestran en la barra de estado del editor; al terminar una pestaña se resalta el botón `➡ Ir a CSS/JS` sin quitarte el cursor mientras tecleas.

### Agregado
- **Ventana educativa post-ejercicio (`LAB.explainer`):** al completar cada nivel se muestran tarjetas en palabras simples explicando **qué hace** cada etiqueta, propiedad o función que escribiste y **para qué sirve**, con botón de voz `🔊 Escuchar explicación`.
- **Validador estricto (`LAB.validator`) y suite de regresión (`tools/validate-v3-fix.js`)** probados sobre los 200 niveles.

## [3.0.0] - 2026-12-08

### Agregado
- **200 niveles en 20 etapas (desde cero absoluto):**
  - Etapas 1–4: HTML desde cero, CSS básico, Flexbox/Grid, capas y estados.
  - Etapas 9–10: JavaScript desde cero y manipulación del DOM/Eventos.
  - Etapas 14–15: Micro-interacciones UI de producción y Fábrica de Juegos 2D.
  - Etapas 19–20: Efectos de agencia con GSAP avanzado y 10 proyectos reales hasta el Nivel 200.
- **Calco Fantasma en vivo dentro del editor:** las pistas aparecen como código translúcido de fondo que **no se borra** mientras escribes encima, con 4 niveles de dificultad progresiva:
  - Nv 1–40: Calco Completo
  - Nv 41–100: Calco Parcial (`___`)
  - Nv 101–160: Guía Comentada
  - Nv 161–200: Modo Maestro
- **Grimorio ampliado a 200 hechizos** y rango máximo de **600 estrellas**.

## [2.0.0] - 2026-12-08

### Agregado
- **Ciclo de 3 rondas por nivel:** Descubrir (controles en vivo) → Construir desde editor 100% vacío (HTML → CSS → JS) → Reto Sin Red.
- **Construcción en vivo con Rayos-X y Silueta Meta:** ves nacer tus cajas HTML antes de pintarlas en CSS y puedes activar la guía fantasma translúcida.
- **Voz offline del Mentor:** locución en español con Web Speech API, botón de silencio, repetición y selector de voz/velocidad.
- **Grimorio de 100 hechizos:** cartas coleccionables por rareza (Común, Raro, Épico, Legendario) con sintaxis lista para copiar y escuchar.
- **Progresión de juego real:** 3 estrellas por nivel, combos multiplicadores, rangos, barra de vida en Jefes y **Modo Arena Libre**.

## [1.0.0] - 2026-12-08

### Agregado
- **Etapa 8 (niveles 71–80):** atajos de movimiento, `stagger`, `keyframes` y `timeline` con **anime.js v5** local.
- **Etapa 9 (niveles 81–90):** dirección de escena, `fromTo`, `quickTo` y timelines con **GSAP 3.15** local.
- **Etapa 10 (niveles 91–100):** `ScrollTrigger`, `SplitText`, `Draggable`, `Flip`, `MotionPath`, `DrawSVG`, `MorphSVG` y proyecto final.
- Script `npm run icono` para regenerar `icon.png` / `icon.ico`.
- Script `npm run instalar:windows` y lanzador `iniciar.ps1` para abrir como app independiente en el Escritorio sin internet.
- Documentación completa (`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`).

## [0.3.0] - 2026-12-08

### Agregado
- **Etapa 5 (niveles 41–50):** eventos del DOM, `classList.toggle`, teclado y Web Animations API.
- **Etapa 6 (niveles 51–60):** seguimiento del mouse, `requestAnimationFrame`, gravedad, `lerp`, resortes e `IntersectionObserver`.
- **Etapa 7 (niveles 61–70):** lienzo `<canvas>`, partículas, estelas, constelaciones y fuegos artificiales.

## [0.2.0] - 2026-12-08

### Agregado
- Esquema pedagógico (`SCHEMA.md`), temario (`TEMARIO.md`) y catálogo de etapas (`stages.js`).
- **Etapa 1 (niveles 1–10):** transiciones CSS, tiempos, curvas `cubic-bezier` y pseudoelementos.
- **Etapa 2 (niveles 11–20):** transformaciones 2D/3D, `perspective` y tarjetas giratorias.
- **Etapa 3 (niveles 21–30):** `@keyframes`, bucles, `steps()` y variables CSS.
- **Etapa 4 (niveles 31–40):** dibujo vivo en SVG (`stroke-dasharray`, `stroke-dashoffset`, morfosis y SMIL).

## [0.1.0] - 2026-12-08

### Agregado
- Ventana de escritorio offline en Electron con bloqueo de navegación externa.
- Interfaz de 3 paneles: lección corta, editor CodeMirror (HTML/CSS/JS) y vista previa en `iframe` aislado.
- Temporizador de sprints de 20 minutos (5 min mirar + 15 min romper código).
- Sistema de XP, racha diaria, sonidos Web Audio sin conexión y validador de misiones en tiempo real.
- Librerías locales incluidas: `CodeMirror 5`, `anime.js v5` y `GSAP 3.15` con sus plugins.
