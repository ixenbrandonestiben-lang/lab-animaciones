// Mapa visual de camino 3D estilo Duolingo evolucionado para los 5 Mundos y 300 niveles.
(() => {
  'use strict';

  const STYLE_ID = 'lab-path-map-styles';
  const S_CURVE = [0, 38, 56, 34, -10, -48, -54, -26, 16, 44];
  const CHEST_OFFSET = { 5: -30, 0: 18 };

  const activeObservers = new WeakMap();

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(color, fallback) {
    const raw = String(color ?? '').trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(raw)) return raw;
    if (/^(?:rgb|hsl)a?\(\s*[\d.,%\s/]+\)$/i.test(raw)) return raw;
    if (/^[a-zA-Z]{3,24}$/.test(raw)) return raw;
    return fallback;
  }

  function hexToRgb(hex) {
    const h = String(hex || '').replace('#', '');
    if (h.length === 3) {
      return [
        parseInt(h[0] + h[0], 16),
        parseInt(h[1] + h[1], 16),
        parseInt(h[2] + h[2], 16),
      ];
    }
    if (h.length >= 6) {
      return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16),
      ];
    }
    return null;
  }

  function shadeHex(color, factor, fallback) {
    const rgb = hexToRgb(color);
    if (!rgb) return fallback;
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    const r = clamp(factor > 1 ? rgb[0] + (255 - rgb[0]) * (factor - 1) : rgb[0] * factor);
    const g = clamp(factor > 1 ? rgb[1] + (255 - rgb[1]) * (factor - 1) : rgb[1] * factor);
    const b = clamp(factor > 1 ? rgb[2] + (255 - rgb[2]) * (factor - 1) : rgb[2] * factor);
    return `rgb(${r}, ${g}, ${b})`;
  }

  function rgbaFromHex(color, alpha, fallback) {
    const rgb = hexToRgb(color);
    if (!rgb) return fallback;
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
  }

  function injectStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
.path-map {
  --pm-bg2: var(--bg2, #111827);
  --pm-bg3: var(--bg3, #182235);
  --pm-line: var(--line, #233047);
  --pm-text: var(--text, #e8ecf4);
  --pm-muted: var(--muted, #8b98b2);
  --pm-accent: var(--accent, #38bdf8);
  --pm-ok: var(--ok, #34d399);
  --pm-warn: var(--warn, #fbbf24);
  grid-column: 1 / -1;
  position: relative;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: 6px 8px 18px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  color: var(--pm-text);
  font-family: inherit;
}

.path-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.path-chapter {
  --c: var(--pm-accent);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 18px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 92% 15%, var(--c-glow, rgba(56, 189, 248, 0.22)), transparent 54%),
    linear-gradient(135deg, var(--c-soft, rgba(56, 189, 248, 0.14)), var(--pm-bg2) 68%);
  border: 1.5px solid var(--c-border, rgba(56, 189, 248, 0.36));
  box-shadow:
    0 6px 0 var(--c-lip, #18344c),
    0 16px 30px -14px rgba(0, 0, 0, 0.65),
    inset 0 1px 0 rgba(255, 255, 255, 0.14);
  overflow: hidden;
}

.path-chapter::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 6px;
  background: var(--c);
}

.path-chapter.completed {
  border-color: rgba(52, 211, 153, 0.52);
}

.path-chapter-main {
  min-width: 0;
  flex: 1;
  padding-left: 6px;
}

.path-chapter-kicker {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 5px;
}

.path-chapter-num {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 99px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: var(--c);
  color: #09101a;
  box-shadow: 0 2px 0 var(--c-lip, rgba(0, 0, 0, 0.35));
}

.path-chapter-tag {
  font-size: 0.73rem;
  font-weight: 700;
  color: var(--c);
  opacity: 0.92;
}

.path-chapter-title {
  margin: 0 0 4px;
  font-size: 1.12rem;
  font-weight: 800;
  line-height: 1.25;
  color: var(--pm-text);
}

.path-chapter-goal {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.42;
  color: var(--pm-muted);
}

.path-chapter-progress {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.path-progress-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 99px;
  font-size: 0.82rem;
  font-weight: 800;
  background: var(--pm-bg3);
  border: 1px solid var(--c-border, var(--pm-line));
  color: var(--c);
  white-space: nowrap;
}

.path-chapter.completed .path-progress-chip {
  color: var(--pm-ok);
  border-color: rgba(52, 211, 153, 0.45);
}

.path-progress-mini {
  width: 82px;
  height: 6px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.path-progress-mini > span {
  display: block;
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, var(--c), var(--c-light, var(--c)));
  transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.path-track {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 18px 12px 16px;
}

.path-spine {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: visible;
}

.path-row {
  --offset: 0px;
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateX(var(--offset));
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.path-row.is-current {
  padding-top: 72px;
  z-index: 3;
}

.path-node-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.node-mascot {
  position: absolute;
  bottom: calc(100% + 18px);
  left: 50%;
  transform: translateX(-50%);
  display: grid;
  place-items: center;
  pointer-events: none;
  filter: drop-shadow(0 8px 12px rgba(0, 0, 0, 0.48));
  animation: pmMascotBob 2.4s ease-in-out infinite;
  z-index: 5;
}

.node-mascot-fallback {
  font-size: 2.3rem;
  line-height: 1;
}

.node-play-pill {
  position: absolute;
  bottom: calc(100% - 6px);
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 13px;
  border-radius: 99px;
  font-size: 0.72rem;
  font-weight: 900;
  letter-spacing: 0.06em;
  white-space: nowrap;
  color: #09101a;
  background: linear-gradient(180deg, #ffffff, #dbeafe);
  border: 2px solid var(--c, var(--pm-accent));
  box-shadow:
    0 4px 0 var(--c-lip, #1d4ed8),
    0 10px 20px -4px rgba(0, 0, 0, 0.55);
  pointer-events: none;
  animation: pmPillFloat 1.9s ease-in-out infinite;
  z-index: 6;
}

.path-node {
  --node-c: var(--c, var(--pm-accent));
  --node-light: var(--c-light, #7dd3fc);
  --node-lip: var(--c-lip, #0369a1);
  position: relative;
  width: 78px;
  height: 70px;
  border-radius: 38px / 33px;
  border: 2px solid rgba(255, 255, 255, 0.28);
  background: linear-gradient(180deg, var(--node-light) 0%, var(--node-c) 64%);
  color: #08101a;
  font: inherit;
  font-weight: 900;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  padding: 0;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  box-shadow:
    0 8px 0 var(--node-lip),
    0 14px 24px -8px rgba(0, 0, 0, 0.68),
    inset 0 4px 0 rgba(255, 255, 255, 0.36);
  transition:
    transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.14s ease,
    filter 0.2s ease;
}

.path-node::before {
  content: "";
  position: absolute;
  top: 6px;
  left: 14px;
  right: 14px;
  height: 12px;
  border-radius: 99px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.42), transparent);
  pointer-events: none;
}

.path-node:hover:not(.locked) {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow:
    0 10px 0 var(--node-lip),
    0 18px 28px -8px var(--c-glow, rgba(56, 189, 248, 0.45)),
    inset 0 4px 0 rgba(255, 255, 255, 0.42);
}

.path-node:active {
  transform: translateY(6px);
  box-shadow:
    0 2px 0 var(--node-lip),
    0 5px 10px -4px rgba(0, 0, 0, 0.55),
    inset 0 2px 0 rgba(255, 255, 255, 0.24);
}

.path-node:focus-visible,
.path-chest:focus-visible,
.path-jump-btn:focus-visible,
.path-play-now-btn:focus-visible {
  outline: 3px solid #ffffff;
  outline-offset: 4px;
}

.path-node .node-num {
  position: relative;
  font-size: 1.25rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
}

.path-node .node-sub-icon {
  font-size: 0.72rem;
  line-height: 1;
  opacity: 0.88;
}

.path-node.done {
  border-color: rgba(255, 255, 255, 0.44);
}

.path-node.current {
  width: 84px;
  height: 76px;
  border-radius: 41px / 36px;
  border: 3px solid #ffffff;
  box-shadow:
    0 8px 0 var(--node-lip),
    0 0 0 6px var(--c-soft, rgba(56, 189, 248, 0.22)),
    0 18px 32px -6px var(--c-glow, rgba(56, 189, 248, 0.55)),
    inset 0 4px 0 rgba(255, 255, 255, 0.45);
}

.path-node.current::after {
  content: "";
  position: absolute;
  inset: -11px;
  border-radius: 50%;
  border: 2.5px solid var(--node-c);
  opacity: 0.7;
  animation: pmHalo 2.1s ease-out infinite;
  pointer-events: none;
}

.path-node.boss {
  width: 90px;
  height: 80px;
  border-radius: 44px / 38px;
  border: 3px solid #fde68a;
}

.path-node.boss:not(.locked) {
  background: linear-gradient(180deg, #fef08a 0%, #f59e0b 62%, #d97706 100%);
  --node-lip: #92400e;
  box-shadow:
    0 9px 0 #92400e,
    0 18px 30px -8px rgba(245, 158, 11, 0.5),
    inset 0 4px 0 rgba(255, 255, 255, 0.5);
}

.node-crown {
  position: absolute;
  top: -13px;
  right: -7px;
  font-size: 1.35rem;
  line-height: 1;
  transform: rotate(14deg);
  filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.55));
  pointer-events: none;
  z-index: 4;
}

.path-node.locked {
  --node-lip: #0f1522;
  background: linear-gradient(180deg, #273249 0%, #1b2436 100%);
  border-color: #33415c;
  color: #7c8aa5;
  cursor: not-allowed;
  box-shadow:
    0 7px 0 #0f1522,
    0 12px 18px -10px rgba(0, 0, 0, 0.7),
    inset 0 2px 0 rgba(255, 255, 255, 0.08);
}

.path-node.locked::before {
  opacity: 0.25;
}

.path-node.locked:active {
  transform: translateY(4px);
  box-shadow:
    0 3px 0 #0f1522,
    0 5px 10px -6px rgba(0, 0, 0, 0.6);
}

.path-node .node-lock {
  font-size: 0.92rem;
  line-height: 1;
}

.path-node.locked .node-num {
  font-size: 0.92rem;
  opacity: 0.8;
}

.node-stars {
  margin-top: 11px;
  padding: 2px 9px;
  border-radius: 99px;
  background: rgba(11, 16, 27, 0.78);
  border: 1px solid rgba(251, 191, 36, 0.28);
  font-size: 0.85rem;
  letter-spacing: 2px;
  line-height: 1.25;
  color: #fbbf24;
  text-shadow: 0 0 8px rgba(251, 191, 36, 0.45);
}

.node-stars .star-off {
  color: #475569;
  text-shadow: none;
}

.node-caption {
  margin-top: 6px;
  max-width: 175px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--pm-muted);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.path-row.is-current .node-caption {
  color: var(--pm-text);
}

/* ---------- Cofres cada 5 niveles ---------- */
.path-row-chest {
  margin: 4px 0;
}

.path-chest {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 16px 9px 12px;
  border-radius: 16px;
  font: inherit;
  cursor: pointer;
  user-select: none;
  border: 2px solid #33415c;
  background: linear-gradient(180deg, #242f46 0%, #192234 100%);
  color: var(--pm-muted);
  box-shadow:
    0 6px 0 #0e1420,
    0 12px 20px -10px rgba(0, 0, 0, 0.68),
    inset 0 2px 0 rgba(255, 255, 255, 0.08);
  transition: transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.14s ease, border-color 0.2s ease;
}

.path-chest:active {
  transform: translateY(4px);
  box-shadow: 0 2px 0 #0e1420;
}

.path-chest .chest-svg {
  width: 34px;
  height: 30px;
  flex: none;
}

.path-chest .chest-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
}

.path-chest .chest-title {
  font-size: 0.76rem;
  font-weight: 800;
}

.path-chest .chest-sub {
  font-size: 0.68rem;
  font-weight: 700;
  opacity: 0.82;
}

.path-chest.locked-chest {
  opacity: 0.76;
  cursor: not-allowed;
}

.path-chest.ready {
  border-color: #fde68a;
  background: linear-gradient(180deg, #fef08a 0%, #f59e0b 58%, #d97706 100%);
  color: #2c1600;
  box-shadow:
    0 7px 0 #92400e,
    0 0 28px rgba(251, 191, 36, 0.5),
    inset 0 3px 0 rgba(255, 255, 255, 0.55);
  animation: pmChestWobble 1.6s ease-in-out infinite;
}

.path-chest.ready::after {
  content: "✨";
  position: absolute;
  top: -10px;
  right: -8px;
  font-size: 1rem;
  animation: pmSparkle 1.3s ease-in-out infinite alternate;
}

.path-chest.ready:hover {
  filter: brightness(1.06);
}

.path-chest.opened {
  border-color: rgba(52, 211, 153, 0.55);
  background: linear-gradient(180deg, rgba(52, 211, 153, 0.2), rgba(17, 24, 39, 0.94));
  color: #6ee7b7;
  box-shadow:
    0 5px 0 #064e3b,
    0 10px 18px -10px rgba(52, 211, 153, 0.35);
}

/* ---------- Barra flotante inferior ---------- */
.path-float-bar {
  position: sticky;
  bottom: 12px;
  z-index: 12;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 10px 14px;
  border-radius: 16px;
  background: rgba(15, 23, 38, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--c-border, var(--pm-line));
  box-shadow:
    0 6px 0 rgba(6, 10, 18, 0.85),
    0 18px 34px -10px rgba(0, 0, 0, 0.78);
}

.path-float-info {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.path-float-badge {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  font-size: 1.15rem;
  flex: none;
  background: var(--c-soft, rgba(56, 189, 248, 0.16));
  border: 1px solid var(--c-border, rgba(56, 189, 248, 0.35));
}

.path-float-meta {
  min-width: 0;
}

.path-float-meta strong {
  display: block;
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--pm-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.path-float-meta small {
  display: block;
  font-size: 0.74rem;
  color: var(--pm-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.path-float-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.path-jump-btn,
.path-play-now-btn {
  border-radius: 11px;
  padding: 8px 13px;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  border: 1px solid var(--pm-line);
  transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease;
}

.path-jump-btn {
  background: var(--pm-bg3);
  color: var(--pm-text);
  box-shadow: 0 3px 0 #0b101b;
}

.path-jump-btn:hover {
  border-color: var(--pm-accent);
}

.path-jump-btn:active {
  transform: translateY(2px);
  box-shadow: 0 1px 0 #0b101b;
}

.path-play-now-btn {
  border-color: rgba(255, 255, 255, 0.28);
  background: linear-gradient(180deg, var(--c-light, #7dd3fc), var(--c, var(--pm-accent)));
  color: #08101a;
  box-shadow: 0 4px 0 var(--c-lip, #0369a1);
}

.path-play-now-btn:hover {
  filter: brightness(1.06);
}

.path-play-now-btn:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 var(--c-lip, #0369a1);
}

.path-node.shake-locked,
.path-chest.shake-locked {
  animation: pmShake 0.38s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
}

.path-node.pulse-focus {
  animation: pmFocusPop 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes pmMascotBob {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-6px); }
}

@keyframes pmPillFloat {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-3px); }
}

@keyframes pmHalo {
  0% { transform: scale(0.94); opacity: 0.78; }
  70% { transform: scale(1.18); opacity: 0; }
  100% { transform: scale(1.18); opacity: 0; }
}

@keyframes pmChestWobble {
  0%, 100% { transform: rotate(0deg) scale(1); }
  20% { transform: rotate(-2.5deg) scale(1.03); }
  40% { transform: rotate(2.5deg) scale(1.04); }
  60% { transform: rotate(-1.5deg) scale(1.02); }
  80% { transform: rotate(1.5deg) scale(1.02); }
}

@keyframes pmSparkle {
  from { transform: scale(0.85) rotate(-8deg); opacity: 0.75; }
  to { transform: scale(1.2) rotate(12deg); opacity: 1; }
}

@keyframes pmShake {
  15%, 85% { transform: translateX(-4px); }
  30%, 70% { transform: translateX(4px); }
  45%, 60% { transform: translateX(-3px); }
}

@keyframes pmFocusPop {
  0% { transform: scale(1); }
  45% { transform: scale(1.14); }
  100% { transform: scale(1); }
}

@media (max-width: 540px) {
  .path-chapter {
    flex-direction: column;
    align-items: flex-start;
  }
  .path-chapter-progress {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .path-row {
    transform: translateX(calc(var(--offset) * 0.72));
  }
}

@media (prefers-reduced-motion: reduce) {
  .node-mascot,
  .node-play-pill,
  .path-node.current::after,
  .path-chest.ready,
  .path-chest.ready::after {
    animation: none !important;
  }
}
`;
    document.head.appendChild(style);
  }

  function renderChestSvg(status) {
    if (status === 'opened') {
      return `<svg class="chest-svg" viewBox="0 0 40 34" aria-hidden="true">
        <path d="M5 14 L20 6 L35 14 L33 17 L7 17 Z" fill="#10b981" stroke="#6ee7b7" stroke-width="1.6"/>
        <rect x="6" y="16" width="28" height="14" rx="3" fill="#065f46" stroke="#34d399" stroke-width="1.6"/>
        <rect x="17" y="15" width="6" height="7" rx="1.5" fill="#fde68a"/>
        <circle cx="20" cy="11" r="2.2" fill="#fef08a"/>
      </svg>`;
    }
    if (status === 'ready') {
      return `<svg class="chest-svg" viewBox="0 0 40 34" aria-hidden="true">
        <path d="M6 12 C6 7, 34 7, 34 12 L34 17 L6 17 Z" fill="#b45309" stroke="#fef08a" stroke-width="1.6"/>
        <rect x="6" y="16" width="28" height="14" rx="3" fill="#92400e" stroke="#fde68a" stroke-width="1.6"/>
        <rect x="5" y="14" width="30" height="4" rx="1.5" fill="#fef08a"/>
        <rect x="17" y="14" width="6" height="8" rx="1.5" fill="#ffffff"/>
        <circle cx="20" cy="18" r="1.4" fill="#b45309"/>
      </svg>`;
    }
    return `<svg class="chest-svg" viewBox="0 0 40 34" aria-hidden="true">
      <path d="M6 12 C6 7, 34 7, 34 12 L34 17 L6 17 Z" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
      <rect x="6" y="16" width="28" height="14" rx="3" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <rect x="5" y="14" width="30" height="4" rx="1.5" fill="#475569"/>
      <rect x="17" y="14" width="6" height="8" rx="1.5" fill="#94a3b8"/>
    </svg>`;
  }

  function renderStarsHtml(count) {
    const n = Math.max(0, Math.min(3, Number(count) || 0));
    let html = '';
    for (let i = 1; i <= 3; i++) {
      html += i <= n
        ? '<span aria-hidden="true">★</span>'
        : '<span class="star-off" aria-hidden="true">☆</span>';
    }
    return `<div class="node-stars" aria-label="${esc(n)} de 3 estrellas">${html}</div>`;
  }

  function renderMascotHtml() {
    const mascot = window.LAB && window.LAB.mascot;
    if (mascot && typeof mascot.renderSvg === 'function') {
      try {
        const svg = mascot.renderSvg('happy', 46);
        if (svg) return svg;
      } catch (_) {
        // fallback below
      }
    }
    return '<span class="node-mascot-fallback" aria-hidden="true">🤖</span>';
  }

  function renderChestHtml(milestoneId, doneSet, openedSet) {
    const chestId = `chest-${milestoneId}`;
    let fiveDoneCount = 0;
    for (let k = milestoneId - 4; k <= milestoneId; k++) {
      if (doneSet.has(k)) fiveDoneCount++;
    }
    const allFiveDone = fiveDoneCount === 5;
    const isOpened =
      openedSet.has(String(milestoneId)) ||
      openedSet.has(chestId);

    const statusClass = isOpened ? 'opened' : (allFiveDone ? 'ready' : 'locked-chest');
    const title = isOpened
      ? `Cofre ${milestoneId} abierto`
      : (allFiveDone ? `¡Cofre ${milestoneId} listo!` : `Cofre cada 5 niveles`);
    const sub = isOpened
      ? 'Recompensa reclamada'
      : (allFiveDone ? 'Toca para abrir sorpresa' : `${fiveDoneCount}/5 niveles previos`);

    const offset = CHEST_OFFSET[milestoneId % 10] ?? 0;
    const aria = `${title} (${sub})`;

    return `
      <div class="path-row path-row-chest" style="--offset: ${offset}px;">
        <button
          type="button"
          class="path-chest ${statusClass}"
          data-chest-id="${esc(chestId)}"
          data-milestone="${esc(milestoneId)}"
          data-done="${allFiveDone ? '1' : '0'}"
          aria-label="${esc(aria)}"
          title="${esc(aria)}"
        >
          ${window.LAB?.art?.renderTreasureChest
            ? window.LAB.art.renderTreasureChest(statusClass === 'opened' ? 'open' : 'closed', 42)
            : renderChestSvg(statusClass)}
          <span class="chest-meta">
            <span class="chest-title">${esc(title)}</span>
            <span class="chest-sub">${esc(sub)}</span>
          </span>
        </button>
      </div>
    `;
  }

  function renderNodeRowHtml(lv, idxInStage, ctx) {
    const id = Number(lv.id);
    const offset = S_CURVE[idxInStage % S_CURVE.length];
    const done = ctx.doneSet.has(id);
    const unlocked = Boolean(ctx.isUnlocked(id));
    const isCurrent = id === ctx.activeLevelId;
    const isBoss = id % 10 === 0;

    const rowClasses = ['path-row'];
    if (isCurrent) rowClasses.push('is-current');

    const btnClasses = ['path-node'];
    if (done) btnClasses.push('done');
    if (isCurrent) btnClasses.push('current');
    if (isBoss) btnClasses.push('boss');
    if (!unlocked) btnClasses.push('locked');

    const starCount = ctx.starsMap[id] ?? ctx.starsMap[String(id)] ?? (done ? 1 : 0);
    const titleText = lv.title || `Nivel ${id}`;
    const stateLabel = !unlocked
      ? 'Bloqueado'
      : (isCurrent ? 'Siguiente nivel por jugar' : (done ? `Completado con ${starCount} estrellas` : 'Disponible'));

    const crownHtml = isBoss
      ? '<span class="node-crown" aria-hidden="true">👑</span>'
      : '';

    const mascotAndPillHtml = isCurrent
      ? `<div class="node-mascot" aria-hidden="true">${renderMascotHtml()}</div>
         <span class="node-play-pill">▶ JUGAR</span>`
      : '';

    const insideHtml = !unlocked
      ? `<span class="node-lock" aria-hidden="true">🔒</span><span class="node-num">${esc(id)}</span>`
      : `<span class="node-num">${esc(id)}</span>${done ? '<span class="node-sub-icon" aria-hidden="true">✓</span>' : (isBoss ? '<span class="node-sub-icon" aria-hidden="true">JEFE</span>' : '')}`;

    const starsHtml = done ? renderStarsHtml(starCount) : '';

    return `
      <div class="${rowClasses.join(' ')}" style="--offset: ${offset}px;">
        <div class="path-node-wrap">
          ${mascotAndPillHtml}
          <button
            type="button"
            class="${btnClasses.join(' ')}"
            data-level-id="${esc(id)}"
            data-done="${done ? '1' : '0'}"
            aria-label="${esc(`Nivel ${id}: ${titleText} — ${stateLabel}`)}"
            title="${esc(`Nivel ${id}: ${titleText}`)}"
          >
            ${crownHtml}
            ${insideHtml}
          </button>
        </div>
        ${starsHtml}
        <span class="node-caption" title="${esc(titleText)}">${esc(titleText)}</span>
      </div>
    `;
  }

  function renderStageHtml(stage, stageLevels, ctx) {
    const stageColor = safeColor(stage.color || ctx.worldColor, '#38bdf8');
    const cLight = shadeHex(stageColor, 1.32, stageColor);
    const cLip = shadeHex(stageColor, 0.56, '#18344c');
    const cSoft = rgbaFromHex(stageColor, 0.14, 'rgba(56, 189, 248, 0.14)');
    const cBorder = rgbaFromHex(stageColor, 0.4, 'rgba(56, 189, 248, 0.4)');
    const cGlow = rgbaFromHex(stageColor, 0.36, 'rgba(56, 189, 248, 0.36)');

    const totalCount = stageLevels.length || 10;
    const doneCount = stageLevels.reduce((acc, lv) => acc + (ctx.doneSet.has(Number(lv.id)) ? 1 : 0), 0);
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    const isCompleted = totalCount > 0 && doneCount >= totalCount;

    const styleVars = `--c: ${esc(stageColor)}; --c-light: ${esc(cLight)}; --c-lip: ${esc(cLip)}; --c-soft: ${esc(cSoft)}; --c-border: ${esc(cBorder)}; --c-glow: ${esc(cGlow)};`;

    const trackItems = [];
    stageLevels.forEach((lv, idx) => {
      const id = Number(lv.id);
      trackItems.push(renderNodeRowHtml(lv, idx, ctx));
      if (id % 5 === 0) {
        trackItems.push(renderChestHtml(id, ctx.doneSet, ctx.openedSet));
      }
    });

    const tagHtml = stage.tag
      ? `<span class="path-chapter-tag">${esc(stage.tag)}</span>`
      : '';

    return `
      <section class="path-section" data-stage-id="${esc(stage.id)}" style="${styleVars}">
        <header class="path-chapter ${isCompleted ? 'completed' : ''}" style="--c: ${esc(stageColor)};">
          <div class="path-chapter-main">
            <div class="path-chapter-kicker">
              <span class="path-chapter-num">Etapa ${esc(stage.id)}</span>
              ${tagHtml}
            </div>
            <h3 class="path-chapter-title">${esc(stage.name || `Etapa ${stage.id}`)}</h3>
            <p class="path-chapter-goal">${esc(stage.goal || '')}</p>
          </div>
          <div class="path-chapter-progress">
            <span class="path-progress-chip">${isCompleted ? '✓ ' : ''}${esc(doneCount)}/${esc(totalCount)}</span>
            <div class="path-progress-mini" aria-hidden="true">
              <span style="width: ${pct}%;"></span>
            </div>
          </div>
        </header>
        <div class="path-track" data-stage-color="${esc(stageColor)}">
          <svg class="path-spine" aria-hidden="true"></svg>
          ${trackItems.join('')}
        </div>
      </section>
    `;
  }

  function drawTrackCurve(trackEl) {
    const svg = trackEl.querySelector('.path-spine');
    if (!svg) return;

    const targets = Array.from(trackEl.querySelectorAll('.path-node, .path-chest'));
    if (targets.length < 2) {
      svg.innerHTML = '';
      return;
    }

    const trackRect = trackEl.getBoundingClientRect();
    if (!trackRect.width || !trackRect.height) return;

    svg.setAttribute('viewBox', `0 0 ${Math.round(trackRect.width)} ${Math.round(trackRect.height)}`);
    const color = safeColor(trackEl.dataset.stageColor, '#38bdf8');

    const points = targets.map(el => {
      const r = el.getBoundingClientRect();
      return {
        x: r.left - trackRect.left + r.width / 2,
        y: r.top - trackRect.top + r.height / 2,
        done: el.dataset.done === '1',
      };
    });

    const parts = [];
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const midY = (a.y + b.y) / 2;
      const d = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      if (a.done && b.done) {
        parts.push(`<path d="${d}" fill="none" stroke="${esc(color)}" stroke-opacity="0.22" stroke-width="14" stroke-linecap="round"/>`);
        parts.push(`<path d="${d}" fill="none" stroke="${esc(color)}" stroke-opacity="0.88" stroke-width="6" stroke-linecap="round"/>`);
      } else if (a.done) {
        parts.push(`<path d="${d}" fill="none" stroke="${esc(color)}" stroke-opacity="0.45" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>`);
      } else {
        parts.push(`<path d="${d}" fill="none" stroke="#2a3954" stroke-opacity="0.72" stroke-width="5" stroke-dasharray="8 8" stroke-linecap="round"/>`);
      }
    }

    svg.innerHTML = parts.join('');
  }

  function redrawAllCurves(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.path-track').forEach(drawTrackCurve);
  }

  function renderFloatBarHtml(world, levels, activeLevelId, doneSet, isUnlockedFn) {
    const total = levels.length;
    const worldDone = levels.reduce((acc, lv) => acc + (doneSet.has(Number(lv.id)) ? 1 : 0), 0);
    const activeLevel = levels.find(lv => Number(lv.id) === activeLevelId) || levels[0] || null;
    const worldColor = safeColor(world.color, '#38bdf8');
    const cLight = shadeHex(worldColor, 1.32, worldColor);
    const cLip = shadeHex(worldColor, 0.56, '#18344c');
    const cSoft = rgbaFromHex(worldColor, 0.16, 'rgba(56, 189, 248, 0.16)');
    const cBorder = rgbaFromHex(worldColor, 0.4, 'rgba(56, 189, 248, 0.4)');

    const styleVars = `--c: ${esc(worldColor)}; --c-light: ${esc(cLight)}; --c-lip: ${esc(cLip)}; --c-soft: ${esc(cSoft)}; --c-border: ${esc(cBorder)};`;

    const activeText = activeLevel
      ? `Nivel ${activeLevel.id}: ${activeLevel.title || 'Siguiente misión'}`
      : (world.name || 'Camino de aprendizaje');
    const summaryText = `${world.name || 'Mundo'} · ${worldDone}/${total} completados`;
    const canPlayActive = activeLevel && isUnlockedFn(Number(activeLevel.id));

    return `
      <footer class="path-float-bar" style="${styleVars}">
        <div class="path-float-info">
          <span class="path-float-badge" aria-hidden="true">${esc(world.icon || '🧭')}</span>
          <div class="path-float-meta">
            <strong>${esc(activeText)}</strong>
            <small>${esc(summaryText)}</small>
          </div>
        </div>
        <div class="path-float-actions">
          <button type="button" class="path-jump-btn" title="Centrar en el nivel actual">📍 Nivel actual</button>
          ${canPlayActive ? '<button type="button" class="path-play-now-btn">▶ Jugar</button>' : ''}
        </div>
      </footer>
    `;
  }

  function triggerLockedShake(el) {
    if (!el) return;
    el.classList.remove('shake-locked');
    void el.offsetWidth;
    el.classList.add('shake-locked');
    setTimeout(() => el.classList.remove('shake-locked'), 420);
  }

  function scrollToActive(containerEl, opts = {}) {
    const scope = containerEl || document;
    const activeEl = scope.querySelector('.path-node.current');
    if (!activeEl) return false;

    try {
      activeEl.scrollIntoView({
        behavior: opts.instant ? 'auto' : 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    } catch (_) {
      activeEl.scrollIntoView();
    }

    activeEl.classList.remove('pulse-focus');
    void activeEl.offsetWidth;
    activeEl.classList.add('pulse-focus');
    setTimeout(() => activeEl.classList.remove('pulse-focus'), 720);
    return true;
  }

  function cleanupObserver(containerEl) {
    const prev = activeObservers.get(containerEl);
    if (!prev) return;
    if (prev.ro) prev.ro.disconnect();
    if (prev.onResize) window.removeEventListener('resize', prev.onResize);
    activeObservers.delete(containerEl);
  }

  function render(containerEl, opts = {}) {
    if (!containerEl) return null;
    injectStyles();
    cleanupObserver(containerEl);

    const world = opts.world || {};
    const stages = Array.isArray(opts.stages) ? opts.stages : [];
    const levels = Array.isArray(opts.levels) ? opts.levels : [];
    const state = opts.state || {};

    const doneSet = new Set(Array.isArray(state.done) ? state.done.map(Number) : []);
    const starsMap = state.stars && typeof state.stars === 'object' ? state.stars : {};
    const openedArr = Array.isArray(state.chestsOpened) ? state.chestsOpened : [];
    const openedSet = new Set(openedArr.map(v => String(v)));

    const isUnlocked = typeof opts.isUnlocked === 'function'
      ? opts.isUnlocked
      : (id => Number(id) === 1 || doneSet.has(Number(id) - 1));

    const activeLevelId = opts.activeLevelId != null ? Number(opts.activeLevelId) : null;
    const worldColor = safeColor(world.color, '#38bdf8');

    const levelsByStage = new Map();
    levels.forEach(lv => {
      const sId = Number(lv.stage);
      if (!levelsByStage.has(sId)) levelsByStage.set(sId, []);
      levelsByStage.get(sId).push(lv);
    });
    levelsByStage.forEach(list => list.sort((a, b) => Number(a.id) - Number(b.id)));

    const ctx = {
      worldColor,
      doneSet,
      starsMap,
      openedSet,
      isUnlocked,
      activeLevelId,
    };

    const sectionsHtml = stages
      .map(stage => renderStageHtml(stage, levelsByStage.get(Number(stage.id)) || [], ctx))
      .join('');

    const floatBarHtml = renderFloatBarHtml(world, levels, activeLevelId, doneSet, isUnlocked);

    const root = document.createElement('div');
    root.className = 'path-map';
    if (world.id != null) root.dataset.worldId = String(world.id);
    root.style.setProperty('--world-color', worldColor);
    root.innerHTML = `${sectionsHtml}${floatBarHtml}`;

    root.addEventListener('click', e => {
      const nodeBtn = e.target.closest('.path-node');
      if (nodeBtn) {
        const levelId = Number(nodeBtn.dataset.levelId);
        if (nodeBtn.classList.contains('locked')) {
          triggerLockedShake(nodeBtn);
          if (typeof opts.onLockedClick === 'function') opts.onLockedClick(levelId);
        } else if (typeof opts.onOpenLevel === 'function') {
          opts.onOpenLevel(levelId);
        }
        return;
      }

      const chestBtn = e.target.closest('.path-chest');
      if (chestBtn) {
        const chestId = chestBtn.dataset.chestId;
        const milestoneId = Number(chestBtn.dataset.milestone);
        if (chestBtn.classList.contains('ready')) {
          if (typeof opts.onOpenChest === 'function') opts.onOpenChest(chestId, milestoneId);
        } else if (chestBtn.classList.contains('locked-chest')) {
          triggerLockedShake(chestBtn);
        }
        return;
      }

      if (e.target.closest('.path-jump-btn')) {
        scrollToActive(containerEl);
        return;
      }

      if (e.target.closest('.path-play-now-btn')) {
        if (activeLevelId != null && isUnlocked(activeLevelId) && typeof opts.onOpenLevel === 'function') {
          opts.onOpenLevel(activeLevelId);
        }
      }
    });

    containerEl.innerHTML = '';
    containerEl.appendChild(root);

    const scheduleRedraw = () => {
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => redrawAllCurves(root));
      } else {
        redrawAllCurves(root);
      }
    };
    scheduleRedraw();

    if (typeof window !== 'undefined') {
      const onResize = () => scheduleRedraw();
      window.addEventListener('resize', onResize, { passive: true });
      let ro = null;
      if (typeof ResizeObserver === 'function') {
        ro = new ResizeObserver(() => scheduleRedraw());
        ro.observe(root);
      }
      activeObservers.set(containerEl, { ro, onResize });
    }

    return root;
  }

  window.LAB = window.LAB || {};
  window.LAB.pathMap = {
    render,
    scrollToActive,
  };
})();
