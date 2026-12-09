// Vocabulario Frontend de Industria para los 300 niveles.
(() => {
  'use strict';

  const STAGE_DEFAULT_CATEGORY = {
    1: 'HTML Semántico', 2: 'HTML Contenido', 3: 'Navegación HTML', 4: 'Formularios HTML', 5: 'Arquitectura Web',
    6: 'Tipografía CSS', 7: 'Color CSS', 8: 'Box Model', 9: 'Layout CSS', 10: 'Diseño Responsive',
    11: 'HTML + CSS', 12: 'Superficies CSS', 13: 'Flexbox y Grid', 14: 'Capas y Estados',
    15: 'Transiciones CSS', 16: 'Transform 2D/3D', 17: 'CSS Keyframes', 18: 'Vector SVG',
    19: 'Fundamentos JS', 20: 'DOM y Eventos', 21: 'JS + CSS', 22: 'Física Web',
    23: 'Canvas 2D', 24: 'UI de Producción', 25: 'Game Loop 2D',
    26: 'Librería anime.js', 27: 'Librería GSAP', 28: 'GSAP Pro', 29: 'Efectos de Agencia', 30: 'Arquitectura Frontend',
  };

  // Mapeo por ID global (niveles 101..300; niveles 1..100 ya traen lv.vocab propio)
  const BY_ID = {
    101: ['Heading H1', 'HTML Semántico'], 102: ['Paragraph P', 'HTML Semántico'], 103: ['Container Div', 'Layout Base'],
    104: ['DOM Nesting', 'HTML Semántico'], 105: ['Class Selector', 'Selectores CSS'], 106: ['CTA Button', 'Componentes UI'],
    107: ['Inline Elements', 'HTML Contenido'], 108: ['List Component', 'HTML Semántico'], 109: ['Utility Classes', 'Arquitectura CSS'],
    110: ['Profile Card', 'Componentes UI'],
    111: ['CSS Rule Block', 'Superficies CSS'], 112: ['Sizing (width/height)', 'Box Model'], 113: ['Type Contrast', 'Tipografía CSS'],
    114: ['Border Radius Pill', 'Superficies CSS'], 115: ['Inner Padding', 'Box Model'], 116: ['Outer Margin', 'Box Model'],
    117: ['Border Highlight', 'Superficies CSS'], 118: ['Linear Gradient', 'Fondos CSS'], 119: ['Text Alignment', 'Tipografía CSS'],
    120: ['Badge Component', 'Componentes UI'],
    121: ['Flex Container', 'Flexbox y Grid'], 122: ['Flex Gap', 'Flexbox y Grid'], 123: ['Justify Content', 'Flexbox y Grid'],
    124: ['Align Items', 'Flexbox y Grid'], 125: ['Flex Direction', 'Flexbox y Grid'], 126: ['CSS Grid Columns', 'Flexbox y Grid'],
    127: ['Center Grid Trick', 'Flexbox y Grid'], 128: ['Elevation Shadow', 'Diseño UI'], 129: ['Glassmorphism', 'Efectos UI'],
    130: ['Cockpit Dashboard', 'Patrones Web'],
    131: ['Relative & Absolute', 'Posicionamiento'], 132: ['Stacking Context (z-index)', 'Capas CSS'], 133: ['Overflow Clipping', 'Box Model'],
    134: ['Hover Feedback', 'Micro-interacción'], 135: ['Active Press State', 'Micro-interacción'], 136: ['CSS Custom Properties', 'Design Tokens'],
    137: ['Pseudo-elements (::after)', 'Selectores CSS'], 138: ['CSS Filters', 'Efectos UI'], 139: ['Parent-Child Hover', 'Micro-interacción'],
    140: ['Interactive Badge Card', 'Componentes UI'],
    141: ['CSS Transition', 'Transiciones CSS'], 142: ['Transition Duration', 'Motion Design'], 143: ['Easing Curves', 'Motion Design'],
    144: ['Cubic-Bezier Spring', 'Motion Design'], 145: ['Multi-property Timing', 'Motion Design'], 146: ['Transition Stagger', 'Motion Design'],
    147: ['Tactile Micro-press', 'Micro-interacción'], 148: ['Card Hover Elevation', 'Micro-interacción'], 149: ['Animated Underline', 'Micro-interacción'],
    150: ['Legendary CTA Button', 'Componentes UI'],
    151: ['GPU Translate', 'Performance CSS'], 152: ['Transform Scale', 'Transform 2D/3D'], 153: ['Transform Rotate', 'Transform 2D/3D'],
    154: ['Transform Skew', 'Transform 2D/3D'], 155: ['Transform Origin', 'Transform 2D/3D'], 156: ['Transform Order', 'Transform 2D/3D'],
    157: ['3D Perspective', 'Transform 2D/3D'], 158: ['3D Card Flip', 'Componentes UI'], 159: ['Preserve-3D Cube', 'Transform 2D/3D'],
    160: ['Holographic Tilt Card', 'Componentes UI'],
    161: ['@keyframes Loop', 'CSS Keyframes'], 162: ['Pulse / Heartbeat', 'CSS Keyframes'], 163: ['Alternate Direction', 'CSS Keyframes'],
    164: ['Animation Fill-Mode', 'CSS Keyframes'], 165: ['Loading Dots Stagger', 'Patrones UI'], 166: ['Steps() Typewriter', 'CSS Keyframes'],
    167: ['Composed Keyframes', 'CSS Keyframes'], 168: ['Play-State Control', 'CSS Keyframes'], 169: ['CSS Var Stagger Delay', 'Motion Design'],
    170: ['Rocket Launch Scene', 'Motion Design'],
    171: ['SVG Stroke & Fill', 'Vector SVG'], 172: ['Stroke-Dasharray', 'Vector SVG'], 173: ['Dashoffset Setup', 'Vector SVG'],
    174: ['Line Draw Animation', 'Vector SVG'], 175: ['Fill-Box Pivot', 'Vector SVG'], 176: ['Animated Dash Stream', 'Vector SVG'],
    177: ['Circular Progress Ring', 'Componentes UI'], 178: ['SVG Path Morphing', 'Vector SVG'], 179: ['SMIL Motion Path', 'Vector SVG'],
    180: ['Animated Brand Emblem', 'Motion Design'],
    181: ['Block Scope (let/const)', 'Fundamentos JS'], 182: ['State Counter', 'Fundamentos JS'], 183: ['Template Literals', 'Fundamentos JS'],
    184: ['Conditional Branching', 'Fundamentos JS'], 185: ['Function Declaration', 'Fundamentos JS'], 186: ['Parameters & Return', 'Fundamentos JS'],
    187: ['JavaScript Arrays', 'Estructuras JS'], 188: ['Array Iteration (forEach)', 'Estructuras JS'], 189: ['Object Literals', 'Estructuras JS'],
    190: ['Data-Driven UI Render', 'Arquitectura JS'],
    191: ['DOM QuerySelector', 'DOM y Eventos'], 192: ['TextContent Update', 'DOM y Eventos'], 193: ['Inline Style Mutation', 'DOM y Eventos'],
    194: ['Click Event Listener', 'DOM y Eventos'], 195: ['Pointer Hover Events', 'DOM y Eventos'], 196: ['Controlled Input Event', 'DOM y Eventos'],
    197: ['Dynamic DOM Creation', 'DOM y Eventos'], 198: ['DOM Node Removal', 'DOM y Eventos'], 199: ['Timers (setInterval)', 'DOM y Eventos'],
    200: ['Target Score Mini-Game', 'Arquitectura JS'],
    201: ['JS-CSS Style Bridge', 'JS + CSS'], 202: ['ClassList Trigger', 'JS + CSS'], 203: ['State Toggle Pattern', 'JS + CSS'],
    204: ['Keyboard Controls', 'Interacción UI'], 205: ['TransitionEnd Hook', 'JS + CSS'], 206: ['Forced Reflow Reset', 'Rendering Browser'],
    207: ['CSS Variables from JS', 'Design Tokens'], 208: ['Staggered Timer Reveal', 'Motion Design'], 209: ['Web Animations API', 'Browser APIs'],
    210: ['Interactive Drawer Menu', 'Componentes UI'],
    211: ['Mouse Tracking Coords', 'Física Web'], 212: ['requestAnimationFrame', 'Rendering 60FPS'], 213: ['Boundary Collision', 'Física Web'],
    214: ['Gravity & Restitution', 'Física Web'], 215: ['Linear Interpolation (Lerp)', 'Física Web'], 216: ['Pointer Momentum', 'Física Web'],
    217: ['Spring Physics Solver', 'Física Web'], 218: ['Scroll Progress Bar', 'Browser APIs'], 219: ['IntersectionObserver', 'Browser APIs'],
    220: ['3D Gyro / Pointer Card', 'Componentes UI'],
    221: ['Canvas 2D Arc', 'Canvas 2D'], 222: ['Frame Clear Loop', 'Canvas 2D'], 223: ['Particle System Array', 'Canvas 2D'],
    224: ['Alpha Life Decay', 'Canvas 2D'], 225: ['Click Particle Burst', 'Canvas 2D'], 226: ['Motion Trail Fade', 'Canvas 2D'],
    227: ['Repulsion Force Field', 'Física Canvas'], 228: ['Constellation Network', 'Canvas 2D'], 229: ['Trigonometric Orbit', 'Matemáticas 2D'],
    230: ['Fireworks Simulation', 'Canvas 2D'],
    231: ['Toast Notification', 'UI de Producción'], 232: ['Accessible Modal', 'UI de Producción'], 233: ['Accordion Disclosure', 'UI de Producción'],
    234: ['Toggle Switch', 'UI de Producción'], 235: ['Animated Tab Indicator', 'UI de Producción'], 236: ['Skeleton Shimmer Loader', 'UI de Producción'],
    237: ['Material Ripple Button', 'Micro-interacción'], 238: ['Animated Number Counter', 'UI de Producción'], 239: ['Multi-Step Stepper', 'UI de Producción'],
    240: ['Interactive Dashboard', 'Patrones Web'],
    241: ['Delta-Time Game Loop', 'Game Loop 2D'], 242: ['Input Key State Map', 'Game Loop 2D'], 243: ['AABB Collision Detection', 'Física 2D'],
    244: ['Platformer Jump Physics', 'Física 2D'], 245: ['Projectile Spawning', 'Game Loop 2D'], 246: ['Enemy Pursuit AI', 'Game Loop 2D'],
    247: ['Camera Screen Shake', 'Game Feel'], 248: ['Hit Spark Particles', 'Game Feel'], 249: ['Game Over & Restart State', 'Arquitectura JS'],
    250: ['Space Shooter Vertical', 'Proyecto Juego 2D'],
    251: ['anime.animate Basic', 'Librería anime.js'], 252: ['Elastic Ease Out', 'Librería anime.js'], 253: ['Alternate Loop Pendulum', 'Librería anime.js'],
    254: ['Stagger Wave', 'Librería anime.js'], 255: ['2D Grid Stagger', 'Librería anime.js'], 256: ['Keyframe Choreography', 'Librería anime.js'],
    257: ['Timeline Sequencing', 'Librería anime.js'], 258: ['Timeline Seek Scrubber', 'Librería anime.js'], 259: ['SVG Drawable Trace', 'Librería anime.js'],
    260: ['SplitText Intro Hero', 'Componentes UI'],
    261: ['gsap.to Tween', 'Librería GSAP'], 262: ['gsap.from Entrance', 'Librería GSAP'], 263: ['Bounce Ease Physics', 'Librería GSAP'],
    264: ['Stagger Grid Wave', 'Librería GSAP'], 265: ['Repeat Yoyo Loop', 'Librería GSAP'], 266: ['GSAP Timeline', 'Librería GSAP'],
    267: ['Timeline Overlap (<)', 'Librería GSAP'], 268: ['Playback Controls', 'Librería GSAP'], 269: ['gsap.quickTo Follower', 'Performance GSAP'],
    270: ['Hero Entrance Sequence', 'Patrones Agencia'],
    271: ['ScrollTrigger Reveal', 'GSAP Pro'], 272: ['Scroll Scrubbing', 'GSAP Pro'], 273: ['Pinned Viewport Section', 'GSAP Pro'],
    274: ['SplitText Character Reveal', 'GSAP Pro'], 275: ['Draggable + Inertia', 'GSAP Pro'], 276: ['FLIP Layout Animation', 'GSAP Pro'],
    277: ['MotionPath AutoRotate', 'GSAP Pro'], 278: ['DrawSVG + MorphSVG', 'GSAP Pro'], 279: ['gsap.matchMedia A11y', 'Accesibilidad A11y'],
    280: ['Scroll Storytelling', 'Patrones Agencia'],
    281: ['Magnetic Cursor Button', 'Efectos de Agencia'], 282: ['Infinite Marquee Track', 'Efectos de Agencia'], 283: ['Horizontal Scroll Gallery', 'Efectos de Agencia'],
    284: ['Clip-Path Text Mask', 'Efectos de Agencia'], 285: ['Shared-Element Flip Detail', 'Efectos de Agencia'], 286: ['Stacking Scroll Cards', 'Efectos de Agencia'],
    287: ['ScrambleText Cipher', 'Efectos de Agencia'], 288: ['CustomEase Brand Curve', 'Motion Design'], 289: ['Observer Gesture Nav', 'Efectos de Agencia'],
    290: ['Agency Product Showcase', 'Patrones Agencia'],
    291: ['Real-Time Analog Clock', 'Proyecto Real'], 292: ['Reactive Audio Equalizer', 'Proyecto Real'], 293: ['Interactive Solar System', 'Proyecto Real'],
    294: ['3D Holographic FinTech Card', 'Proyecto Real'], 295: ['SVG Analytics Dashboard', 'Proyecto Real'], 296: ['3D Memory Card Game', 'Proyecto Real'],
    297: ['Animated Onboarding Flow', 'Proyecto Real'], 298: ['Interactive Particle Lab', 'Proyecto Real'], 299: ['Choreographed Portfolio', 'Proyecto Real'],
    300: ['Full-Stack Motion Experience', 'Maestría Total'],
  };

  function getForLevel(level) {
    if (!level) return { term: 'Frontend', category: 'Desarrollo Web' };
    if (level.vocab && level.vocab.term) {
      return {
        term: level.vocab.term,
        category: level.vocab.category || STAGE_DEFAULT_CATEGORY[level.stage] || 'Frontend',
      };
    }
    const pair = BY_ID[level.id];
    if (pair) return { term: pair[0], category: pair[1] };
    return {
      term: String(level.title || 'Frontend').replace(/^JEFE(?:\s+FINAL)?:\s*/i, ''),
      category: STAGE_DEFAULT_CATEGORY[level.stage] || 'Frontend',
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.vocab = { getForLevel };
})();
