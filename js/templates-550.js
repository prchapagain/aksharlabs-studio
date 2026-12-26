// AksharLabs Studio — 550+ Authentic Nepali Template Library Generator
// Covers all 17 revised Nepali categories (with Rashifal strictly INSIDE Category #3: धार्मिक, आध्यात्मिक तथा ज्योतिषीय डिजाइन).
// Zero external scraping, 100% original Akshar compositions, instant client-side rendering & watermark-free export.

import { CAT } from './templates-17cat.js';

let _gid = 1;
const gid = (p = 'g') => `${p}_${(_gid++).toString(36)}`;

function L(o = {}) {
  return {
    id: o.id || gid(o.type || 'l'),
    type: 'text',
    name: 'Layer',
    x: 80, y: 80, w: 300, h: 90,
    rotation: 0, opacity: 1, visible: true, locked: false,
    flipX: false, flipY: false, blendMode: 'normal', radius: 0,
    ...o,
  };
}

// Curated studio-grade color palettes (never cheap random colors!)
const PALETTES = [
  { bg1: '#5a0f18', bg2: '#230408', primary: '#fff8eb', accent: '#f59e0b', sub: '#fde68a', card: '#3a080f', ink: '#ffffff' }, // Crimson Gold
  { bg1: '#1e1b4b', bg2: '#0b0f22', primary: '#fde047', accent: '#f59e0b', sub: '#cbd5e1', card: '#312e81', ink: '#f8fafc' }, // Celestial Indigo
  { bg1: '#064e3b', bg2: '#022c22', primary: '#ffffff', accent: '#fbbf24', sub: '#a7f3d0', card: '#065f46', ink: '#ecfdf5' }, // Emerald Brass
  { bg1: '#0f172a', bg2: '#020617', primary: '#ffffff', accent: '#dc143c', sub: '#94a3b8', card: '#1e293b', ink: '#f1f5f9' }, // Obsidian Crimson
  { bg1: '#faf8f5', bg2: '#efe8da', primary: '#7a1313', accent: '#b45309', sub: '#451a1a', card: '#ffffff', ink: '#1c1917', light: true }, // Lokta Ivory
  { bg1: '#7c2d12', bg2: '#2c0a03', primary: '#fff7ed', accent: '#fde047', sub: '#fed7aa', card: '#9a3412', ink: '#ffedd5' }, // Terracotta Amber
  { bg1: '#3b0764', bg2: '#140324', primary: '#fde68a', accent: '#f472b6', sub: '#e9d5ff', card: '#581c87', ink: '#faf5ff' }, // Royal Purple
  { bg1: '#f7f5f0', bg2: '#e7e2d5', primary: '#dc2626', accent: '#111827', sub: '#475569', card: '#ffffff', ink: '#111827', light: true }, // Swiss Paper
  { bg1: '#172554', bg2: '#0a1026', primary: '#ffffff', accent: '#38bdf8', sub: '#bfdbfe', card: '#1e3a8a', ink: '#f0f9ff' }, // Himalayan Navy
  { bg1: '#881337', bg2: '#2a0410', primary: '#fff1f2', accent: '#facc15', sub: '#fecdd3', card: '#9f1239', ink: '#ffe4e6' }, // Ruby Velvet
  { bg1: '#0f766e', bg2: '#042f2e', primary: '#ffffff', accent: '#fde047', sub: '#99f6e4', card: '#115e59', ink: '#f0fdfa' }, // Himalayan Teal
  { bg1: '#18181b', bg2: '#09090b', primary: '#f5d27a', accent: '#e5a93b', sub: '#d4d4d8', card: '#27272a', ink: '#fafafa' }, // Obsidian Gold
];

const DISPLAY_FONTS = ['Jaini', 'Rozha One', 'Akshar', 'Yatra One', 'Eczar', 'Alkatra', 'Bakbak One', 'Vesper Libre'];
const BODY_FONTS = ['Anek Devanagari', 'Mukta', 'Tiro Devanagari Hindi', 'Noto Sans Devanagari'];

// Real photorealistic backdrops we generated in /assets/
const PHOTOS = {
  dashain: 'assets/photo-dashain-thali.jpg',
  dashainMandala: 'assets/bg-dashain.jpg',
  tihar: 'assets/bg-tihar.jpg',
  chhath: 'assets/photo-chhath-sunset.jpg',
  lokta: 'assets/photo-nepali-paper-wedding.jpg',
  weddingGold: 'assets/bg-wedding.jpg',
  cricket: 'assets/photo-cricket-player.jpg',
  sports: 'assets/bg-sports.jpg',
  birthday: 'assets/photo-birthday-bokeh.jpg',
  lotus: 'assets/photo-shraddhanjali-lotus.jpg',
  himalaya: 'assets/bg-himalaya.jpg',
  momo: 'assets/bg-momo.jpg',
};

// Reusable diverse layout builders
function makeEditorialPhotoCard(opts) {
  const { id, name, category, keywords, w = 1080, h = 1350, ratio = '4:5', group = 'portrait', photo, kicker, title, body, footer, pal, font = 'Jaini', align = 'left' } = opts;
  const tx = align === 'center' ? 80 : 78;
  const tw = w - tx * 2;
  const isStory = h > 1600;
  const isWide = w > h;
  const titleSize = isWide ? 74 : isStory ? 124 : w === h ? 92 : 106;
  return {
    id, name, category, keywords, width: w, height: h, ratio, group,
    previewImg: photo,
    bg: { type: 'image', color: pal.bg2, src: photo, fit: 'cover' },
    layers: [
      L({ type: 'overlay', name: 'Scrim', x: 0, y: 0, w, h, gradient: isWide
        ? `linear-gradient(90deg, ${pal.bg2}ee 0%, ${pal.bg2}aa 56%, ${pal.bg2}33 100%)`
        : `linear-gradient(180deg, ${pal.bg2}cc 0%, ${pal.bg2}44 46%, ${pal.bg2}ee 100%)` }),
      L({ type: 'shape', name: 'Accent Bar', x: tx, y: isWide ? 96 : isStory ? 220 : 88, w: isWide ? 76 : 90, h: 4, shapeId: 'rect', fill: pal.accent }),
      L({ type: 'text', name: 'Kicker', x: tx, y: isWide ? 114 : isStory ? 248 : 112, w: tw, h: 44, text: kicker, fontFamily: 'Anek Devanagari', fontSize: isWide ? 24 : 28, fontWeight: 700, color: pal.sub, align }),
      L({ type: 'text', name: 'Title', x: tx, y: isWide ? 168 : isStory ? 316 : 168, w: isWide ? Math.round(tw * 0.72) : tw, h: isWide ? 220 : isStory ? 360 : 280, text: title, fontFamily: font, fontSize: titleSize, fontWeight: font === 'Akshar' ? 700 : 400, color: pal.primary, align, lineHeight: 1.02, shadowBlur: 18, shadowColor: 'rgba(0,0,0,0.68)' }),
      L({ type: 'text', name: 'Body', x: tx, y: isWide ? 390 : h - (isStory ? 440 : 290), w: isWide ? Math.round(tw * 0.65) : tw, h: 120, text: body, fontFamily: 'Tiro Devanagari Hindi', fontSize: isWide ? 24 : 29, fontWeight: 400, color: pal.ink, align, lineHeight: 1.52, shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.75)' }),
      L({ type: 'text', name: 'Footer', x: tx, y: h - (isStory ? 180 : 78), w: tw, h: 42, text: footer, fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 700, color: pal.accent, align }),
    ],
  };
}

function makeSwissGridCard(opts) {
  const { id, name, category, keywords, w = 1080, h = 1350, ratio = '4:5', group = 'portrait', badge, bigNum, title, subtitle, rows, footer, pal, font = 'Rozha One' } = opts;
  return {
    id, name, category, keywords, width: w, height: h, ratio, group,
    bg: { type: 'gradient', color: pal.bg1, color2: pal.bg2, angle: 165 },
    layers: [
      L({ type: 'shape', name: 'Top Strip', x: 0, y: 0, w, h: 18, shapeId: 'rect', fill: pal.accent }),
      L({ type: 'text', name: 'Badge', x: 74, y: 66, w: w - 148, h: 42, text: badge, fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 800, color: pal.accent, align: 'left' }),
      L({ type: 'shape', name: 'Rule Top', x: 74, y: 124, w: w - 148, h: 2, shapeId: 'rect', fill: pal.light ? '#111827' : pal.accent, opacity: 0.65 }),
      L({ type: 'text', name: 'Big Numeral', x: 74, y: 158, w: 380, h: 210, text: bigNum, fontFamily: font, fontSize: 188, fontWeight: 400, color: pal.accent, align: 'left', lineHeight: 0.92 }),
      L({ type: 'text', name: 'Title', x: 468, y: 196, w: w - 542, h: 154, text: title, fontFamily: 'Anek Devanagari', fontSize: 54, fontWeight: 800, color: pal.primary, align: 'left', lineHeight: 1.12 }),
      L({ type: 'text', name: 'Sub', x: 468, y: 344, w: w - 542, h: 42, text: subtitle, fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 600, color: pal.sub, align: 'left' }),
      L({ type: 'shape', name: 'Card', x: 74, y: 444, w: w - 148, h: h - 610, shapeId: 'round-rect', fill: pal.card, stroke: pal.accent, strokeWidth: 2, radius: 22, opacity: pal.light ? 1 : 0.85 }),
      L({ type: 'text', name: 'Rows', x: 126, y: 496, w: w - 252, h: h - 710, text: rows, fontFamily: 'Anek Devanagari', fontSize: 31, fontWeight: 700, color: pal.light ? '#1e293b' : pal.ink, align: 'left', lineHeight: 1.88 }),
      L({ type: 'text', name: 'Footer', x: 74, y: h - 98, w: w - 148, h: 42, text: footer, fontFamily: 'Anek Devanagari', fontSize: 23, fontWeight: 700, color: pal.sub, align: 'center' }),
    ],
  };
}

function makeFramedPortraitCard(opts) {
  const { id, name, category, keywords, w = 1080, h = 1080, ratio = '1:1', group = 'square', tag, title, body, sender, pal, font = 'Jaini', circle = true } = opts;
  const slotSize = h > 1200 ? 370 : 300;
  const slotY = h > 1200 ? 186 : 158;
  return {
    id, name, category, keywords, width: w, height: h, ratio, group,
    bg: { type: 'gradient', color: pal.bg1, color2: pal.bg2, angle: 145 },
    layers: [
      L({ type: 'art', name: 'Subtle Mandala', x: Math.round((w - 540) / 2), y: slotY - 120, w: 540, h: 540, artId: 'mandala', fill: pal.accent, opacity: 0.14 }),
      L({ type: 'shape', name: 'Tag Pill', x: Math.round((w - 360) / 2), y: 66, w: 360, h: 48, shapeId: 'pill', fill: pal.accent }),
      L({ type: 'text', name: 'Tag', x: Math.round((w - 360) / 2), y: 74, w: 360, h: 32, text: tag, fontFamily: 'Anek Devanagari', fontSize: 23, fontWeight: 800, color: pal.light ? '#fff' : '#0f172a', align: 'center' }),
      L({ type: 'photo-slot', name: 'Portrait Frame', x: Math.round((w - slotSize) / 2), y: slotY, w: slotSize, h: slotSize, maskShape: circle ? 'circle' : '', radius: circle ? 0 : 20, stroke: pal.accent, strokeWidth: 8, hint: 'फोटो राख्नुहोस्' }),
      L({ type: 'text', name: 'Title', x: 80, y: slotY + slotSize + 36, w: w - 160, h: 150, text: title, fontFamily: font, fontSize: font === 'Jaini' ? 98 : 80, fontWeight: font === 'Akshar' ? 700 : 400, color: pal.primary, align: 'center', lineHeight: 1.02 }),
      L({ type: 'text', name: 'Body', x: 120, y: slotY + slotSize + 190, w: w - 240, h: 112, text: body, fontFamily: 'Tiro Devanagari Hindi', fontSize: 28, fontWeight: 400, color: pal.ink, align: 'center', lineHeight: 1.52 }),
      L({ type: 'text', name: 'Sender', x: 100, y: h - 94, w: w - 200, h: 42, text: sender, fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 700, color: pal.accent, align: 'center' }),
    ],
  };
}

function makeSplitAccentCard(opts) {
  const { id, name, category, keywords, w = 1080, h = 1080, ratio = '1:1', group = 'square', tag, title, body, cta, footer, pal, font = 'Akshar', photo } = opts;
  return {
    id, name, category, keywords, width: w, height: h, ratio, group,
    previewImg: photo,
    bg: photo ? { type: 'image', color: pal.bg2, src: photo, fit: 'cover' } : { type: 'gradient', color: pal.bg1, color2: pal.bg2, angle: 135 },
    layers: [
      L({ type: 'shape', name: 'Split Right Panel', x: Math.round(w * 0.68), y: 0, w: Math.round(w * 0.32), h, shapeId: 'rect', fill: pal.accent, opacity: 0.94 }),
      L({ type: 'shape', name: 'Dark Veil L', x: 0, y: 0, w: Math.round(w * 0.68), h, shapeId: 'rect', fill: pal.bg2, opacity: photo ? 0.66 : 0.2 }),
      L({ type: 'text', name: 'Tag', x: 68, y: 92, w: Math.round(w * 0.56), h: 44, text: tag, fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 800, color: pal.accent, align: 'left' }),
      L({ type: 'text', name: 'Title', x: 68, y: 158, w: Math.round(w * 0.58), h: 320, text: title, fontFamily: font, fontSize: 94, fontWeight: font === 'Akshar' ? 700 : 400, color: '#ffffff', align: 'left', lineHeight: 1.04 }),
      L({ type: 'text', name: 'Body', x: 68, y: 514, w: Math.round(w * 0.56), h: 160, text: body, fontFamily: 'Mukta', fontSize: 30, fontWeight: 500, color: '#e2e8f0', align: 'left', lineHeight: 1.5 }),
      L({ type: 'shape', name: 'CTA Pill', x: 68, y: 740, w: 360, h: 68, shapeId: 'pill', fill: '#dc143c' }),
      L({ type: 'text', name: 'CTA Text', x: 68, y: 754, w: 360, h: 42, text: cta, fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 800, color: '#ffffff', align: 'center' }),
      L({ type: 'text', name: 'Side Stat', x: Math.round(w * 0.70), y: Math.round(h * 0.36), w: Math.round(w * 0.28), h: 180, text: '२०८३\nविशेष', fontFamily: 'Akshar', fontSize: 78, fontWeight: 700, color: '#0f172a', align: 'center', lineHeight: 1.0 }),
      L({ type: 'text', name: 'Footer', x: 68, y: h - 82, w: Math.round(w * 0.58), h: 38, text: footer, fontFamily: 'Anek Devanagari', fontSize: 21, fontWeight: 600, color: '#cbd5e1', align: 'left' }),
    ],
  };
}

function makeQuotePoster(opts) {
  const { id, name, category, keywords, w = 1080, h = 1080, ratio = '1:1', group = 'square', quote, author, tag, pal, font = 'Tiro Devanagari Hindi', photo } = opts;
  return {
    id, name, category, keywords, width: w, height: h, ratio, group,
    previewImg: photo,
    bg: photo ? { type: 'image', color: pal.bg2, src: photo, fit: 'cover' } : { type: 'gradient', color: pal.bg1, color2: pal.bg2, angle: 145 },
    layers: [
      ...(photo ? [L({ type: 'overlay', name: 'Veil', x: 0, y: 0, w, h, gradient: `linear-gradient(180deg, ${pal.bg2}cc 0%, ${pal.bg2}88 55%, ${pal.bg2}e8 100%)` })] : []),
      L({ type: 'shape', name: 'Border Frame', x: 58, y: 58, w: w - 116, h: h - 116, shapeId: 'rect', fill: 'transparent', stroke: pal.accent, strokeWidth: 2, opacity: 0.45 }),
      L({ type: 'text', name: 'Mark', x: 108, y: 120, w: 120, h: 120, text: '“', fontFamily: 'Playfair Display', fontSize: 168, fontWeight: 800, color: pal.accent, align: 'left' }),
      L({ type: 'text', name: 'Quote', x: 112, y: Math.round(h * 0.28), w: w - 224, h: 360, text: quote, fontFamily: font, fontSize: h > 1200 ? 60 : 54, fontWeight: 400, color: pal.light ? '#1c1917' : '#ffffff', align: 'center', lineHeight: 1.5 }),
      L({ type: 'shape', name: 'Rule', x: Math.round(w / 2 - 70), y: h - 250, w: 140, h: 3, shapeId: 'rect', fill: pal.accent }),
      L({ type: 'text', name: 'Author', x: 120, y: h - 216, w: w - 240, h: 52, text: author, fontFamily: 'Kalam', fontSize: 34, fontWeight: 700, color: pal.accent, align: 'center' }),
      L({ type: 'text', name: 'Tag', x: 120, y: h - 114, w: w - 240, h: 36, text: `${tag}  •  Akshar Studio`, fontFamily: 'Anek Devanagari', fontSize: 20, fontWeight: 600, color: pal.sub, align: 'center' }),
    ],
  };
}

// ─── RICH AUTHENTIC NEPALI DATA POOLS ─────────────────────────────────
const FESTIVALS = [
  ['बडादशैं शुभकामना', 'विजयादशमी २०८३', 'माता नवदुर्गाको कृपाले सुख, शान्ति र समृद्धिको कामना।', PHOTOS.dashain],
  ['शुभ विजयादशमी', 'टीका र जमराको पर्व', 'असत्यमाथि सत्यको विजयको हार्दिक मंगलमय शुभकामना।', PHOTOS.dashainMandala],
  ['शुभ दीपावली', 'तिहार २०८३', 'दियोको प्रकाशझैँ जीवन सदैव उज्यालो र सुखी रहोस्।', PHOTOS.tihar],
  ['भाइटीका शुभकामना', 'स्नेह र समर्पणको पर्व', 'दाजुभाइ तथा दिदीबहिनीबीचको अटुट माया सधैं रहोस्।', PHOTOS.tihar],
  ['लक्ष्मी पूजा शुभकामना', 'धनधान्य र ऐश्वर्य', 'माता लक्ष्मीको कृपाले घरमा सदैव सुख–समृद्धि छाओस्।', PHOTOS.tihar],
  ['शुभ छठ पर्व', 'सूर्य उपासनाको महापर्व', 'छठी माता र सूर्यदेवको कृपाले सु-स्वास्थ्य प्राप्त होस्।', PHOTOS.chhath],
  ['फागु पूर्णिमा (होली)', 'रङ्गहरूको पर्व', 'आपसी सद्भाव, मित्रता र रङ्गिन खुसीको शुभकामना।', PHOTOS.dashainMandala],
  ['माघे संक्रान्ति', 'माघी पर्व २०८३', 'नयाँ ऊर्जा, स्वास्थ्य र पारिवारिक सुखको हार्दिक कामना।', PHOTOS.himalaya],
  ['हरितालिका तीज', 'सौभाग्य र विश्वास', 'सबै दिदीबहिनीहरूमा सुख, शान्ति र सौभाग्यको कामना।', PHOTOS.dashainMandala],
  ['जनै पूर्णिमा', 'रक्षाबन्धन २०८३', 'स्नेह, विश्वास र सुरक्षाको पवित्र बन्धनको शुभकामना।', PHOTOS.tihar],
  ['कृष्ण जन्माष्टमी', 'श्रीकृष्णको पावन जन्मोत्सव', 'धर्म, प्रेम र ज्ञानको मार्गमा सधैं अघि बढ्न सकियोस्।', PHOTOS.himalaya],
  ['महाशिवरात्रि', 'ॐ नमः शिवाय', 'भगवान शिवको कृपाले सकारात्मक ऊर्जा र शान्ति मिलोस्।', PHOTOS.lotus],
  ['बुद्ध जयन्ती', 'शान्ति र करुणाका दूत', 'विश्वभर शान्ति, अहिंसा र मैत्रीको सन्देश फैलियोस्।', PHOTOS.himalaya],
  ['रामनवमी शुभकामना', 'मर्यादा पुरुषोत्तम श्रीराम', 'सत्य, मर्यादा र धर्मको पथमा सधैं अग्रसर रहौं।', PHOTOS.dashain],
  ['ग्याल्पो ल्होसार', 'नयाँ वर्षको शुभकामना', 'सुख, शान्ति, प्रगति र सु-स्वास्थ्यको मंगलमय कामना।', PHOTOS.himalaya],
  ['तमु ल्होसार', '१५ पुस २०८३', 'एकता, सद्भाव र सांस्कृतिक गौरवको हार्दिक शुभकामना।', PHOTOS.himalaya],
  ['सोनाम ल्होसार', 'माघ शुक्ल प्रतिपदा', 'समृद्धि, खुसी र दीर्घायुको हार्दिक मंगलमय कामना।', PHOTOS.himalaya],
  ['नयाँ वर्ष २०८४', 'वैशाख १, २०८४', 'नयाँ आशा, नयाँ लक्ष्य र अपार सफलताको शुभकामना।', PHOTOS.himalaya],
  ['आमाको मुख हेर्ने दिन', 'मातातीर्थ औंसी', 'ममताकी खानी सम्पूर्ण आमाहरूमा हार्दिक नमन।', PHOTOS.weddingGold],
  ['बुबाको मुख हेर्ने दिन', 'कुशे औंसी', 'परिवारका आधारस्तम्भ सम्पूर्ण बुबाहरूमा सादर नमन।', PHOTOS.weddingGold],
  ['इद मुबारक', 'खुसी र भाइचारा', 'सबैमा शान्ति, समृद्धि र आपसी सद्भावको शुभकामना।', PHOTOS.tihar],
  ['क्रिसमस शुभकामना', 'Merry Christmas', 'प्रेम, शान्ति र उत्सवको हार्दिक मंगलमय शुभकामना।', PHOTOS.birthday],
  ['उधौली तथा यःमरि पुन्हि', 'मौलिक पर्व २०८३', 'नेपाली विविधता र एकताको हार्दिक शुभकामना।', PHOTOS.dashainMandala],
  ['उभौली पर्व', 'प्रकृति पूजाको पर्व', 'अन्न, सहकाल र समृद्धिको हार्दिक शुभकामना।', PHOTOS.himalaya],
  ['सरस्वती पूजा', 'वसन्त पञ्चमी', 'विद्या, बुद्धि र कलाकी देवी सरस्वतीको कृपा मिलोस्।', PHOTOS.weddingGold],
  ['घोडेजात्रा शुभकामना', 'काठमाडौंको मौलिक पर्व', 'सबैमा सु-स्वास्थ्य, उल्लास र समृद्धिको शुभकामना।', PHOTOS.dashain],
  ['गाईजात्रा', 'सद्भाव र व्यङ्ग्य पर्व', 'दिवंगत आत्माको शान्ति र समाजमा हाँसो छाइरहोस्।', PHOTOS.lotus],
  ['इन्द्रजात्रा', 'जीवित देवी कुमारी', 'ऐतिहासिक र सांस्कृतिक गौरवको हार्दिक शुभकामना।', PHOTOS.dashainMandala],
  ['काग तिहार', 'सूचना र सद्भाव', 'यमपञ्चकको प्रथम दिनको हार्दिक शुभकामना।', PHOTOS.tihar],
  ['कुकुर तिहार', 'बफादारी र प्रेम', 'प्राणी जगतप्रतिको दया र प्रेम सधैं रहिरहोस्।', PHOTOS.tihar],
];

const RASHIS = [
  ['♈', 'मेष', 'Aries', 'नयाँ कार्यमा उत्साह र आर्थिक लाभको शुभ योग छ।'],
  ['♉', 'वृष', 'Taurus', 'पारिवारिक मेलमिलाप र व्यवसायिक स्थिरता रहनेछ।'],
  ['♊', 'मिथुन', 'Gemini', 'बौद्धिक कार्यमा सफलता र मित्रहरूको पूर्ण साथ।'],
  ['♋', 'कर्कट', 'Cancer', 'धैर्यताले काम बन्नेछ; स्वास्थ्यमा ध्यान दिनुहोला।'],
  ['♌', 'सिंह', 'Leo', 'नेतृत्व क्षमता बढ्ने र सम्मान प्राप्त हुने दिन।'],
  ['♍', 'कन्या', 'Virgo', 'योजनाबद्ध प्रयासबाट उल्लेखनीय प्रगति हासिल होला।'],
  ['♎', 'तुला', 'Libra', 'सम्बन्धमा मधुरता र नयाँ अवसरको ढोका खुल्नेछ।'],
  ['♏', 'वृश्चिक', 'Scorpio', 'मेहनतको मीठो फल मिल्ने; यात्राको शुभ संकेत।'],
  ['♐', 'धनु', 'Sagittarius', 'अध्ययन, धर्म र शुभ कार्यमा मन रमाउने समय।'],
  ['♑', 'मकर', 'Capricorn', 'कार्यक्षेत्रमा नयाँ जिम्मेवारी र विश्वास बढ्नेछ।'],
  ['♒', 'कुम्भ', 'Aquarius', 'रचनात्मक सोच र प्रविधि कार्यमा विशेष सफलता।'],
  ['♓', 'मीन', 'Pisces', 'आध्यात्मिक शान्ति र आर्थिक पक्ष सुधार हुने दिन।'],
];

const MANTRAS = [
  ['गायत्री महामन्त्र', 'ॐ भूर्भुवः स्वः\nतत्सवितुर्वरेण्यं\nभर्गो देवस्य धीमहि\nधियो यो नः प्रचोदयात् ॥', 'सद्बुद्धि र उज्यालो मार्गको कामना'],
  ['महामृत्युञ्जय मन्त्र', 'ॐ त्र्यम्बकं यजामहे\nसुगन्धिं पुष्टिवर्धनम्\nउर्वारुकमिव बन्धनान्\nमृत्योर्मुक्षीय मामृतात् ॥', 'सु-स्वास्थ्य र दीर्घायुको प्रार्थना'],
  ['शान्ति मन्त्र', 'सर्वे भवन्तु सुखिनः\nसर्वे सन्तु निरामयाः\nसर्वे भद्राणि पश्यन्तु\nमा कश्चिद्दुःखभाग्भवेत् ॥', 'संसारभरि सुख र शान्तिको कामना'],
  ['गणेश वन्दना', 'वक्रतुण्ड महाकाय\nसूर्यकोटि समप्रभ\nनिर्विघ्नं कुरु मे देव\nसर्वकार्येषु सर्वदा ॥', 'सबै शुभ कार्य निर्विघ्न सम्पन्न होस्'],
  ['शिव पञ्चाक्षर', 'ॐ नमः शिवाय\nशान्तं पद्मासनस्थं\nत्रिनेत्रं शूलपाणिनम्\nनमामि पार्वतीपतिम् ॥', 'मनको शान्ति र सकारात्मक ऊर्जा'],
  ['विष्णु स्तोत्र', 'ॐ नमो भगवते\nवासुदेवाय नमः\nशान्ताकारं भुजगशयनं\nपद्मनाभं सुरेशम् ॥', 'भक्ति, श्रद्धा र धैर्यको प्रतीक'],
  ['सरस्वती वन्दना', 'या कुन्देन्दुतुषारहार\nधवला या शुभ्रवस्त्रावृता\nया वीणावरदण्डमण्डितकरा\nसरस्वती नमो नमः ॥', 'विद्या, विवेक र संगीतकी देवी'],
  ['हनुमान स्तुति', 'मनोजवं मारुततुल्यवेगं\nजितेन्द्रियं बुद्धिमतां वरिष्ठम्\nवातात्मजं वानरयूथमुख्यं\nश्रीरामदूतं शरणं प्रपद्ये ॥', 'साहस, बल र समर्पणको भाव'],
];

const QUOTES = [
  ['सफलताको लागि ठूलो सपना होइन,\nहरेक दिनको सानो तर निरन्तर\nप्रयास आवश्यक हुन्छ।', '— प्रेरक विचार'],
  ['जुन दिन तपाईंले बहाना बनाउन\nछोड्नुहुन्छ, त्यही दिनबाट\nसफलताको यात्रा सुरु हुन्छ।', '— नेपाली सुविचार'],
  ['परिश्रम कहिल्यै खेर जाँदैन,\nधैर्य र इमान्दारिता नै\nसबैभन्दा ठूलो पूँजी हो।', '— अनमोल वचन'],
  ['सकारात्मक सोच र शान्त मनले\nजस्तोसुकै कठिन बाटोलाई पनि\nसहज बनाइदिन्छ।', '— दैनिक प्रेरणा'],
  ['आफ्नो मूल्य अरूको तालीबाट होइन,\nआफ्नो कर्म र चरित्रबाट\nतय गर्नुहोस्।', '— जीवन दर्शन'],
  ['उज्यालो देख्नका लागि पहिले\nआफैंभित्रको अँध्यारोलाई\nजलाएर हटाउनुपर्छ।', '— दार्शनिक भनाइ'],
  ['अर्कासँग तुलना गरेर समय\nनफाल्नुहोस्; तपाईंको यात्रा\nआफैंमा अद्वितीय छ।', '— आत्मविकास'],
  ['विनम्रता कमजोरी होइन,\nयो त परिपक्व र महान्\nव्यक्तित्वको पहिचान हो।', '— सदाचार'],
  ['ज्ञान त्यो हो जसले अहङ्कार होइन,\nसेवा, करुणा र समझदारी\nबढाउँछ।', '— गुरु वाणी'],
  ['जति ठूलो लक्ष्य हुन्छ,\nत्यति नै बलियो तयारी र\nनिरन्तर अनुशासन चाहिन्छ।', '— लक्ष्य मार्ग'],
  ['हिजोको अनुभवबाट सिक्नुहोस्,\nआज पूर्ण मनले बाँच्नुहोस्,\nभोलिको लागि आशा राख्नुहोस्।', '— शुभ प्रभात'],
  ['साँचो धन पैसा मात्र होइन,\nराम्रो स्वास्थ्य, शान्त मन र\nअसल सम्बन्धहरू हुन्।', '— जीवन सत्य'],
];

const DESTINATIONS = [
  ['सगरमाथा आधारशिविर', 'रु. ३८,९९९', '१२ दिन · नेपाल'],
  ['अन्नपूर्ण सर्किट ट्रेक', 'रु. २४,९९९', '१० दिन · मनाङ–मुस्ताङ'],
  ['मुस्ताङ रोयल टुर', 'रु. १५,९९९', '५ दिन · जोमसोम–मुक्तिनाथ'],
  ['रारा ताल स्वर्ग यात्रा', 'रु. २२,५००', '७ दिन · मुगु'],
  ['पोखरा र फेवा ताल', 'रु. ७,९९९', '३ दिन · कास्की'],
  ['इलाम चिया बगान टुर', 'रु. ९,५००', '४ दिन · इलाम–श्रीअन्तु'],
  ['चितवन जंगल सफारी', 'रु. ११,९९९', '३ दिन · सौराहा'],
  ['लुम्बिनी शान्ति यात्रा', 'रु. ८,९९९', '३ दिन · रुपन्देही'],
  ['गोसाइँकुण्ड पदयात्रा', 'रु. १०,५००', '४ दिन · रसुवा'],
  ['पाथीभरा दर्शन यात्रा', 'रु. ११,२००', '४ दिन · ताप्लेजुङ'],
];

const FOODS = [
  ['तातो स्टिम मोमो', 'रु. १२०', 'चिकेन / बफ / भेज अचारसँग'],
  ['थकाली खाना सेट', 'रु. ३८०', 'गुन्द्रुक, दाल, घ्यु र अचार'],
  ['नेवारी खाजा सेट', 'रु. २६०', 'छोयला, बारा, चिउरा र आलु'],
  ['झोल मोमो स्पेशल', 'रु. १५०', 'पिरो गोलभेडा–तिल झोलसँग'],
  ['मटन सेकुवा प्लेट', 'रु. ३२०', 'भुटेको चिउरा र मुलाको अचार'],
  ['सेलरोटी र अचार', 'रु. ९०', 'शुद्ध घ्युमा बनेको ताजा'],
  ['मट्का चिया & स्न्याक्स', 'रु. ८०', 'इलामेली सुगन्धित चिया'],
  ['क्रन्ची फ्राइड मोमो', 'रु. १६०', 'विशेष स्पाइसी ससको साथ'],
];

const NEWS_HEADLINES = [
  ['अर्थतन्त्र', 'नेपालको पर्यटन क्षेत्रमा कीर्तिमानी सुधार, होटल व्यवसायमा उत्साह !'],
  ['प्रविधि', 'नेपाली युवाहरूले बनाए विश्वस्तरीय AI र डिजाइन प्लेटफर्म !'],
  ['शिक्षा', 'डिजिटल शिक्षा र सीप विकासमा नयाँ राष्ट्रिय अभियान सुरु !'],
  ['खेलकुद', 'कीर्तिपुर मैदानमा ऐतिहासिक क्रिकेट विजय, दर्शकको अपार उल्लास !'],
  ['मौसम', 'उच्च पहाडी तथा हिमाली भेगमा हल्का हिमपात र वर्षाको सम्भावना !'],
  ['विकास', 'काठमाडौं उपत्यकामा हरियाली र सफा सडक अभियान तीव्र !'],
  ['संस्कृति', 'विश्व सम्पदा सूचीका स्थलहरूमा सांस्कृतिक महोत्सवको तयारी !'],
  ['स्वास्थ्य', 'देशभर नि:शुल्क स्वास्थ्य परीक्षण र रक्तदान अभियान सम्पन्न !'],
];

const EVENTS = [
  ['नेपाली सांगीतिक साँझ', 'माघ १०, २०८३ · प्रज्ञा भवन'],
  ['लोक दोहोरी महोत्सव', 'फागुन ४, २०८३ · टुँडिखेल'],
  ['पोखरा सडक उत्सव', 'पुष १६, २०८३ · लेकसाइड'],
  ['काठमाडौं कला प्रदर्शनी', 'माघ २२, २०८३ · बबरमहल'],
  ['साहित्य तथा कविता वाचन', 'फागुन १२, २०८३ · विराटनगर'],
  ['युवा उद्यमी सम्मेलन', 'चैत ५, २०८३ · सोल्टी होटल'],
  ['रक ब्याण्ड लाइभ नाइट', 'माघ १८, २०८३ · ठमेल'],
  ['नृत्य तथा नाट्य महोत्सव', 'फागुन २०, २०८३ · मण्डला थिएटर'],
];

const EDU_TOPICS = [
  ['पढाइमा ध्यान बढाउने ३ सूत्र', 'पोमोडोरो · नोट्स · नियमित अभ्यास'],
  ['अंग्रेजी बोल्ने ५ सरल तरिका', 'दैनिक अभ्यास · सुन्ने · उच्चारण'],
  ['आत्मविश्वास विकासका नियम', 'सकारात्मक सोच · तयारी · धैर्य'],
  ['बचत र बजेट व्यवस्थापन', '५०% आवश्यकता · ३०% इच्छा · २०% बचत'],
  ['स्वास्थ्यको लागि बिहानी बानी', 'पानी · योग · पौष्टिक खाजा'],
  ['प्रभावकारी समय व्यवस्थापन', 'प्राथमिकता · सूची · विश्राम'],
  ['कम्प्युटर सीप सिकौं', 'टाइपिङ · डिजाइन · कार्यालय सीप'],
  ['परीक्षाको तनाव घटाउने उपाय', 'निन्द्रा · पुनरावृत्ति · आत्मविश्वास'],
];

const MONTHS_BS = ['बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कार्तिक', 'मंसिर', 'पुष', 'माघ', 'फागुन', 'चैत'];
const TITHIS = ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा', 'औँसी'];

const DEV = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const neNum = (n) => String(n).replace(/[0-9]/g, (d) => DEV[+d]);

export function buildGeneratedTemplates(targetTotal = 550, existingCount = 0) {
  const out = [];
  const need = Math.max(0, targetTotal - existingCount);
  let i = 0;

  const push = (tpl) => {
    if (out.length < need) { out.push(tpl); i++; }
  };

  // 1. Nepali Festivals (50 unique variants across photo/framed/split/editorial)
  FESTIVALS.forEach(([title, sub, wish, photo], idx) => {
    const pal = PALETTES[idx % PALETTES.length];
    const font = DISPLAY_FONTS[idx % DISPLAY_FONTS.length];
    if (idx % 3 === 0) {
      push(makeEditorialPhotoCard({
        id: `gen_fest_${idx}_ed`, name: `${title} — Editorial`, category: CAT.FESTIVAL,
        keywords: `festival chadparba shubhakamana ${title} ${sub}`, photo, kicker: sub, title, body: wish,
        footer: 'तपाईंको नाम / परिवार  •  Akshar', pal, font, align: idx % 2 === 0 ? 'left' : 'center',
      }));
    } else if (idx % 3 === 1) {
      push(makeFramedPortraitCard({
        id: `gen_fest_${idx}_fr`, name: `${title} — Photo Card`, category: CAT.FESTIVAL,
        keywords: `festival photo frame card ${title} ${sub}`, tag: sub, title, body: wish,
        sender: '— तपाईंको नाम / संस्था', pal, font, circle: true,
      }));
    } else {
      push(makeEditorialPhotoCard({
        id: `gen_fest_${idx}_sq`, name: `${title} — Square Post`, category: CAT.FESTIVAL,
        keywords: `festival square instagram ${title}`, w: 1080, h: 1080, ratio: '1:1', group: 'square',
        photo, kicker: sub, title, body: wish, footer: 'हार्दिक शुभकामना  •  Akshar', pal, font, align: 'center',
      }));
    }
  });
  // Extra 20 Festival Story / Banner variations
  FESTIVALS.slice(0, 20).forEach(([title, sub, wish, photo], idx) => {
    const pal = PALETTES[(idx + 4) % PALETTES.length];
    push(makeEditorialPhotoCard({
      id: `gen_fest_st_${idx}`, name: `${title} — Story 9:16`, category: CAT.FESTIVAL,
      keywords: `festival story reels 9:16 ${title}`, w: 1080, h: 1920, ratio: '9:16', group: 'portrait',
      photo, kicker: sub, title, body: wish, footer: '— तपाईंको परिवारजन', pal, font: DISPLAY_FONTS[(idx + 2) % DISPLAY_FONTS.length], align: 'center',
    }));
  });

  // 2. Daily Patro & Tithi (26 unique Swiss calendar designs)
  for (let k = 0; k < 26; k++) {
    const month = MONTHS_BS[k % 12];
    const day = (k % 29) + 1;
    const tithi = TITHIS[k % TITHIS.length];
    const pal = PALETTES[(k * 3 + 7) % PALETTES.length];
    push(makeSwissGridCard({
      id: `gen_patro_${k}`, name: `${month} ${neNum(day)} — ${tithi} पात्रो`, category: CAT.PATRO,
      keywords: `patro calendar tithi panchang ${month} ${tithi}`,
      badge: 'दैनिक पात्रो तथा पञ्चाङ्ग', bigNum: neNum(day), title: `${month}\n२०८३`,
      subtitle: `${tithi} तिथि`,
      rows: `•  तिथि : ${tithi}\n•  सूर्योदय : बिहान ०६:${neNum(40 + (k % 19))}\n•  सूर्यास्त : साँझ ०५:${neNum(10 + (k % 45))}\n•  शुभ साइत : बिहान ११:${neNum(15 + (k % 30))}\n•  चन्द्र राशि : ${RASHIS[k % 12][1]}`,
      footer: 'Akshar दैनिक पात्रो  •  aksharlabs.studio', pal,
    }));
  }

  // 3. Religious, Spiritual & Astrology — STRICTLY includes ALL Rashifal! (~64 designs)
  // 3a. 24 Individual Rashi Daily / Monthly Cards
  RASHIS.forEach(([sym, rNe, rEn, pred], idx) => {
    const pal = PALETTES[(idx + 1) % PALETTES.length];
    push(makeQuotePoster({
      id: `gen_rashi_d_${idx}`, name: `${rNe} राशि — दैनिक राशिफल`, category: CAT.DHARMIK,
      keywords: `rashifal horoscope astrology ${rNe} ${rEn} dainik`,
      tag: `${sym} ${rNe} (${rEn})`, quote: `${rNe} राशिफल\n\n${pred}`,
      author: 'आजको शुभ समय र मार्गदर्शन', pal, font: 'Anek Devanagari',
    }));
    const pal2 = PALETTES[(idx + 6) % PALETTES.length];
    push(makeSwissGridCard({
      id: `gen_rashi_m_${idx}`, name: `${rNe} राशि — मासिक भविष्यफल`, category: CAT.DHARMIK,
      keywords: `rashifal monthly astrology ${rNe} ${rEn} masik`,
      badge: 'मासिक राशिफल तथा ज्योतिष', bigNum: sym, title: `${rNe}\nराशि`,
      subtitle: rEn,
      rows: `•  स्वास्थ्य : मध्यम र सकारात्मक\n•  आर्थिक : लाभ र बचतको योग\n•  काम / व्यापार : नयाँ अवसर मिल्ने\n•  प्रेम / परिवार : आपसी समझदारी बढ्ने\n•  शुभ दिन : आइतबार / बिहीबार`,
      footer: 'Akshar ज्योतिष  •  धार्मिक तथा आध्यात्मिक', pal: pal2, font: 'Noto Sans Devanagari',
    }));
  });
  // 3b. 16 Mantra / Shloka / Stotra Posters
  MANTRAS.forEach(([mTitle, mBody, mSub], idx) => {
    const pal = PALETTES[(idx + 0) % PALETTES.length];
    push(makeQuotePoster({
      id: `gen_mantra_${idx}`, name: `${mTitle} — श्लोक`, category: CAT.DHARMIK,
      keywords: `mantra shloka stotra dharmik spiritual ${mTitle}`,
      tag: mTitle, quote: mBody, author: mSub, pal, font: 'Tiro Devanagari Sanskrit',
      photo: idx % 2 === 0 ? PHOTOS.dashainMandala : PHOTOS.tihar,
    }));
    push(makeEditorialPhotoCard({
      id: `gen_mantra_p_${idx}`, name: `${mTitle} — Portrait`, category: CAT.DHARMIK,
      keywords: `mantra deity puja dharmik ${mTitle}`, photo: idx % 2 === 0 ? PHOTOS.lotus : PHOTOS.dashain,
      kicker: 'दैनिक धार्मिक साधना', title: mTitle, body: mSub, footer: 'ॐ शान्तिः शान्तिः शान्तिः  •  Akshar',
      pal: PALETTES[(idx + 5) % PALETTES.length], font: 'Rozha One', align: 'center',
    }));
  });
  // 3c. 16 Ekadashi / Purnima / Aunsi / Shubha Sait / Graha-Nakshatra Posters
  const DHARMIK_EVENTS = [
    ['सफला एकादशी', 'पौष कृष्ण पक्ष'], ['पुत्रदा एकादशी', 'पौष शुक्ल पक्ष'], ['मोक्षदा एकादशी', 'मार्ग शुक्ल पक्ष'],
    ['पौष पूर्णिमा', 'स्वस्थानी व्रत आरम्भ'], ['माघी पूर्णिमा', 'स्नान तथा दान पर्व'], ['शरद पूर्णिमा', 'अमृत वर्षा रात'],
    ['दर्श श्राद्ध / औँसी', 'पितृ तर्पण तिथि'], ['सोमवती औँसी', 'पुण्य स्नान पर्व'], ['मंगल ग्रह शान्ति', 'ग्रह तथा नक्षत्र योग'],
    ['गुरु पूर्णिमा योग', 'शुभ साइत विशेष'], ['विवाह शुभ साइत', 'माघ – फाल्गुन २०८३'], ['गृहप्रवेश मुहूर्त', 'शुभ पञ्चाङ्ग विशेष'],
    ['अन्नप्राशन साइत', 'बालक–बालिका शुभ दिन'], ['व्रतबन्ध मुहूर्त', 'वैदिक पञ्चाङ्ग'], ['सत्यनारायण पूजा', 'धार्मिक निमन्त्रणा'],
    ['रुद्राभिषेक अनुष्ठान', 'शिव कृपा विशेष'],
  ];
  DHARMIK_EVENTS.forEach(([title, sub], idx) => {
    push(makeFramedPortraitCard({
      id: `gen_dh_${idx}`, name: `${title} — धार्मिक पोस्टर`, category: CAT.DHARMIK,
      keywords: `dharmik vrat puja ekadashi purnima sait panchang ${title}`,
      tag: sub, title, body: 'पूजा, व्रत तथा धार्मिक विधिका लागि शुद्ध र पावन दिन।',
      sender: 'Akshar धार्मिक तथा ज्योतिष', pal: PALETTES[(idx + 9) % PALETTES.length], font: 'Jaini', circle: true,
    }));
  });

  // 4. Nepali Culture & Tradition (24)
  const CULTURES = [
    'लाखे नाच परम्परा', 'नेवारी म्हः पूजा', 'ढिकी र जाँतो संस्कृति', 'ढाका टोपी दिवस', 'मादल र सारङ्गी धुन',
    'पञ्चेबाजा सांस्कृतिक गौरव', 'हिमाली लोसार पर्व', 'मिथिला कला र चित्रकला', 'थारु संस्कृति र झम्टा', 'सोरठी र मारुनी नाच',
    'गुन्‍यु चोली र दौरा सुरुवाल', 'मल्लकालीन काष्ठकला',
  ];
  CULTURES.forEach((cTitle, idx) => {
    push(makeEditorialPhotoCard({
      id: `gen_cul_${idx}_a`, name: `${cTitle} — Poster`, category: CAT.CULTURE,
      keywords: `culture tradition parampara nepal ${cTitle}`, photo: idx % 2 === 0 ? PHOTOS.dashainMandala : PHOTOS.himalaya,
      kicker: 'नेपाली संस्कृति तथा परम्परा', title: cTitle, body: 'हाम्रो मौलिक पहिचान, कला र पुर्ख्यौली सम्पदाको सम्मान गरौं।',
      footer: 'हाम्रो गौरव  •  Akshar', pal: PALETTES[idx % PALETTES.length], font: DISPLAY_FONTS[idx % DISPLAY_FONTS.length], align: 'center',
    }));
    push(makeQuotePoster({
      id: `gen_cul_${idx}_b`, name: `${cTitle} — Square`, category: CAT.CULTURE,
      keywords: `culture heritage square ${cTitle}`, quote: `${cTitle}\n\nसम्पदा र परम्परा नै\nनेपालको जीवित आत्मा हो।`,
      author: '— नेपाली सांस्कृतिक गौरव', tag: 'संस्कृति विशेष', pal: PALETTES[(idx + 3) % PALETTES.length], font: 'Tiro Devanagari Hindi',
    }));
  });

  // 5. Wedding & Invitation Cards (24)
  const INVITES = [
    'शुभ विवाह निमन्त्रणा', 'साही विवाह कार्ड', 'हार्दिक निमन्त्रणा', 'Save The Date', 'प्रीतिभोज निमन्त्रणा',
    'जन्ती स्वागत कार्ड', 'शुभ लगन पत्र', 'व्रतबन्ध निमन्त्रणा', 'पास्नी / अन्नप्राशन', 'न्वारन निमन्त्रणा',
    'गृहप्रवेश निमन्त्रणा', 'सगाई / इन्गेजमेन्ट',
  ];
  INVITES.forEach((inv, idx) => {
    push(makeFramedPortraitCard({
      id: `gen_wed_${idx}_a`, name: `${inv} — Classic`, category: CAT.WEDDING,
      keywords: `wedding bihe invitation nimantrana ${inv}`,
      tag: '॥ श्री गणेशाय नमः ॥', title: inv, body: 'यहाँ र यहाँको परिवारलाई हार्दिक निमन्त्रणा व्यक्त गर्दछौं।',
      sender: 'मिति: २०८३ माघ १५  •  काठमाडौं', pal: idx % 2 === 0 ? PALETTES[4] : PALETTES[0], font: 'Rozha One', circle: idx % 2 === 0,
    }));
    push(makeEditorialPhotoCard({
      id: `gen_wed_${idx}_b`, name: `${inv} — Lokta / Gold`, category: CAT.WEDDING,
      keywords: `wedding lokta gold ivory ${inv}`, photo: idx % 2 === 0 ? PHOTOS.lokta : PHOTOS.weddingGold,
      kicker: 'सादर निमन्त्रणा', title: inv, body: 'वि.सं. २०८३ माघ १५, शनिबार\nसोल्टी होटल, काठमाडौं',
      footer: 'दर्शनाभिलाषी: सम्पूर्ण परिवारजन', pal: PALETTES[4], font: 'Amita', align: 'center',
    }));
  });

  // 6. Birthday & Special Occasions (28)
  const OCCASIONS = [
    'जन्मदिन शुभकामना', 'Happy Birthday', 'वैवाहिक वर्षगाँठ', 'हार्दिक बधाई', 'बधाई तथा शुभकामना',
    'सफलताको बधाई', 'स्नातक बधाई', 'पदोन्नति बधाई', 'विदाई तथा सम्मान', 'हार्दिक स्वागत',
    'हार्दिक श्रद्धाञ्जली', 'वार्षिक पुण्यतिथि', 'स्वास्थ्यलाभको कामना', 'नयाँ यात्राको शुभकामना',
  ];
  OCCASIONS.forEach((occ, idx) => {
    push(makeFramedPortraitCard({
      id: `gen_occ_${idx}_a`, name: `${occ} — Portrait Frame`, category: CAT.BIRTHDAY,
      keywords: `birthday anniversary badhai shraddhanjali ${occ}`,
      tag: 'विशेष अवसर', title: occ, body: 'तपाईंको आगामी यात्रा सुखमय, सफल र मंगलमय बनोस्।',
      sender: '— परिवार तथा शुभचिन्तक', pal: PALETTES[(idx + 2) % PALETTES.length], font: idx % 2 === 0 ? 'Jaini' : 'Amita', circle: true,
    }));
    push(makeEditorialPhotoCard({
      id: `gen_occ_${idx}_b`, name: `${occ} — Studio Photo`, category: CAT.BIRTHDAY,
      keywords: `occasion photo frame ${occ}`, photo: occ.includes('श्रद्धाञ्जली') || occ.includes('पुण्यतिथि') ? PHOTOS.lotus : PHOTOS.birthday,
      kicker: 'विशेष शुभकामना', title: occ, body: 'सुख, शान्ति, दीर्घायु र सफलताको हार्दिक कामना।',
      footer: 'Akshar Studio', pal: PALETTES[(idx + 9) % PALETTES.length], font: 'Rozha One', align: 'center',
    }));
  });

  // 7. Social Media Posts (24)
  for (let s = 0; s < 24; s++) {
    const pal = PALETTES[s % PALETTES.length];
    const topics = ['डिजिटल टिप्स', 'स्वस्थ जीवन', 'नेपाली भाषा', 'सिर्जनात्मक सोच', 'टेक अपडेट', 'करियर सल्लाह'];
    const topic = topics[s % topics.length];
    push(makeSplitAccentCard({
      id: `gen_soc_${s}`, name: `${topic} — Social Post #${s + 1}`, category: CAT.SOCIAL,
      keywords: `social media post carousel ${topic}`, tag: `${topic}  •  0${(s % 5) + 1}`,
      title: `${topic}\nमहत्त्वपूर्ण\nजानकारी`, body: 'सरल, स्पष्ट र प्रभावशाली डिजाइनमार्फत आफ्नो सन्देश सबैसामु पुर्‍याउनुहोस्।',
      cta: 'स्वाइप गर्नुहोस् →', footer: '@aksharlabs.studio', pal, font: DISPLAY_FONTS[s % DISPLAY_FONTS.length],
      photo: s % 3 === 0 ? PHOTOS.himalaya : undefined,
    }));
  }

  // 8. Inspirational Nepali Quotes (30)
  QUOTES.forEach(([q, auth], idx) => {
    push(makeQuotePoster({
      id: `gen_q_${idx}_a`, name: `प्रेरक भनाइ #${idx + 1} — Dark`, category: CAT.QUOTES,
      keywords: `quote motivation inspiration nepali bhanai ${auth}`, quote: q, author: auth, tag: 'प्रेरक विचार',
      pal: PALETTES[idx % PALETTES.length], font: 'Tiro Devanagari Hindi',
    }));
    push(makeQuotePoster({
      id: `gen_q_${idx}_b`, name: `नेपाली सुविचार #${idx + 1} — Photo`, category: CAT.QUOTES,
      keywords: `quote himalaya minimal ${auth}`, w: 1080, h: 1350, ratio: '4:5', group: 'portrait',
      quote: q, author: auth, tag: 'दैनिक प्रेरणा', pal: PALETTES[(idx + 4) % PALETTES.length], font: 'Tiro Devanagari Hindi', photo: PHOTOS.himalaya,
    }));
  });
  for (let extra = 0; extra < 6; extra++) {
    const [q, auth] = QUOTES[extra];
    push(makeQuotePoster({
      id: `gen_q_iv_${extra}`, name: `साहित्य उद्धरण #${extra + 1} — Ivory`, category: CAT.QUOTES,
      keywords: 'quote minimal ivory sahitya kavita', quote: q, author: auth, tag: 'नेपाली साहित्य',
      pal: PALETTES[4], font: 'Kalam',
    }));
  }

  // 9. Business Ads & Brand Promotion (30)
  FOODS.forEach(([dish, price, desc], idx) => {
    push(makeSplitAccentCard({
      id: `gen_biz_food_${idx}`, name: `${dish} — Food Ad`, category: CAT.BUSINESS,
      keywords: `food menu business ad promo momo restaurant ${dish}`,
      tag: 'आजको विशेष स्वाद', title: dish, body: `${desc}\nमात्र ${price} बाट सुरु !`,
      cta: 'अहिले अर्डर गर्नुहोस्', footer: '☎ ९८०-०००-००००  •  काठमाडौं', pal: PALETTES[(idx + 5) % PALETTES.length],
      photo: PHOTOS.momo, font: 'Akshar',
    }));
  });
  for (let b = 0; b < 22; b++) {
    const pct = [15, 20, 25, 30, 40, 50, 60][b % 7];
    const adTitles = ['चाडपर्व\nमेगा सेल', 'नयाँ सामान\nउपलब्ध !', 'विशेष\nअफर !', 'ग्र्यान्ड\nओपनिङ', 'फ्री\nडेलिभरी'];
    const t = adTitles[b % adTitles.length];
    push(makeSplitAccentCard({
      id: `gen_biz_ad_${b}`, name: `${t.replace(/\n/g, ' ')} — ${neNum(pct)}% छुट`, category: CAT.BUSINESS,
      keywords: `business ad brand promo sale offer discount ${pct}%`,
      tag: `सीमित अवधि  •  ${neNum(pct)}% छुट`, title: t, body: 'उच्च गुणस्तर, भरपर्दो सेवा र आकर्षक मूल्य — आजै सम्पर्क गर्नुहोस्।',
      cta: 'सम्पर्क गर्नुहोस्', footer: 'Akshar Business  •  aksharlabs.studio', pal: PALETTES[b % PALETTES.length], font: 'Akshar',
    }));
  }

  // 10. News & Public Notices (28)
  NEWS_HEADLINES.forEach(([cat, hl], idx) => {
    push(makeEditorialPhotoCard({
      id: `gen_news_${idx}_a`, name: `${cat} समाचार — Editorial`, category: CAT.NEWS,
      keywords: `news samachar breaking ${cat} ${hl}`, photo: idx % 2 === 0 ? PHOTOS.himalaya : PHOTOS.sports,
      kicker: `● LIVE  •  ${cat} समाचार`, title: hl.slice(0, 32), body: hl,
      footer: 'Akshar News  •  २०८३ पुष ११', pal: PALETTES[3], font: 'Akshar', align: 'left',
    }));
    push(makeSwissGridCard({
      id: `gen_news_${idx}_b`, name: `${cat} — सार्वजनिक सूचना`, category: CAT.NEWS,
      keywords: `notice public news alert ${cat}`,
      badge: 'सार्वजनिक सूचना', bigNum: '!', title: `${cat}\nमहत्त्वपूर्ण सूचना`,
      subtitle: '२०८३ पुष ११',
      rows: `•  विषय : ${hl}\n•  सम्पर्क : ०१-४४XXXXX\n•  कार्यालय समय : १०:०० – ०५:००\n•  स्थान : काठमाडौं, नेपाल`,
      footer: 'सबैको जानकारीको लागि प्रकाशित  •  Akshar', pal: PALETTES[7],
    }));
  });
  for (let n = 0; n < 12; n++) {
    push(makeSwissGridCard({
      id: `gen_job_${n}`, name: `आवश्यकता — Job Vacancy #${n + 1}`, category: CAT.NEWS,
      keywords: 'job vacancy hiring notice career nepal',
      badge: 'आवश्यकता ! HIRING', bigNum: neNum((n % 4) + 1), title: 'पद संख्या\nखुला आवेदन',
      subtitle: 'Full Time · काठमाडौं',
      rows: `•  पद : ${['Designer', 'Developer', 'Accountant', 'Sales Officer', 'Teacher', 'Editor'][n % 6]}\n•  तलब : रु. ३०,००० – ६५,०००\n•  अनुभव : १+ वर्ष\n•  आवेदन : hr@aksharlabs.studio`,
      footer: 'आजै CV पठाउनुहोस्  •  Akshar Notices', pal: PALETTES[(n + 3) % PALETTES.length],
    }));
  }

  // 11. Education & Informative Designs (22)
  EDU_TOPICS.forEach(([title, sub], idx) => {
    push(makeSwissGridCard({
      id: `gen_edu_${idx}_a`, name: `${title} — Tips Card`, category: CAT.EDUCATION,
      keywords: `education tips study info ${title}`,
      badge: 'शिक्षा तथा जानकारीमूलक', bigNum: neNum(idx + 1), title,
      subtitle: sub,
      rows: '१. स्पष्ट लक्ष्य र दैनिक तालिका बनाउनुहोस्।\n२. नियमित अभ्यास र पुनरावृत्ति गर्नुहोस्।\n३. आफ्नै सरल भाषामा नोट तयार पार्नुहोस्।\n४. पर्याप्त आराम र सन्तुलित भोजन लिनुहोस्।',
      footer: 'सेभ गर्नुहोस् र सेयर गर्नुहोस्  •  Akshar शिक्षा', pal: PALETTES[(idx + 7) % PALETTES.length],
    }));
    push(makeFramedPortraitCard({
      id: `gen_edu_${idx}_b`, name: `${title} — Certificate Style`, category: CAT.EDUCATION,
      keywords: `education certificate workshop ${title}`,
      tag: 'शैक्षिक कार्यक्रम', title, body: sub, sender: 'Akshar शिक्षा मञ्च  •  नेपाल',
      pal: PALETTES[(idx + 10) % PALETTES.length], font: 'Akshar', circle: false,
    }));
  });
  for (let e = 0; e < 6; e++) {
    push(makeSwissGridCard({
      id: `gen_adm_${e}`, name: `भर्ना खुल्यो — Batch ${neNum(2083 + e % 2)}`, category: CAT.EDUCATION,
      keywords: 'school college admission notice bharna khulyo',
      badge: 'नयाँ शैक्षिक सत्र', bigNum: '२०८३', title: 'भर्ना खुल्यो !\nआवेदन खुला',
      subtitle: 'छात्रवृत्ति उपलब्ध',
      rows: '•  कक्षा : प्लेग्रुप देखि कक्षा १२ सम्म\n•  सुविधा : आधुनिक ल्याब र पुस्तकालय\n•  सम्पर्क : ०१-५५XXXXX\n•  स्थान : काठमाडौं / पोखरा',
      footer: 'आजै फारम भर्नुहोस्  •  Akshar शिक्षा', pal: PALETTES[(e + 2) % PALETTES.length],
    }));
  }

  // 12. Tourism & Natural Beauty of Nepal (22)
  DESTINATIONS.forEach(([dest, price, dur], idx) => {
    push(makeEditorialPhotoCard({
      id: `gen_tour_${idx}_a`, name: `${dest} — Travel Poster`, category: CAT.TOURISM,
      keywords: `tourism travel trek nepal ${dest}`, photo: PHOTOS.himalaya,
      kicker: `VISIT NEPAL  •  ${dur}`, title: dest, body: `विशेष प्याकेज मात्र ${price}\nयातायात, होटल र अनुभवी गाइड सहित।`,
      footer: 'बुक गर्न: +977 980-0000000  •  Akshar Travel', pal: PALETTES[(idx + 8) % PALETTES.length], font: 'Rozha One', align: 'center',
    }));
    push(makeEditorialPhotoCard({
      id: `gen_tour_${idx}_b`, name: `${dest} — Story 9:16`, category: CAT.TOURISM,
      keywords: `tourism story 9:16 nepal ${dest}`, w: 1080, h: 1920, ratio: '9:16', group: 'portrait',
      photo: idx % 2 === 0 ? PHOTOS.himalaya : PHOTOS.chhath,
      kicker: 'नेपालको प्राकृतिक सौन्दर्य', title: dest, body: `${dur}  •  सुरु मूल्य ${price}`,
      footer: 'स्वर्गको अनुभूति नेपाल  •  Akshar', pal: PALETTES[(idx + 1) % PALETTES.length], font: 'Jaini', align: 'center',
    }));
  });

  // 13. Music & Cultural Events (18)
  EVENTS.forEach(([evTitle, evInfo], idx) => {
    push(makeEditorialPhotoCard({
      id: `gen_mus_${idx}_a`, name: `${evTitle} — Event Flyer`, category: CAT.MUSIC,
      keywords: `music concert cultural event show ${evTitle}`, photo: PHOTOS.sports,
      kicker: '●  LIVE EVENT  •  नेपाल', title: evTitle, body: `${evInfo}\nविशेष प्रस्तुति र आकर्षक स्टेज कार्यक्रम !`,
      footer: 'टिकट: रु. ५०० / १,०००  •  Akshar Events', pal: PALETTES[(idx + 6) % PALETTES.length], font: 'Akshar', align: 'center',
    }));
    push(makeFramedPortraitCard({
      id: `gen_mus_${idx}_b`, name: `${evTitle} — Artist Card`, category: CAT.MUSIC,
      keywords: `music artist performer concert ${evTitle}`,
      tag: 'LIVE IN CONCERT', title: evTitle, body: evInfo, sender: 'टिकट र जानकारी: ९८०-०००००००',
      pal: PALETTES[(idx + 1) % PALETTES.length], font: 'Akshar', circle: true,
    }));
  });

  // 14. Political & Social Programs (18)
  const CIVIC = [
    'रक्तदान जीवनदान', 'वृक्षारोपण अभियान', 'सफा शहर अभियान', 'महिला सशक्तिकरण', 'युवा नेतृत्व सम्मेलन',
    'नि:शुल्क स्वास्थ्य शिविर', 'शैक्षिक सामग्री वितरण', 'वातावरण संरक्षण दिवस', 'सडक सुरक्षा सचेतना',
  ];
  CIVIC.forEach((cv, idx) => {
    push(makeSwissGridCard({
      id: `gen_civ_${idx}_a`, name: `${cv} — Social Campaign`, category: CAT.POLITICAL,
      keywords: `political social campaign awareness ${cv}`,
      badge: 'सामाजिक तथा जनचेतना कार्यक्रम', bigNum: '★', title: cv,
      subtitle: 'सबैमा सहभागिताको अनुरोध',
      rows: '•  मिति : २०८३ माघ ४, शनिबार\n•  समय : बिहान ०८:०० बजे\n•  स्थान : सामुदायिक प्राङ्गण, काठमाडौं\n•  आयोजक : स्थानीय युवा क्लब / समाज',
      footer: 'हाम्रो समाज, हाम्रो दायित्व  •  Akshar', pal: PALETTES[(idx + 0) % PALETTES.length],
    }));
    push(makeFramedPortraitCard({
      id: `gen_civ_${idx}_b`, name: `${cv} — Leader Greeting`, category: CAT.POLITICAL,
      keywords: `political leader social greeting ${cv}`,
      tag: 'हार्दिक अपिल', title: cv, body: 'समृद्ध, सभ्य र सकारात्मक समाज निर्माणमा आजै हातेमालो गरौं।',
      sender: '— आयोजक समिति  •  नेपाल', pal: PALETTES[(idx + 8) % PALETTES.length], font: 'Akshar', circle: true,
    }));
  });

  // 15. YouTube Thumbnails (18 — exact 1280×720)
  const YT_TITLES = [
    'नेपाली डिजाइन\nसजिलै सिक्नुस् !', 'Top ५ नेपाली\nफन्टहरू २०८३', 'Photoshop बिना\nपोस्टर बनाउनुस् !',
    'ब्रेकिङ न्यूज\nआजको अपडेट', 'सगरमाथा यात्रा\nपूर्ण गाइड !', 'घरमै बसेर\nकमाउने उपाय',
    'नेपाली क्रिकेट\nहाइलाइट्स !', 'दशैं विशेष\nभ्लग २०८३', 'मوبايلबाट HD\nएडिटिङ टिप्स',
  ];
  YT_TITLES.forEach((yt, idx) => {
    push(makeEditorialPhotoCard({
      id: `gen_yt_${idx}_a`, name: `YouTube: ${yt.replace(/\n/g, ' ')}`, category: CAT.YOUTUBE,
      keywords: `youtube thumbnail 1280x720 viral ${yt}`, w: 1280, h: 720, ratio: '16:9', group: 'landscape',
      photo: [PHOTOS.sports, PHOTOS.dashain, PHOTOS.himalaya, PHOTOS.momo][idx % 4],
      kicker: '१००% फ्री गाइड  •  HD', title: yt, body: 'क्लिक गरेर पूरा भिडियो हेर्नुहोस् !',
      footer: 'SUBSCRIBE  •  AKSHAR', pal: PALETTES[idx % PALETTES.length], font: 'Akshar', align: 'left',
    }));
    push(makeEditorialPhotoCard({
      id: `gen_yt_${idx}_b`, name: `YouTube Alt: ${yt.replace(/\n/g, ' ')}`, category: CAT.YOUTUBE,
      keywords: `youtube thumbnail alt ${yt}`, w: 1280, h: 720, ratio: '16:9', group: 'landscape',
      photo: [PHOTOS.tihar, PHOTOS.cricket, PHOTOS.chhath, PHOTOS.dashainMandala][idx % 4],
      kicker: 'नयाँ भिडियो !', title: yt, body: 'बिना वाटरमार्क र सरल तरिका',
      footer: 'WATCH NOW  •  AKSHAR', pal: PALETTES[(idx + 3) % PALETTES.length], font: 'Bakbak One', align: 'left',
    }));
  });

  // 16. Facebook Covers (18 — exact 1200×456 / 1200×630)
  const FB_TITLES = [
    'AksharLabs Studio', 'नेपाली डिजाइन स्टुडियो', 'शुभ विजयादशमी २०८३', 'शुभ दीपावली तथा तिहार',
    'नेपाल भ्रमण वर्ष', 'तपाईंको व्यवसायको नाम', 'नेपाली समाचार पोर्टल', 'संगीत र संस्कृति नेपाल', 'हाम्रो शैक्षिक मञ्च',
  ];
  FB_TITLES.forEach((ft, idx) => {
    push(makeEditorialPhotoCard({
      id: `gen_fb_${idx}_a`, name: `FB Cover: ${ft}`, category: CAT.FACEBOOK,
      keywords: `facebook cover banner ${ft}`, w: 1200, h: 630, ratio: 'FB', group: 'landscape',
      photo: [PHOTOS.himalaya, PHOTOS.dashain, PHOTOS.tihar, PHOTOS.sports][idx % 4],
      kicker: 'OFFICIAL PAGE', title: ft, body: 'उत्कृष्ट गुणस्तर, आधुनिक सोच र भरपर्दो सेवा।',
      footer: '☎ +977 980-0000000   •   aksharlabs.studio', pal: PALETTES[(idx + 1) % PALETTES.length], font: 'Rozha One', align: 'left',
    }));
    push(makeEditorialPhotoCard({
      id: `gen_fb_${idx}_b`, name: `FB Slim Cover: ${ft}`, category: CAT.FACEBOOK,
      keywords: `facebook cover slim header ${ft}`, w: 1200, h: 456, ratio: 'FB-S', group: 'landscape',
      photo: [PHOTOS.chhath, PHOTOS.dashainMandala, PHOTOS.momo, PHOTOS.weddingGold][idx % 4],
      kicker: 'अक्षरदेखि अनुभूतिसम्म', title: ft, body: 'नेपाली रचनात्मक समुदायका लागि समर्पित।',
      footer: 'www.aksharlabs.studio', pal: PALETTES[(idx + 8) % PALETTES.length], font: 'Anek Devanagari', align: 'left',
    }));
  });

  // 17. Instagram Posts & Stories (fill up to exact targetTotal = 550!)
  let stIdx = 0;
  const igPhotos = [PHOTOS.dashain, PHOTOS.tihar, PHOTOS.chhath, PHOTOS.himalaya, PHOTOS.birthday, PHOTOS.lotus, PHOTOS.momo, PHOTOS.sports];
  const igTitles = [
    'आजको शुभ दिन', 'नयाँ सुरुवात', 'दशैं स्टोरी विशेष', 'तिहार उज्यालो', 'सुन्दर नेपाल',
    'प्रेरणादायी सन्देश', 'विशेष अफर स्टोरी', 'कार्यक्रम जानकारी', 'साहित्यिक हरफ', 'शुभ प्रभात नेपाल',
  ];
  while (out.length < need) {
    const title = igTitles[stIdx % igTitles.length];
    const pal = PALETTES[stIdx % PALETTES.length];
    const isStory = stIdx % 2 === 0;
    push(makeEditorialPhotoCard({
      id: `gen_ig_${stIdx}`,
      name: `${title} — ${isStory ? 'Story 9:16' : 'IG Post 1:1'} #${Math.floor(stIdx / 10) + 1}`,
      category: CAT.INSTAGRAM,
      keywords: `instagram story reel post 9:16 1:1 ${title}`,
      w: 1080, h: isStory ? 1920 : 1080, ratio: isStory ? '9:16' : '1:1', group: isStory ? 'portrait' : 'square',
      photo: igPhotos[stIdx % igPhotos.length],
      kicker: isStory ? 'INSTAGRAM STORY' : 'INSTAGRAM POST',
      title,
      body: 'सिर्जनात्मक नेपाली डिजाइन  •  बिना वाटरमार्क सेयर गर्नुहोस्।',
      footer: '@aksharlabs.studio', pal, font: DISPLAY_FONTS[stIdx % DISPLAY_FONTS.length], align: 'center',
    }));
    stIdx++;
  }

  return out;
}
