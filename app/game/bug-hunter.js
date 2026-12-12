// Generador determinista y UI interactiva de "Caza el Bug" para los 300 niveles.
(() => {
  'use strict';

  const HTML_PAIRED = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'strong', 'em',
    'button', 'a', 'ul', 'ol', 'li', 'section', 'article', 'header', 'footer',
    'main', 'nav', 'aside', 'figure', 'figcaption', 'label', 'form', 'textarea',
    'select', 'option', 'table', 'tr', 'th', 'td', 'svg', 'g', 'text',
  ];

  const CSS_TYPOS = {
    width: 'widht',
    height: 'heigth',
    color: 'colr',
    padding: 'pading',
    margin: 'margn',
    background: 'backgroud',
    'background-color': 'backgroud-color',
    border: 'bordr',
    'border-radius': 'border-raduis',
    display: 'disply',
    transform: 'trasform',
    transition: 'transiton',
    animation: 'animaton',
    position: 'positon',
    opacity: 'opactiy',
    'font-size': 'font-sze',
    'box-shadow': 'box-shadw',
    'text-align': 'text-algin',
    'justify-content': 'justfy-content',
    'align-items': 'algin-items',
  };

  const JS_TYPOS = {
    const: 'cnst',
    let: 'lt',
    function: 'functon',
    return: 'retrun',
    document: 'docment',
    querySelector: 'querySelectr',
    querySelectorAll: 'querySelectrAll',
    getElementById: 'getElemntById',
    addEventListener: 'addEventListner',
    requestAnimationFrame: 'requestAnimatonFrame',
    textContent: 'textContnt',
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeRng(seedInput) {
    let s = (Number(seedInput) || 1) >>> 0;
    if (s === 0) s = 4242;
    return () => {
      s += 0x6d2b79f5;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleDeterministic(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function makeRepairChoices(origLine, wrongOptions, rng) {
    const seen = new Set([origLine]);
    const distractors = [];
    for (const w of wrongOptions) {
      if (w != null && w !== '' && !seen.has(w)) {
        seen.add(w);
        distractors.push(w);
      }
      if (distractors.length >= 2) break;
    }
    // Garantizar siempre 2 distractores unicos
    let fallbackIdx = 1;
    while (distractors.length < 2) {
      const alt = origLine.trim()
        ? `${origLine} /* error ${fallbackIdx} */`
        : `// línea ${fallbackIdx}`;
      if (!seen.has(alt)) {
        seen.add(alt);
        distractors.push(alt);
      }
      fallbackIdx++;
    }

    const choices = [
      { text: origLine.trim() || origLine, code: origLine, correct: true },
      { text: distractors[0].trim() || distractors[0], code: distractors[0], correct: false },
      { text: distractors[1].trim() || distractors[1], code: distractors[1], correct: false },
    ];
    return shuffleDeterministic(choices, rng);
  }

  function buildHtmlCandidates(lines, rng) {
    const p1 = [];
    const p2 = [];
    const p3 = [];
    const p4 = [];

    const lineIndices = shuffleDeterministic(lines.map((_, i) => i), rng);

    for (const i of lineIndices) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed || /^<!--/.test(trimmed)) continue;

      // Prioridad 1: quitar cierre </tag> de una etiqueta pareada
      for (const tag of HTML_PAIRED) {
        const closeRe = new RegExp(`</${tag}\\s*>`, 'i');
        if (closeRe.test(line)) {
          const broken = line.replace(closeRe, '');
          if (broken !== line) {
            const altTag = tag === 'div' ? 'span' : 'div';
            p1.push({
              bugLine: i,
              brokenLine: broken,
              bugTitle: `Falta cerrar la etiqueta </${tag}>`,
              bugExplain: `Se abrió <${tag}> pero falta su cierre </${tag}> en esta línea.`,
              wrongRepairs: [
                line.replace(closeRe, `</${altTag}>`),
                line.replace(closeRe, `<${tag}>`),
              ],
            });
            break;
          }
        }
      }

      // Prioridad 2: quitar '>' de cierre en una etiqueta HTML
      const gtIdx = line.lastIndexOf('>');
      if (gtIdx > 0 && /<[a-z]/i.test(line.slice(0, gtIdx))) {
        const broken = line.slice(0, gtIdx) + line.slice(gtIdx + 1);
        p2.push({
          bugLine: i,
          brokenLine: broken,
          bugTitle: 'Etiqueta HTML sin cierre ">"',
          bugExplain: 'Falta el símbolo ">" para cerrar correctamente esta etiqueta HTML.',
          wrongRepairs: [
            broken + ' />',
            broken + ';',
          ],
        });
      }

      // Prioridad 3: quitar 2 espacios de sangria de un hijo
      if (/^ {2,}\S/.test(line)) {
        const broken = line.replace(/^ +/, '');
        p3.push({
          bugLine: i,
          brokenLine: broken,
          bugTitle: 'Falta sangría de 2 espacios en HTML',
          bugExplain: 'Los elementos hijos dentro de otra etiqueta deben llevar 2 espacios de sangría.',
          wrongRepairs: [
            ' ' + broken,
            '\t' + broken,
          ],
        });
      }

      // Prioridad 4: typo en etiqueta
      const openM = line.match(/<([a-z][a-z0-9-]*)/i);
      if (openM) {
        const tag = openM[1];
        const broken = line.replace(`<${tag}`, `<${tag}x`);
        p4.push({
          bugLine: i,
          brokenLine: broken,
          bugTitle: `Nombre de etiqueta incorrecto <${tag}x>`,
          bugExplain: `La etiqueta fue escrita con error tipográfico; debe ser <${tag}>.`,
          wrongRepairs: [
            line.replace(`<${tag}`, `<${tag}z`),
            line.replace(`<${tag}`, `${tag}`),
          ],
        });
      }
    }

    return [...p1, ...p2, ...p3, ...p4];
  }

  function buildCssCandidates(lines, rng) {
    const p1 = [];
    const p2 = [];
    const p3 = [];
    const p4 = [];

    // Calcular profundidad de llaves por linea
    const depths = [];
    let d = 0;
    for (let i = 0; i < lines.length; i++) {
      depths.push(d);
      const clean = lines[i].replace(/\/\*[\s\S]*?\*\//g, '');
      for (const ch of clean) {
        if (ch === '{') d++;
        else if (ch === '}') d = Math.max(0, d - 1);
      }
    }

    const lineIndices = shuffleDeterministic(lines.map((_, i) => i), rng);

    for (const i of lineIndices) {
      const line = lines[i];
      const clean = line.replace(/\/\*[\s\S]*?\*\//g, '').trim();
      if (!clean) continue;
      const inRule = depths[i] > 0;

      // Prioridad 1: quitar ';' al final de una propiedad dentro de { }
      if (inRule && /^[a-z-]+\s*:\s*[^;{}]+;$/i.test(clean)) {
        const semiIdx = line.lastIndexOf(';');
        if (semiIdx !== -1) {
          const broken = line.slice(0, semiIdx) + line.slice(semiIdx + 1);
          p1.push({
            bugLine: i,
            brokenLine: broken,
            bugTitle: 'Falta punto y coma ";" en CSS',
            bugExplain: 'Toda propiedad CSS dentro de { } debe terminar con ";" al final de la línea.',
            wrongRepairs: [
              broken + ':',
              broken + ',',
            ],
          });
        }
      }

      // Prioridad 2: quitar sangria de 2 espacios dentro de { }
      if (inRule && !clean.startsWith('}') && /^ {2,}\S/.test(line)) {
        const broken = line.replace(/^ +/, '');
        p2.push({
          bugLine: i,
          brokenLine: broken,
          bugTitle: 'Falta sangría de 2 espacios en CSS',
          bugExplain: 'Las propiedades dentro de { } siempre llevan 2 espacios de sangría para código limpio.',
          wrongRepairs: [
            ' ' + broken,
            '\t' + broken,
          ],
        });
      }

      // Prioridad 3: typo en nombre de propiedad CSS
      if (inRule) {
        const pm = clean.match(/^([a-z-]+)\s*:/i);
        if (pm) {
          const prop = pm[1].toLowerCase();
          const typo = CSS_TYPOS[prop] || (prop.length >= 4 ? prop.slice(0, -2) + prop.slice(-1) + prop.slice(-2, -1) : prop + 'x');
          if (typo !== prop) {
            const broken = line.replace(new RegExp(`\\b${prop}\\b`, 'i'), typo);
            p3.push({
              bugLine: i,
              brokenLine: broken,
              bugTitle: `Error de escritura en "${typo}:"`,
              bugExplain: `El navegador no entiende "${typo}:". La propiedad CSS correcta es "${prop}:".`,
              wrongRepairs: [
                line.replace(new RegExp(`\\b${prop}\\b`, 'i'), `${prop}s`),
                broken.replace(';', ''),
              ],
            });
          }
        }
      }

      // Prioridad 4: quitar llave '}'
      if (clean === '}' || /\}\s*$/.test(clean)) {
        const idxBrace = line.lastIndexOf('}');
        if (idxBrace !== -1) {
          const broken = line.slice(0, idxBrace) + line.slice(idxBrace + 1);
          p4.push({
            bugLine: i,
            brokenLine: broken,
            bugTitle: 'Falta cerrar la llave "}" en CSS',
            bugExplain: 'Se abrió una regla CSS con "{" pero falta su llave de cierre "}".',
            wrongRepairs: [
              broken + ')',
              broken + ';',
            ],
          });
        }
      }
    }

    return [...p1, ...p2, ...p3, ...p4];
  }

  function buildJsCandidates(lines, rng) {
    const p1 = [];
    const p2 = [];
    const p3 = [];

    const depths = [];
    let d = 0;
    for (let i = 0; i < lines.length; i++) {
      depths.push(d);
      const clean = lines[i].replace(/\/\/[^\n]*/g, '');
      for (const ch of clean) {
        if (ch === '{') d++;
        else if (ch === '}') d = Math.max(0, d - 1);
      }
    }

    const lineIndices = shuffleDeterministic(lines.map((_, i) => i), rng);

    for (const i of lineIndices) {
      const line = lines[i];
      const clean = line.replace(/\/\/[^\n]*/g, '').trim();
      if (!clean) continue;

      // Prioridad 1a: quitar ')' de una llamada o condicion
      const rpIdx = line.lastIndexOf(')');
      if (rpIdx !== -1 && line.includes('(')) {
        const broken = line.slice(0, rpIdx) + line.slice(rpIdx + 1);
        p1.push({
          bugLine: i,
          brokenLine: broken,
          bugTitle: 'Falta cerrar paréntesis ")" en JS',
          bugExplain: 'Abriste un paréntesis "(" en JavaScript pero falta cerrarlo con ")".',
          wrongRepairs: [
            broken + '}',
            broken + ']',
          ],
        });
      }

      // Prioridad 1b: quitar llave '}' de cierre de bloque
      if (clean === '}' || /\}\s*;?\s*$/.test(clean)) {
        const rbIdx = line.lastIndexOf('}');
        if (rbIdx !== -1) {
          const broken = line.slice(0, rbIdx) + line.slice(rbIdx + 1);
          p1.push({
            bugLine: i,
            brokenLine: broken,
            bugTitle: 'Falta cerrar llave "}" en JS',
            bugExplain: 'Un bloque de código en JavaScript se quedó sin su llave de cierre "}".',
            wrongRepairs: [
              broken + ')',
              broken + ';',
            ],
          });
        }
      }

      // Prioridad 2: quitar sangria de 2 espacios dentro de { }
      if (depths[i] > 0 && !/^[}\])]/.test(clean) && /^ {2,}\S/.test(line)) {
        const broken = line.replace(/^ +/, '');
        p2.push({
          bugLine: i,
          brokenLine: broken,
          bugTitle: 'Falta sangría de 2 espacios en JS',
          bugExplain: 'Las líneas dentro de bloques { } deben tener al menos 2 espacios de sangría.',
          wrongRepairs: [
            ' ' + broken,
            '\t' + broken,
          ],
        });
      }

      // Prioridad 3: typo en palabra clave o metodo JS
      for (const [good, bad] of Object.entries(JS_TYPOS)) {
        const re = new RegExp(`\\b${good}\\b`);
        if (re.test(line)) {
          const broken = line.replace(re, bad);
          p3.push({
            bugLine: i,
            brokenLine: broken,
            bugTitle: `Error al escribir "${bad}" en JS`,
            bugExplain: `JavaScript no reconoce "${bad}". La palabra correcta es "${good}".`,
            wrongRepairs: [
              line.replace(re, `${good}s`),
              broken + ';',
            ],
          });
          break;
        }
      }
    }

    return [...p1, ...p2, ...p3];
  }

  function passesValidatorAndScanner(lang, code, solCode, level) {
    const v = window.LAB && window.LAB.validator;
    const s = window.LAB && window.LAB.scanner;
    const evOk = v ? v.evaluateTab(lang, code, solCode, 'full').complete : true;
    const dgOk = s ? s.diagnoseTab(lang, code, solCode, 'full', level).ok : true;
    return evOk && dgOk;
  }

  function failsValidatorOrScanner(lang, buggyCode, solCode, level) {
    const v = window.LAB && window.LAB.validator;
    const s = window.LAB && window.LAB.scanner;
    const evFails = v ? !v.evaluateTab(lang, buggyCode, solCode, 'full').complete : false;
    const dgFails = s ? !s.diagnoseTab(lang, buggyCode, solCode, 'full', level).ok : false;
    return { failsBoth: evFails && dgFails, failsAny: evFails || dgFails };
  }

  function createBugChallenge(level) {
    const solObj = (level && level.solution) || {};
    const targetLang = Object.keys(solObj).find(k => (solObj[k] || '').trim()) || 'html';
    const fixedCode = String(solObj[targetLang] || (level && level[targetLang]) || '').replace(/\r\n/g, '\n');
    const lines = fixedCode.split('\n');
    const rng = makeRng((level?.id || 1) * 104729 + targetLang.charCodeAt(0) * 53);

    const candidates = targetLang === 'html'
      ? buildHtmlCandidates(lines, rng)
      : targetLang === 'css'
      ? buildCssCandidates(lines, rng)
      : buildJsCandidates(lines, rng);

    let chosen = null;
    let fallback = null;

    for (const cand of candidates) {
      const buggyLines = lines.slice();
      buggyLines[cand.bugLine] = cand.brokenLine;
      const buggyCode = buggyLines.join('\n');
      if (buggyCode === fixedCode) continue;

      const check = failsValidatorOrScanner(targetLang, buggyCode, fixedCode, level);
      if (check.failsBoth) {
        chosen = { ...cand, buggyCode };
        break;
      }
      if (check.failsAny && !fallback) {
        fallback = { ...cand, buggyCode };
      }
    }

    if (!chosen) chosen = fallback;

    // Respaldo universal si ninguna mutacion previa aplico
    if (!chosen) {
      const idx = Math.max(0, lines.findIndex(l => l.trim()));
      const orig = lines[idx] || '';
      const broken = targetLang === 'html'
        ? orig + ' <'
        : targetLang === 'css'
        ? orig + ' {'
        : orig + ' (';
      const buggyLines = lines.slice();
      buggyLines[idx] = broken;
      chosen = {
        bugLine: idx,
        brokenLine: broken,
        buggyCode: buggyLines.join('\n'),
        bugTitle: 'Error de sintaxis en la línea',
        bugExplain: 'Hay un símbolo sin cerrar al final de esta línea.',
        wrongRepairs: [broken + '?', broken + '!'],
      };
    }

    // Verificacion de integridad: el original debe pasar si validator/scanner estan cargados
    passesValidatorAndScanner(targetLang, fixedCode, fixedCode, level);

    const origLine = lines[chosen.bugLine];
    const repairChoices = makeRepairChoices(
      origLine,
      chosen.wrongRepairs || [],
      makeRng((level?.id || 1) * 613 + chosen.bugLine * 19)
    );

    return {
      lang: targetLang,
      buggyCode: chosen.buggyCode,
      fixedCode,
      bugLine: chosen.bugLine,
      bugTitle: chosen.bugTitle,
      bugExplain: chosen.bugExplain,
      repairChoices,
    };
  }

  function mountBugHunter(container, challenge, callbacks = {}) {
    if (!container || !challenge) return null;
    const { backgroundCode = {}, onPreview, onWrongPick, onSolved } = callbacks;
    const lines = challenge.buggyCode.split('\n');
    let phase = 'find'; // 'find' | 'repair' | 'solved'
    let solved = false;

    const detectiveBit = window.LAB?.mascot?.renderSvg
      ? window.LAB.mascot.renderSvg('detective', 40)
      : '🕵️';
    const bugBadgeSvg = window.LAB?.art?.renderBugBadge
      ? window.LAB.art.renderBugBadge(22)
      : '🐞';

    container.innerHTML = `
      <div class="bughunt-quest">
        <div class="bughunt-detective-head">
          <span class="bughunt-bit-detective">${detectiveBit}</span>
          <div>
            <small class="bughunt-eyebrow">EL DETECTOR DE BUGS · MODO DETECTIVE</small>
            <div class="bughunt-step-banner">🔍 Paso A: Toca la línea que tiene el bug</div>
          </div>
        </div>
        <div class="bughunt-code" role="listbox" aria-label="Líneas de código con un bug">
          ${lines.map((l, i) => `
            <button type="button" class="bughunt-line" data-line="${i}">
              <span class="bughunt-lnum">${i + 1}</span>
              <code class="bughunt-code-text">${esc(l || ' ')}</code>
              <span class="bughunt-line-badge" aria-hidden="true"></span>
            </button>
          `).join('')}
        </div>
        <div class="bughunt-diag" hidden></div>
        <div class="bughunt-feedback" aria-live="polite"></div>
      </div>
    `;

    const bannerEl = container.querySelector('.bughunt-step-banner');
    const codeEl = container.querySelector('.bughunt-code');
    const diagEl = container.querySelector('.bughunt-diag');
    const feedbackEl = container.querySelector('.bughunt-feedback');

    function showRepairChoices() {
      diagEl.hidden = false;
      diagEl.innerHTML = `
        <div class="bughunt-diag-title">🐞 ${esc(challenge.bugTitle)} (línea ${challenge.bugLine + 1})</div>
        <p class="bughunt-diag-explain">${esc(challenge.bugExplain)}</p>
        <div class="bughunt-repairs-label">🔧 Paso B: Elige la reparación correcta:</div>
        <div class="bughunt-repairs">
          ${challenge.repairChoices.map((ch, i) => `
            <button type="button" class="bughunt-repair-btn" data-choice-idx="${i}">
              <code>${esc(ch.text)}</code>
            </button>
          `).join('')}
        </div>
      `;
    }

    codeEl.addEventListener('click', (e) => {
      if (phase !== 'find' || solved) return;
      const lineBtn = e.target.closest('.bughunt-line');
      if (!lineBtn) return;
      const picked = Number(lineBtn.getAttribute('data-line'));

      if (picked === challenge.bugLine) {
        phase = 'repair';
        lineBtn.classList.add('is-bug-found', 'is-bug');
        const badgeSlot = lineBtn.querySelector('.bughunt-line-badge');
        if (badgeSlot) badgeSlot.innerHTML = bugBadgeSvg;
        bannerEl.textContent = '🎯 ¡Bug localizado! Ahora elige cómo repararlo.';
        feedbackEl.className = 'bughunt-feedback is-info';
        feedbackEl.textContent = `Encontraste el bug en la línea ${challenge.bugLine + 1}.`;
        showRepairChoices();
      } else {
        lineBtn.classList.remove('is-wrong-flash');
        void lineBtn.offsetWidth;
        lineBtn.classList.add('is-wrong-flash');
        feedbackEl.className = 'bughunt-feedback is-err';
        feedbackEl.textContent = `La línea ${picked + 1} está sana. Busca pistas de cierres, ";" o sangría.`;
        window.LAB?.fx?.shakeElement?.(lineBtn);
        if (typeof onWrongPick === 'function') onWrongPick({ phase: 'find', pickedLine: picked });
      }
    });

    diagEl.addEventListener('click', (e) => {
      if (phase !== 'repair' || solved) return;
      const repBtn = e.target.closest('.bughunt-repair-btn');
      if (!repBtn) return;
      const cIdx = Number(repBtn.getAttribute('data-choice-idx'));
      const choice = challenge.repairChoices[cIdx];
      if (!choice) return;

      if (choice.correct) {
        solved = true;
        phase = 'solved';
        window.LAB?.fx?.burstConfetti?.(container, 20);
        const fixedLineBtn = codeEl.querySelector(`.bughunt-line[data-line="${challenge.bugLine}"]`);
        if (fixedLineBtn) {
          fixedLineBtn.classList.remove('is-bug-found');
          fixedLineBtn.classList.add('is-bug-fixed');
          const codeNode = fixedLineBtn.querySelector('.bughunt-code-text');
          if (codeNode) codeNode.textContent = choice.code;
        }
        repBtn.classList.add('is-ok');
        diagEl.querySelectorAll('.bughunt-repair-btn').forEach(b => { b.disabled = true; });
        bannerEl.textContent = '✓ ¡Bug reparado! El código quedó limpio.';
        feedbackEl.className = 'bughunt-feedback is-ok';
        feedbackEl.textContent = '✓ Reparación aplicada con éxito.';

        const fullWorking = {
          html: backgroundCode.html || '',
          css: backgroundCode.css || '',
          js: backgroundCode.js || '',
          [challenge.lang]: challenge.fixedCode,
        };
        if (typeof onPreview === 'function') onPreview(fullWorking);
        if (typeof onSolved === 'function') onSolved(challenge.fixedCode, fullWorking);
      } else {
        repBtn.classList.remove('is-err');
        void repBtn.offsetWidth;
        repBtn.classList.add('is-err');
        feedbackEl.className = 'bughunt-feedback is-err';
        feedbackEl.textContent = 'Esa opción no corrige el problema. Observa bien qué falta o sobra.';
        if (typeof onWrongPick === 'function') onWrongPick({ phase: 'repair', choiceIdx: cIdx, choice });
      }
    });

    return {
      getPhase: () => phase,
    };
  }

  window.LAB = window.LAB || {};
  window.LAB.bugHunter = {
    createBugChallenge,
    mountBugHunter,
  };
})();
