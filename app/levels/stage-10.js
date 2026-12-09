// Etapa 10 · Responsive y Código Limpio (Mundo 2: CSS Adaptable) — niveles 91-100
LAB.addLevels([
  {
    id: 91,
    stage: 10,
    title: 'Unidades que respiran (% y rem)',
    vocab: { term: 'Relative Units (rem / %)', category: 'Diseño Responsive' },
    hook: 'Los píxeles rígidos rompen el diseño en pantallas distintas. Es hora de pasar a porcentajes y rem.',
    concept: [
      'Un porcentaje (<code>%</code>) se calcula respecto al tamaño del padre, así una caja en <code>90%</code> siempre respira.',
      'La unidad <code>rem</code> multiplica el tamaño raíz del navegador (por defecto <code>16px</code>), respetando las preferencias de lectura del usuario.'
    ],
    analogy: 'Un tamaño en px es una talla única de camiseta; % y rem son telas elásticas que se ajustan a quien las usa.',
    observe: [
      'La tarjeta mide 480px rígidos y sus textos están atados a 24px y 16px.',
      'Si el panel fuera más angosto, esos 480px provocarían scroll horizontal.'
    ],
    mission: 'Cambia el width de .tarjeta-rel a 90%; y pasa los font-size de .titulo-rel y .texto-rel a unidades rem (1.6rem y 1rem).',
    steps: [
      'En .tarjeta-rel, reemplaza width: 480px; por width: 90%;.',
      'En .titulo-rel, cambia font-size: 24px; a font-size: 1.6rem;.',
      'En .texto-rel, cambia font-size: 16px; a font-size: 1rem;.'
    ],
    checks: [
      {
        in: 'css',
        re: '\\.tarjeta-rel\\s*\\{[^}]*width\\s*:\\s*\\d+%\\s*;',
        hint: 'Cambia el width de .tarjeta-rel a porcentaje (ej. 90%)'
      },
      {
        in: 'css',
        re: '\\.titulo-rel\\s*\\{[^}]*font-size\\s*:\\s*[\\d.]+rem\\s*;',
        hint: 'Usa unidades rem en el font-size de .titulo-rel'
      },
      {
        in: 'css',
        re: '\\.texto-rel\\s*\\{[^}]*font-size\\s*:\\s*[\\d.]+rem\\s*;',
        hint: 'Usa unidades rem en el font-size de .texto-rel'
      }
    ],
    challenges: [
      'Cambia también el padding de .tarjeta-rel a 1.5rem para que todo escale en armonía.',
      'Prueba width: 75%; y observa cómo mantiene márgenes laterales iguales.'
    ],
    goldenRule: 'Usa % para anchos fluidos y rem para tipografía y espacios escalables.',
    libs: [],
    html: `<article class="tarjeta-rel">
  <h2 class="titulo-rel">Tipografía escalable</h2>
  <p class="texto-rel">Usar rem y % permite que la interfaz se adapte al usuario.</p>
</article>`,
    css: `.tarjeta-rel {
  width: 480px;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.titulo-rel {
  margin: 0 0 10px;
  font-size: 24px;
  color: #38bdf8;
}

.texto-rel {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: #cbd5e1;
}`,
    js: ``,
    solution: {
      css: `.tarjeta-rel {
  width: 90%;
  padding: 24px;
  border-radius: 16px;
  background: #1a1e2e;
  border: 1px solid #2d344d;
}

.titulo-rel {
  margin: 0 0 10px;
  font-size: 1.6rem;
  color: #38bdf8;
}

.texto-rel {
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: #cbd5e1;
}`
    }
  }
]);
