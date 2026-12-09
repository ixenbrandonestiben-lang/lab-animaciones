# Temario de los 200 niveles (20 etapas)

## Etapa 1 · Tu Primer Código (HTML · Cero absoluto) — niveles 1-10
1. Tu primera palabra en pantalla (`<h1>`)
2. Un párrafo debajo del título (`<p>`)
3. Tu primera caja invisible (`<div>`)
4. Meter cosas dentro de la caja (anidamiento HTML)
5. Ponerle nombre a tu caja (`class`)
6. Tu primer botón clickable (`<button>`)
7. Etiquetas de texto con poder (`<span>` y `<strong>`)
8. Una lista ordenada de poderes (`<ul>` y `<li>`)
9. Varias cajas con clases distintas (reutilizar y combinar clases)
10. JEFE: Tu primera tarjeta de perfil completa en HTML puro

## Etapa 2 · Pintar y Dar Forma (CSS · Cero absoluto) — niveles 11-20
11. Tu primer hechizo CSS: seleccionar `.caja` y darle `background`
12. Tamaño real: `width` y `height`
13. Texto legible: `color`, `font-size` y `font-weight`
14. Esquinas suaves: `border-radius` (hasta hacer un círculo)
15. Aire por dentro: `padding`
16. Distancia por fuera: `margin`
17. Marcos neón: `border`
18. Pintura doble: `linear-gradient`
19. Centrar texto dentro de un botón (`text-align` / `display: inline-block`)
20. JEFE: Insignia Gamer estilizada desde cero

## Etapa 3 · Acomodar Todo (CSS · Flexbox y Grid) — niveles 21-30
21. Fila mágica: `display: flex`
22. Respirar entre piezas: `gap`
23. Repartir a lo ancho: `justify-content`
24. Alinear en vertical: `align-items`
25. Apilar o girar la fila: `flex-direction: column`
26. Tu primera cuadrícula: `display: grid` y `grid-template-columns`
27. El truco de 2 líneas para centrar todo: `display: grid; place-items: center;`
28. Profundidad real: `box-shadow`
29. Cristal translúcido: `opacity`, `rgba()` y `backdrop-filter`
30. JEFE: Panel de control tipo nave espacial con Flex y Grid

## Etapa 4 · Capas y Estados (CSS · Posición y :hover) — niveles 31-40
31. Ancla y satélite: `position: relative` y `position: absolute`
32. Quién va encima: `z-index`
33. Tijera invisible: `overflow: hidden`
34. Reaccionar al mouse: `:hover` (cambio directo sin transición aún)
35. Sensación física: `cursor: pointer` y `:active`
36. Variables CSS: `--color` y `var(--color)`
37. Adornos fantasma: `::before` y `::after`
38. Filtros visuales: `filter: blur()` y `drop-shadow()`
39. Selectores inteligentes: `.padre:hover .hijo` y `:nth-child()`
40. JEFE: Tarjeta con medalla flotante y brillo al pasar el mouse

## Etapa 5 · El Engaño Visual (CSS · Transiciones) — niveles 41-50 (existente ex-Etapa 1)
## Etapa 6 · Doblar el Espacio (CSS · Transform y 3D) — niveles 51-60 (existente ex-Etapa 2)
## Etapa 7 · El Motor Autónomo (CSS · Keyframes) — niveles 61-70 (existente ex-Etapa 3)
## Etapa 8 · El Dibujo Vivo (SVG + CSS) — niveles 71-80 (existente ex-Etapa 4)

## Etapa 9 · Pensar en Código (JS · Cero absoluto) — niveles 81-90
81. Tu primera caja de memoria: `let` y `const`
82. Sumar puntos en vivo: `puntos = puntos + 1` (`++`)
83. Textos con variables dentro: template strings `` `Hola ${nombre}` ``
84. Tomar decisiones: `if` / `else`
85. Tu primer poder reutilizable: `function`
86. Recetas con ingredientes: parámetros y `return`
87. Listas de cosas: `Array` (`[ ... ]`)
88. Recorrer toda la lista: `forEach`
89. Fichas completas: `Object` (`{ nombre, poder }`)
90. JEFE: Generador de escuadrón en pantalla desde un array de objetos

## Etapa 10 · Dominar la Pantalla (JS · DOM y Eventos) — niveles 91-100
91. Encontrar algo en la página: `document.querySelector`
92. Cambiar texto desde JS: `textContent`
93. Pintar desde JS: `elemento.style`
94. Tu primer clic vivo: `addEventListener('click', ...)`
95. Detectar entrada y salida del mouse: `mouseenter` y `mouseleave`
96. Leer lo que escribe el usuario: evento `input` y `.value`
97. Fabricar HTML nuevo desde JS: `createElement` + `appendChild`
98. Destruir elementos: `.remove()`
99. Reloj en código: `setTimeout` y `setInterval`
100. JEFE: Mini-juego "Atrapa el objetivo" con marcador y temporizador

## Etapa 11 · El Cerebro y los Reflejos (JS + CSS) — niveles 101-110 (existente ex-Etapa 5)
## Etapa 12 · Física Real (JavaScript puro) — niveles 111-120 (existente ex-Etapa 6)
## Etapa 13 · El Lienzo Mágico (Canvas + Partículas) — niveles 121-130 (existente ex-Etapa 7)

## Etapa 14 · UI de Producción (Micro-interacciones) — niveles 131-140
131. Notificación Toast que entra y se va sola
132. Modal elástico con fondo difuminado y cierre con Escape
133. Acordeón suave con rotación de flecha
134. Interruptor Toggle Switch animado
135. Pestañas (Tabs) con indicador deslizante que mide el botón activo
136. Carga Skeleton Shimmer (efecto brillo mientras carga)
137. Botón con onda expansiva (Ripple) donde hiciste clic
138. Contador de números animado hasta la meta
139. Barra de pasos interactiva (Siguiente / Anterior)
140. JEFE: Mini dashboard interactivo con tabs, toast y toggle

## Etapa 15 · Fábrica de Juegos (Juegos 2D en JS) — niveles 141-150
141. Bucle de juego con `deltaTime` (velocidad constante en cualquier monitor)
142. Movimiento fluido con teclas mantenidas (objeto `keys` + WASD/flechas)
143. Detectar choques reales: colisiones AABB entre dos cajas
144. Salto con gravedad y detección de suelo
145. Disparar proyectiles con barra espaciadora
146. Oleadas de enemigos que persiguen o bajan
147. Golpe con sacudida de cámara (Screen Shake) y corazones de vida
148. Explosión de chispas en Canvas cuando un disparo acierta
149. Pantallas de Game Over y botón Reintentar sin recargar
150. JEFE: Mini-juego espacial completo (nave, disparos, enemigos, puntaje y vidas)

## Etapa 16 · El Atajo (anime.js v5) — niveles 151-160 (existente ex-Etapa 8)
## Etapa 17 · El Director de Orquesta (GSAP) — niveles 161-170 (existente ex-Etapa 9)
## Etapa 18 · Nivel Leyenda (GSAP Pro) — niveles 171-180 (existente ex-Etapa 10)

## Etapa 19 · Efectos de Agencia (GSAP Avanzado) — niveles 181-190
181. Cursor magnético que atrae botones (`gsap.quickTo`)
182. Cinta infinita (Marquee) sin saltos con pausa al hover
183. Galería horizontal controlada por scroll vertical (`ScrollTrigger` + `pin`)
184. Revelado dramático de texto con `SplitText` + `clip-path`
185. Transición de galería a detalle con `Flip`
186. Tarjetas apilables al hacer scroll (Stacking Cards)
187. Texto hacker descifrándose (`ScrambleTextPlugin`)
188. Curva personalizada de marca con `CustomEase`
189. Navegación por gestos de rueda/swipe con `Observer`
190. JEFE: Showcase de producto estilo agencia con SplitText, Flip y magnetismo

## Etapa 20 · Maestría Total (Proyectos Reales) — niveles 191-200
191. Reloj analógico y digital en tiempo real con manecillas fluidas
192. Reproductor musical visual con ecualizador reactivo y barra de progreso
193. Sistema solar interactivo con velocidades ajustables
194. Tarjeta 3D bancaria con reflejo holográfico e inclinación real
195. Dashboard con anillo SVG y barras animadas al cambiar filtros
196. Juego de memoria 3D con cartas que se voltean y contador de intentos
197. Onboarding animado de 3 pantallas con transición de ilustraciones
198. Laboratorio de partículas interactivo con controles de gravedad y color
199. Mini portafolio con cambio de tema y entrada coreografiada con GSAP
200. JEFE FINAL: Experiencia interactiva completa (Scroll Story + Timeline + Partículas + SplitText)
