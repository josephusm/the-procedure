// renderer.js — terminal output, options, keyboard input

import { keystroke } from './audio.js';

const terminal = document.getElementById('terminal');
const optionsPanel = document.getElementById('options-panel');
const dateDisplay = document.getElementById('date-display');
const inputLine = document.getElementById('input-line');
const inputText = inputLine.querySelector('.input-text');
const inputStatus = inputLine.querySelector('.input-status');

const DEFAULT_TIMING = {
  charDelay: 12,
  lineDelay: 60,
};

let timing = { ...DEFAULT_TIMING };

let activeCallback = null;
let continueCallback = null;
let aborted = false;

// ── Keyboard input ──
document.addEventListener('keydown', (e) => {
  // A held key cannot acknowledge a control that appears later.
  if (e.repeat) {
    if (e.key === 'Enter' || e.key === ' ') e.preventDefault();
    return;
  }

  if (continueCallback) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      submitContinue();
    }
    return;
  }

  if (!activeCallback) return;

  if (/^[1-3]$/.test(e.key) && !e.altKey && !e.ctrlKey && !e.metaKey && !e.isComposing) {
    const btn = optionsPanel.children[Number(e.key) - 1];
    if (!btn) {
      // Reply at the prompt, not in the case record. Nothing was filed.
      inputStatus.textContent = 'NO ROUTE FOR KEY ' + e.key;
      return;
    }
    inputStatus.textContent = '';
    // Stage the number on the same button that owns native Enter/Space.
    btn.focus({ preventScroll: true });
    btn.classList.add('selected');
    inputText.textContent = e.key;
  } else if (e.key === 'Backspace' && (inputText.textContent || inputStatus.textContent)) {
    e.preventDefault();
    inputStatus.textContent = '';
    if (inputText.textContent) document.activeElement.blur();
  }
});

function submit(opt, idx) {
  const cb = activeCallback;
  if (!cb) return;
  activeCallback = null;
  inputText.textContent = '';
  inputStatus.textContent = '';
  disableOptions();
  cb(opt, idx);
}

function submitContinue() {
  if (!continueCallback) return;

  const cb = continueCallback;
  continueCallback = null;
  disableOptions();
  cb();
}

// ── Output ──
export function setDate(text) {
  dateDisplay.textContent = text;
}

export function print(text, cls = '') {
  return new Promise(resolve => {
    if (aborted) { resolve(); return; }

    const span = document.createElement('span');
    span.className = 'line' + (cls ? ' ' + cls : '');
    terminal.appendChild(span);
    scrollBottom();

    if (!text || text === '') {
      span.className = 'line empty';
      resolve();
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      if (aborted) { clearInterval(interval); resolve(); return; }
      span.textContent += text[i];
      // Keystroke click on ~every 3rd character (not every one — subtlety)
      if (i % 4 === 0) keystroke();
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        scrollBottom();
        resolve();
      }
    }, timing.charDelay);
  });
}

export async function printBlock(lines) {
  for (const [text, cls] of lines) {
    if (aborted) return;
    await print(text, cls);
    await delay(timing.lineDelay);
  }
}

export function setTimingProfile(profile = {}) {
  timing = {
    charDelay: profile.charDelay ?? DEFAULT_TIMING.charDelay,
    lineDelay: profile.lineDelay ?? DEFAULT_TIMING.lineDelay,
  };
}

export function clear() {
  terminal.innerHTML = '';
  clearOptions();
  inputText.textContent = '';
}

export function clearOptions() {
  optionsPanel.innerHTML = '';
  activeCallback = null;
  continueCallback = null;
  inputText.textContent = '';
  inputStatus.textContent = '';
}

export function showOptions(options, callback) {
  clearOptions();
  activeCallback = callback;

  options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = `[${i + 1}]  ${opt.label}`;
    btn.addEventListener('blur', () => {
      btn.classList.remove('selected');
      inputText.textContent = '';
    });
    btn.addEventListener('click', () => submit(opt, i));
    optionsPanel.appendChild(btn);
  });

  // The controls shrink the reading area after the final print has scrolled.
  scrollBottom();
}

export function showContinue(label, callback) {
  clearOptions();
  continueCallback = callback;

  const btn = document.createElement('button');
  btn.className = 'option-btn continue-btn';
  btn.textContent = `[ENTER]  ${label}`;
  btn.addEventListener('click', submitContinue);
  optionsPanel.appendChild(btn);
  scrollBottom();
}

function disableOptions() {
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    btn.classList.remove('selected');
  });
}

function scrollBottom() {
  terminal.scrollTop = terminal.scrollHeight;
}

export function abort() {
  aborted = true;
  clearOptions();
}

export function resetAbort() {
  aborted = false;
}

export function isAborted() {
  return aborted;
}

export function delay(ms) {
  return new Promise(resolve => {
    if (aborted) { resolve(); return; }
    setTimeout(resolve, ms);
  });
}
