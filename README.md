# Lab Animaciones ⚡

> **300 niveles prácticos en 5 mundos evolutivos, Código Limpio obligatorio y Vocabulario Frontend. 100% sin internet.**

**Lab Animaciones** es una aplicación de escritorio diseñada para aprender desarrollo frontend y animación web **mirando y construyendo código limpio**, pensada para mentes que aprenden haciendo y se aburren con la teoría larga antes de los 30 minutos.

## 🎮 El método v4: 3 rondas + Código Limpio

1. **Ronda 1 · 👀 Descubrir:** juegas con controles reales en vivo sobre la vista previa.
2. **Ronda 2 · 👻 Calco Limpio:** escribes HTML, CSS y JS con sangría de 2 espacios y reglas obligatorias de industria sobre un calco fantasma que desaparece gradualmente.
3. **Ronda 3 · ⚔️ Sin Red:** recreas todo sin ayuda con el **Escáner línea por línea**, sensores reales y tu **Grimorio de 300 Hechizos** (900⭐ + combos).

## 🧠 El método: 5 + 15 minutos

1. **5 min · 👀 MIRAR:** observas la vista previa viva e interactúas con ella.
2. **15 min · 🔨 ROMPER:** cambias números, rompes la física y resuelves la misión en el editor integrado.
3. **🏆 GANAR EL DÍA:** el verificador en vivo confirma tu misión, suma XP y guarda tu racha local.

## 🗺️ Mapa de los 5 Mundos y 30 etapas (300 niveles)

| Mundo | Etapas | Temática | Niveles |
| :---: | :---: | :--- | :---: |
| 1 · 📐 Blueprint HTML | 1–5 | Etiquetas base, textos, listas, formularios y HTML semántico | 1 – 50 |
| 2 · 🎨 Taller Visual CSS | 6–10 | Tipografía, color, Box Model, display/selectores y responsive | 51 – 100 |
| 3 · ⚡ Nebulosa Cinética | 11–18 | Flex/Grid, capas, transiciones, transform 3D, `@keyframes` y SVG | 101 – 180 |
| 4 · 🔥 Reactor JavaScript | 19–25 | JS desde cero, DOM, JS+CSS, física 60FPS, Canvas, UI y juegos 2D | 181 – 250 |
| 5 · 👑 Galaxia Leyenda | 26–30 | `anime.js` v5, `GSAP` 3.15 Pro, efectos de agencia y proyectos | 251 – 300 |

## 📁 Estructura del proyecto

```text
lab-animaciones/
├── app/
│   ├── index.html          # Interfaz principal (Inicio, Lección, Editor, Vista previa)
│   ├── styles.css          # Tema oscuro, responsive y animaciones de UI
│   ├── app.js              # Motor: CodeMirror, iframe srcdoc, sprint timer, XP y audio
│   ├── icon.png / icon.ico # Ícono de la aplicación
│   ├── game/               # Voz offline, vocabulario, Grimorio, escáner, calco y Arena Libre
│   ├── levels/             # 5 mundos, 30 etapas (300 niveles), SCHEMA.md y TEMARIO.md
│   └── vendor/             # CodeMirror 5, anime.js v5 y GSAP 3.15 locales (offline)
├── instalador/             # Íconos listos para accesos directos
├── scripts/
│   ├── generar-icono.mjs   # Regenera PNG e ICO con Node puro
│   └── instalar-windows.ps1# Instala en Windows y crea acceso directo en Escritorio
├── tools/
│   ├── validate.js         # Validador automático de los 300 niveles y sus soluciones
│   ├── validate-v2.js      # Validador de los 5 mundos, Grimorio y ciclo de 3 rondas
│   └── validate-v3-fix.js  # Regresión de Código Limpio obligatorio y Escáner 0 falsos positivos
├── main.js                 # Ventana Electron (opcional)
├── iniciar.ps1             # Lanzador rápido para Windows
├── start.sh                # Lanzador para Linux
├── CONTRIBUTING.md         # Flujo main / dev / features/* y convención de commits
└── CHANGELOG.md            # Historial de versiones
```

## 🚀 Instalación y uso offline

### En Windows (ventana independiente sin internet)

```powershell
npm run instalar:windows
```

Esto copia la carpeta `app/` a `%USERPROFILE%\LabAnimaciones\app` y crea el acceso directo **Lab Animaciones** en tu Escritorio para abrirla con doble clic en ventana independiente (sin pestañas ni barra de navegación).

También puedes abrirla directo con:

```powershell
.\iniciar.ps1
```

### En Linux / con Electron

```bash
npm install
npm start
```

### Validar los 300 niveles y reglas de Código Limpio

```bash
npm run validate && npm run validate:v2 && npm run validate:v3
```

## ⌨️ Atajos útiles

| Atajo | Acción |
| :--- | :--- |
| `Ctrl + Enter` (`Cmd + Enter`) | Ejecutar código en la vista previa |
| `Alt + ←` / `Alt + →` | Nivel anterior / siguiente |
| `Esc` | Salir de pantalla completa o cerrar modales |

## 📄 Licencia

[MIT](LICENSE)
