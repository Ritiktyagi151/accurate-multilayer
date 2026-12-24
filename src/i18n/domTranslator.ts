import type { SupportedLang } from '../data/countries';

export type Dict = Record<string, string>;

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'NOSCRIPT',
  'TEMPLATE',
  'SVG',
  'PATH',
  'CIRCLE',
  'RECT',
  'POLYGON',
  'LINE',
  'POLYLINE',
  'TEXT',
  'CANVAS',
  'CODE',
  'PRE',
  'TEXTAREA',
]);

const TRANSLATABLE_ATTRS = ['placeholder', 'title', 'aria-label'] as const;

const originalTextMap = new WeakMap<Text, string>();
const lastWrittenTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Partial<Record<(typeof TRANSLATABLE_ATTRS)[number], string>>>();
const lastWrittenAttrMap = new WeakMap<Element, Partial<Record<(typeof TRANSLATABLE_ATTRS)[number], string>>>();

let activeLang: SupportedLang = 'en';
let activeDict: Dict = {};
let activeEntriesSorted: [string, string][] = [];
let observer: MutationObserver | null = null;
let isApplying = false;
let pendingFlush = false;

const dictCache = new Map<SupportedLang, { dict: Dict; sorted: [string, string][] }>();

export function registerLanguageDict(lang: SupportedLang, dict: Dict) {
  const sorted = Object.entries(dict)
    .filter(([k, v]) => k.length >= 2 && v && k !== v)
    .sort((a, b) => b[0].length - a[0].length);
  dictCache.set(lang, { dict, sorted });
}

function shouldSkipText(raw: string): boolean {
  const s = raw.trim();
  if (s.length < 2) return true;
  if (/^[\d\s.,:%+\-–—×/°±"“”'‘’()[\]{}|•·→←↑↓™®©&]+$/.test(s)) return true;
  if (/^[+\d\s()-]{7,}$/.test(s)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return true;
  if (/^https?:\/\//i.test(s)) return true;
  return false;
}

function normalizeWs(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function preserveWhitespace(original: string, translated: string): string {
  const leading = original.match(/^\s*/)?.[0] ?? '';
  const trailing = original.match(/\s*$/)?.[0] ?? '';
  return `${leading}${translated}${trailing}`;
}

function translateNormalized(norm: string, lang: SupportedLang): string | null {
  if (!norm || lang === 'en') return null;

  // 1. Direct exact dictionary hit
  const exact = activeDict[norm];
  if (exact) return exact;

  // 2. Dynamic pattern helpers (keeps numbers, units, and names intact)
  const rightsMatch = norm.match(/^©\s*(\d{4})\s+(.+?)\.\s*All rights reserved\.$/i);
  if (rightsMatch) {
    const [, year, brand] = rightsMatch;
    const rightsSuffix: Record<Exclude<SupportedLang, 'en'>, string> = {
      hi: 'सर्वाधिकार सुरक्षित।',
      es: 'Todos los derechos reservados.',
      fr: 'Tous droits réservés.',
      de: 'Alle Rechte vorbehalten.',
      ar: 'جميع الحقوق محفوظة.',
      zh: '版权所有。',
      ja: '無断転載を禁じます。',
    };
    return `© ${year} ${brand}. ${rightsSuffix[lang]}`;
  }

  const byMatch = norm.match(/^By\s+(.+)$/);
  if (byMatch) {
    const author = activeDict[byMatch[1]] ?? byMatch[1];
    const byWord: Record<Exclude<SupportedLang, 'en'>, string> = {
      hi: `द्वारा: ${author}`,
      es: `Por ${author}`,
      fr: `Par ${author}`,
      de: `Von ${author}`,
      ar: `بواسطة ${author}`,
      zh: `作者：${author}`,
      ja: `著者：${author}`,
    };
    return byWord[lang];
  }

  const readMatch = norm.match(/^(\d+)\s*min read$/i);
  if (readMatch) {
    const n = readMatch[1];
    const map: Record<Exclude<SupportedLang, 'en'>, string> = {
      hi: `${n} मिनट पढ़ें`,
      es: `${n} min de lectura`,
      fr: `${n} min de lecture`,
      de: `${n} Min. Lesezeit`,
      ar: `${n} دقائق للقراءة`,
      zh: `阅读约 ${n} 分钟`,
      ja: `読了目安 ${n}分`,
    };
    return map[lang];
  }

  const sheetsMatch = norm.match(/^(\d+)\s*Sheets$/i);
  if (sheetsMatch) {
    const n = sheetsMatch[1];
    const map: Record<Exclude<SupportedLang, 'en'>, string> = {
      hi: `${n} शीट्स`,
      es: `${n} Hojas`,
      fr: `${n} Feuilles`,
      de: `${n} Bögen`,
      ar: `${n} ورقة`,
      zh: `${n} 张`,
      ja: `${n} 枚`,
    };
    return map[lang];
  }

  const allCountriesMatch = norm.match(/^All Countries\s*\((\d+)\)$/i);
  if (allCountriesMatch && activeDict['All Countries']) {
    return `${activeDict['All Countries']} (${allCountriesMatch[1]})`;
  }

  const quoteBtnMatch = norm.match(/^Quote\s+(.+?)\s*\(([\d.]+\s*mm)\)$/i);
  if (quoteBtnMatch) {
    const grade = activeDict[quoteBtnMatch[1]] ?? quoteBtnMatch[1];
    const mm = quoteBtnMatch[2];
    const map: Record<Exclude<SupportedLang, 'en'>, string> = {
      hi: `${grade} (${mm}) कोटेशन लें`,
      es: `Cotizar ${grade} (${mm})`,
      fr: `Devis ${grade} (${mm})`,
      de: `Angebot ${grade} (${mm})`,
      ar: `عرض سعر ${grade} (${mm})`,
      zh: `询价 ${grade} (${mm})`,
      ja: `${grade} (${mm}) の見積`,
    };
    return map[lang];
  }

  const topCoreBackMatch = norm.match(/^(Top|Core|Back):\s*(.+)$/);
  if (topCoreBackMatch) {
    const [, side, rest] = topCoreBackMatch;
    const tSide = activeDict[side] ?? side;
    const tRest = activeDict[rest] ?? rest;
    if (tSide !== side || tRest !== rest) {
      return `${tSide}: ${tRest}`;
    }
  }

  // 3. Handle trailing arrows / punctuation ("View Details →", "Home /")
  const arrowMatch = norm.match(/^(.+?)\s*(→|←)$/);
  if (arrowMatch) {
    const base = arrowMatch[1].trim();
    if (activeDict[base]) {
      return `${activeDict[base]} ${arrowMatch[2]}`;
    }
  }

  // 4. Split on " · " separators and translate each segment if possible
  if (norm.includes(' · ')) {
    const parts = norm.split(' · ');
    let changed = false;
    const mapped = parts.map((p) => {
      const tr = translateNormalized(p.trim(), lang);
      if (tr && tr !== p.trim()) {
        changed = true;
        return tr;
      }
      return p;
    });
    if (changed) return mapped.join(' · ');
  }

  // 5. Controlled fallback for multi-word strings starting with/containing exact long phrases
  if (norm.length <= 160 && activeEntriesSorted.length > 0) {
    let out = norm;
    let replaced = false;
    for (const [enKey, target] of activeEntriesSorted) {
      if (enKey.length < 4) continue;
      if (!out.includes(enKey)) continue;
      // Avoid replacing partial words for ASCII-only short keys
      if (enKey.length <= 10 && /^[A-Za-z0-9\s]+$/.test(enKey)) {
        const escaped = enKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`\\b${escaped}\\b`, 'g');
        if (re.test(out)) {
          out = out.replace(re, target);
          replaced = true;
        }
      } else {
        out = out.split(enKey).join(target);
        replaced = true;
      }
      if (replaced && out.length > norm.length * 2.5) break;
    }
    if (replaced) return out;
  }

  return null;
}

function isSkippedElement(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (cur.hasAttribute('data-no-translate') || cur.classList.contains('notranslate')) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

function processTextNode(node: Text, fromObserver = false) {
  const parent = node.parentElement;
  if (!parent || isSkippedElement(parent)) return;

  const currentVal = node.nodeValue ?? '';
  const lastWritten = lastWrittenTextMap.get(node);

  // If React updated this node with fresh content, capture the new original English value
  let orig = originalTextMap.get(node);
  if (
    orig === undefined ||
    (fromObserver && currentVal !== lastWritten) ||
    (lastWritten !== undefined && currentVal !== lastWritten)
  ) {
    orig = currentVal;
    originalTextMap.set(node, orig);
    lastWrittenTextMap.delete(node);
  }

  if (activeLang === 'en') {
    // Only restore if we previously wrote a translation into this node
    if (lastWrittenTextMap.has(node) && currentVal !== orig) {
      node.nodeValue = orig;
    }
    lastWrittenTextMap.delete(node);
    return;
  }

  if (shouldSkipText(orig)) return;

  const norm = normalizeWs(orig);
  const translated = translateNormalized(norm, activeLang);
  if (translated) {
    const finalText = preserveWhitespace(orig, translated);
    if (currentVal !== finalText) {
      node.nodeValue = finalText;
      lastWrittenTextMap.set(node, finalText);
    }
  }
}

function processElementAttrs(el: Element, fromObserver = false) {
  if (isSkippedElement(el)) return;
  let origStore = originalAttrMap.get(el);
  let lastStore = lastWrittenAttrMap.get(el);

  for (const attr of TRANSLATABLE_ATTRS) {
    const val = el.getAttribute(attr);
    if (val === null) continue;

    if (!origStore) {
      origStore = {};
      originalAttrMap.set(el, origStore);
    }
    if (!lastStore) {
      lastStore = {};
      lastWrittenAttrMap.set(el, lastStore);
    }

    if (
      origStore[attr] === undefined ||
      (fromObserver && val !== lastStore[attr]) ||
      (lastStore[attr] !== undefined && val !== lastStore[attr])
    ) {
      origStore[attr] = val;
      delete lastStore[attr];
    }
    const orig = origStore[attr]!;

    if (activeLang === 'en') {
      if (lastStore[attr] !== undefined && val !== orig) {
        el.setAttribute(attr, orig);
      }
      delete lastStore[attr];
      continue;
    }

    if (shouldSkipText(orig)) continue;
    const translated = translateNormalized(normalizeWs(orig), activeLang);
    if (translated && val !== translated) {
      el.setAttribute(attr, translated);
      lastStore[attr] = translated;
    }
  }
}

function walkSubtree(root: Node, fromObserver = false) {
  if (root.nodeType === Node.TEXT_NODE) {
    processTextNode(root as Text, fromObserver);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) {
    return;
  }

  if (root.nodeType === Node.ELEMENT_NODE) {
    if (isSkippedElement(root as Element)) return;
    processElementAttrs(root as Element, fromObserver);
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let cur = walker.nextNode();
  while (cur) {
    if (cur.nodeType === Node.TEXT_NODE) {
      processTextNode(cur as Text, fromObserver);
    } else if (cur.nodeType === Node.ELEMENT_NODE) {
      const el = cur as Element;
      if (!isSkippedElement(el)) {
        processElementAttrs(el, fromObserver);
      }
    }
    cur = walker.nextNode();
  }
}

const dirtyNodes = new Set<Node>();

function flushDirty() {
  pendingFlush = false;
  if (typeof document === 'undefined' || !document.body) return;
  if (isApplying) return;
  isApplying = true;
  try {
    if (dirtyNodes.size === 0) return;
    const nodes = Array.from(dirtyNodes);
    dirtyNodes.clear();
    for (const n of nodes) {
      if (document.body.contains(n)) {
        walkSubtree(n, true);
      }
    }
  } finally {
    isApplying = false;
  }
}

function scheduleFlush(node?: Node) {
  if (node) dirtyNodes.add(node);
  if (pendingFlush) return;
  pendingFlush = true;
  queueMicrotask(flushDirty);
}

export function applyDomLanguage(lang: SupportedLang) {
  if (typeof document === 'undefined' || !document.body) return;

  activeLang = lang;
  const cached = dictCache.get(lang);
  activeDict = cached?.dict ?? {};
  activeEntriesSorted = cached?.sorted ?? [];

  // Set direction for RTL Arabic support
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  isApplying = true;
  try {
    walkSubtree(document.body);
  } finally {
    isApplying = false;
  }

  if (!observer) {
    observer = new MutationObserver((mutations) => {
      if (isApplying) return;
      for (const m of mutations) {
        if (m.type === 'characterData') {
          scheduleFlush(m.target);
        } else if (m.type === 'childList') {
          m.addedNodes.forEach((n) => scheduleFlush(n));
        } else if (m.type === 'attributes' && m.target.nodeType === Node.ELEMENT_NODE) {
          scheduleFlush(m.target);
        }
      }
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label'],
    });
  }
}
