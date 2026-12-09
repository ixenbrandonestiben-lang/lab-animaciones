# Lab Animaciones ⚡

> **100 niveles prácticos. Sprints de 20 minutos. 100% sin internet.**

**Lab Animaciones** es una aplicación de escritorio diseñada para aprender animación web **mirando y rompiendo código**, pensada para mentes que aprenden haciendo y se aburren con la teoría larga antes de los 30 minutos.

## 🎮 El método v2: 3 rondas desde cero

1. **Ronda 1 · 👀 Descubrir:** juegas con controles reales en vivo sobre la vista previa.
2. **Ronda 2 · 🧱 Construir desde cero:** editor 100% en blanco (HTML → CSS → JS) con Rayos-X y un Mentor que habla en voz alta.
3. **Ronda 3 · ⚔️ Sin Red:** recreas la animación desde cero con sensores reales y tu **Grimorio de Hechizos** (3 estrellas + combos).

## 🧠 El método: 5 + 15 minutos

1. **5 min · 👀 MIRAR:** observas la vista previa viva e interactúas con ella.
2. **15 min · 🔨 ROMPER:** cambias números, rompes la física y resuelves la misión en el editor integrado.
3. **🏆 GANAR EL DÍA:** el verificador en vivo confirma tu misión, suma XP y guarda tu racha local.

## 🗺️ Mapa de las 10 etapas (100 niveles)

| Etapa | Nombre | Tecnología | Niveles |
| :---: | :--- | :--- | :---: |
| 1 | El Engaño Visual | CSS Transiciones | 1 – 10 |
| 2 | Doblar el Espacio | CSS Transform y 3D | 11 – 20 |
| 3 | El Motor Autónomo | CSS `@keyframes` | 21 – 30 |
| 4 | El Dibujo Vivo | SVG + CSS + SMIL | 31 – 40 |
| 5 | El Cerebro y los Reflejos | JavaScript + CSS | 41 – 50 |
| 6 | Física Real | JavaScript puro (`rAF`, `lerp`) | 51 – 60 |
| 7 | El Lienzo Mágico | Canvas 2D y partículas | 61 – 70 |
| 8 | El Atajo | `anime.js` v5 (offline) | 71 – 80 |
| 9 | El Director de Orquesta | `GSAP` 3.15 (offline) | 81 – 90 |
| 10 | Nivel Leyenda | `GSAP` Pro + Scroll Story | 91 – 100 |

## 📁 Estructura del proyecto

```text
lab-animaciones/
├── app/
│   ├── index.html          # Interfaz principal (Inicio, Lección, Editor, Vista previa)
│   ├── styles.css          # Tema oscuro, responsive y animaciones de UI
│   ├── app.js              # Motor: CodeMirror, iframe srcdoc, sprint timer, XP y audio
│   ├── icon.png / icon.ico # Ícono de la aplicación
│   ├── game/               # Voz offline, Grimorio, generador de 3 rondas y Arena Libre
│   ├── levels/             # 10 etapas (100 niveles), SCHEMA.md y TEMARIO.md
│   └── vendor/             # CodeMirror 5, anime.js v5 y GSAP 3.15 locales (offline)
├── instalador/             # Íconos listos para accesos directos
├── scripts/
│   ├── generar-icono.mjs   # Regenera PNG e ICO con Node puro
│   └── instalar-windows.ps1# Instala en Windows y crea acceso directo en Escritorio
├── tools/
│   ├── validate.js         # Validador automático de los 100 niveles y sus soluciones
│   └── validate-v2.js      # Validador del Grimorio y del ciclo de 3 rondas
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

### Validar los 100 niveles

```bash
npm run validate
```

## ⌨️ Atajos útiles

| Atajo | Acción |
| :--- | :--- |
| `Ctrl + Enter` (`Cmd + Enter`) | Ejecutar código en la vista previa |
| `Alt + ←` / `Alt + →` | Nivel anterior / siguiente |
| `Esc` | Salir de pantalla completa o cerrar modales |

## 📄 Licencia

[MIT](LICENSE)
