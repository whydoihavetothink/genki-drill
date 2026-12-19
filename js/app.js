(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const app = $('#app');
const COARSE = matchMedia('(pointer:coarse)').matches;
const ENTER = COARSE ? '' : ' ⏎';

/* ───────────── kana utilities ───────────── */
const ROWS = { '': 'あいうえお', k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ' };
const V = 'aiueo';
const R2K = {}; // romaji typing table -> hiragana
const K2R = {}; // hiragana -> hepburn
for (const c in ROWS) [...ROWS[c]].forEach((k, i) => { R2K[c + V[i]] = k; K2R[k] = c + V[i]; });
Object.assign(K2R, { し: 'shi', ち: 'chi', つ: 'tsu', ふ: 'fu', じ: 'ji', ぢ: 'ji', づ: 'zu', や: 'ya', ゆ: 'yu', よ: 'yo', わ: 'wa', を: 'o', ん: 'n', ゔ: 'vu' });
Object.assign(R2K, { ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ',
  she: 'しぇ', che: 'ちぇ', je: 'じぇ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', thi: 'てぃ', dhi: 'でぃ', wi: 'うぃ', we: 'うぇ',
  va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ', xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', xtu: 'っ', xtsu: 'っ', "n'": 'ん', xn: 'ん' });
[['k', 'き'], ['s', 'し'], ['t', 'ち'], ['n', 'に'], ['h', 'ひ'], ['m', 'み'], ['r', 'り'], ['g', 'ぎ'], ['z', 'じ'], ['d', 'ぢ'], ['b', 'び'], ['p', 'ぴ'], ['j', 'じ']].forEach(([c, k]) => { R2K[c + 'ya'] = k + 'ゃ'; R2K[c + 'yu'] = k + 'ゅ'; R2K[c + 'yo'] = k + 'ょ'; });
[['sh', 'し'], ['ch', 'ち'], ['j', 'じ']].forEach(([c, k]) => { R2K[c + 'a'] = k + 'ゃ'; R2K[c + 'u'] = k + 'ゅ'; R2K[c + 'o'] = k + 'ょ'; });
const FOREIGN = { てぃ: 'ti', でぃ: 'di', ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', うぇ: 'we', うぃ: 'wi', うぉ: 'wo', ちぇ: 'che', しぇ: 'she', じぇ: 'je', ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo', とぅ: 'tu', どぅ: 'du' };

const toHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const isKata = s => /[ァ-ヺ]/.test(s);

// kana -> raw romaji: long-vowel mark becomes "-" after the vowel
function rawRomaji(kana) {
  const s = toHira(kana); let out = '', dbl = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], n = s[i + 1]; let t;
    if (c === 'っ') { dbl = true; continue; }
    if (c === 'ー') { out += '-'; continue; }
    if (n && FOREIGN[c + n]) { t = FOREIGN[c + n]; i++; }
    else if (n && 'ゃゅょ'.includes(n) && K2R[c] && K2R[c].endsWith('i')) {
      const b = K2R[c], v = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[n];
      t = (b === 'shi' ? 'sh' : b === 'chi' ? 'ch' : b === 'ji' ? 'j' : b[0] + 'y') + v; i++;
    } else if (K2R[c]) t = K2R[c];
    else { out += /\s/.test(c) ? ' ' : ''; continue; }
    if (dbl) { t = (t.startsWith('ch') ? 't' : t[0]) + t; dbl = false; }
    out += t;
  }
  return out;
}
const MAC = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' }, ACU = { ā: 'á', ī: 'í', ū: 'ú', ē: 'é', ō: 'ó' };
const hepburn = kana => rawRomaji(kana).replace(/([aiueo])-/g, (m, v) => MAC[v]).replace(/ou|oo/g, 'ō').replace(/uu/g, 'ū').replace(/aa/g, 'ā').replace(/ee/g, 'ē');
const czRomaji = kana => hepburn(kana).replace(/y/g, 'J').replace(/j/g, 'dž').replace(/J/g, 'j').replace(/sh/g, 'š').replace(/ch/g, 'č').replace(/ts/g, 'c')
  .replace(/tc/g, 'cc').replace(/tč/g, 'čč').replace(/sš/g, 'šš').replace(/[āīūēō]/g, c => ACU[c]);
const bothRomaji = kana => { const a = hepburn(kana), b = czRomaji(kana); return a === b ? a : `${a} <small>· ${b}</small>`; };
const normR = s => s.replace(/m(?=[bp])/g, 'n').replace(/ou/g, 'oo').replace(/ei/g, 'ee').replace(/tch/g, 'cch').replace(/chch/g, 'cch').replace(/shsh/g, 'ssh').replace(/tsts/g, 'tts').replace(/[^a-z]/g, '');
const canonKana = kana => normR(rawRomaji(kana).replace(/([aiueo])-/g, '$1$1'));
function romajiMatches(input, kana) {
  const s = input.toLowerCase().trim();
  const hep = s.replace(/[āâ]/g, 'aa').replace(/[īî]/g, 'ii').replace(/[ūû]/g, 'uu').replace(/[ēê]/g, 'ee').replace(/[ōô]/g, 'oo');
  const cz = s.replace(/á/g, 'aa').replace(/í/g, 'ii').replace(/[úů]/g, 'uu').replace(/é/g, 'ee').replace(/ó/g, 'oo')
    .replace(/c(?!h)/g, 'ts').replace(/š/g, 'sh').replace(/č/g, 'ch').replace(/dž|ž/g, 'J').replace(/j/g, 'y').replace(/J/g, 'j');
  const want = canonKana(kana);
  if (normR(hep) === want || normR(cz) === want) return true;
  return toHira(imeConvert(s.replace(/[^a-z'-]/g, ''), false, true)) === toHira(kana); // si / tu / hu style
}

// romaji typing -> kana. Upper-case letters or kata=true give katakana. final=true resolves a trailing "n".
function imeConvert(text, kata, final) {
  let out = '', i = 0;
  const emit = (k, up) => { out += (kata || up) ? toKata(k) : k; };
  while (i < text.length) {
    const ch = text[i];
    if (!/[a-zA-Z]/.test(ch)) { out += ch === '-' ? 'ー' : ch; i++; continue; }
    const up = ch !== ch.toLowerCase();
    const rest = text.slice(i).toLowerCase();
    let done = false;
    for (const len of [4, 3, 2, 1]) {
      const seg = rest.slice(0, len);
      if (R2K[seg] && /^[a-z']+$/.test(seg)) { emit(R2K[seg], up); i += len; done = true; break; }
    }
    if (done) continue;
    const a = rest[0], b = rest[1];
    if (a === 'n') {
      if (b === undefined) { if (final) emit('ん', up); else out += ch; i++; continue; }
      if (b === 'n') {
        const c3 = rest[2];
        if (c3 === undefined) { if (final) emit('ん', up); else out += text.slice(i, i + 2); i += 2; continue; }
        emit('ん', up); i += /[aiueoy]/.test(c3) ? 1 : 2; continue;
      }
      if (!/[aiueoy']/.test(b)) { emit('ん', up); i++; continue; }
    }
    if (b && a === b && /[bcdfghjkmpqrstvwyz]/.test(a)) { emit('っ', up); i++; continue; }
    if (a === 't' && rest.startsWith('tch')) { emit('っ', up); i++; continue; }
    out += ch; i++;
  }
  return out;
}
function bindIME(root) {
  $$('.ime', root).forEach(w => {
    const inp = $('input', w), t = $('.ime-t', w);
    const upd = () => { t.textContent = w.dataset.m === 'k' ? 'ア カタカナ' : 'あ ひらがな'; };
    upd();
    t.onclick = () => { w.dataset.m = w.dataset.m === 'k' ? 'h' : 'k'; upd(); inp.focus(); };
    const prev = $('.imeprev', w);
    const preview = () => { const v = inp.value, f = imeConvert(v, w.dataset.m === 'k', true); prev.textContent = (v.match(/[a-zA-Z]/g) || []).length >= 3 && f !== v ? '→ ' + f : ''; };
    const conv = () => {
      const pos = inp.selectionStart, k = w.dataset.m === 'k';
      const a = imeConvert(inp.value.slice(0, pos), k), b = imeConvert(inp.value.slice(pos), k);
      if (a + b !== inp.value) { inp.value = a + b; inp.setSelectionRange(a.length, a.length); }
      preview();
    };
    // Some phone keyboards (Android) hold the word in "composition": convert when it ends, show a live preview meanwhile.
    inp.addEventListener('input', e => { if (e.isComposing) return preview(); conv(); });
    inp.addEventListener('compositionend', () => setTimeout(conv, 0));
    inp.addEventListener('keydown', e => { if (e.key === 'Tab' && !e.shiftKey && w.dataset.tab !== '0') { e.preventDefault(); t.onclick(); } });
  });
}
const imeHTML = (ph = '', tab = true) => `<span class="ime" data-m="h" data-tab="${tab ? 1 : 0}"><input autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(ph)}"><button type="button" class="ime-t" tabindex="-1"></button><span class="imeprev"></span></span>`;
const imeVal = w => imeConvert($('input', w).value, w.dataset.m === 'k', true);
const IME_HINT = (COARSE ? 'Type in romaji – it turns into kana (a Japanese keyboard works too). The <b>あ / ア</b> button switches hiragana ↔ katakana – put a space between words when you switch. ' : 'Type in romaji – it turns into kana. <b>Tab</b> (or the button) switches hiragana ↔ katakana. ') + '<b>-</b> = ー · <b>n\'</b> = ん before a vowel · <b>thi</b> = ティ · <b>xtu</b> = small っ · particles: は = ha, を = wo, へ = he';
const cleanJP = s => s.replace(/[A-Za-z]\s*[:：]/g, '').replace(/[\s　。、．，.,?？!！・「」:：—―〜~／]/g, '');

/* ───────────── speech ───────────── */
function speak(t) {
  try { const u = new SpeechSynthesisUtterance(t.replace(/[〜＿]/g, '').replace(/[A-Z]:/g, '')); u.lang = 'ja-JP'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { }
}
const sayBtn = t => `<button class="say" data-say="${esc(t)}" title="Listen">🔊</button>`;
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); } });

/* ───────────── progress store ───────────── */
const KEY = 'genki-drill-v1';
// Review gaps per box, counted in QUESTIONS ANSWERED (S.n), not in time – so the pace follows how much you study.
// A miss (box 1) is re-asked a few cards later in the same session and comes back after 15 more questions;
// a first correct answer goes to box 2 and comes back after 40, then 100, 250, 600, 1500.
// From box 2 up a card only moves up if its last correct answer (c.t) was on an earlier day – a second correct answer
// on the same day just reschedules it at the same level, so nothing becomes "mastered" in one sitting.
const VERSION = 'v0.3';
const INT = [0, 15, 40, 100, 250, 600, 1500];
let S = load();
function load() {
  let d = {}; try { d = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { }
  d = Object.assign({ cards: {}, gen: {}, days: {}, exams: [], skip: {}, set: { lang: 'both' } }, d);
  if (d.v !== 3) { // one-time: older saves stored due dates as timestamps – convert them to question counts
    const n = d.n = Object.values(d.days).reduce((t, x) => t + (x.n || 0), 0), now = Date.now();
    Object.values(d.cards).forEach(c => { c.d = !c.d || c.d <= now ? n : n + INT[c.b || 0]; });
    d.v = 3; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { }
  }
  return d;
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const box = id => (S.cards[id] || {}).b || 0;
const seen = id => !!S.cards[id];
const isDue = id => seen(id) && S.cards[id].d <= S.n;
function grade(id, ok, place) {
  const d = S.days[today()] = S.days[today()] || { n: 0, ok: 0 }; d.n++; if (ok) d.ok++; S.n++;
  if (id.startsWith('gen:')) { const g = S.gen[id] = S.gen[id] || []; g.push(ok ? 1 : 0); if (g.length > 12) g.shift(); }
  else { const c = S.cards[id] = S.cards[id] || { b: 0, ok: 0, bad: 0 }; if (ok) { c.b = place ? Math.max(c.b, 5) : c.b === 0 ? 2 : c.b >= 2 && c.t === today() ? c.b : Math.min(6, c.b + 1); c.ok++; c.t = today(); } else { c.b = 1; c.bad++; } c.d = S.n + (place ? (ok ? Math.round(INT[c.b] * (.6 + Math.random() * .8)) : 0) : INT[c.b]); }
  save();
}
function streak() { let n = 0; const d = new Date(); if (!S.days[today()]) d.setDate(d.getDate() - 1); for (; ;) { const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (!S.days[k]) break; n++; d.setDate(d.getDate() - 1); } return n; }

/* ───────────── meanings ───────────── */
const mean = (cz, en) => S.set.lang === 'cz' ? esc(cz) : S.set.lang === 'en' ? esc(en) : `${esc(cz)} <small>· ${esc(en)}</small>`;
const meanPlain = (cz, en) => S.set.lang === 'en' ? en : cz;

/* ───────────── numbers ───────────── */
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
const HYAKU = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
const SEN = ['', 'せん', 'にせん', 'さんぜん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はっせん', 'きゅうせん'];
const numKana = n => { const m = Math.floor(n / 10000), s = Math.floor(n / 1000) % 10, h = Math.floor(n / 100) % 10, j = Math.floor(n / 10) % 10, o = n % 10; return (m ? D[m] + 'まん' : '') + SEN[s] + HYAKU[h] + (j ? (j > 1 ? D[j] : '') + 'じゅう' : '') + D[o]; };
const KD = '〇一二三四五六七八九';
const numKanji = n => { const m = Math.floor(n / 10000), s = Math.floor(n / 1000) % 10, h = Math.floor(n / 100) % 10, j = Math.floor(n / 10) % 10, o = n % 10; const f = (d, u, one) => d ? ((d > 1 || one) ? KD[d] : '') + u : ''; return f(m, '万', true) + f(s, '千') + f(h, '百') + f(j, '十') + (o ? KD[o] : ''); };
const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const HOURS = ['', 'いちじ', 'にじ', 'さんじ', 'よじ', 'ごじ', 'ろくじ', 'しちじ', 'はちじ', 'くじ', 'じゅうじ', 'じゅういちじ', 'じゅうにじ'];
const MIN1 = ['', 'いっぷん', 'にふん', 'さんぷん', 'よんぷん', 'ごふん', 'ろっぷん', 'ななふん', 'はっぷん', 'きゅうふん'];
function minKana(m) { const t = Math.floor(m / 10), o = m % 10; if (!o) return [(t > 1 ? D[t] : '') + 'じゅっぷん', (t > 1 ? D[t] : '') + 'じっぷん']; return [(t ? (t > 1 ? D[t] : '') + 'じゅう' : '') + MIN1[o]]; }
function ageKana(a) { if (a === 20) return ['はたち', 'にじゅっさい', 'にじっさい']; const t = Math.floor(a / 10), o = a % 10, T = (t > 1 ? D[t] : '') + (t ? 'じゅう' : ''); if (!o) return [(t > 1 ? D[t] : '') + 'じゅっさい', (t > 1 ? D[t] : '') + 'じっさい']; return [T + ({ 1: 'いっ', 8: 'はっ' }[o] || D[o]) + 'さい']; }
const randPrice = () => pick([() => (1 + rnd(9)) * 10000 + rnd(10) * 1000, () => (1 + rnd(9)) * 1000 + rnd(10) * 100, () => (1 + rnd(9)) * 100 + rnd(10) * 10, () => (1 + rnd(9)) * 1000 + (1 + rnd(9)) * 100])() || 300;

/* ───────────── sentence generator ───────────── */
const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const cross = lists => lists.reduce((acc, l) => acc.flatMap(a => l.map(x => a + x)), ['']);
const SUBJ = [['わたし', null], ['ともだち', 'Kamarád'], ['おとうと', 'Mladší bratr'], ['いもうと', 'Mladší sestra'], ['おかあさん', 'Matka'], ['おとうさん', 'Otec'], ['おにいさん', 'Starší bratr'], ['おねえさん', 'Starší sestra'],
  ['たなかさん', 'Pan Tanaka'], ['すずきさん', 'Paní Suzuki'], ['おかもとさん', 'Slečna Okamoto'], ['ヤナさん', 'Jana'], ['ペトルさん', 'Petr'], ['せんせい', 'Učitel']];
const PLACE = { uchi: ['うち', 'doma'], gakkou: ['がっこう', 've škole'], tosho: ['としょかん', 'v knihovně'], kissa: ['きっさてん', 'v kavárně'], mac: ['マクドナルド', 'v McDonaldu'], dai: ['だいがく', 'na univerzitě'] };
const ACTS = [['ハンバーガー', 'たべ', 'jím', 'jí', '', 'hamburger', ['mac', 'uchi']], ['さかな', 'たべ', 'jím', 'jí', '', 'rybu', ['uchi']], ['にく', 'たべ', 'jím', 'jí', '', 'maso', ['uchi']], ['やさい', 'たべ', 'jím', 'jí', '', 'zeleninu', ['uchi', 'gakkou']],
  ['あさごはん', 'たべ', 'snídám', 'snídá', '', '', ['uchi', 'kissa'], 'まいばん'], ['ばんごはん', 'たべ', 'večeřím', 'večeří', '', '', ['uchi'], 'まいあさ'],
  ['コーヒー', 'のみ', 'piju', 'pije', '', 'kávu', ['kissa', 'uchi', 'dai']], ['おちゃ', 'のみ', 'piju', 'pije', '', 'čaj', ['uchi', 'kissa']], ['みず', 'のみ', 'piju', 'pije', '', 'vodu', ['uchi', 'gakkou']], ['おさけ', 'のみ', 'piju', 'pije', '', 'alkohol', ['uchi']],
  ['テレビ', 'み', 'dívám', 'dívá', 'se', 'na televizi', ['uchi']], ['えいが', 'み', 'dívám', 'dívá', 'se', 'na filmy', ['uchi']], ['おんがく', 'きき', 'poslouchám', 'poslouchá', '', 'hudbu', ['uchi', 'tosho']],
  ['ほん', 'よみ', 'čtu', 'čte', '', 'knihy', ['uchi', 'tosho', 'gakkou']], ['ざっし', 'よみ', 'čtu', 'čte', '', 'časopisy', ['uchi', 'tosho', 'kissa']], ['しんぶん', 'よみ', 'čtu', 'čte', '', 'noviny', ['uchi', 'kissa']],
  ['しゅくだい', 'し', 'dělám', 'dělá', '', 'domácí úkoly', ['uchi', 'tosho', 'gakkou']], ['テニス', 'し', 'hraju', 'hraje', '', 'tenis', ['gakkou', 'dai']],
  ['にほんご', 'べんきょうし', 'učím', 'učí', 'se', 'japonsky', ['uchi', 'tosho', 'dai', 'gakkou']], ['えいご', 'べんきょうし', 'učím', 'učí', 'se', 'anglicky', ['uchi', 'tosho', 'gakkou']]];
const FREQ = { まいにち: 'každý den', まいばん: 'každý večer', まいあさ: 'každé ráno', よく: 'často', ときどき: 'občas', たいてい: 'obvykle', あまり: 'moc', ぜんぜん: 'vůbec' };
const DAYS = [['にちようび', 'v neděli'], ['どようび', 'v sobotu'], ['しゅうまつ', 'o víkendu']];
function czSentence(lead, refl, verb, rest) {
  lead = lead.filter(Boolean); let w;
  if (lead.length) w = [lead[0], refl, ...lead.slice(1), verb, rest]; else w = [verb, refl, rest];
  return cap(w.filter(Boolean).join(' ')) + '.';
}
const G = {
  routine(forceNeg) {
    const s = pick(SUBJ), a = pick(ACTS), neg = forceNeg ?? Math.random() < .4, me = !s[1];
    let f = neg ? pick(['あまり', 'ぜんぜん']) : pick(['まいにち', 'まいばん', 'まいあさ', 'よく', 'ときどき', 'たいてい', null]);
    if (f === a[7]) f = 'まいにち';
    const r = Math.random(); let pl = null, day = null;
    if (r < .5 || !f) pl = PLACE[pick(a[6])]; else if (r < .7 && !/^まい/.test(f || '')) day = pick(DAYS);
    const cz = czSentence([s[1], day && day[1], f && FREQ[f], pl && pl[1]], a[4], (neg ? 'ne' : '') + (me ? a[2] : a[3]), a[5]);
    const chunks = [], disp = [];
    if (day) { chunks.push([day[0] + 'に', day[0] + 'は', day[0]]); disp.push(day[0] + (day[0] === 'しゅうまつ' ? '' : ' に')); }
    if (f) { chunks.push([f]); disp.push(f); }
    if (pl) { chunks.push([pl[0] + 'で']); disp.push(pl[0] + ' で'); }
    chunks.push([a[0] + 'を']); disp.push(a[0] + ' を');
    const v = a[1] + (neg ? 'ません' : 'ます');
    const withMe = !me || Math.random() < .5;
    const jp = (withMe ? s[0] + ' は ' : '') + disp.join(' ') + ' ' + v + '。';
    const bodies = perms(chunks).flatMap(p => cross(p)).map(b => b + v);
    const accept = bodies.flatMap(b => me ? [b, 'わたしは' + b] : [s[0] + 'は' + b]);
    return { key: neg ? 'routine-neg' : 'routine', cz, jp, accept };
  },
  go() {
    const s = pick(SUBJ), me = !s[1], d = pick([['としょかん', 'do knihovny'], ['がっこう', 'do školy'], ['きっさてん', 'do kavárny'], ['だいがく', 'na univerzitu'], ['ぎんこう', 'do banky'], ['ゆうびんきょく', 'na poštu'], ['スーパー', 'do supermarketu']]);
    const once = Math.random() < .35, neg = Math.random() < .45; let t, tcz, verb;
    if (once) { [t, tcz] = pick([['あした', 'zítra'], ['きょう', 'dnes'], ['こんばん', 'dnes večer']]); verb = (neg ? 'ne' : '') + (me ? 'půjdu' : 'půjde'); }
    else { t = neg ? pick(['あまり', 'ぜんぜん']) : pick(['まいにち', 'よく', 'ときどき', 'たいてい']); tcz = FREQ[t]; verb = (neg ? 'ne' : '') + (me ? 'chodím' : 'chodí'); }
    const cz = czSentence([s[1], tcz], '', verb, d[1]), v = 'いき' + (neg ? 'ません' : 'ます');
    const withMe = !me || Math.random() < .5;
    const jp = (withMe ? s[0] + ' は ' : '') + `${t} ${d[0]} に ${v}。`;
    const bodies = [d[0] + 'に', d[0] + 'へ'].flatMap(x => [t + x + v, x + t + v]);
    return { key: 'go', cz, jp, accept: bodies.flatMap(b => me ? [b, 'わたしは' + b] : [s[0] + 'は' + b]) };
  },
  invite() {
    const a = pick([['テニス', ['を'], 'し', 'Nezahrajeme si {t} tenis?'], ['えいが', ['を'], 'み', 'Nepodíváme se {t} na film?'], ['コーヒー', ['を'], 'のみ', 'Nedáme si {t} kávu?'], ['おちゃ', ['を'], 'のみ', 'Nedáme si {t} čaj?'],
      ['きっさてん', ['に', 'へ'], 'いき', 'Nepůjdeme {t} do kavárny?'], ['としょかん', ['に', 'へ'], 'いき', 'Nepůjdeme {t} do knihovny?'], ['ひるごはん', ['を'], 'たべ', 'Nedáme si {t} oběd?'], ['ばんごはん', ['を'], 'たべ', 'Nedáme si {t} večeři?'], ['おんがく', ['を'], 'きき', 'Neposlechneme si {t} hudbu?']]);
    const t = pick([['あした', ['あした'], 'zítra'], ['こんばん', ['こんばん'], 'dnes večer'], ['しゅうまつ', ['しゅうまつ', 'しゅうまつに'], 'o víkendu'], ['どようび に', ['どようびに', 'どようび'], 'v sobotu'], ['にちようび に', ['にちようびに', 'にちようび'], 'v neděli']]);
    const v = a[2] + 'ませんか';
    return { key: 'invite', cz: a[3].replace('{t}', t[2]), jp: `${t[0]} ${a[0]} ${a[1][0]} ${v}。`, accept: t[1].flatMap(tt => a[1].flatMap(p => [tt + a[0] + p + v, a[0] + p + tt + v])) };
  },
  age() {
    const n = 17 + rnd(9), k = ageKana(n);
    return { key: 'age', cz: `A: Promiňte, kolik je vám let? B: Je mi ${n}.`, jp: `A: すみません、なんさい ですか。 B: ${k[0]} です。`, accept: cross([['すみません'], ['なんさいですか', 'おいくつですか'], k, ['です']]) };
  },
  time() {
    const h = 1 + rnd(12), r = Math.random(), m = r < .45 ? 30 : r < .6 ? 0 : pick([5, 10, 15, 20, 25, 40, 45, 50]);
    const mk = m === 30 ? ['はん', 'さんじゅっぷん', 'さんじっぷん'] : m ? minKana(m) : [''];
    return { key: 'time', cz: `A: Kolik je teď hodin? B: Je ${h}:${String(m).padStart(2, '0')}.`, jp: `A: いま なんじ ですか。 B: ${HOURS[h]} ${mk[0]} です。`.replace('  ', ' '), accept: cross([['いまなんじですか'], [HOURS[h]], mk, ['です']]) };
  },
  price() {
    const t = pick([['じてんしゃ', 'kolo', 'n'], ['とけい', 'hodinky', 'p'], ['かばん', 'taška', 'f'], ['かさ', 'deštník', 'm'], ['くつ', 'boty', 'p'], ['さいふ', 'peněženka', 'f'], ['じしょ', 'slovník', 'm'], ['ぼうし', 'čepice', 'f'], ['ほん', 'kniha', 'f'], ['ジーンズ', 'džíny', 'p'], ['ペン', 'pero', 'n'], ['ティーシャツ', 'tričko', 'n'], ['ノート', 'sešit', 'm']]);
    const d = pick([['この', { m: 'tento', f: 'tato', n: 'toto', p: 'tyto' }], ['その', { m: 'ten', f: 'ta', n: 'to', p: 'ty' }], ['あの', { m: 'tamten', f: 'tamta', n: 'tamto', p: 'tamty' }]]);
    const p = randPrice();
    return { key: 'price', cz: `A: Kolik stojí ${d[1][t[2]]} ${t[1]}? B: ${fmt(p)} jenů.`, jp: `A: ${d[0]} ${t[0]} は いくら ですか。 B: ${numKana(p)} えん です。`, accept: [`${d[0]}${t[0]}はいくらですか${numKana(p)}えんです`] };
  },
  whose() {
    const n = pick([[['やまださん'], 'pana Jamady'], [['すずきさん'], 'pana Suzukiho'], [['たなかさん'], 'pana Tanaky'], [['おかもとさん'], 'slečny Okamoto'], [['ノヴァークさん', 'ノバークさん'], 'pana Nováka'], [['ヤナさん', 'ヤナ'], 'Jany'], [['ペトルさん', 'ペトル'], 'Petra'], [['せんせい'], 'pana učitele']]);
    const t = pick([['ざっし', 'časopis'], ['でんわ', 'telefon'], ['じてんしゃ', 'kolo'], ['ほん', 'kniha'], ['かばん', 'taška'], ['かさ', 'deštník'], ['とけい', 'hodinky'], ['さいふ', 'peněženka'], ['じしょ', 'slovník'], ['ペン', 'pero'], ['しんぶん', 'noviny'], ['くるま', 'auto'], ['ぼうし', 'čepice']]);
    const d = pick([['これ', 'toto'], ['それ', 'to'], ['あれ', 'tamto']]), plural = ['hodinky', 'noviny'].includes(t[1]);
    if (Math.random() < .7) return { key: 'whose-neg', cz: `${cap(d[1])} ${plural ? 'nejsou' : 'není'} ${t[1]} ${n[1]}, že?`, jp: `${d[0]} は ${n[0][0]} の ${t[0]} じゃないです ね。`, accept: cross([[d[0] + 'は'], n[0], ['の' + t[0]], ['じゃないです', 'じゃありません', 'ではありません'], ['ね']]) };
    return { key: 'whose', cz: `${plural ? 'Jsou' : 'Je'} ${d[1]} ${t[1]} ${n[1]}?`, jp: `${d[0]} は ${n[0][0]} の ${t[0]} ですか。`, accept: cross([[d[0] + 'は'], n[0], ['の' + t[0] + 'ですか']]) };
  },
  family() {
    const n = pick([['やまだ', 'pana Jamady'], ['すずき', 'pana Suzukiho'], ['たなか', 'pana Tanaky'], ['おかもと', 'slečny Okamoto'], ['ヤナ', 'Jany']]);
    const r1 = pick([['おかあさん', 'matky'], ['おとうさん', 'otce'], ['おねえさん', 'starší sestry'], ['おにいさん', 'staršího bratra'], ['ともだち', 'kamaráda']]);
    const r2 = pick([['いもうと', 'Mladší sestra', 'f'], ['おとうと', 'Mladší bratr', 'm'], ['おねえさん', 'Starší sestra', 'f'], ['おにいさん', 'Starší bratr', 'm'], ['ともだち', 'Kamarád', 'm']].filter(x => x[0] !== r1[0]));
    const j = pick([['いしゃ', 'lékař', 'lékařka'], ['べんごし', 'právník', 'právnička'], ['せんせい', 'učitel', 'učitelka'], ['かいしゃいん', 'zaměstnanec firmy', 'zaměstnankyně firmy'], ['だいがくせい', 'vysokoškolák', 'vysokoškolačka'], ['こうこうせい', 'středoškolák', 'středoškolačka'], ['りゅうがくせい', 'zahraniční student', 'zahraniční studentka'], ...(r2[2] === 'f' ? [['しゅふ', '', 'žena v domácnosti']] : [])]);
    const deep = Math.random() < .6;
    const jpc = deep ? `${n[0]}さん の ${r1[0]} の ${r2[0]} は ${j[0]} です。` : `${n[0]}さん の ${r2[0]} は ${j[0]} です。`;
    return { key: 'family', cz: `${r2[1]} ${deep ? r1[1] + ' ' : ''}${n[1]} je ${r2[2] === 'f' ? j[2] : j[1]}.`, jp: jpc, accept: [cleanJP(jpc)] };
  },
  major() {
    const m = pick([['けいざい', 'ekonomii', 'ekonomie'], ['れきし', 'historii', 'historie'], ['ぶんがく', 'literaturu', 'literatura'], ['せいじ', 'politologii', 'politologie'], ['にほんご', 'japonštinu', 'japonština'], ['えいご', 'angličtinu', 'angličtina'], ['ビジネス', 'byznys', 'byznys'], ['コンピューター', 'informatiku', 'informatika'], ['じんるいがく', 'antropologii', 'antropologie']]);
    if (Math.random() < .35) return { key: 'major', cz: `Můj obor je ${m[2]}.`, jp: `せんこう は ${m[0]} です。`, accept: ['', 'わたしの'].map(x => `${x}せんこうは${m[0]}です`) };
    const n = pick([['おかもとさん', 'Slečna Okamoto'], ['たなかさん', 'Pan Tanaka'], ['すずきさん', 'Paní Suzuki'], ['やまださん', 'Pan Jamada'], ['ヤナさん', 'Jana'], ['ペトルさん', 'Petr']]);
    return { key: 'major', cz: `${n[1]} studuje ${m[1]}.`, jp: `${n[0]} は ${m[0]} を べんきょうします。`, accept: [`${n[0]}は${m[0]}をべんきょうします`, `${n[0]}のせんこうは${m[0]}です`] };
  },
};
const GEN_KEYS = ['time', 'routine', 'price', 'go', 'whose', 'family', 'major', 'invite', 'age'];
const genSentence = k => G[k || pick(GEN_KEYS)]();

/* ───────────── card registry ───────────── */
const HIRA = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ   を', 'ん', 'がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];
const KATA = HIRA.map(toKata);
const vocabAnswers = kana => kana.replace(/〜/g, '').split('／').map(s => s.trim());
const drawable = s => [...s].filter(c => window.STROKES[c]).join('');
const ALL = []; const BYID = {};
const grpOf = c => { const p = c.id.split(':'), last = p[p.length - 1]; return p[0] === 'k' ? `${c.cat}:${last}` : p[0] === 'v' ? (last === 'hw' ? 'hand' : `vocab:${c.deck}:${last}`) : p[0] === 'kj' ? (last === 'mean' ? 'kanji:chars' : 'kanji:charw') : p[0] === 'kw' ? `kanji:${last}` : p[0] === 'tr' ? `trans:${last}` : 'grammar'; };
const reg = c => { c.grp = grpOf(c); ALL.push(c); BYID[c.id] = c; };
const skipped = c => !!(c && S.skip[c.grp]);
const CATS = [['hira', 'Hiragana', 'ひらがな'], ['kata', 'Katakana', 'カタカナ'], ['vocab', 'Vocabulary', 'たんご'], ['kanji', 'Kanji', 'かんじ'], ['trans', 'Transcription', 'ローマじ'], ['grammar', 'Grammar', 'ぶんぽう'], ['hand', 'Handwriting', 'かく']];

function mcCard(tag, q, answer, wrongs, extra = {}) { return { kind: 'mc', tag, q, answer, options: shuffle([answer, ...wrongs]), ...extra }; }
[['hira', HIRA], ['kata', KATA]].forEach(([cat, rows]) => rows.join('').replace(/\s/g, '').split('').forEach(ch => {
  const name = cat === 'hira' ? 'hiragana' : 'katakana', rom = bothRomaji(ch);
  reg({ id: `k:${ch}:read`, cat, ch, intro: () => ({ kind: 'learn', tag: `New ${name}`, html: `<div class="jpbig">${ch}</div><div class="txt">${rom}</div><div class="hint">Watch the stroke order, then trace it.</div>`, chars: ch, say: ch }),
    make: () => ({ kind: 'latin', tag: `How do you read this ${name}?`, q: `<div class="jpbig">${ch}</div>`, expectKana: ch, show: hepburn(ch), say: ch }) });
  reg({ id: `k:${ch}:write`, cat, ch, req: `k:${ch}:read`, intro: () => S.skip[`${cat}:read`] ? { kind: 'learn', tag: `How to write this ${name}`, html: `<div class="jpbig">${ch}</div><div class="txt">${rom}</div><div class="hint">Watch the stroke order, then trace it.</div>`, chars: ch, say: ch } : null,
    make: () => ({ kind: 'draw', tag: `Write in ${name}`, q: `<div class="txt">${kanaLabel(ch)}</div>`, chars: ch, guide: false, say: ch }) });
}));
window.DECKS.forEach(deck => deck.rows.forEach(([kana, kanji, cz, en]) => {
  const base = `v:${deck.id}:${kana}`, answers = vocabAnswers(kana), plain = answers[0];
  const info = `<div class="jpbig">${esc(kana)}</div>${kanji ? `<div class="hint jp">${esc(kanji)}</div>` : ''}`;
  reg({ id: base + ':rec', cat: 'vocab', deck: deck.id,
    intro: () => ({ kind: 'learn', tag: 'New word', html: `${info}<div class="hint">${hepburn(plain)}</div><div class="txt">${mean(cz, en)}</div>`, say: plain }),
    make: () => mcCard('What does it mean?', `<div class="jpbig">${esc(kana)}</div>`, meanPlain(cz, en), sample(deck.rows.filter(r => r[0] !== kana && meanPlain(r[2], r[3]) !== meanPlain(cz, en)), 3).map(r => meanPlain(r[2], r[3])), { say: plain, explain: kanji ? `kanji: ${kanji}` : '' }) });
  reg({ id: base + ':prod', cat: 'vocab', deck: deck.id, req: base + ':rec',
    make: () => ({ kind: 'kana', tag: `Write in Japanese${kana.startsWith('〜') ? ' (suffix)' : ''}`, q: `<div class="txt">${mean(cz, en)}</div>`, accept: answers, show: kana, say: plain }) });
  if (drawable(plain).length === plain.replace(/\s/g, '').length && plain.length <= 8)
    reg({ id: base + ':hw', cat: 'hand', deck: deck.id, req: base + ':prod',
      make: () => ({ kind: 'draw', tag: 'Write by hand – no guide', q: `<div class="txt">${mean(cz, en)}</div><div class="hint">${bothRomaji(plain)}</div>`, chars: drawable(plain), guide: false, say: plain }) });
}));
window.KANJI.forEach(([ch, read, m]) => {
  reg({ id: `kj:${ch}:mean`, cat: 'kanji', intro: () => ({ kind: 'learn', tag: 'New kanji', html: `<div class="jpbig">${ch}</div><div class="jpmid">${read}</div><div class="txt">${esc(m)}</div>`, chars: ch, say: read.split('／')[0] }),
    make: () => mcCard('Which kanji is it?', `<div class="txt">${esc(m)}</div><div class="hint jp">${read}</div>`, ch, sample(window.KANJI.filter(k => k[0] !== ch), 3).map(k => k[0]), { jp: true }) });
  reg({ id: `kj:${ch}:write`, cat: 'kanji', req: `kj:${ch}:mean`, make: () => ({ kind: 'draw', tag: 'Write the kanji', q: `<div class="txt">${esc(m)}</div><div class="hint jp">${read}</div>`, chars: ch, guide: false }) });
});
window.KANJI_WORDS.forEach(([w, read, cz, en]) => {
  const reads = read.split('|');
  reg({ id: `kw:${w}:read`, cat: 'kanji', intro: () => ({ kind: 'learn', tag: 'Kanji word', html: `<div class="jpbig">${w}</div><div class="jpmid">${reads.join(' ／ ')}</div><div class="txt">${mean(cz, en)}</div>`, say: reads[0] }),
    make: () => ({ kind: 'kana', tag: 'Reading in hiragana (čtení)', q: `<div class="jpbig">${w}</div>`, accept: reads, show: reads[0], explain: `${cz} · ${en}`, say: reads[0] }) });
  reg({ id: `kw:${w}:mean`, cat: 'kanji', req: `kw:${w}:read`, make: () => mcCard('Meaning (význam)', `<div class="jpbig">${w}</div>`, meanPlain(cz, en), sample(window.KANJI_WORDS.filter(k => k[0] !== w), 3).map(k => meanPlain(k[2], k[3])), { explain: reads[0] }) });
  reg({ id: `kw:${w}:write`, cat: 'kanji', req: `kw:${w}:read`, make: () => ({ kind: 'draw', tag: 'Write in kanji (kandži)', q: `<div class="jpmid">${reads[0]}</div><div class="hint">${mean(cz, en)}</div>`, chars: w, guide: false }) });
});
window.TRANSCRIBE.forEach(k => {
  reg({ id: `tr:${k}:rom`, cat: 'trans', make: () => ({ kind: 'latin', tag: 'Přepište do latinky · write in Latin letters', q: `<div class="jpbig">${k}</div>`, expectKana: k, show: `${hepburn(k)} · ${czRomaji(k)}`, say: k }) });
  reg({ id: `tr:${k}:kana`, cat: 'trans', make: () => ({ kind: 'kana', tag: 'Hiragana or katakana? Choose the right script', q: `<div class="txt">${bothRomaji(k)}</div>`, accept: [k], show: k, say: k, explain: isKata(k) ? 'Loanword / foreign name → katakana' : 'Japanese word → hiragana' }) });
});
const PARTS = ['は', 'の', 'を', 'で', 'に', 'か', 'ね', 'も', 'へ'];
window.PARTICLE_Q.forEach(([q, a, cz, g], i) => reg({ id: `g:p:${i}`, cat: 'grammar', g,
  make: () => mcCard('Fill in the particle', `<div class="jpmid">${q}</div><div class="hint">${esc(cz)}</div>`, a, sample(PARTS.filter(p => p !== a && !(a === 'に' && p === 'へ')), 3), { jp: true, say: q.replace('＿', a), full: q.replace('＿', a) }) }));
window.CHOICE_Q.forEach(([q, a, w, cz, g], i) => reg({ id: `g:c:${i}`, cat: 'grammar', g,
  make: () => mcCard('Choose the correct form', `<div class="jpmid">${q}</div><div class="hint">${esc(cz)}</div>`, a, w, { jp: true, full: q.replace('＿', a) }) }));
window.VERBS.forEach(([dict, stem, cz]) => [['ます', 'polite present (〜ます)'], ['ません', 'polite negative (〜ません)'], ['ませんか', 'invitation (〜ませんか)'], ['ましょう', '“let\'s …” (〜ましょう)']].forEach(([end, label], i) =>
  reg({ id: `g:v:${dict}:${end}`, cat: 'grammar', g: i < 2 ? 'verbs' : 'invite', req: i ? `g:v:${dict}:ます` : undefined,
    make: () => ({ kind: 'kana', tag: `Conjugate → ${label}`, q: `<div class="jpbig">${dict}</div><div class="hint">${esc(cz)}</div>`, accept: [stem + end], show: stem + end, say: stem + end }) })));

const genCard = dir => () => {
  const s = genSentence();
  return dir === 'tocz'
    ? { id: 'gen:tocz:' + s.key, kind: 'self', tag: 'Přeložte do češtiny · translate', q: `<div class="jpmid">${s.jp}</div>`, model: s.cz, say: s.jp }
    : { id: 'gen:tojp:' + s.key, kind: 'kana', tag: 'Přeložte do japonštiny (kana, čísla hiraganou)', q: `<div class="txt">${esc(s.cz)}</div>`, accept: s.accept, show: s.jp, say: s.jp, sentence: true };
};
const numCard = () => {
  const t = rnd(5);
  if (t === 0) { const p = randPrice(); return { id: 'gen:num:price', kind: 'kana', tag: 'Write the price in hiragana', q: `<div class="jpbig">¥${fmt(p)}</div>`, accept: [numKana(p) + 'えん', numKana(p)], show: numKana(p) + 'えん', say: numKana(p) + 'えん' }; }
  if (t === 1) { const p = randPrice(); return { id: 'gen:num:read', kind: 'digits', tag: 'What number is it? (digits)', q: `<div class="jpmid">${numKana(p)}えん</div>`, expect: p, say: numKana(p) + 'えん' }; }
  if (t === 2) { const s = G.time(), ans = s.accept.map(a => a.replace('いまなんじですか', '').replace(/です$/, '')); return { id: 'gen:num:time', kind: 'kana', tag: 'Write the time in hiragana', q: `<div class="jpbig">${s.cz.match(/\d+:\d+/)[0]}</div>`, accept: ans, show: ans[0], say: ans[0] }; }
  if (t === 3) { const a = 1 + rnd(30), k = ageKana(a); return { id: 'gen:num:age', kind: 'kana', tag: 'Write the age in hiragana (…years old)', q: `<div class="jpbig">${a} <small>let</small></div>`, accept: k, show: k[0], say: k[0] }; }
  const p = randPrice(); return { id: 'gen:num:rom', kind: 'latin', tag: 'Přepište do latinky', q: `<div class="jpmid">${numKana(p)}えん</div>`, expectKana: numKana(p) + 'えん', show: hepburn(numKana(p) + 'えん') };
};

/* ───────────── picking cards ───────────── */
const eligibleNew = c => !skipped(c) && !seen(c.id) && (!c.req || box(c.req) >= 2 || skipped(BYID[c.req]));
const newOf = (f, n) => ALL.filter(c => f(c) && eligibleNew(c)).slice(0, n);
const dueOf = (f, n) => ALL.filter(c => f(c) && !skipped(c) && isDue(c.id)).sort((a, b) => S.cards[a.id].d - S.cards[b.id].d).slice(0, n);
function expand(defs) { // add intro cards before brand-new items
  const out = [];
  defs.forEach(c => { const it = !seen(c.id) && c.intro && c.intro(); if (it) out.push({ ...it, noGrade: true }); out.push({ ...c.make(), id: c.id }); });
  return out;
}
const REVIEW_CAP = 8;
function practiceSet(f, n = 14) {
  let d = dueOf(f, n), nw = newOf(f, Math.max(4, n - d.length)).slice(0, Math.max(0, n - d.length));
  if (nw.length < 3 && d.length + nw.length < 6) nw = nw.concat(ALL.filter(c => f(c) && !skipped(c) && seen(c.id) && !isDue(c.id)).sort((a, b) => box(a.id) - box(b.id) || S.cards[a.id].d - S.cards[b.id].d).slice(0, n - d.length - nw.length));
  return expand([...shuffle(d), ...nw]);
}
function todaySet() { // new material first-class: a short warm-up of the most overdue reviews, then a full batch of new items
  const nw = [...newOf(c => c.cat === 'hira', 4), ...newOf(c => c.cat === 'kata', 4), ...newOf(c => c.cat === 'vocab', 8), ...newOf(c => c.cat === 'kanji', 3), ...newOf(c => c.cat === 'grammar', 3), ...newOf(c => c.cat === 'trans', 2), ...newOf(c => c.cat === 'hand', 2)];
  const due = dueOf(() => true, Math.max(REVIEW_CAP, 30 - nw.length)); // reviews only fill the session once new items run out
  const cards = [...expand(shuffle(due)), ...expand(nw)];
  if (Object.keys(S.cards).length >= 40) cards.push(genCard('tocz')(), genCard('tojp')(), numCard());
  return cards;
}
function catStats(f) {
  const cs = ALL.filter(f); let m = 0, l = 0, d = 0;
  cs.forEach(c => { if (skipped(c)) return m++; const b = box(c.id); if (b >= 3) m++; else if (b >= 1) l++; if (isDue(c.id)) d++; });
  return { total: cs.length, m, l, d };
}
const barHTML = st => `<div class="bar"><i class="m" style="width:${100 * st.m / st.total}%"></i><i class="l" style="width:${100 * st.l / st.total}%"></i></div>`;

/* ───────────── stroke tracer ───────────── */
const NS = 'http://www.w3.org/2000/svg';
const GRID = '<line class="gl" x1="54.5" y1="2" x2="54.5" y2="107"/><line class="gl" x1="2" y1="54.5" x2="107" y2="54.5"/>';
function samplePath(svg, d, n = 20) {
  const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.style.visibility = 'hidden'; svg.appendChild(p);
  const L = p.getTotalLength(), pts = []; for (let i = 0; i < n; i++) { const q = p.getPointAtLength(L * i / (n - 1)); pts.push([q.x, q.y]); }
  p.remove(); return { pts, L };
}
function resample(pts, n = 20) {
  const ds = [0]; for (let i = 1; i < pts.length; i++) ds.push(ds[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = ds[ds.length - 1], out = []; let j = 1;
  for (let i = 0; i < n; i++) { const t = L * i / (n - 1); while (j < pts.length - 1 && ds[j] < t) j++; const a = pts[j - 1], b = pts[j] || a, seg = (ds[j] - ds[j - 1]) || 1, r = Math.min(1, Math.max(0, (t - ds[j - 1]) / seg)); out.push([a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]); }
  return { pts: out, L };
}
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function strokeFit(u, e, tol) { // 'ok' | 'rev' | false
  const n = e.pts.length, s = dist(u.pts[0], e.pts[0]), en = dist(u.pts[n - 1], e.pts[n - 1]);
  let avg = 0; for (let i = 0; i < n; i++) avg += dist(u.pts[i], e.pts[i]); avg /= n;
  const lenOK = e.L < 14 ? u.L < 45 : (u.L > e.L * .35 && u.L < e.L * 2.6);
  if (s < tol && en < tol && avg < tol * .75 && lenOK) return 'ok';
  if (e.L > 14 && dist(u.pts[0], e.pts[n - 1]) < tol && dist(u.pts[n - 1], e.pts[0]) < tol && lenOK) return 'rev';
  return false;
}
function Tracer(host, chars, opt = {}) {
  chars = [...chars]; let ci = 0, si = 0, mistakes = 0, hints = 0, miss = 0, busy = false, exp = [], finished = false;
  host.innerHTML = `<div class="tr-wrap"><div class="tr-done"></div><svg class="tr" viewBox="0 0 109 109">${GRID}<g class="g-guide"></g><g class="g-done"></g><g class="g-hint"></g><path class="u"/></svg>
    <div class="tr-msg"></div><div class="row" style="justify-content:center"><button class="btn sm" data-a="hint">Hint</button><button class="btn sm" data-a="demo">Show stroke order</button><button class="btn sm" data-a="redo">Restart</button></div></div>`;
  const svg = $('svg.tr', host), gG = $('.g-guide', host), gD = $('.g-done', host), gH = $('.g-hint', host), uP = $('path.u', host), msg = $('.tr-msg', host), doneBox = $('.tr-done', host);
  const mk = (g, d) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); g.appendChild(p); return p; };
  const say = (t, c = '') => { msg.textContent = t; msg.className = 'tr-msg ' + c; };
  const strokes = () => window.STROKES[chars[ci]] || [];
  function setup() {
    gG.innerHTML = gD.innerHTML = gH.innerHTML = ''; si = 0; miss = 0;
    exp = strokes().map(d => samplePath(svg, d));
    if (opt.guide) strokes().forEach(d => mk(gG, d));
    say(chars.length > 1 ? `Character ${ci + 1} of ${chars.length} · stroke 1 of ${exp.length}` : `Stroke 1 of ${exp.length}`);
  }
  function animate(p, ms = 420) { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset ${ms}ms ease`; p.style.strokeDashoffset = 0; return new Promise(r => setTimeout(r, ms + 60)); }
  async function demo(from = 0, only = false) {
    if (busy) return; busy = true; gH.innerHTML = '';
    for (let i = from; i < strokes().length; i++) { await animate(mk(gH, strokes()[i])); if (only) break; }
    await new Promise(r => setTimeout(r, only ? 500 : 700)); gH.innerHTML = ''; busy = false;
  }
  function accept() {
    mk(gD, strokes()[si]); si++; miss = 0;
    if (si < exp.length) return say(`Stroke ${si + 1} of ${exp.length}`, 'good');
    const th = document.createElementNS(NS, 'svg'); th.setAttribute('viewBox', '0 0 109 109'); strokes().forEach(d => mk(th, d)); doneBox.appendChild(th);
    ci++;
    if (ci < chars.length) return setTimeout(setup, 350);
    finished = true; say('Done ✓', 'good'); gG.innerHTML = '';
    opt.onDone && opt.onDone({ mistakes, hints, strokes: chars.reduce((n, c) => n + (window.STROKES[c] || []).length, 0) });
  }
  let pts = null;
  const toV = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 109 / r.width, (e.clientY - r.top) * 109 / r.height]; };
  svg.addEventListener('pointerdown', e => { if (busy || finished) return; e.preventDefault(); svg.setPointerCapture(e.pointerId); pts = [toV(e)]; });
  svg.addEventListener('pointermove', e => { if (!pts) return; pts.push(toV(e)); uP.setAttribute('d', 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L')); });
  const up = () => {
    if (!pts) return; const raw = pts; pts = null; uP.setAttribute('d', '');
    if (raw.length < 2) raw.push([raw[0][0] + .5, raw[0][1] + .5]);
    const u = resample(raw), tol = opt.guide ? 24 : 31, r = strokeFit(u, exp[si], tol);
    if (r === 'ok') return accept();
    mistakes++; miss++; svg.classList.remove('shake'); void svg.offsetWidth; svg.classList.add('shake');
    if (r === 'rev') say('Right place, wrong direction – start from the other end.', 'bad');
    else if (exp.slice(si + 1).some(e => strokeFit(u, e, tol) === 'ok')) say('That stroke comes later – check the stroke order.', 'bad');
    else say('Not quite – try that stroke again.', 'bad');
    if (miss >= 3) { hints++; demo(si, true); }
  };
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  host.addEventListener('click', e => {
    const a = e.target.dataset && e.target.dataset.a; if (!a || finished && a !== 'redo') return;
    if (a === 'hint') { hints++; demo(si, true); }
    if (a === 'demo') { hints += opt.guide ? 0 : 2; demo(0); }
    if (a === 'redo') { ci = 0; mistakes = hints = 0; finished = false; doneBox.innerHTML = ''; setup(); opt.onRedo && opt.onRedo(); }
  });
  setup();
  if (opt.autoDemo) demo(0);
  return { demo };
}
function FreeDraw(host) {
  host.innerHTML = `<div class="free"><svg class="tr" viewBox="0 0 218 109"><line class="gl" x1="109" y1="2" x2="109" y2="107"/><g class="g-done"></g></svg><button class="btn sm">Clear</button></div>`;
  const svg = $('svg', host), g = $('g', host); let cur = null, pts;
  const toV = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 218 / r.width, (e.clientY - r.top) * 109 / r.height]; };
  svg.addEventListener('pointerdown', e => { e.preventDefault(); svg.setPointerCapture(e.pointerId); pts = [toV(e)]; cur = document.createElementNS(NS, 'path'); g.appendChild(cur); });
  svg.addEventListener('pointermove', e => { if (!cur) return; pts.push(toV(e)); cur.setAttribute('d', 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L')); });
  svg.addEventListener('pointerup', () => cur = null);
  $('button', host).onclick = () => g.innerHTML = '';
}

/* ───────────── session runner ───────────── */
let keyHandler = null;
document.addEventListener('keydown', e => keyHandler && keyHandler(e));
function runSession(cards, title, back = 'home', again = 'today', opt = {}) {
  if (!cards.length) { app.innerHTML = `<div class="card center"><h2>Nothing to practise here right now 🎉</h2><p class="sub">Everything in this section is learned and not yet due for review.</p><button class="btn pri" data-go="${back}">Back</button></div>`; return; }
  const queue = [...cards]; let i = 0, right = 0, answered = 0; const missed = [];
  setNav(''); document.body.classList.add('focus');
  let moved = false;
  const next = () => { if (moved) return; moved = true; i++; i < queue.length ? show() : end(); };
  function end() {
    keyHandler = null;
    app.innerHTML = `<div class="sess"><div class="card center"><div class="tag pill">${esc(title)}</div><h1>${answered ? Math.round(100 * right / answered) : 100}%</h1>
      <p class="sub">${right} of ${answered} correct on the first try · streak ${streak()} day${streak() === 1 ? '' : 's'}</p>
      ${missed.length ? `<p style="text-align:left"><b>Look at these again:</b></p><table>${[...new Set(missed)].map(m => `<tr><td class="jp">${m}</td></tr>`).join('')}</table>` : '<p>Flawless. お疲れさま!</p>'}
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" id="again">Keep going</button><button class="btn" data-go="home">Home</button></div></div></div>`;
    $('#again').onclick = () => go(again);
  }
  function show() {
    const c = queue[i]; let locked = false; moved = false;
    app.innerHTML = `<div class="sess"><div class="sess-top"><button class="btn sm" data-go="${back}">✕ Quit</button><div class="bar"><i class="m" style="width:${100 * i / queue.length}%"></i></div><span class="pill">${i + 1} / ${queue.length}</span></div>
      <div class="card q"><div class="tag">${c.tag || ''} ${c.retry ? '<span class="pill red">again</span>' : ''}</div><div id="qq">${c.q || c.html || ''}</div><div id="body"></div><div id="fb"></div></div>
      ${c.kind !== 'learn' && !c.noGrade && !opt.place ? '<div class="center" style="margin-top:14px"><button class="btn sm" id="know" style="opacity:.75">I know this already ✓</button></div>' : ''}</div>`;
    const body = $('#body'), fb = $('#fb');
    if ($('#know')) $('#know').onclick = () => { // counts as a correct answer without having to type or draw it
      if (locked) return; locked = true;
      if (!c.retry) { answered++; right++; if (c.id) grade(c.id, true); }
      next();
    };
    function finish(ok, o = {}) {
      if (locked) return; locked = true; if ($('#know')) $('#know').remove();
      if (!c.noGrade) {
        if (!c.retry) { answered++; if (ok) right++; if (c.id) grade(c.id, ok, opt.place); }
        if (!ok) { missed.push(o.missed || (c.show ? `${c.show}` : c.answer || c.chars || '')); if (!opt.place) queue.splice(Math.min(queue.length, i + 4), 0, { ...c, retry: true, options: c.options && shuffle(c.options) }); }
      }
      fb.innerHTML = `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ok ? (o.okText || 'Correct!') : (o.badText || 'Not quite')}</b>${o.ans ? `<span class="ans">${o.ans}</span>` : ''}${c.say ? sayBtn(c.say) : ''}<span class="sp"></span>
        ${!ok && o.override ? '<button class="btn sm" id="ovr">I was right</button>' : ''}<button class="btn pri" id="nx">Continue${ENTER}</button>${o.ex ? `<div class="ex">${o.ex}</div>` : ''}</div>`;
      $('#nx').onclick = next; $('#nx').focus();
      if ($('#ovr')) $('#ovr').onclick = () => { if (!c.retry && !c.noGrade) { right++; if (c.id) grade(c.id, true, opt.place); } const k = queue.findIndex((x, j) => j > i && x.retry && x.id === c.id && x.q === c.q); if (k > 0) queue.splice(k, 1); missed.pop(); next(); };
      keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); next(); } };
    }
    keyHandler = null;
    if (c.kind === 'learn') {
      body.innerHTML = `<div id="tr"></div><div class="row" style="justify-content:center;margin-top:16px">${c.say ? sayBtn(c.say) : ''}<button class="btn pri" id="nx">Got it →</button></div>`;
      if (c.chars) Tracer($('#tr'), c.chars, { guide: true, autoDemo: true });
      $('#nx').onclick = next; keyHandler = e => { if (e.key === 'Enter') { e.preventDefault(); next(); } };
      if (c.say && !c.chars) speak(c.say);
    } else if (c.kind === 'mc') {
      body.innerHTML = `<div class="opts">${c.options.map((o, k) => `<button class="opt ${c.jp ? 'jp' : ''}" data-k="${k}"><kbd>${k + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
      const choose = k => { if (locked || !c.options[k]) return; const ok = c.options[k] === c.answer; $$('.opt', body).forEach((b, j) => { if (c.options[j] === c.answer) b.classList.add('good'); else if (j === k) b.classList.add('bad'); });
        finish(ok, { ex: [c.full ? `<span class="jp" style="font-size:19px">${c.full}</span>` : '', c.explain || ''].filter(Boolean).join(' · '), missed: `${$('#qq .jpbig,#qq .jpmid,#qq .txt').textContent} → ${c.answer}` }); };
      $$('.opt', body).forEach(b => b.onclick = () => choose(+b.dataset.k));
      keyHandler = e => { if (!locked && /^[1-4]$/.test(e.key)) choose(+e.key - 1); };
    } else if (c.kind === 'kana') {
      body.innerHTML = `<div class="inrow">${imeHTML('こたえ')}<button class="btn pri" id="chk">Check</button></div><div class="imehint">${COARSE ? `<details><summary>Typing help</summary>${IME_HINT}</details>` : IME_HINT}</div>`;
      bindIME(body); const w = $('.ime', body), inp = $('input', w); inp.focus();
      const check = () => {
        if (locked) return; const val = imeVal(w); if (!cleanJP(val)) return; inp.value = val; inp.disabled = true;
        const u = cleanJP(val), acc = c.accept.map(cleanJP), ok = acc.includes(u);
        let ex = c.explain || '';
        if (!ok) { ex = `Your answer: <span class="jp">${esc(val)}</span>` + (ex ? ' · ' + ex : ''); if (acc.some(a => toHira(a) === toHira(u))) ex += '<br><b>Right sounds, wrong script.</b> Loanwords and foreign names → katakana; everything else → hiragana.';
          else if (acc.some(a => a.replace(/[はわ]/g, 'x').replace(/[をお]/g, 'y').replace(/[へえ]/g, 'z') === u.replace(/[はわ]/g, 'x').replace(/[をお]/g, 'y').replace(/[へえ]/g, 'z'))) ex += '<br><b>Particle spelling:</b> the particles are written は (wa), を (o), へ (e).'; }
        finish(ok, { ans: c.show, ex, override: c.sentence, missed: c.show });
      };
      $('#chk').onclick = check; inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } });
    } else if (c.kind === 'latin' || c.kind === 'digits') {
      body.innerHTML = `<div class="inrow"><input class="plain" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done" ${c.kind === 'digits' ? 'inputmode="numeric"' : ''} placeholder="${c.kind === 'digits' ? '12000' : 'rómadži / romaji'}"><button class="btn pri" id="chk">Check</button></div>${c.kind === 'latin' ? '<div class="imehint">Both styles are accepted: <b>shūmatsu / shuumatsu</b> (Hepburn) or <b>šúmacu</b> (česká transkripce).</div>' : ''}`;
      const inp = $('input', body); inp.focus();
      const check = () => { if (locked || !inp.value.trim()) return; inp.disabled = true;
        const ok = c.kind === 'digits' ? +inp.value.replace(/\D/g, '') === c.expect : romajiMatches(inp.value, c.expectKana);
        finish(ok, { ans: c.kind === 'digits' ? fmt(c.expect) : c.show, missed: `${$('#qq').textContent} → ${c.kind === 'digits' ? c.expect : c.show}` }); };
      $('#chk').onclick = check; inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } });
    } else if (c.kind === 'draw') {
      body.innerHTML = '<div id="tr"></div>';
      Tracer($('#tr'), c.chars, { guide: c.guide, onDone: r => { const ok = r.hints === 0 && r.mistakes <= Math.ceil(r.strokes * .34); finish(ok, { okText: r.mistakes ? 'Good – small slips only' : 'Perfect strokes!', badText: 'You needed help – it will come back', ans: c.chars, missed: c.chars }); } });
    } else if (c.kind === 'self') {
      body.innerHTML = `<div class="inrow"><textarea class="plain" placeholder="Napište překlad… (optional – or just say it in your head)"></textarea></div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" id="rev">Show answer${ENTER}</button></div>`;
      if (!COARSE) $('textarea', body).focus();
      const rev = () => { $('#rev').parentNode.innerHTML = `<div style="width:100%"><div class="tip" style="text-align:left"><b>${esc(c.model)}</b></div><div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="no">✗ I got it wrong</button><button class="btn pri" id="yes">✓ I got it right</button></div></div>`;
        $('#yes').onclick = () => finish(true, { okText: 'Nice' }); $('#no').onclick = () => finish(false, { ans: '', ex: esc(c.model), missed: `${$('#qq').textContent} → ${c.model}` }); keyHandler = null; };
      $('#rev').onclick = rev; keyHandler = e => { if (e.key === 'Enter' && !e.shiftKey && $('#rev')) { e.preventDefault(); rev(); } };
    }
  }
  show();
}

/* ───────────── quick kana stream (type the reading / draw from romaji) ───────────── */
const kanaLabel = ch => ({ ぢ: 'ji <small>(d-row · di)</small>', づ: 'zu <small>(d-row · du)</small>', を: 'wo <small>(particle “o”)</small>' }[toHira(ch)] || bothRomaji(ch));
const kanaShort = ch => ({ ぢ: 'di', づ: 'du', を: 'wo' }[toHira(ch)] || hepburn(ch));
function kanaForms(ch) { const h = toHira(ch); return [...new Set([hepburn(ch), czRomaji(ch), ...Object.keys(R2K).filter(k => R2K[k] === h)])]; }
function runStream(mode, cat, o = {}) {
  const rows = cat === 'hira' ? HIRA : KATA, name = cat === 'hira' ? 'hiragana' : 'katakana', kind = mode === 'read' ? 'read' : 'write';
  const chars = shuffle(rows.join('').replace(/\s/g, '').split('')), back = o.place ? 'place' : 'kana', W = 76;
  const title = mode === 'read' ? `Type the reading of each ${name}` : `Draw the ${name} for each reading`;
  let i = 0, right = 0, failed = false; const missed = [], isRetry = chars.map(() => false), total = chars.length;
  const face = ch => `<b>${mode === 'read' ? ch : kanaShort(ch)}</b><small></small>`;
  keyHandler = null; setNav(''); document.body.classList.add('focus');
  app.innerHTML = `<div class="sess"><div class="sess-top"><button class="btn sm" data-go="${back}">✕ Quit</button><div class="bar"><i class="m" id="sb"></i></div><span class="pill" id="sn"></span></div>
    <div class="card q"><div class="tag">${o.place ? 'Placement · ' : ''}${title}</div><div class="strip-wrap"><div class="strip ${mode === 'draw' ? 'rom' : ''}">${chars.map(ch => `<span class="si">${face(ch)}</span>`).join('')}</div></div><div id="body"></div></div></div>`;
  const strip = $('.strip'), items = $$('.si', strip), body = $('#body');
  const paint = () => { items.forEach((el, k) => el.classList.toggle('cur', k === i)); strip.style.transform = `translateX(calc(50% - ${(i + .5) * W}px))`; $('#sb').style.width = 100 * i / chars.length + '%'; $('#sn').textContent = `${Math.min(i + 1, chars.length)} / ${chars.length}`; };
  function record(ok) {
    const ch = chars[i];
    if (!isRetry[i]) { grade(`k:${ch}:${kind}`, ok, o.place); if (ok) right++; else missed.push(ch); }
    if (!ok && !o.place) { // a missed character comes back a few places later until you get it right
      const at = Math.min(chars.length, i + 3 + rnd(3)), el = document.createElement('span'); el.className = 'si'; el.innerHTML = face(ch);
      strip.insertBefore(el, items[at] || null); items.splice(at, 0, el); chars.splice(at, 0, ch); isRetry.splice(at, 0, true);
    }
    items[i].classList.add(ok ? 'ok' : 'bad'); $('small', items[i]).textContent = mode === 'read' ? kanaShort(ch) : ch;
    i++; failed = false;
    if (i >= chars.length) return end();
    paint(); step();
  }
  function end() {
    document.body.classList.remove('focus'); setNav('');
    app.innerHTML = `<div class="sess"><div class="card center"><div class="tag pill">${title}</div><h1>${Math.round(100 * right / total)}%</h1><p class="sub">${right} of ${total} right on the first try</p>
      ${missed.length ? `<p><b>These need work:</b></p><p class="jp" style="font-size:26px;letter-spacing:.2em">${missed.join('')}</p>` : '<p>Every single one. すごい!</p>'}
      ${o.place ? `<p class="sub">${right} known characters are parked for a while; the ${missed.length} missed ones go into your drills.</p>` : ''}
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" id="again">Again</button><button class="btn" data-go="${back}">Back</button></div></div></div>`;
    $('#again').onclick = () => runStream(mode, cat, o);
  }
  let step;
  if (mode === 'read') {
    body.innerHTML = `<div class="inrow"><input class="plain" id="sin" style="text-align:center" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="romaji"><button class="btn" id="dk">Don't know</button></div><div class="tr-msg" id="smsg">It moves on by itself when the reading is right – no Enter needed.</div>`;
    const inp = $('#sin'), msg = $('#smsg'); let base = 0;
    const reset = composing => { if (composing) base = inp.value.length; else { inp.value = ''; base = 0; } };
    const fail = e => { failed = true; msg.innerHTML = `<b class="jp">${chars[i]}</b> = <b>${kanaShort(chars[i])}</b> – type it to continue`; msg.className = 'tr-msg bad'; reset(e && e.isComposing); inp.focus(); };
    inp.addEventListener('input', e => {
      const v = inp.value.slice(base).toLowerCase().replace(/\s/g, ''); if (!v) return;
      const ch = chars[i], forms = kanaForms(ch);
      if (forms.includes(v) || (v.length > 1 && romajiMatches(v, ch))) { const ok = !failed; msg.textContent = ''; msg.className = 'tr-msg'; reset(e.isComposing); return record(ok); }
      if (!forms.some(f => f.startsWith(v))) fail(e);
    });
    $('#dk').onclick = () => fail();
    step = () => inp.focus();
  } else {
    body.innerHTML = '<div id="tr"></div>';
    step = () => { $('.tag').innerHTML = `${o.place ? 'Placement · ' : ''}Draw in ${name}: <b style="color:var(--ink);font-size:15px;text-transform:none">${kanaLabel(chars[i])}</b>`;
      Tracer($('#tr'), chars[i], { guide: false, onDone: r => { const ok = r.hints === 0 && r.mistakes <= Math.ceil(r.strokes * .34); setTimeout(() => record(ok), 650); } }); };
  }
  paint(); step();
}

/* ───────────── placement: test or skip whole skills ───────────── */
const SKILLS = [
  ['Kana', [['hira:read', 'Hiragana → romaji', 'see あ, answer “a”', 'read:hira'], ['hira:write', 'Romaji → draw hiragana', 'see “a”, draw あ', 'draw:hira'], ['kata:read', 'Katakana → romaji', 'see ア, answer “a”', 'read:kata'], ['kata:write', 'Romaji → draw katakana', 'see “a”, draw ア', 'draw:kata'],
    ['trans:rom', 'Whole words → Latin letters', 'exam part “Přepište do latinky”'], ['trans:kana', 'Latin letters → kana words', 'exam part “Přepište hiraganou/katakanou”']]],
  ['Vocabulary', window.DECKS.flatMap(d => [[`vocab:${d.id}:rec`, `${d.name} – recognise`, 'pick the meaning'], [`vocab:${d.id}:prod`, `${d.name} – write`, 'type the word in kana']]).concat([['hand', 'Handwriting whole words', 'draw words without a guide']])],
  ['Kanji', [['kanji:chars', 'Kanji characters – recognise', '一 二 三 … 人 月 日'], ['kanji:charw', 'Kanji characters – draw', ''], ['kanji:read', 'Kanji words – reading', '二人 → ふたり'], ['kanji:mean', 'Kanji words – meaning', ''], ['kanji:write', 'Kanji words – draw', 'ふたり → 二人']]],
];
function placePage() {
  setNav('');
  const row = ([g, t, d, st]) => { const cs = ALL.filter(c => c.grp === g), known = cs.filter(c => box(c.id) >= 3).length, sk = S.skip[g];
    return `<div class="prow ${sk ? 'sk' : ''}"><div><b>${t}</b><small>${d ? d + ' · ' : ''}${sk ? 'skipped – never shown in drills' : `${known} of ${cs.length} known`}</small></div>
      ${sk ? `<button class="btn sm" data-back="${g}">Bring back</button>` : `<button class="btn sm" data-test="${g}" data-st="${st || ''}">Test me</button><button class="btn sm" data-skip="${g}">I know it – skip</button>`}</div>`; };
  app.innerHTML = `<p><a href="#" data-go="home">← Home</a></p><h1>Placement check</h1><p class="sub">Tell the app what you already know, skill by skill, so your daily drills only contain what you still need.
    <b>Test me</b> runs through every item once: what you get right is parked as known (it only returns for a rare review), what you miss goes into your drills. <b>I know it – skip</b> removes the whole skill from your drills without a test; you can bring it back any time.</p>
    ${SKILLS.map(([h, rows]) => `<h2>${h}</h2><div class="card" style="padding:4px 14px">${rows.map(row).join('')}</div>`).join('')}`;
  $$('[data-skip]').forEach(b => b.onclick = () => { S.skip[b.dataset.skip] = 1; save(); placePage(); });
  $$('[data-back]').forEach(b => b.onclick = () => { delete S.skip[b.dataset.back]; save(); placePage(); });
  $$('[data-test]').forEach(b => b.onclick = () => { const g = b.dataset.test, st = b.dataset.st;
    if (st) { const [m, c] = st.split(':'); return runStream(m, c, { place: true }); }
    runSession(shuffle(ALL.filter(c => c.grp === g)).map(c => ({ ...c.make(), id: c.id })), 'Placement', 'place', 'place', { place: true }); });
}
const freeCards = (ids) => ids.map(id => ({ ...BYID[id].make(), id }));
function kanjiExam(kind) {
  const ws = shuffle(window.KANJI_WORDS).sort((a, b) => box(`kw:${a[0]}:${kind}`) - box(`kw:${b[0]}:${kind}`)).slice(0, 8);
  return shuffle(ws).flatMap(w => freeCards([`kw:${w[0]}:${kind}`, `kw:${w[0]}:mean`]));
}

/* ───────────── pages ───────────── */
const NAV = [['home', 'Home'], ['kana', 'Kana'], ['vocab', 'Vocabulary'], ['kanji', 'Kanji'], ['grammar', 'Grammar'], ['sentences', 'Sentences'], ['exam', 'Mock exam'], ['settings', 'Settings']];
const NAV_IC = { home: '家', kana: 'あ', vocab: '語', kanji: '字', grammar: '文', exam: '試' };
function setNav(cur) { $('#nav').innerHTML = NAV.map(([k, t]) => `<button data-go="${k}" class="${k === cur ? 'on' : ''} ${NAV_IC[k] ? 'mp' : ''}"><span class="ic">${NAV_IC[k] || ''}</span>${t}</button>`).join(''); }
const catF = cat => c => c.cat === cat;
function genAcc(prefix) { const a = Object.keys(S.gen).filter(k => k.startsWith(prefix)).flatMap(k => S.gen[k]); return a.length ? Math.round(100 * a.reduce((x, y) => x + y, 0) / a.length) : null; }

const PAGES = {
  home() {
    const all = catStats(() => true), d = S.days[today()] || { n: 0, ok: 0 };
    const sent = genAcc('gen:to'), ready = Math.round(100 * (all.m + all.l * .4) / all.total);
    const best = S.exams.length ? Math.max(...S.exams.map(e => Math.round(100 * e.score / e.max))) : null;
    const nextNew = ALL.filter(eligibleNew).length;
    app.innerHTML = `<h1>こんにちは!</h1><p class="sub">Genki I · Greetings + Lessons 1–3 · tuned to the 2023 exam format</p>
    <div class="hero"><div class="card"><div class="row"><div><div class="big">${ready}%</div><div class="sub" style="margin:4px 0 0">exam readiness</div></div><span class="sp"></span><button class="btn pri" data-go="today">${all.d ? `Start today's session · ${all.d} due` : "Start today's session"}</button></div>
      <div style="margin-top:14px">${barHTML(all)}</div>
      <div class="stats"><div><b>${all.m}</b><span>mastered</span></div><div><b>${all.l}</b><span>learning</span></div><div><b>${all.total - all.m - all.l}</b><span>not started</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${d.n}</b><span>answers today</span></div></div></div>
      <div class="card"><b>How to ace it</b><ol style="margin:.5em 0 0;padding-left:1.2em;color:var(--mute);font-size:14.5px"><li>Do <b>today's session</b> daily – it mixes reviews with new items.</li><li>Read the <b>Grammar</b> notes once, then drill <b>Sentences</b>.</li><li>Already know some of it? Use the <a href="#" data-go="place">placement check</a> to skip it.</li><li>When readiness passes ~70%, sit a <b>Mock exam</b>${best !== null ? ` (best so far: ${best}%)` : ''}.</li></ol>
      <p class="sub" style="margin:.8em 0 0;font-size:13px">Sentence translation accuracy: ${sent === null ? '—' : sent + '%'} · ${nextNew} new items unlocked</p></div></div>
    <h2>Sections</h2><div class="grid">${CATS.map(([k, t, jp]) => { const st = catStats(catF(k)); return `<button class="tile" data-go="${{ hira: 'kana', kata: 'kana', hand: 'hand:start', trans: 'trans:start' }[k] || k}"><span class="t">${t}</span><span class="jp">${jp}</span>${barHTML(st)}<span class="n"><span>${st.m}/${st.total} mastered</span>${st.d ? `<span class="due">${st.d} due</span>` : ''}</span></button>`; }).join('')}
      <button class="tile" data-go="sentences"><span class="t">Sentence translation</span><span class="jp">ほんやく</span><span class="n">endless exam-style sentences${sent !== null ? ` · ${sent}% recent` : ''}</span></button>
      <button class="tile" data-go="numbers:start"><span class="t">Numbers, prices, time, age</span><span class="jp">すうじ・じかん</span><span class="n">${genAcc('gen:num') === null ? 'endless generated drill' : genAcc('gen:num') + '% recent'}</span></button>
      <button class="tile" data-go="exam"><span class="t">Mock exam</span><span class="jp">しけん</span><span class="n">${S.exams.length ? `${S.exams.length} taken · best ${best}%` : 'the real 2023 papers + new ones'}</span></button></div>`;
  },
  today() { runSession(todaySet(), "Today's session"); },
  kana() {
    const chart = (rows, cat) => `<div class="kgrid">${rows.map(r => [...r].map(ch => ch === ' ' ? '<span class="kc x"></span>' : `<button class="kc b${Math.min(box(`k:${ch}:read`), box(`k:${ch}:write`) || (seen(`k:${ch}:read`) ? 1 : 0))}" data-ch="${ch}">${ch}<small>${hepburn(ch)}</small></button>`).join('') + (r.length < 5 ? '<span class="kc x"></span>'.repeat(5 - r.length) : '')).join('')}</div>
      <div class="row" style="margin-top:12px"><button class="btn pri" data-go="quick:read:${cat}">Quick quiz: read</button><button class="btn pri" data-go="quick:draw:${cat}">Quick quiz: draw</button><button class="btn" data-go="${cat}:start">Guided lessons</button></div>`;
    app.innerHTML = `<h1>Kana</h1><p class="sub">Each character has two cards: <b>read it</b> and <b>write it from memory</b> with checked stroke order. Tap a character to see how it is drawn. Yellow = learning, green = mastered. <b>Quick quiz</b> runs through the whole chart in random order: type each reading, or see the reading and draw the character. Already know some of this? <a href="#" data-go="place">Placement check →</a></p>
      <div class="cols"><div><h2>ひらがな Hiragana</h2>${chart(HIRA, 'hira')}</div><div><h2>カタカナ Katakana</h2>${chart(KATA, 'kata')}</div></div>
      <h2>Small kana & long vowels</h2><div class="kgrid wide" style="max-width:520px">${[...'ゃゅょっャュョッァィェォー'].map(ch => `<button class="kc" data-ch="${ch}">${ch}</button>`).join('')}</div>`;
    $$('[data-ch]').forEach(b => b.onclick = () => charModal(b.dataset.ch));
    $$('[data-known]').forEach(b => b.onclick = () => { if (!confirm('Mark every character in this chart as known? They will only come back for occasional review.')) return; ALL.filter(catF(b.dataset.known)).forEach(c => { S.cards[c.id] = { b: 4, ok: 1, bad: 0, d: S.n + Math.round(INT[4] * (0.5 + Math.random())) }; }); save(); go('kana'); });
  },
  vocab(deckId) {
    if (deckId) {
      const deck = window.DECKS.find(d => d.id === deckId);
      app.innerHTML = `<p><a href="#" data-go="vocab">← All decks</a></p><h1>${deck.name}</h1><p class="sub jp">${deck.sub}</p><div class="row"><button class="btn pri" data-go="vocab:${deck.id}:start">Learn / review this deck</button></div>
        <div class="card" style="margin-top:14px;padding:6px 12px"><table><tr><th></th><th>Japanese</th><th class="hm">Kanji</th><th class="hm">Reading</th><th>Meaning</th><th></th></tr>${deck.rows.map(r => { const b = `v:${deck.id}:${r[0]}`; return `<tr><td><span class="dot b${box(b + ':rec')}" title="recognise"></span><span class="dot b${box(b + ':prod')}" title="write"></span></td><td class="jp">${esc(r[0])}</td><td class="jp hm" style="font-size:15px;color:var(--mute)">${esc(r[1])}</td><td class="hm">${hepburn(vocabAnswers(r[0])[0])}</td><td>${mean(r[2], r[3])}</td><td>${sayBtn(vocabAnswers(r[0])[0])}</td></tr>`; }).join('')}</table></div>`;
      return;
    }
    const st = catStats(catF('vocab'));
    app.innerHTML = `<h1>Vocabulary</h1><p class="sub">Every word from the PDF, plus the extra words the 2023 exam used. First you recognise a word, then you write it in kana yourself.</p>
      <div class="row"><button class="btn pri" data-go="vocab:start">Practise all vocabulary${st.d ? ` · ${st.d} due` : ''}</button><button class="btn" data-go="hand:start">Handwriting practice</button></div>
      <h2>Decks</h2><div class="grid">${window.DECKS.map(d => { const s = catStats(c => c.cat === 'vocab' && c.deck === d.id); return `<button class="tile" data-go="vocab:${d.id}"><span class="t">${d.name}</span><span class="jp">${d.sub}</span>${barHTML(s)}<span class="n"><span>${d.rows.length} words · ${Math.round(100 * s.m / s.total)}%</span>${s.d ? `<span class="due">${s.d} due</span>` : ''}</span></button>`; }).join('')}</div>`;
  },
  kanji() {
    app.innerHTML = `<h1>Kanji</h1><p class="sub">The exam's kanji section uses numbers with 人 (people), 月 (months) and 日 (days of the month) – including the irregular readings like ふたり, ついたち, よっか.</p>
      <div class="row"><button class="btn pri" data-go="kanji:start">Learn / review kanji</button><button class="btn" data-go="kx:read">Exam task: kanji → reading + meaning</button><button class="btn" data-go="kx:write">Exam task: reading → write kanji</button></div>
      <h2>Characters</h2><div class="kgrid wide" style="max-width:560px">${window.KANJI.map(k => `<button class="kc b${box(`kj:${k[0]}:write`) || box(`kj:${k[0]}:mean`)}" data-ch="${k[0]}">${k[0]}</button>`).join('')}</div>
      <h2>Words & irregular readings</h2><div class="card" style="padding:6px 12px"><table><tr><th></th><th>Kanji</th><th>Reading</th><th>Meaning</th></tr>${window.KANJI_WORDS.map(w => `<tr><td><span class="dot b${box(`kw:${w[0]}:read`)}"></span><span class="dot b${box(`kw:${w[0]}:write`)}"></span></td><td class="jp">${w[0]}</td><td class="jp">${w[1].replace('|', ' ／ ')}</td><td>${mean(w[2], w[3])}</td></tr>`).join('')}</table></div>`;
    $$('[data-ch]').forEach(b => b.onclick = () => charModal(b.dataset.ch));
  },
  grammar() {
    const st = catStats(catF('grammar'));
    app.innerHTML = `<h1>Grammar</h1><p class="sub">Everything the exam sentences are built from. Read a note, then drill it.</p>
      <div class="row"><button class="btn pri" data-go="grammar:start">Drill all grammar${st.d ? ` · ${st.d} due` : ''}</button><button class="btn" data-go="sentences">Translate sentences</button></div><div style="display:grid;gap:10px;margin-top:16px">
      ${window.GRAMMAR.map(g => { const s = catStats(c => c.cat === 'grammar' && c.g === g.id); return `<details class="card gram"><summary><span class="pill">L${g.lesson}</span><span class="jp">${g.title}</span><span class="sp"></span>${s.total ? `<span class="pill">${s.m}/${s.total}</span>` : ''}</summary><div class="in">${g.body}${s.total ? `<p><button class="btn sm" data-go="grammar:${g.id}:start">Drill this topic</button></p>` : ''}</div></details>`; }).join('')}</div>`;
  },
  sentences() {
    app.innerHTML = `<h1>Sentence translation</h1><p class="sub">Freshly generated sentences in the exact patterns of the exam: time, prices, daily routines, あまり／ぜんぜん, family chains, majors, invitations, “isn't …, right?”.</p>
      <div class="grid"><button class="tile" data-go="sent:tojp"><span class="t">Čeština → 日本語</span><span class="n">type the answer in kana · checked automatically</span></button>
      <button class="tile" data-go="sent:tocz"><span class="t">日本語 → čeština</span><span class="n">translate, reveal, mark yourself</span></button>
      <button class="tile" data-go="sent:mix"><span class="t">Mixed</span><span class="n">both directions</span></button>
      <button class="tile" data-go="numbers:start"><span class="t">Numbers, prices, time, age</span><span class="n">さんまんろくせんえん, しちじはん, はたち…</span></button></div>
      <h2>Recent accuracy by pattern</h2><div class="card" style="padding:6px 12px"><table>${GEN_KEYS.concat(['routine-neg', 'whose-neg']).map(k => { const a = [...(S.gen['gen:tojp:' + k] || []), ...(S.gen['gen:tocz:' + k] || [])]; return `<tr><td>${{ time: 'Time (なんじ)', routine: 'Daily routine (を・で)', 'routine-neg': 'あまり／ぜんぜん + negative', price: 'Prices (いくら)', go: 'Going places (に いきます)', whose: 'Whose? (の)', 'whose-neg': '… じゃないです ね', family: 'Family chain (の … の)', major: 'Major / studying', invite: 'Invitations (〜ませんか)', age: 'Age (なんさい)' }[k]}</td><td>${a.length ? Math.round(100 * a.reduce((x, y) => x + y, 0) / a.length) + '% of last ' + a.length : '—'}</td></tr>`; }).join('')}</table></div>`;
  },
  exam() {
    app.innerHTML = `<h1>Mock exam</h1><p class="sub">Same sections and point weights as the 2023 paper. Typed answers are checked automatically; Czech translations, meanings and hand-drawn kanji you mark yourself against the model answer.</p>
      <div class="grid"><button class="tile" data-ex="new"><span class="t">New generated exam</span><span class="n">different every time · 100 points</span></button>
      ${window.EXAM2023.map((e, i) => `<button class="tile" data-ex="${i}"><span class="t">${e.title}</span><span class="n">the real paper – save it for last</span></button>`).join('')}</div>
      <h2>History</h2>${S.exams.length ? `<div class="card" style="padding:6px 12px"><table>${S.exams.slice().reverse().map(e => `<tr><td>${e.date}</td><td>${esc(e.title)}</td><td><b>${e.score} / ${e.max}</b> (${Math.round(100 * e.score / e.max)}%)</td></tr>`).join('')}</table></div>` : '<p class="sub">No exams taken yet.</p>'}`;
    $$('[data-ex]').forEach(b => b.onclick = () => examPage(b.dataset.ex === 'new' ? buildExam() : window.EXAM2023[+b.dataset.ex]));
  },
  settings() {
    app.innerHTML = `<h1>Settings</h1><div class="card" style="margin-bottom:12px"><div class="row"><div><b>Placement check</b><div class="sub" style="margin:0">Test or skip skills you already know.</div></div><span class="sp"></span><button class="btn" data-go="place">Open</button></div></div><div class="card"><b>Meanings shown in</b><div class="row" style="margin-top:8px">${[['both', 'Czech + English'], ['cz', 'Czech only'], ['en', 'English only']].map(([k, t]) => `<button class="btn ${S.set.lang === k ? 'pri' : ''}" data-lang="${k}">${t}</button>`).join('')}</div></div>
      <div class="card" style="margin-top:12px"><b>Progress</b><p class="sub" style="margin:.3em 0 .8em">Progress is saved automatically in this browser. Export a backup if you want to move it to another browser or device.</p>
      <div class="row"><button class="btn" id="exp">Export backup</button><label class="btn">Import backup<input type="file" id="imp" accept=".json" hidden></label><span class="sp"></span><button class="btn" id="reset" style="color:var(--red)">Reset all progress</button></div></div>
      <p class="sub" style="margin-top:18px;font-size:13px">Stroke-order data: KanjiVG © Ulrich Apel, CC BY-SA 3.0. Vocabulary: Genki I (2nd ed.), Greetings and Lessons 1–3.</p>`;
    $$('[data-lang]').forEach(b => b.onclick = () => { S.set.lang = b.dataset.lang; save(); go('settings'); });
    $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `genki-drill-progress-${today()}.json`; a.click(); };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!d.cards) throw 0; localStorage.setItem(KEY, t); S = load(); go('home'); } catch (x) { alert('That file is not a Genki Drill backup.'); } }); };
    $('#reset').onclick = () => { if (confirm('Delete all saved progress? This cannot be undone.')) { localStorage.removeItem(KEY); S = load(); go('home'); } };
  },
};
function charModal(ch) {
  const m = document.createElement('div'); m.className = 'modal';
  const k = window.KANJI.find(x => x[0] === ch);
  m.innerHTML = `<div class="card"><div class="row"><b class="jp" style="font-size:22px">${ch}</b><span>${k ? `${k[1]} · ${esc(k[2])}` : hepburn(ch) || 'small kana / long-vowel mark'}</span><span class="sp"></span><button class="btn sm" id="cl">Close</button></div><div id="tr"></div></div>`;
  document.body.appendChild(m); Tracer($('#tr', m), ch, { guide: true, autoDemo: true });
  const close = () => m.remove(); $('#cl', m).onclick = close; m.onclick = e => { if (e.target === m) close(); };
}

/* ───────────── mock exam ───────────── */
function buildExam() {
  const kata = window.TRANSCRIBE.filter(isKata), hira = window.TRANSCRIBE.filter(k => !isKata(k));
  const p1 = randPrice(), kw = shuffle(window.KANJI_WORDS), n = 11 + rnd(88);
  const tocz = [G.time(), G.routine(false), G.price(), G.routine(true), pick([G.family, G.major])()];
  const tojp = [G.age(), G.whose(), G.major(), G.invite(), pick([G.go, () => G.routine(true)])()];
  return { title: 'Generated mock exam', parts: [
    { kind: 'tocz', title: 'Přeložte', pts: 5, items: tocz.map(s => [s.jp, s.cz]) },
    { kind: 'tojp', title: 'Přeložte do japonštiny (pište příslušným japonským písmem, čísla hiraganou)', pts: 5, items: tojp.map(s => [s.cz, s.accept, s.jp]) },
    { kind: 'toromaji', title: 'Přepište do latinky', pts: 2, items: shuffle([...sample(hira, 3), numKana(p1) + 'えん', minKana(pick([10, 20, 40, 50, 90]))[0], ...sample(kata, 4)]) },
    { kind: 'tokana', title: 'Přepište hiraganou/katakanou (zvolte správnou abecedu)', pts: 2, items: shuffle([...sample(hira, 5), ...sample(kata, 5)]) },
    { kind: 'kread', title: 'Uveďte význam slova a jeho čtení (hiraganou)', pts: 2, items: kw.slice(0, 3).map(w => w[0]) },
    { kind: 'kwrite', title: 'Přepište slova znaky kandži a napište význam', pts: 2, items: [kw[3][0], kw[4][0], numKanji(n)] },
  ] };
}
const kwInfo = w => { const k = window.KANJI_WORDS.find(x => x[0] === w); if (k) return { reads: k[1].split('|'), cz: k[2], en: k[3] }; let n = 0, cur = 0; [...w].forEach(c => { const u = { 十: 10, 百: 100, 千: 1000, 万: 10000 }[c]; if (u) { n += (cur || 1) * u; cur = 0; } else cur = KD.indexOf(c); }); n += cur; return { reads: [numKana(n)], cz: String(n), en: String(n) }; };
function examPage(ex) {
  setNav('exam'); keyHandler = null; document.body.classList.add('focus');
  let n = 0; const items = []; // {max, score, el}
  const part = p => `<h3>${esc(p.title)}<span>/${p.items.length * p.pts}</span></h3>` + p.items.map((it, i) => {
    const id = n++; let prompt, input;
    if (p.kind === 'tocz') { prompt = `<span class="jp">${esc(it[0])}</span>`; input = '<textarea class="plain" rows="2"></textarea>'; }
    else if (p.kind === 'tojp') { prompt = esc(it[0]); input = imeHTML('', false); }
    else if (p.kind === 'toromaji') { prompt = `<span class="jp">${it}</span>`; input = '<input class="plain" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false">'; }
    else if (p.kind === 'tokana') { prompt = `${hepburn(it)} <small style="color:var(--mute)">· ${czRomaji(it)}</small>`; input = imeHTML('', false); }
    else if (p.kind === 'kread') { prompt = `<span class="jp" style="font-size:30px">${it}</span>`; input = `<div class="two"><div>${imeHTML('čtení', false)}</div><input class="plain mean" placeholder="význam"></div>`; }
    else { prompt = `<span class="jp">${kwInfo(it).reads[0]}</span>`; input = `<div class="two"><div class="fd"></div><input class="plain mean" placeholder="význam"></div>`; }
    items.push({ kind: p.kind, it, max: p.pts, score: null });
    return `<div class="ei" data-id="${id}"><b>${i + 1})</b><div><div class="p">${prompt}</div>${input}</div></div>`;
  }).join('');
  app.innerHTML = `<p><a href="#" data-go="exam">← Exams</a></p><div class="paper"><h1 style="margin-top:0">${esc(ex.title)}</h1><p class="sub">No peeking at notes. In kana fields type romaji; tap the <b>あ / ア</b> button (or type in CAPITALS) for katakana. Draw kanji with your finger or the mouse.</p>${ex.parts.map(part).join('')}</div>
    <div class="score"><span id="sc">Finish all sections, then grade.</span><span class="sp"></span><button class="btn pri" id="gradeBtn">Grade my exam</button></div>`;
  bindIME(app); $$('.fd').forEach(FreeDraw);
  const max = items.reduce((a, x) => a + x.max, 0);
  const total = () => { const s = items.reduce((a, x) => a + (x.score || 0), 0); $('#sc').innerHTML = `<b>${s} / ${max}</b> &nbsp;${Math.round(100 * s / max)}%`; return s; };
  $('#gradeBtn').onclick = () => {
    $$('.ei').forEach(el => {
      const x = items[+el.dataset.id], it = x.it; let auto = null, model = '';
      const kv = () => { const w = $('.ime', el), v = imeVal(w); $('input', w).value = v; return v; };
      if (x.kind === 'tocz') model = esc(it[1]);
      else if (x.kind === 'tojp') { auto = it[1].map(cleanJP).includes(cleanJP(kv())); model = `<span class="jp">${esc(it[2] || it[1][0])}</span>`; }
      else if (x.kind === 'toromaji') { auto = romajiMatches($('input', el).value, it); model = `${hepburn(it)} · ${czRomaji(it)}`; }
      else if (x.kind === 'tokana') { auto = cleanJP(kv()) === it; model = `<span class="jp">${it}</span>`; }
      else if (x.kind === 'kread') { const k = kwInfo(it); auto = k.reads.includes(cleanJP(kv())) ? 'half' : false; model = `<span class="jp">${k.reads.join(' ／ ')}</span> · ${esc(k.cz)} (${esc(k.en)}) — reading checked automatically; add the second half if your meaning is right`; }
      else { const k = kwInfo(it); model = `<span class="jp" style="font-size:28px">${it}</span> · ${esc(k.cz)} (${esc(k.en)}) — compare with your drawing`; }
      x.score = auto === true ? x.max : auto === 'half' ? x.max / 2 : 0;
      $$('input,textarea', el).forEach(i => i.disabled = true);
      const steps = [[0, '✗'], [x.max / 2, '½'], [x.max, '✓']];
      const div = document.createElement('div'); div.className = 'model';
      div.innerHTML = `${auto === null ? '<b>Mark yourself:</b> ' : ''}${model}<span class="gr">${steps.map(([v, t], k) => `<button data-v="${v}" class="g${k} ${x.score === v ? 'on' : ''}">${t}</button>`).join('')}</span>`;
      el.appendChild(div);
      $$('.gr button', div).forEach(b => b.onclick = () => { x.score = +b.dataset.v; $$('.gr button', div).forEach(o => o.classList.toggle('on', o === b)); total(); });
    });
    total();
    const btn = $('#gradeBtn'); btn.textContent = 'Save result'; btn.onclick = () => { S.exams.push({ date: today(), title: ex.title, score: total(), max }); save(); go('exam'); };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

/* ───────────── router ───────────── */
function go(route) {
  keyHandler = null; try { speechSynthesis.cancel(); } catch (e) { }
  document.body.classList.remove('focus');
  const [a, b, c] = route.split(':');
  window.scrollTo(0, 0);
  if (a === 'sent') return runSession(Array.from({ length: 10 }, (_, i) => genCard(b === 'mix' ? (i % 2 ? 'tocz' : 'tojp') : b)()), 'Sentence translation', 'sentences', route);
  if (a === 'quick') return runStream(b, c);
  if (a === 'place') return placePage();
  if (a === 'kx') return runSession(kanjiExam(b), b === 'read' ? 'Kanji → reading + meaning' : 'Reading → write kanji', 'kanji', route);
  if (a === 'numbers') return runSession(Array.from({ length: 12 }, numCard), 'Numbers, time, age', 'sentences', route);
  if (b === 'start' || c === 'start') {
    const names = { hira: 'Hiragana', kata: 'Katakana', vocab: 'Vocabulary', kanji: 'Kanji', grammar: 'Grammar', trans: 'Transcription', hand: 'Handwriting' };
    let f = catF(a); const back = { hira: 'kana', kata: 'kana', trans: 'home', hand: 'vocab' }[a] || a;
    if (c === 'start' && a === 'vocab') f = x => x.cat === 'vocab' && x.deck === b;
    if (c === 'start' && a === 'grammar') f = x => x.cat === 'grammar' && x.g === b;
    return runSession(practiceSet(f, a === 'hand' ? 8 : 14), names[a], c === 'start' ? `${a}:${b}` : back, route);
  }
  setNav(a);
  (PAGES[a] || PAGES.home)(b);
}
window.__drill = { imeConvert, romajiMatches, hepburn, czRomaji, G, numKana, numKanji, ALL, go, buildExam, cleanJP, kwInfo };
go('home');
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
$('.brand').insertAdjacentHTML('beforeend', `<span style="font-size:11px;font-weight:400;opacity:.5;margin-left:-4px">${VERSION}</span>`); // added from JS so it always reflects the script that is actually running
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
