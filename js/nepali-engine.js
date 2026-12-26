// AksharLabs Studio — Nepali Language Engine
// Includes: Romanized -> Devanagari transliteration, Unicode <-> Preeti converter + Proofread mode,
// Nepali numerals, BS/AD date helper, and Web Speech Nepali Voice Typing.

const DEV_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function toNepaliDigits(input) {
  return String(input).replace(/[0-9]/g, (d) => DEV_DIGITS[Number(d)]);
}

export function toEnglishDigits(input) {
  return String(input).replace(/[०-९]/g, (d) => String(DEV_DIGITS.indexOf(d)));
}

// Common Nepali words dictionary for crisp phonetic accuracy
const COMMON_WORDS = {
  namaste: 'नमस्ते',
  namaskar: 'नमस्कार',
  nepal: 'नेपाल',
  nepali: 'नेपाली',
  kathmandu: 'काठमाडौं',
  pokhara: 'पोखरा',
  lalitpur: 'ललितपुर',
  bhaktapur: 'भक्तपुर',
  dashain: 'दशैं',
  vijayadashami: 'विजयादशमी',
  bijayadashami: 'विजयादशमी',
  tihar: 'तिहार',
  deepawali: 'दीपावली',
  dipawali: 'दीपावली',
  shubhakamana: 'शुभकामना',
  subhakamana: 'शुभकामना',
  shubha: 'शुभ',
  subha: 'शुभ',
  hardik: 'हार्दिक',
  badhai: 'बधाई',
  bibaha: 'विवाह',
  bihe: 'बिहे',
  nimantrana: 'निमन्त्रणा',
  janmadin: 'जन्मदिन',
  janmadinko: 'जन्मदिनको',
  shraddhanjali: 'श्रद्धाञ्जली',
  shraddha: 'श्रद्धा',
  samachar: 'समाचार',
  taja: 'ताजा',
  naya: 'नयाँ',
  barsha: 'वर्ष',
  barsa: 'वर्ष',
  lhosar: 'ल्होसार',
  losar: 'ल्होसार',
  tamu: 'तमु',
  chhath: 'छठ',
  parva: 'पर्व',
  parba: 'पर्व',
  holi: 'होली',
  teej: 'तीज',
  shree: 'श्री',
  shri: 'श्री',
  sri: 'श्री',
  om: 'ॐ',
  dhanyabad: 'धन्यवाद',
  swagat: 'स्वागत',
  swagatam: 'स्वागतम्',
  aama: 'आमा',
  baba: 'बाबा',
  sathi: 'साथी',
  parivar: 'परिवार',
  pariwar: 'परिवार',
  samuh: 'समूह',
  samparka: 'सम्पर्क',
  vishesh: 'विशेष',
  bishesh: 'विशेष',
  mahotsav: 'महोत्सव',
  prashansa: 'प्रशंसा',
  patra: 'पत्र',
  praman: 'प्रमाण',
  pramanpatra: 'प्रमाणपत्र',
  khelkud: 'खेलकुद',
  cricket: 'क्रिकेट',
  momo: 'मोमो',
  khaja: 'खाजा',
  chhut: 'छुट',
  offer: 'अफर',
  sale: 'सेल',
  barshagath: 'वर्षगाँठ',
  baibahik: 'वैवाहिक',
  tapai: 'तपाईं',
  tapaiko: 'तपाईंको',
  hamro: 'हाम्रो',
  mero: 'मेरो',
  sarva: 'सर्व',
  sabai: 'सबै',
  khushi: 'खुसी',
  sukhi: 'सुखी',
  samriddhi: 'समृद्धि',
  shanti: 'शान्ति',
  pragati: 'प्रगति',
  swasthya: 'स्वास्थ्य',
  dirghayu: 'दीर्घायु',
  jivan: 'जीवन',
  jiwan: 'जीवन',
  sadhai: 'सधैं',
  sada: 'सदा',
  samjhana: 'सम्झना',
  prem: 'प्रेम',
  maya: 'माया',
  sundar: 'सुन्दर',
  himal: 'हिमाल',
  sagarmatha: 'सगरमाथा',
  buddha: 'बुद्ध',
  pashupati: 'पशुपति',
  jatra: 'जात्रा',
  maharaj: 'महाराज',
  nepalma: 'नेपालमा',
  garchhu: 'गर्छु',
  hunchha: 'हुन्छ',
  chha: 'छ',
  cha: 'छ',
  ho: 'हो',
  ra: 'र',
  ko: 'को',
  ka: 'का',
  ki: 'की',
  le: 'ले',
  lai: 'लाई',
  ma: 'मा',
  bata: 'बाट',
  sanga: 'सँग',
  tatha: 'तथा',
  ebam: 'एवं',
  evam: 'एवं',
  garau: 'गरौं',
  garna: 'गर्न',
  din: 'दिन',
  aaja: 'आज',
  bholi: 'भोलि',
  hizo: 'हिजो',
  hijo: 'हिजो',
  ramro: 'राम्रो',
  mitho: 'मिठो',
  thulo: 'ठुलो',
  sano: 'सानो',
  kalo: 'कालो',
  seto: 'सेतो',
  rato: 'रातो',
  pahilo: 'पहिलो',
  karya: 'कार्य',
  karyakram: 'कार्यक्रम',
  sthan: 'स्थान',
  miti: 'मिति',
  samaya: 'समय',
  baje: 'बजे',
  gate: 'गते',
  desh: 'देश',
  janata: 'जनता',
  shakti: 'शक्ति',
  bhakti: 'भक्ति',
  gyan: 'ज्ञान',
  bikash: 'विकास',
  vikas: 'विकास',
  khabar: 'खबर',
  sandesh: 'सन्देश',
  ji: 'जी',
  daai: 'दाइ',
  didi: 'दिदी',
  bhai: 'भाइ',
  bahini: 'बहिनी',
  kripaya: 'कृपया',
  anurodh: 'अनुरोध',
};

const CONSONANTS = [
  ['ksh', 'क्ष'], ['chh', 'छ'], ['gya', 'ज्ञ'], ['jñ', 'ज्ञ'], ['shr', 'श्र'],
  ['kh', 'ख'], ['gh', 'घ'], ['ng', 'ङ'], ['ch', 'च'], ['jh', 'झ'], ['ny', 'ञ'],
  ['Th', 'ठ'], ['Dh', 'ढ'], ['th', 'थ'], ['dh', 'ध'], ['ph', 'फ'], ['bh', 'भ'],
  ['sh', 'श'], ['Sh', 'ष'], ['tr', 'त्र'], ['gy', 'ज्ञ'], ['gn', 'ज्ञ'],
  ['k', 'क'], ['g', 'ग'], ['c', 'च'], ['j', 'ज'], ['z', 'ज'],
  ['T', 'ट'], ['D', 'ड'], ['N', 'ण'], ['t', 'त'], ['d', 'द'], ['n', 'न'],
  ['p', 'प'], ['f', 'फ'], ['b', 'ब'], ['m', 'म'],
  ['y', 'य'], ['r', 'र'], ['l', 'ल'], ['v', 'व'], ['w', 'व'],
  ['s', 'स'], ['h', 'ह'], ['q', 'क'], ['x', 'क्ष'],
];

const VOWELS_IND = [
  ['aa', 'आ'], ['ee', 'ई'], ['ii', 'ई'], ['oo', 'ऊ'], ['uu', 'ऊ'],
  ['ai', 'ऐ'], ['au', 'औ'], ['ou', 'औ'], ['ri', 'ऋ'],
  ['a', 'अ'], ['i', 'इ'], ['u', 'उ'], ['e', 'ए'], ['o', 'ओ'],
];

const MATRAS = [
  ['aa', 'ा'], ['ee', 'ी'], ['ii', 'ी'], ['oo', 'ू'], ['uu', 'ू'],
  ['ai', 'ै'], ['au', 'ौ'], ['ou', 'ौ'], ['ri', 'ृ'],
  ['a', ''], ['i', 'ि'], ['u', 'ु'], ['e', 'े'], ['o', 'ो'],
];

function matchTable(str, pos, table) {
  for (const [latin, dev] of table) {
    if (str.startsWith(latin, pos)) return [latin, dev];
  }
  return null;
}

export function transliterateWord(word) {
  if (!word) return '';
  if (/[०-९\u0900-\u097F]/.test(word)) return word;
  const lower = word.toLowerCase();
  if (COMMON_WORDS[lower]) return COMMON_WORDS[lower];

  // Trailing punctuation handling
  const m = word.match(/^([A-Za-z]+)([^A-Za-z]*)$/);
  if (!m) {
    return word.replace(/[0-9]/g, (d) => DEV_DIGITS[Number(d)]).replace(/\|/g, '।');
  }
  const body = m[1];
  const punct = m[2].replace(/\./g, (word.length > 2 ? '।' : '.')).replace(/\|/g, '।');
  if (COMMON_WORDS[body.toLowerCase()]) return COMMON_WORDS[body.toLowerCase()] + punct;

  let out = '';
  let i = 0;
  let lastWasCons = false;

  while (i < body.length) {
    const ch = body[i];
    // Handle nasalization (n/m before consonant or word end when marked ~)
    if (ch === '~') { out += 'ँ'; i++; lastWasCons = false; continue; }

    const cMatch = matchTable(body, i, CONSONANTS) || matchTable(body.toLowerCase(), i, CONSONANTS);
    if (cMatch) {
      if (lastWasCons) out += '्';
      out += cMatch[1];
      i += cMatch[0].length;
      lastWasCons = true;

      // Check vowel matra right after consonant
      const vMatch = matchTable(body.toLowerCase(), i, MATRAS);
      if (vMatch) {
        out += vMatch[1];
        i += vMatch[0].length;
        lastWasCons = false;
      }
      continue;
    }

    const vInd = matchTable(body.toLowerCase(), i, VOWELS_IND);
    if (vInd) {
      out += vInd[1];
      i += vInd[0].length;
      lastWasCons = false;
      continue;
    }

    out += ch;
    i++;
    lastWasCons = false;
  }

  return out + punct;
}

export function transliterateText(text) {
  return text.split(/(\s+)/).map((tok) => (/^\s+$/.test(tok) ? tok : transliterateWord(tok))).join('');
}

export function hasDevanagari(text) {
  return /[\u0900-\u097F]/.test(String(text || ''));
}

// ─── Unicode ↔ Preeti / Kantipur / Ganesh / Ananda Converter ────────
const UNI_TO_PREETI_MAP = [
  ['ष्ट्र', 'i6«'], ['ष्ट', 'i6'], ['ष्ठ', 'i7'], ['स्थ', 'Zy'], ['क्क', 'Ss'],
  ['क्र', 'qm'], ['क्ष', 'If'], ['त्र', 'q'], ['ज्ञ', '1'], ['श्र', '>'], ['द्ध', '4'], ['द्व', 'å'],
  ['क्त', 'Qm'], ['त्त', 'Q'], ['द्म', 'ß'], ['द्य', 'B'], ['द्र', 'b|'], ['प्र', 'k|'], ['ग्र', 'u|'],
  ['ब्र', 'a|'], ['भ्र', 'e|'], ['म्र', 'd|'], ['फ्र', 'km|'], ['स्र', ';|'], ['ह्र', 'x|'], ['श्व', 'Zj'],
  ['ट्र', '6«'], ['ड्र', '8«'], ['ठ्र', '7«'], ['ढ्र', '9«'], ['हृ', 'X'], ['र्‍', '{'], ['र्', '{'], ['ँ', 'F'], ['ं', '+'], ['ः', 'M'],
  ['।', '.'], ['ॐ', '¥'],
  ['क', 's'], ['ख', 'v'], ['ग', 'u'], ['घ', '3'], ['ङ', 'ª'],
  ['च', 'r'], ['छ', '5'], ['ज', 'h'], ['झ', 'em'], ['ञ', '`'],
  ['ट', '6'], ['ठ', '7'], ['ड', '8'], ['ढ', '9'], ['ण', '0f'],
  ['त', 't'], ['थ', 'y'], ['द', 'b'], ['ध', 'w'], ['न', 'g'],
  ['प', 'k'], ['फ', 'km'], ['ब', 'a'], ['भ', 'e'], ['म', 'd'],
  ['य', 'o'], ['र', '/'], ['ल', 'n'], ['व', 'j'], ['श', 'z'],
  ['ष', 'if'], ['स', ';'], ['ह', 'x'],
  ['अ', 'c'], ['आ', 'cf'], ['इ', 'O'], ['ई', 'O{'], ['उ', 'p'],
  ['ऊ', 'pm'], ['ऋ', 'C'], ['ए', 'P'], ['ऐ', 'P]'], ['ओ', 'cf]'], ['औ', 'cf}'],
  ['ा', 'f'], ['ि', 'l'], ['ी', 'L'], ['ु', "'"], ['ू', '"'],
  ['ृ', '['], ['े', ']'], ['ै', '}'], ['ो', 'f]'], ['ौ', 'f}'], ['्', '\\'],
  ['०', ')'], ['१', '!'], ['२', '@'], ['३', '#'], ['४', '$'],
  ['५', '%'], ['६', '^'], ['७', '&'], ['८', '*'], ['९', '('],
];

const PREETI_TO_UNI_MAP = [
  ['km', 'फ'], ['em', 'झ'], ['If', 'क्ष'], ['Qm', 'क्त'], ['0f', 'ण'], ['if', 'ष'],
  ['cf}', 'औ'], ['cf]', 'ओ'], ['cf', 'आ'], ['O{', 'ई'], ['P]', 'ऐ'], ['pm', 'ऊ'],
  ['f}', 'ौ'], ['f]', 'ो'], ['k|', 'प्र'], ['u|', 'ग्र'], ['a|', 'ब्र'],
  ['qm', 'क्र'], ['6«', 'ट्र'], ['8«', 'ड्र'],
  ['s', 'क'], ['v', 'ख'], ['u', 'ग'], ['3', 'घ'], ['ª', 'ङ'],
  ['r', 'च'], ['5', 'छ'], ['h', 'ज'], ['`', 'ञ'],
  ['6', 'ट'], ['7', 'ठ'], ['8', 'ड'], ['9', 'ढ'],
  ['t', 'त'], ['y', 'थ'], ['b', 'द'], ['w', 'ध'], ['g', 'न'],
  ['k', 'प'], ['a', 'ब'], ['e', 'भ'], ['d', 'म'],
  ['o', 'य'], ['/', 'र'], ['n', 'ल'], ['j', 'व'], ['z', 'श'],
  [';', 'स'], ['x', 'ह'], ['>', 'श्र'], ['1', 'ज्ञ'], ['q', 'त्र'],
  ['4', 'द्ध'], ['å', 'द्व'], ['B', 'द्य'],
  ['c', 'अ'], ['O', 'इ'], ['p', 'उ'], ['C', 'ऋ'], ['P', 'ए'],
  ['f', 'ा'], ['l', 'ि'], ['L', 'ी'], ["'", 'ु'], ['"', 'ू'],
  ['[', 'ृ'], [']', 'े'], ['}', 'ै'], ['\\', '्'], ['{', 'र्'],
  ['F', 'ँ'], ['+', 'ं'], ['M', 'ः'], ['.', '।'],
  [')', '०'], ['!', '१'], ['@', '२'], ['#', '३'], ['$', '४'],
  ['%', '५'], ['^', '६'], ['&', '७'], ['*', '८'], ['(', '९'],
];

export function unicodeToPreeti(text) {
  let out = '';
  let i = 0;
  // Reorder Devanagari ि (ikara) before preceding consonant cluster
  const reordered = text.replace(/((?:[\u0915-\u0939\u0958-\u095F]\u094D)*[\u0915-\u0939\u0958-\u095F])\u093F/g, '\u093F$1');
  while (i < reordered.length) {
    let matched = false;
    for (const [u, p] of UNI_TO_PREETI_MAP) {
      if (reordered.startsWith(u, i)) {
        out += p;
        i += u.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += reordered[i];
      i++;
    }
  }
  return out;
}

export function preetiToUnicode(text) {
  let out = '';
  let i = 0;
  while (i < text.length) {
    let matched = false;
    for (const [p, u] of PREETI_TO_UNI_MAP) {
      if (text.startsWith(p, i)) {
        out += u;
        i += p.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += text[i];
      i++;
    }
  }
  // Fix pre-positioned ि -> move after consonant cluster
  return out.replace(/\u093F((?:[\u0915-\u0939]\u094D)*[\u0915-\u0939])/g, '$1\u093F');
}

// ─── Nepali BS Date Approximator & Live NepDate API ─────────────────
const BS_MONTHS_NE = ['बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फागुन', 'चैत'];
const BS_DAYS_NE = ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'];
const NEPDATE_API_URL = 'https://nepdate-api.khumnath.com.np/api/ai/today';
const NEPDATE_CACHE_KEY = 'akshar_nepdate_live_v1';

let liveNepDateCache = null;

function todayIsoKey() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kathmandu',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}

export function getNepalClock() {
  const now = new Date();
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(now);
    const [timePart, ampm] = fmt.split(' ');
    const nePeriod = ampm === 'PM' ? 'अपराह्न' : 'बिहान';
    return {
      en: `${fmt} NPT`,
      ne: `${toNepaliDigits(timePart)} ${nePeriod}`,
    };
  } catch {
    return { en: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), ne: '' };
  }
}

function normalizeNepDateApi(data) {
  const bs = data?.bikramSambat || {};
  const p = data?.panchanga || {};
  const r = data?.rashi || {};
  const t = data?.timings || {};
  const ns = data?.nepalSambat || {};
  const bsYear = Number(bs.year) || 2083;
  const bsMonthIdx = Number(bs.month) || 1;
  const bsMonth = bs.monthName || BS_MONTHS_NE[(bsMonthIdx - 1) % 12] || 'बैशाख';
  const bsDay = Number(bs.day) || 1;
  const weekdayNe = data?.dayOfWeek || BS_DAYS_NE[new Date().getDay()];
  const adDate = data?.adDate || todayIsoKey();
  const tithiFull = [p.paksha, p.tithi].filter(Boolean).join(' ').trim();
  const events = Array.isArray(data?.events) ? data.events : [];
  const nepalSambatStr = ns.year
    ? `नेपाल संवत् ${toNepaliDigits(ns.year)}${ns.lunarMonth ? ' ' + ns.lunarMonth : ''}`
    : '';
  const adDisplay = (() => {
    const dt = new Date(adDate + 'T00:00:00');
    return isNaN(dt.getTime())
      ? adDate
      : dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  })();

  return {
    source: 'live',
    adDate,
    formattedEn: adDisplay,
    bsYear,
    bsMonthIdx,
    bsMonth,
    bsDay,
    weekdayNe,
    formattedNe: `${toNepaliDigits(bsYear)} ${bsMonth} ${toNepaliDigits(bsDay)}, ${weekdayNe}`,
    compactNe: `${toNepaliDigits(bsDay)} ${bsMonth} ${toNepaliDigits(bsYear)}`,
    shortNe: `${toNepaliDigits(bsYear)}/${toNepaliDigits(bsMonthIdx)}/${toNepaliDigits(bsDay)}`,
    panchanga: {
      tithi: p.tithi || '',
      paksha: p.paksha || '',
      tithiFull,
      nakshatra: p.nakshatra || '',
      pada: p.pada || '',
      yoga: p.yoga || '',
      karana: p.karana || '',
      moonRashi: p.moonRashi || r.moonRashi || '',
      sunRashi: p.sunRashi || r.sunRashi || '',
    },
    timings: {
      sunrise: t.sunrise || '',
      sunset: t.sunset || '',
    },
    nepalSambat: nepalSambatStr,
    events,
    panchangLine: [
      tithiFull ? `तिथि: ${tithiFull}` : '',
      p.nakshatra ? `नक्षत्र: ${p.nakshatra}` : '',
      p.yoga ? `योग: ${p.yoga}` : '',
      (p.moonRashi || r.moonRashi) ? `चन्द्र राशि: ${p.moonRashi || r.moonRashi}` : '',
    ].filter(Boolean).join(' • '),
    panchangCardText: [
      `📅 ${toNepaliDigits(bsYear)} ${bsMonth} ${toNepaliDigits(bsDay)}, ${weekdayNe} (${adDisplay})`,
      tithiFull ? `तिथि: ${tithiFull}` : '',
      [p.nakshatra ? `नक्षत्र: ${p.nakshatra}` : '', p.yoga ? `योग: ${p.yoga}` : ''].filter(Boolean).join('  |  '),
      [t.sunrise ? `सूर्योदय: ${t.sunrise}` : '', t.sunset ? `सूर्यास्त: ${t.sunset}` : ''].filter(Boolean).join('  |  '),
      nepalSambatStr,
    ].filter(Boolean).join('\n'),
  };
}

function getLocalFallbackNepaliDate() {
  // Accurate epoch anchor: 2026-04-14 AD = 2083-01-01 BS (Baisakh 1, 2083)
  const monthDays2083 = [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30];
  const anchor = new Date(Date.UTC(2026, 3, 14));
  const now = new Date();
  const todayUtc = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  let diff = Math.floor((todayUtc - anchor) / 86400000);
  let bsYear = 2083;
  let mIdx = 0;
  let day = 1;

  if (diff >= 0) {
    while (diff > 0) {
      const dim = monthDays2083[mIdx % 12];
      if (diff >= dim) {
        diff -= dim;
        mIdx++;
        if (mIdx === 12) { mIdx = 0; bsYear++; }
      } else {
        day += diff;
        diff = 0;
      }
    }
  } else {
    bsYear = now.getFullYear() + 56;
    mIdx = (now.getMonth() + 8) % 12;
    day = now.getDate();
  }

  const weekdayNe = BS_DAYS_NE[now.getDay()];
  const adDisplay = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  return {
    source: 'local',
    adDate: todayIsoKey(),
    formattedEn: adDisplay,
    bsYear,
    bsMonthIdx: mIdx + 1,
    bsMonth: BS_MONTHS_NE[mIdx],
    bsDay: day,
    weekdayNe,
    formattedNe: `${toNepaliDigits(bsYear)} ${BS_MONTHS_NE[mIdx]} ${toNepaliDigits(day)}, ${weekdayNe}`,
    compactNe: `${toNepaliDigits(day)} ${BS_MONTHS_NE[mIdx]} ${toNepaliDigits(bsYear)}`,
    shortNe: `${toNepaliDigits(bsYear)}/${toNepaliDigits(mIdx + 1)}/${toNepaliDigits(day)}`,
    panchanga: { tithi: '', paksha: '', tithiFull: '', nakshatra: '', pada: '', yoga: '', karana: '', moonRashi: '', sunRashi: '' },
    timings: { sunrise: '', sunset: '' },
    nepalSambat: '',
    events: [],
    panchangLine: '',
    panchangCardText: `📅 ${toNepaliDigits(bsYear)} ${BS_MONTHS_NE[mIdx]} ${toNepaliDigits(day)}, ${weekdayNe} (${adDisplay})`,
  };
}

export function getCachedNepaliDate() {
  if (liveNepDateCache && liveNepDateCache.adDate === todayIsoKey()) return liveNepDateCache;
  try {
    const raw = localStorage.getItem(NEPDATE_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.adDate === todayIsoKey()) {
        liveNepDateCache = parsed;
        return parsed;
      }
    }
  } catch { /* ignore storage errors */ }
  return null;
}

export function getTodayNepaliDate() {
  return getCachedNepaliDate() || getLocalFallbackNepaliDate();
}

export async function fetchLiveNepaliDate({ force = false } = {}) {
  if (!force) {
    const cached = getCachedNepaliDate();
    if (cached && cached.source === 'live') return cached;
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6500);
  try {
    const res = await fetch(NEPDATE_API_URL, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const normalized = normalizeNepDateApi(data);
    liveNepDateCache = normalized;
    try { localStorage.setItem(NEPDATE_CACHE_KEY, JSON.stringify(normalized)); } catch { /* ignore */ }
    return normalized;
  } catch {
    return getTodayNepaliDate();
  } finally {
    clearTimeout(timer);
  }
}

// ─── Web Speech Nepali Voice Typing ──────────────────────────────────
export function createVoiceTyper({ lang = 'ne-NP', onResult, onStateChange, onError }) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    return { supported: false, start: () => onError?.('Voice typing requires Chrome/Edge/Safari with microphone access.'), stop: () => {} };
  }
  const rec = new SpeechRecognition();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = true;
  let active = false;

  rec.onstart = () => { active = true; onStateChange?.(true); };
  rec.onend = () => { active = false; onStateChange?.(false); };
  rec.onerror = (e) => { onError?.(e.error === 'not-allowed' ? 'Microphone permission denied.' : `Voice error: ${e.error}`); active = false; onStateChange?.(false); };
  rec.onresult = (e) => {
    let finalText = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) finalText += e.results[i][0].transcript + ' ';
    }
    if (finalText.trim()) onResult?.(finalText.trim());
  };

  return {
    supported: true,
    isActive: () => active,
    start: () => { try { rec.start(); } catch { /* already running */ } },
    stop: () => { try { rec.stop(); } catch { /* ignored */ } },
  };
}
