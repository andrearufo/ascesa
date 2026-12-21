// Ascesa — lingua. Il testo sorgente è in italiano; en.js e ko.js lo traducono frase per frase.
// t`Ciao ${x}` cerca la chiave "Ciao {0}"; le traduzioni possono riordinare i {n}.
const ls = (() => { try { return globalThis.localStorage; } catch { return null; } })();
export const LANG_KEY = 'ascesa-lang';
// lingue disponibili: per aggiungerne una basta un dizionario js/<codice>.js e una riga qui (più la voce nell'importmap)
export const LANGS = { it: ['🇮🇹', 'Italiano'], en: ['🇬🇧', 'English'], ko: ['🇰🇷', '한국어'], es: ['🇪🇸', 'Español'], pt: ['🇧🇷', 'Português'], ja: ['🇯🇵', '日本語'] };
const saved = ls?.getItem(LANG_KEY), nav = globalThis.navigator?.language ?? '';
export const lang = LANGS[saved] ? saved : Object.keys(LANGS).find(k => nav.startsWith(k)) ?? 'en';
const TR = lang === 'it' ? null : (await import(`./${lang}.js`)).default; // scarica solo il dizionario che serve
export const missing = new Set(); // chiavi senza traduzione (debug)

export function t(s, ...v) {
  const k = typeof s === 'string' ? s : s.reduce((a, p, i) => a + '{' + (i - 1) + '}' + p);
  let tr = k;
  if (TR) { if (TR[k] !== undefined) tr = TR[k]; else missing.add(k); }
  return v.length ? tr.replace(/\{(\d+)\}/g, (_, i) => v[i]) : tr;
}

// traduce sul posto i campi di testo dei dati di gioco
const FIELDS = ['name', 'desc', 'title', 'text', 'label'];
export function localize(o) {
  if (lang === 'it' || !o || typeof o !== 'object') return;
  for (const k in o) {
    if (typeof o[k] === 'string' && FIELDS.includes(k)) o[k] = t(o[k]);
    else if (typeof o[k] === 'object') localize(o[k]);
  }
}
