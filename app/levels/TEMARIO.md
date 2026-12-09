# Temario de los 300 niveles (5 Mundos · 30 etapas)

## Mundo 1 · Blueprint HTML (Etapas 1–5 · niveles 1–50)

### Etapa 1 · Etiquetas Base y Títulos (niveles 1–10)
1. Tu primer título principal (`<h1>`)
2. Subtítulos en jerarquía (`<h2>` y `<h3>`)
3. Encabezados secundarios (`<h4>`, `<h5>`, `<h6>`)
4. Párrafos y saltos de línea (`<p>` y `<br>`)
5. Separación visual de secciones (`<hr>`)
6. Tu primera caja contenedora (`<div>`)
7. Apodos reutilizables en HTML (`class="..."`)
8. Identificador único (`id="..."`)
9. Comentarios y anidación limpia (`<!-- ... -->`, sangría de 2 espacios)
10. JEFE: Ficha de Presentación Limpia

### Etapa 2 · Textos y Énfasis (niveles 11–20)
11. Negrita con peso semántico (`<strong>`)
12. Énfasis en cursiva (`<em>`)
13. Resaltador visual (`<mark>`)
14. Letras pequeñas y notas (`<small>`)
15. Contenedor en línea (`<span>`)
16. Código dentro de una frase (`<code>`)
17. Bloque de código preformateado (`<pre><code>`)
18. Citas con autor (`<blockquote>` y `<cite>`)
19. Superíndices, subíndices y tachado (`<sup>`, `<sub>`, `<del>`)
20. JEFE: Artículo Editorial Vivo

### Etapa 3 · Enlaces, Botones y Listas (niveles 21–30)
21. Enlace interno real (`<a href="#...">`)
22. Botón-enlace con tooltip (`class` + `title`)
23. Botón interactivo real (`<button type="button">`)
24. Botón activo vs deshabilitado (`disabled`)
25. Lista desordenada (`<ul>` y `<li>`)
26. Lista numerada paso a paso (`<ol>` y `<li>`)
27. Listas anidadas ordenadas con sangría
28. Lista de definiciones (`<dl>`, `<dt>`, `<dd>`)
29. Barra de navegación semántica (`<nav><ul><li><a>`)
30. JEFE: Barra Navbar + Lista de Acciones

### Etapa 4 · Formularios e Inputs (niveles 31–40)
31. Contenedor de formulario (`<form>` y `submit`)
32. Etiqueta accesible vinculada (`<label for>` + `<input id>`)
33. Correo electrónico con validación (`type="email" required`)
34. Campo de contraseña (`type="password" minlength`)
35. Números y rango deslizable (`type="number"` y `type="range"`)
36. Casilla de verificación (`type="checkbox"`)
37. Opciones excluyentes (`type="radio"`)
38. Área de texto largo (`<textarea>`)
39. Menú desplegable y grupo (`<select>`, `<option>`, `<fieldset>`, `<legend>`)
40. JEFE: Formulario de Registro Accesible

### Etapa 5 · HTML Semántico Pro (niveles 41–50)
41. Cabecera superior (`<header>`)
42. Navegación etiquetada (`<nav aria-label>`)
43. Contenido principal único (`<main>`)
44. Bloques temáticos (`<section>`)
45. Contenido independiente (`<article>`)
46. Contenido complementario (`<aside>`)
47. Pie de página o tarjeta (`<footer>`)
48. Figura gráfica y leyenda (`<figure>` y `<figcaption>`)
49. Acordeón nativo y fecha (`<details>`, `<summary>`, `<time>`)
50. JEFE: Página Semántica Completa

---

## Mundo 2 · Taller Visual CSS (Etapas 6–10 · niveles 51–100)

### Etapa 6 · Tipografía de Estudio (niveles 51–60)
51. Pilas de fuentes locales (`font-family`)
52. Escala de tamaños (`font-size`)
53. Grosor y contraste (`font-weight`)
54. Estilo en cursiva (`font-style`)
55. Interlineado legible (`line-height`)
56. Espaciado entre letras (`letter-spacing`)
57. Alineación del texto (`text-align`)
58. Mayúsculas y enlaces limpios (`text-transform`, `text-decoration`)
59. Jerarquía eyebrow + título + sombra (`text-shadow`)
60. JEFE: Portada Editorial Moderna

### Etapa 7 · Color, Contraste y Fondos (niveles 61–70)
61. Pintar texto con HEX (`color`)
62. Pintar superficies (`background-color`)
63. Capas translúcidas (`rgb()` y `rgba()`)
64. Familias armónicas con `hsl()`
65. Contraste accesible texto/fondo
66. Degradado lineal angular (`linear-gradient`)
67. Halo luminoso (`radial-gradient`)
68. `opacity` vs `rgba()` sin desvanecer texto
69. Texto degradado (`background-clip: text`)
70. JEFE: Tarjeta de Marca con Paleta Completa

### Etapa 8 · Modelo de Caja / Box Model (niveles 71–80)
71. Ancho y alto (`width` y `height`)
72. Aire interior uniforme (`padding`)
73. `padding` por ejes y lados
74. Separación exterior (`margin`)
75. Centrar un bloque (`margin: 0 auto`)
76. Borde completo y borde de acento (`border`, `border-left`)
77. Esquinas suaves, píldoras y círculos (`border-radius`)
78. Tamaño predecible (`box-sizing: border-box`)
79. Contorno de foco accesible (`outline` + `outline-offset`)
80. JEFE: Tarjeta Box Model con Medidas Exactas

### Etapa 9 · Display, Flujo y Selectores (niveles 81–90)
81. `display: block` vs `display: inline`
82. Elementos en fila con medidas (`display: inline-block`)
83. `display: none` vs `visibility: hidden`
84. Especificidad limpia: etiqueta vs `.clase` vs `#id`
85. Combinadores: descendiente vs hijo directo (`>`)
86. Agrupación DRY sin repetir estilos (`sel1, sel2`)
87. Estados interactivos (`:hover`, `:focus-visible`, `:active`)
88. Pseudo-clases estructurales (`:first-child`, `:nth-child`)
89. Orden profesional de hoja CSS
90. JEFE: Barra de Botones Ordenada sin Repetición

### Etapa 10 · Responsive y Código Limpio (niveles 91–100)
91. Unidades relativas `%` y `rem`
92. Contenedor fluido (`max-width` + `width: 100%`)
93. Altura relativa al viewport (`min-height: vh`)
94. Tokens de diseño en `:root` (`var(--...)`)
95. Tipografía fluida (`clamp()`)
96. Proporción fija en tarjetas (`aspect-ratio`)
97. Tu primera media query (`@media (max-width: ...)`)
98. Enfoque Mobile-First (`@media (min-width: ...)`)
99. Escudos contra desbordes (`overflow-x`, `text-overflow`)
100. JEFE: Landing Responsive Limpia

---

## Mundo 3 · Nebulosa Cinética (Etapas 11–18 · niveles 101–180)
- **Etapa 11 · Tu Primer Código** (HTML + CSS integrado) — niveles 101–110
- **Etapa 12 · Pintar y Dar Forma** (CSS Formas) — niveles 111–120
- **Etapa 13 · Acomodar Todo** (Flexbox y Grid) — niveles 121–130
- **Etapa 14 · Capas y Estados** (Posición, z-index, ::after, :hover) — niveles 131–140
- **Etapa 15 · El Engaño Visual** (Transiciones y cubic-bezier) — niveles 141–150
- **Etapa 16 · Doblar el Espacio** (Transform 2D y Perspectiva 3D) — niveles 151–160
- **Etapa 17 · El Motor Autónomo** (@keyframes y Animation) — niveles 161–170
- **Etapa 18 · El Dibujo Vivo** (SVG + Trazos CSS) — niveles 171–180

## Mundo 4 · Reactor JavaScript (Etapas 19–25 · niveles 181–250)
- **Etapa 19 · Pensar en Código** (JS Cero absoluto) — niveles 181–190
- **Etapa 20 · Dominar la Pantalla** (JS DOM y Eventos) — niveles 191–200
- **Etapa 21 · El Cerebro y los Reflejos** (JS + CSS) — niveles 201–210
- **Etapa 22 · Física Real** (60 FPS, gravedad, lerp, resorte) — niveles 211–220
- **Etapa 23 · El Lienzo Mágico** (Canvas + Partículas) — niveles 221–230
- **Etapa 24 · UI de Producción** (Micro-interacciones reales) — niveles 231–240
- **Etapa 25 · Fábrica de Juegos** (Juegos 2D desde cero) — niveles 241–250

## Mundo 5 · Galaxia Leyenda (Etapas 26–30 · niveles 251–300)
- **Etapa 26 · El Atajo** (anime.js v5) — niveles 251–260
- **Etapa 27 · El Director de Orquesta** (GSAP 3.15) — niveles 261–270
- **Etapa 28 · Nivel Leyenda** (GSAP Pro Plugins) — niveles 271–280
- **Etapa 29 · Efectos de Agencia** (GSAP Avanzado) — niveles 281–290
- **Etapa 30 · Maestría Total** (10 Proyectos Completos) — niveles 291–300
