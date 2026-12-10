import { STUDY_DATA } from './data.js';

/* ------------------------------------------------------------------ */
/* State                                                               */
/* ------------------------------------------------------------------ */

const activities = Array.isArray(STUDY_DATA.activities) ? STUDY_DATA.activities : [];

/* Fixed, readable stack order (most used first). */
const STACK_ORDER = ['JavaScript', 'React', 'Python', 'Ruby', 'HTML + CSS', 'HTML'];

let selectedFileIndex = 0;
let currentActivity = null;
let lastFocused = null;
let searchTerm = '';
let searchTimer = 0;

/* ------------------------------------------------------------------ */
/* Element references                                                  */
/* ------------------------------------------------------------------ */

const els = {
  root: document.getElementById('activity-root'),
  search: document.getElementById('search-input'),
  panel: document.getElementById('code-panel'),
  panelTitle: document.getElementById('code-panel-title'),
  panelStack: document.getElementById('code-panel-stack'),
  panelPath: document.getElementById('code-panel-path'),
  panelClose: document.getElementById('code-panel-close'),
  tabs: document.getElementById('code-tabs'),
  codeBody: document.getElementById('code-body'),
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/** Turn a label into a lowercase hyphenated slug. */
function slugify(value) {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * The card shows only the code name. A file path keeps its real file name
 * (split into base + extension); a directory entry (HTML/CSS projects) is
 * slugified so it still reads like a code name.
 */
function displayName(activity) {
  const path = String(activity.path || '').trim();
  const segments = path.split(/[\\/]/).filter(Boolean);
  const last = segments[segments.length - 1] || '';
  const firstFile = Array.isArray(activity.files) && activity.files[0] ? activity.files[0].name : '';
  const candidate = last || firstFile || activity.title || '';
  const dot = candidate.lastIndexOf('.');
  const hasExtension = dot > 0 && dot < candidate.length - 1;

  if (hasExtension) {
    return { name: candidate.slice(0, dot), ext: candidate.slice(dot) };
  }
  return { name: slugify(candidate), ext: '' };
}

/** Group activities by stack using the fixed order, extras appended. */
function groupByStack(list) {
  const groups = new Map();

  for (const activity of list) {
    const stack = activity.stack || 'Other';
    if (!groups.has(stack)) groups.set(stack, []);
    groups.get(stack).push(activity);
  }

  const ordered = [];
  for (const stack of STACK_ORDER) {
    if (groups.has(stack)) {
      ordered.push([stack, groups.get(stack)]);
      groups.delete(stack);
    }
  }
  for (const entry of groups) ordered.push(entry);

  return ordered;
}

/* ------------------------------------------------------------------ */
/* Syntax highlighting (safe: everything is HTML-escaped)              */
/* ------------------------------------------------------------------ */

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

const JS_KEYWORDS = [
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'switch',
  'case', 'default', 'break', 'continue', 'new', 'class', 'extends', 'super', 'this',
  'import', 'export', 'from', 'async', 'await', 'try', 'catch', 'finally', 'throw', 'typeof',
  'instanceof', 'in', 'of', 'null', 'undefined', 'true', 'false', 'static', 'get', 'set',
];

const PYTHON_KEYWORDS = [
  'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or',
  'import', 'from', 'as', 'with', 'try', 'except', 'finally', 'raise', 'pass', 'break',
  'continue', 'lambda', 'yield', 'global', 'nonlocal', 'assert', 'del', 'None', 'True',
  'False', 'is',
];

const RUBY_KEYWORDS = [
  'def', 'end', 'do', 'if', 'elsif', 'else', 'unless', 'while', 'until', 'for', 'in', 'case',
  'when', 'then', 'return', 'class', 'module', 'require', 'require_relative', 'include',
  'extend', 'attr_accessor', 'attr_reader', 'attr_writer', 'puts', 'print', 'p', 'nil',
  'true', 'false', 'self', 'yield', 'begin', 'rescue', 'ensure', 'raise', 'next', 'break',
  'and', 'or', 'not', 'new',
];

const KEYWORDS = {
  javascript: JS_KEYWORDS,
  jsx: JS_KEYWORDS,
  python: PYTHON_KEYWORDS,
  ruby: RUBY_KEYWORDS,
};

function keywordPattern(language) {
  const words = KEYWORDS[language];
  if (!words || words.length === 0) return null;
  const sorted = [...words].sort((a, b) => b.length - a.length);
  return new RegExp(`\\b(?:${sorted.join('|')})\\b`, 'g');
}

/**
 * Build the token patterns for a language, in priority order.
 * Every inner group is non-capturing so the combined regex has exactly one
 * capturing group per pattern.
 */
function tokenPatterns(language) {
  const patterns = [];

  if (language === 'html') {
    patterns.push({ re: /<!--[\s\S]*?-->/g, cls: 'comment' });
  } else if (language === 'css') {
    patterns.push({ re: /\/\*[\s\S]*?\*\//g, cls: 'comment' });
  } else if (language === 'python' || language === 'ruby') {
    patterns.push({ re: /#[^\n]*/g, cls: 'comment' });
  } else {
    patterns.push({ re: /\/\/[^\n]*/g, cls: 'comment' });
    patterns.push({ re: /\/\*[\s\S]*?\*\//g, cls: 'comment' });
  }

  if (language === 'javascript' || language === 'jsx') {
    patterns.push({ re: /"(?:\\.|[^"\\\n])*"/g, cls: 'string' });
    patterns.push({ re: /'(?:\\.|[^'\\\n])*'/g, cls: 'string' });
    patterns.push({ re: /`(?:\\.|[^`\\])*`/g, cls: 'string' });
  } else if (language === 'html' || language === 'css') {
    patterns.push({ re: /"(?:[^"\\]|\\.)*"/g, cls: 'string' });
    patterns.push({ re: /'(?:[^'\\]|\\.)*'/g, cls: 'string' });
  } else {
    patterns.push({ re: /"(?:\\.|[^"\\\n])*"/g, cls: 'string' });
    patterns.push({ re: /'(?:\\.|[^'\\\n])*'/g, cls: 'string' });
  }

  patterns.push({ re: /\b\d+(?:\.\d+)?\b/g, cls: 'number' });

  const keywords = keywordPattern(language);
  if (keywords) patterns.push({ re: keywords, cls: 'keyword' });

  if (language === 'html') {
    patterns.push({ re: /<\/?[A-Za-z][\w-]*/g, cls: 'tag' });
  }

  if (language === 'css') {
    patterns.push({ re: /[-a-zA-Z]+(?=\s*:)/g, cls: 'keyword' });
  }

  return patterns;
}

const patternCache = new Map();

function compiledPatterns(language) {
  if (patternCache.has(language)) return patternCache.get(language);

  const patterns = tokenPatterns(language);
  let combined = null;

  if (patterns.length > 0) {
    const source = patterns.map((pattern) => `(${pattern.re.source})`).join('|');
    combined = new RegExp(source, 'g');
  }

  const compiled = { patterns, combined };
  patternCache.set(language, compiled);
  return compiled;
}

/**
 * Escape first, then wrap tokens in spans. The token text itself is escaped,
 * so source code can never inject markup.
 */
function highlight(code, language) {
  const source = String(code);
  const { patterns, combined } = compiledPatterns(language);

  if (!combined) return escapeHtml(source);

  let output = '';
  let cursor = 0;
  let match;

  combined.lastIndex = 0;

  while ((match = combined.exec(source)) !== null) {
    if (match[0] === '') {
      combined.lastIndex += 1;
      continue;
    }

    output += escapeHtml(source.slice(cursor, match.index));

    let className = 'text';
    for (let i = 0; i < patterns.length; i += 1) {
      if (match[i + 1] !== undefined) {
        className = patterns[i].cls;
        break;
      }
    }

    output += `<span class="tok-${className}">${escapeHtml(match[0])}</span>`;
    cursor = match.index + match[0].length;

    if (combined.lastIndex <= match.index) combined.lastIndex = match.index + 1;
  }

  output += escapeHtml(source.slice(cursor));
  return output;
}

/* ------------------------------------------------------------------ */
/* Rendering: stack blocks, code cards                                 */
/* ------------------------------------------------------------------ */

function createCard(activity) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'code-card';
  card.setAttribute('aria-haspopup', 'dialog');
  card.setAttribute('aria-label', `Open ${activity.title}`);

  const { name, ext } = displayName(activity);

  const nameEl = document.createElement('span');
  nameEl.className = 'code-card__name';
  nameEl.textContent = name;
  card.appendChild(nameEl);

  if (ext) {
    const extEl = document.createElement('span');
    extEl.className = 'code-card__ext';
    extEl.textContent = ext;
    card.appendChild(extEl);
  }

  card.addEventListener('click', () => openPanel(activity, card));
  return card;
}

function createStackBlock(stack, items) {
  const section = document.createElement('section');
  section.className = 'stack-block reveal-item';
  section.setAttribute('aria-label', stack);

  const header = document.createElement('header');
  header.className = 'stack-block__header';

  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = stack;

  header.append(badge);

  const grid = document.createElement('div');
  grid.className = 'stack-block__grid';

  for (const activity of items) grid.appendChild(createCard(activity));

  section.append(header, grid);
  return section;
}

/** Case-insensitive match across the visible name, stack, path and code. */
function matchesSearch(activity) {
  if (!searchTerm) return true;
  const { name, ext } = displayName(activity);
  const haystack = [
    name,
    ext,
    activity.title,
    activity.stack,
    activity.track,
    activity.subcategory,
    activity.path,
    ...(Array.isArray(activity.files) ? activity.files.map((file) => file.name) : []),
    ...(Array.isArray(activity.files) ? activity.files.map((file) => file.code) : []),
    activity.code,
  ]
    .filter(Boolean)
    .join('\n')
    .toLowerCase();
  return haystack.includes(searchTerm);
}

function renderStacks() {
  const filtered = activities.filter(matchesSearch);
  const groups = groupByStack(filtered);

  els.root.textContent = '';

  if (groups.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = searchTerm
      ? `No activities match “${searchTerm}”.`
      : 'No activities found yet.';
    els.root.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const [stack, items] of groups) fragment.appendChild(createStackBlock(stack, items));
  els.root.appendChild(fragment);

  /* Blocks created after a search must be visible immediately. */
  if (document.body.classList.contains('is-revealed')) {
    els.root.querySelectorAll('.reveal-item').forEach((item) => item.classList.add('is-visible'));
  }
}

/* ------------------------------------------------------------------ */
/* Code panel (modal)                                                  */
/* ------------------------------------------------------------------ */

function renderTabs(activity) {
  els.tabs.textContent = '';

  if (!Array.isArray(activity.files) || activity.files.length <= 1) {
    els.tabs.hidden = true;
    return;
  }

  els.tabs.hidden = false;

  activity.files.forEach((file, index) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'code-tab';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(index === selectedFileIndex));
    tab.tabIndex = index === selectedFileIndex ? 0 : -1;
    tab.textContent = file.name;

    tab.addEventListener('click', () => selectFile(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const count = activity.files.length;
      const next = event.key === 'ArrowRight'
        ? (index + 1) % count
        : (index - 1 + count) % count;
      selectFile(next);
    });

    els.tabs.appendChild(tab);
  });
}

function renderCode(activity) {
  const file = activity.files[selectedFileIndex] || activity.files[0];
  const code = file ? file.code : activity.code || '';
  const language = file ? file.language : activity.language;
  els.codeBody.innerHTML = highlight(code, language);
  els.codeBody.className = `language-${language}`;

  /* Reset scroll so a new file never opens mid-way through the previous one. */
  const pre = els.codeBody.parentElement;
  if (pre) {
    pre.scrollTop = 0;
    pre.scrollLeft = 0;
  }
}

function selectFile(index) {
  if (!currentActivity) return;
  selectedFileIndex = index;
  renderTabs(currentActivity);
  renderCode(currentActivity);

  const activeTab = els.tabs.querySelector('[aria-selected="true"]');
  if (activeTab) activeTab.focus();
}

function openPanel(activity, trigger) {
  currentActivity = activity;
  selectedFileIndex = 0;
  lastFocused = trigger || document.activeElement;

  els.panelTitle.textContent = activity.title;

  els.panelStack.className = 'badge';
  els.panelStack.textContent = activity.stack;

  els.panelPath.textContent = activity.path;
  els.panelPath.title = activity.path;

  renderTabs(activity);
  renderCode(activity);

  els.panel.hidden = false;
  document.body.classList.add('panel-open');
  els.panelClose.focus();
}

function closePanel() {
  if (els.panel.hidden) return;

  els.panel.hidden = true;
  document.body.classList.remove('panel-open');
  currentActivity = null;
  selectedFileIndex = 0;

  if (lastFocused && typeof lastFocused.focus === 'function' && document.contains(lastFocused)) {
    lastFocused.focus();
  }
  lastFocused = null;
}

function trapFocus(event) {
  if (event.key !== 'Tab' || els.panel.hidden) return;

  const focusable = [...els.panel.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  )].filter((element) => !element.hasAttribute('disabled') && element.getClientRects().length > 0);

  if (focusable.length === 0) {
    event.preventDefault();
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ------------------------------------------------------------------ */
/* Reveal (short stagger)                                              */
/* ------------------------------------------------------------------ */

function revealItems() {
  const items = [...document.querySelectorAll('.reveal-item')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.body.classList.add('is-revealed');

  if (reduceMotion) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  items.forEach((item, index) => {
    const delay = 80 + Math.min(index * 50, 300);
    window.setTimeout(() => item.classList.add('is-visible'), delay);
  });
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

els.search.addEventListener('input', () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => {
    searchTerm = els.search.value.trim().toLowerCase();
    renderStacks();
  }, 120);
});

els.panelClose.addEventListener('click', closePanel);
els.panel.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.hasAttribute('data-close')) {
    closePanel();
  }
});
els.panel.addEventListener('keydown', trapFocus);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !els.panel.hidden) {
    event.preventDefault();
    closePanel();
  }
});

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

renderStacks();
revealItems();
