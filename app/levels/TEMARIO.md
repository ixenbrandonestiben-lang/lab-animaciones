# Temario de los 100 niveles (guía, cada nivel = UNA idea)

## Etapa 1 · El Engaño Visual (CSS Transiciones) — niveles 1-10
1 La caja que respira: `transition` + :hover (caja cyan que crece y gira; misión: añadir transition, quitarla = teletransportación)
2 El tiempo es emoción: duración (0.1s nervioso vs 2s perezoso)
3 Personalidad del movimiento: ease, linear, ease-in, ease-out
4 Rompe la física: cubic-bezier con valores fuera de 0-1 (rebote gelatina)
5 Cada cosa a su ritmo: transition por propiedad (color rápido, tamaño lento)
6 Efecto dominó: transition-delay escalonado en varios elementos
7 El botón que se hunde: :active y :focus-visible
8 El padre manda: .card:hover .hijo (hover en un elemento mueve otro)
9 Magia invisible: ::before/::after (subrayado que crece desde el centro)
10 JEFE: botón premium (relleno deslizante + sombra + rebote)

## Etapa 2 · Doblar el Espacio (Transform y 3D) — 11-20
11 translate · 12 scale · 13 rotate · 14 skew · 15 transform-origin (puerta con bisagra)
16 Combinar transforms: el orden importa · 17 perspective · 18 Voltear tarjeta: rotateY + backface-visibility
19 translateZ + preserve-3d (cubo 3D) · 20 JEFE: tarjeta de perfil 3D que se voltea con profundidad

## Etapa 3 · El Motor Autónomo (Keyframes) — 21-30
21 Primer @keyframes (fantasma que flota) · 22 Latido de corazón (varios porcentajes)
23 iteration-count y direction alternate · 24 fill-mode (quedarse al final)
25 Loader de 3 puntos (delays, incluso negativos) · 26 steps(): máquina de escribir / sprite
27 Varias animaciones en un elemento · 28 animation-play-state: pausar con hover
29 Variables CSS --i + calc() para escalonar · 30 JEFE: escena viva (cohete, estrellas, planeta)

## Etapa 4 · El Dibujo Vivo (SVG + CSS) — 31-40
31 SVG básico: formas, fill y stroke con hover · 32 stroke-dasharray (línea punteada)
33 stroke-dashoffset: el trazo se dibuja solo · 34 Dibujar un check / firma con un path
35 Girar piezas de SVG: transform-box: fill-box · 36 Colores y gradientes animados en SVG
37 Anillo de progreso circular · 38 Morfosis con CSS `d: path()` · 39 SMIL: <animate> y <animateMotion> (seguir una ruta)
40 JEFE: logo que se dibuja y luego se rellena

## Etapa 5 · El Cerebro y los Reflejos (JS + CSS) — 41-50
41 querySelector + click que cambia estilo · 42 classList.add · 43 classList.toggle (tarjeta gira 180°)
44 Teclado: keydown mueve un personaje · 45 transitionend / animationend: encadenar escenas
46 Reiniciar una animación (truco del reflow) · 47 Variables CSS desde JS (style.setProperty)
48 Cascada con setTimeout / delays calculados · 49 Web Animations API: element.animate()
50 JEFE: menú hamburguesa que se transforma en X y despliega opciones

## Etapa 6 · Física Real (JS puro) — 51-60
51 mousemove + --x/--y: luz que sigue al mouse · 52 requestAnimationFrame: el bucle de 60 fps
53 Velocidad: pelota que rebota en paredes · 54 Gravedad y pérdida de energía
55 lerp: cursor perezoso que te persigue suave · 56 Arrastrar y lanzar con pointer events + fricción
57 Resorte (spring) hecho a mano · 58 Barra de progreso de scroll
59 IntersectionObserver: aparecer al hacer scroll · 60 JEFE: tarjeta tilt 3D que sigue el mouse con lerp + brillo

## Etapa 7 · El Lienzo Mágico (Canvas) — 61-70
61 Dibujar un círculo en canvas · 62 Borrar y redibujar: movimiento · 63 Muchos objetos con un array
64 Partículas que nacen y mueren (fade) · 65 Explosión al hacer click · 66 Estela (fondo semitransparente)
67 Partículas que huyen del mouse · 68 Constelación: líneas entre puntos cercanos
69 Seno y coseno: ondas y órbitas · 70 JEFE: fuegos artificiales interactivos

## Etapa 8 · El Atajo (anime.js v5) — 71-80
71 Primer anime.animate · 72 x, y, rotate, scale, duration, ease · 73 loop y alternate
74 anime.stagger · 75 stagger en cuadrícula desde el centro · 76 Keyframes en anime
77 createTimeline · 78 Control: play/pause/seek con un slider · 79 SVG con anime (createDrawable / morphTo)
80 JEFE: intro de logo con texto dividido (splitText) y timeline

## Etapa 9 · El Director de Orquesta (GSAP) — 81-90
81 gsap.to · 82 from y fromTo · 83 Eases de GSAP: back, elastic, bounce · 84 stagger
85 repeat y yoyo · 86 gsap.timeline · 87 Posiciones en la timeline: '<', '-=0.5', labels
88 Controlar una timeline con botones (play, reverse, pause) · 89 gsap.quickTo: seguir el mouse
90 JEFE: hero de landing page animado

## Etapa 10 · Nivel Leyenda (GSAP Pro + Proyectos) — 91-100
91 ScrollTrigger básico · 92 scrub (la animación obedece al scroll) · 93 pin (fijar mientras pasa la historia)
94 SplitText letra por letra · 95 Draggable + Inertia · 96 Flip: reordenar layout con magia
97 MotionPath: seguir una curva · 98 DrawSVG + MorphSVG
99 Animación responsable: prefers-reduced-motion, gsap.matchMedia, animar transform/opacity (no top/left)
100 JEFE FINAL: mini sitio "scroll story" que combina todo
