import { EXTRA_TEMPLATES } from './templates-pack.js';
import { CAT, TEMPLATES_17CAT } from './templates-17cat.js';
import { buildGeneratedTemplates } from './templates-550.js';
// AksharLabs Studio — 24 Photorealistic, Photoshop-Grade Nepali Poster Templates
// ZERO flat cartoon clip-art! Full-bleed studio photography, Lokta paper, real gradient scrims,
// 1-click replaceable photo frames, and exact authentic Nepali typography (Jaini, Anek, Akshar, Tiro, Amita, Rozha One).

let _uid = 1;
const lid = (prefix = 'layer') => `${prefix}_${Date.now().toString(36)}_${(_uid++).toString(36)}`;

export function makeLayer(overrides = {}) {
  return {
    id: overrides.id || lid(overrides.type || 'l'),
    type: 'text',
    name: 'Layer',
    x: 100,
    y: 100,
    w: 300,
    h: 100,
    rotation: 0,
    opacity: 1,
    visible: true,
    locked: false,
    flipX: false,
    flipY: false,
    blendMode: 'normal',
    radius: 0,
    ...overrides,
  };
}

export const TEMPLATE_CATEGORIES = [
  'All',
  CAT.FESTIVAL,
  CAT.PATRO,
  CAT.DHARMIK,
  CAT.CULTURE,
  CAT.WEDDING,
  CAT.BIRTHDAY,
  CAT.SOCIAL,
  CAT.QUOTES,
  CAT.BUSINESS,
  CAT.NEWS,
  CAT.EDUCATION,
  CAT.TOURISM,
  CAT.MUSIC,
  CAT.POLITICAL,
  CAT.YOUTUBE,
  CAT.FACEBOOK,
  CAT.INSTAGRAM,
];

export const TEMPLATES = [
  // 1. Dashain — Real Crimson Velvet Jamara & Tika Thali (1:1)
  {
    id: 'dashain-jamara-real',
    keywords: 'dashain bijayadashami vijayadashami jamara tika thali festival velvet real',
    name: 'बडादशैं — जमरा र टीका थाली',
    category: 'Dashain',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/photo-dashain-thali.jpg',
    bg: { type: 'image', color: '#40060a', src: 'assets/photo-dashain-thali.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Soft Vignette', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(35,3,6,0.52) 0%, rgba(35,3,6,0.18) 42%, rgba(25,2,4,0.48) 100%)' }),
      makeLayer({ type: 'text', name: 'Top Kicker', x: 82, y: 158, w: 720, h: 46, text: 'विजयादशमी २०८३ को पावन अवसरमा', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 600, color: '#fde68a', align: 'left', shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.75)' }),
      makeLayer({ type: 'text', name: 'Main Headline', x: 78, y: 218, w: 700, h: 345, text: 'दशैंको\nहार्दिक\nशुभकामना', fontFamily: 'Jaini', fontSize: 116, fontWeight: 400, color: '#fff8eb', align: 'left', lineHeight: 0.98, shadowBlur: 18, shadowY: 6, shadowColor: 'rgba(15,2,4,0.85)' }),
      makeLayer({ type: 'shape', name: 'Gold Accent Line', x: 82, y: 586, w: 168, h: 4, shapeId: 'rect', fill: '#e5a93b' }),
      makeLayer({ type: 'text', name: 'Message', x: 82, y: 612, w: 540, h: 148, text: 'माता नवदुर्गाको कृपाले सुख, शान्ति,\nसमृद्धि एवं दीर्घायुको हार्दिक\nमंगलमय शुभकामना व्यक्त गर्दछौं।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 27, fontWeight: 400, color: '#fef3c7', align: 'left', lineHeight: 1.55, shadowBlur: 10, shadowColor: 'rgba(0,0,0,0.85)' }),
      makeLayer({ type: 'shape', name: 'Sender Rule', x: 82, y: 806, w: 360, h: 2, shapeId: 'rect', fill: '#e5a93b', opacity: 0.72 }),
      makeLayer({ type: 'text', name: 'Sender Name', x: 82, y: 824, w: 460, h: 46, text: '— तपाईंको नाम / परिवार', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 700, color: '#ffffff', align: 'left', shadowBlur: 8 }),
      makeLayer({ type: 'text', name: 'Brand Sub', x: 82, y: 874, w: 460, h: 36, text: 'Akshar Studio  •  काठमाडौं', fontFamily: 'Anek Devanagari', fontSize: 21, fontWeight: 500, color: '#fca5a5', align: 'left' }),
    ],
  },

  // 2. Dashain — Royal Mandala Portrait Card (Replaceable Photo Slot — aNepali Style!)
  {
    id: 'dashain-photo-card',
    keywords: 'dashain card photo frame portrait sender business bijayadashami',
    name: 'दशैं फोटो कार्ड (Photo Frame)',
    category: 'Dashain',
    width: 1200, height: 630, ratio: '1.9:1', group: 'landscape',
    previewImg: 'assets/bg-dashain.jpg',
    bg: { type: 'image', color: '#5a0f18', src: 'assets/bg-dashain.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Depth Scrim', x: 0, y: 0, w: 1200, h: 630, gradient: 'linear-gradient(90deg, rgba(40,5,9,0.72) 0%, rgba(40,5,9,0.28) 60%, rgba(25,2,5,0.58) 100%)' }),
      makeLayer({ type: 'photo-slot', name: 'Your Photo Frame', x: 804, y: 126, w: 320, h: 320, maskShape: 'circle', stroke: '#f5d27a', strokeWidth: 8, hint: 'फोटो यहाँ राख्नुहोस्' }),
      makeLayer({ type: 'text', name: 'Tagline', x: 76, y: 108, w: 660, h: 42, text: 'बडादशैं २०८३ को मंगलमय अवसरमा', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 600, color: '#fde68a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Main Headline', x: 72, y: 158, w: 690, h: 205, text: 'दशैंको शुभकामना', fontFamily: 'Jaini', fontSize: 106, fontWeight: 400, color: '#ffffff', align: 'left', lineHeight: 0.96, effect: 'elevation' }),
      makeLayer({ type: 'text', name: 'Wish Text', x: 76, y: 314, w: 640, h: 106, text: 'सकारात्मक सोच, उमंग र उत्तरोत्तर प्रगतिको\nकामना गर्दै सम्पूर्ण परिवारजनमा हार्दिक शुभकामना।', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 500, color: '#fef3c7', align: 'left', lineHeight: 1.5 }),
      makeLayer({ type: 'text', name: 'Sender Name', x: 76, y: 454, w: 500, h: 44, text: '— तपाईंको नाम थर', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 800, color: '#f5d27a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Org Line', x: 76, y: 498, w: 500, h: 34, text: 'AksharLabs Studio  •  काठमाडौं', fontFamily: 'Anek Devanagari', fontSize: 20, fontWeight: 500, color: '#e2e8f0', align: 'left' }),
      makeLayer({ type: 'shape', name: 'Contact Footer', x: 0, y: 562, w: 1200, h: 68, shapeId: 'rect', fill: '#1a0306', opacity: 0.85 }),
      makeLayer({ type: 'text', name: 'Footer Copy', x: 76, y: 576, w: 1048, h: 40, text: '☎ +977 980-0000000     •     ✉ info@aksharlabs.com     •     aksharlabs.studio', fontFamily: 'Anek Devanagari', fontSize: 21, fontWeight: 600, color: '#fde68a', align: 'center' }),
    ],
  },

  // 3. Dashain — Editorial Story / Reels (9:16)
  {
    id: 'dashain-story-real',
    keywords: 'dashain story reels tiktok vertical 9:16 jamara tika',
    name: 'दशैं स्टोरी / रील्स (9:16)',
    category: 'Story',
    width: 1080, height: 1920, ratio: '9:16', group: 'portrait',
    previewImg: 'assets/photo-dashain-thali.jpg',
    bg: { type: 'image', color: '#3b0509', src: 'assets/photo-dashain-thali.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Cinema Gradient', x: 0, y: 0, w: 1080, h: 1920, gradient: 'linear-gradient(180deg, rgba(25,2,5,0.68) 0%, rgba(25,2,5,0.22) 48%, rgba(20,2,4,0.88) 100%)' }),
      makeLayer({ type: 'text', name: 'Year Pill', x: 340, y: 240, w: 400, h: 52, text: 'विजयादशमी २०८३', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 700, color: '#fde68a', align: 'center', effect: 'banner', highlight: '#7f1d1d' }),
      makeLayer({ type: 'text', name: 'Headline', x: 60, y: 360, w: 960, h: 380, text: 'दशैंको\nहार्दिक\nशुभकामना', fontFamily: 'Jaini', fontSize: 158, fontWeight: 400, color: '#f5d27a', align: 'center', lineHeight: 0.92, effect: 'gold' }),
      makeLayer({ type: 'shape', name: 'Hairline', x: 420, y: 810, w: 240, h: 3, shapeId: 'rect', fill: '#f5d27a' }),
      makeLayer({ type: 'text', name: 'Blessing', x: 100, y: 860, w: 880, h: 190, text: 'सुख, शान्ति, सु-स्वास्थ्य र समृद्धिको\nमंगलमय कामना व्यक्त गर्दछौं।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 42, fontWeight: 400, color: '#fef3c7', align: 'center', lineHeight: 1.55, shadowBlur: 12 }),
      makeLayer({ type: 'text', name: 'Sender', x: 120, y: 1560, w: 840, h: 60, text: '— तपाईंको नाम / परिवारजन', fontFamily: 'Anek Devanagari', fontSize: 38, fontWeight: 800, color: '#f5d27a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Tag', x: 120, y: 1626, w: 840, h: 40, text: 'Akshar  •  aksharlabs.studio', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 500, color: '#e2e8f0', align: 'center' }),
    ],
  },

  // 4. Tihar / Deepawali — Glowing Brass Diyas & Sayapatri (1:1)
  {
    id: 'tihar-diya-real',
    keywords: 'tihar deepawali diwali diya sayapatri bhaitika laxmi puja festival',
    name: 'शुभ दीपावली — दियो र सयपत्री',
    category: 'Tihar',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-tihar.jpg',
    bg: { type: 'image', color: '#240f06', src: 'assets/bg-tihar.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Warm Glow Scrim', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(18,7,2,0.48) 0%, rgba(18,7,2,0.12) 50%, rgba(15,5,2,0.52) 100%)' }),
      makeLayer({ type: 'text', name: 'Top Blessing', x: 100, y: 270, w: 880, h: 48, text: 'उज्यालो, उमंग र समृद्धिको पावन पर्व', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 600, color: '#fde68a', align: 'center', shadowBlur: 10 }),
      makeLayer({ type: 'text', name: 'Main Title', x: 60, y: 320, w: 960, h: 215, text: 'शुभ दीपावली', fontFamily: 'Jaini', fontSize: 142, fontWeight: 400, color: '#fffbeb', colorMode: 'gradient', grad1: '#fffbeb', grad2: '#fbbf24', gradAngle: 180, shadowBlur: 24, shadowY: 6, shadowColor: 'rgba(24,8,2,0.88)', align: 'center', lineHeight: 0.94 }),
      makeLayer({ type: 'text', name: 'Year', x: 300, y: 495, w: 480, h: 58, text: 'तिहार २०८३ को हार्दिक शुभकामना', fontFamily: 'Amita', fontSize: 32, fontWeight: 700, color: '#fed7aa', align: 'center', shadowBlur: 10 }),
      makeLayer({ type: 'shape', name: 'Center Rule', x: 420, y: 572, w: 240, h: 2, shapeId: 'rect', fill: '#f59e0b', opacity: 0.8 }),
      makeLayer({ type: 'text', name: 'Body', x: 150, y: 598, w: 780, h: 108, text: 'दियोको प्रकाशझैँ यहाँको जीवन सदैव उज्यालो,\nसुखी र समृद्ध बनोस् — यही कामना।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 29, fontWeight: 400, color: '#fff5e0', align: 'center', lineHeight: 1.55, shadowBlur: 10 }),
      makeLayer({ type: 'text', name: 'Sender', x: 240, y: 742, w: 600, h: 46, text: '— तपाईंको नाम / संस्था', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 800, color: '#facc15', align: 'center' }),
    ],
  },

  // 5. Tihar — Photo Frame Greeting Card (1:1)
  {
    id: 'tihar-photo-greeting',
    keywords: 'tihar deepawali photo card frame business sender laxmi puja',
    name: 'तिहार फोटो शुभकामना कार्ड',
    category: 'Tihar',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-tihar.jpg',
    bg: { type: 'image', color: '#240f06', src: 'assets/bg-tihar.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Vignette', x: 0, y: 0, w: 1080, h: 1080, gradient: 'radial-gradient(circle at 50% 45%, rgba(25,9,3,0.18), rgba(14,5,2,0.72))' }),
      makeLayer({ type: 'photo-slot', name: 'Portrait Frame', x: 375, y: 210, w: 330, h: 330, maskShape: 'circle', stroke: '#facc15', strokeWidth: 7, hint: 'तपाईंको फोटो' }),
      makeLayer({ type: 'text', name: 'Title', x: 80, y: 562, w: 920, h: 120, text: 'शुभ दीपावली', fontFamily: 'Alkatra', fontSize: 82, fontWeight: 700, color: '#ffca5a', align: 'center', effect: 'elevation' }),
      makeLayer({ type: 'text', name: 'Wish', x: 140, y: 676, w: 800, h: 66, text: 'यहाँ र यहाँको परिवारमा सुख, शान्ति र ऐश्वर्य छाओस्।', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 500, color: '#fff5e0', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Name Pill', x: 310, y: 760, w: 460, h: 62, shapeId: 'pill', fill: '#b45309', stroke: '#fde047', strokeWidth: 2, opacity: 0.92 }),
      makeLayer({ type: 'text', name: 'Name', x: 320, y: 770, w: 440, h: 42, text: 'तपाईंको नाम / संस्था', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 800, color: '#ffffff', align: 'center' }),
    ],
  },

  // 6. Chhath Parva — Authentic Sunset River Diyas & Bamboo Supa (1:1)
  {
    id: 'chhath-sunset-real',
    keywords: 'chhath parva festival sunset river diya supa terai nepal',
    name: 'शुभ छठ पर्व — सूर्योदय अर्घ्य',
    category: 'Chhath',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/photo-chhath-sunset.jpg',
    bg: { type: 'image', color: '#2b1407', src: 'assets/photo-chhath-sunset.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Sky Readability', x: 0, y: 0, w: 1080, h: 520, gradient: 'linear-gradient(180deg, rgba(35,14,4,0.52) 0%, rgba(35,14,4,0) 100%)' }),
      makeLayer({ type: 'text', name: 'Blessing', x: 90, y: 112, w: 900, h: 44, text: 'आस्था, शुद्धता र सूर्य उपासनाको महापर्व', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 600, color: '#fef08a', align: 'center', shadowBlur: 10 }),
      makeLayer({ type: 'text', name: 'Title', x: 60, y: 162, w: 960, h: 155, text: 'शुभ छठ पर्व २०८३', fontFamily: 'Jaini', fontSize: 104, fontWeight: 400, color: '#ffffff', align: 'center', effect: 'elevation' }),
      makeLayer({ type: 'text', name: 'Wish', x: 130, y: 314, w: 820, h: 86, text: 'छठी माता र भगवान सूर्यदेवको कृपाले\nसबैमा सुख, स्वास्थ्य र समृद्धिको कामना।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 29, fontWeight: 400, color: '#fff7ed', align: 'center', lineHeight: 1.5, shadowBlur: 12 }),
      makeLayer({ type: 'text', name: 'Sender', x: 560, y: 968, w: 458, h: 46, text: '— तपाईंको नाम / परिवार', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 700, color: '#fff7ed', align: 'right', shadowBlur: 12, shadowY: 3, shadowColor: 'rgba(0,0,0,0.9)' }),
      makeLayer({ type: 'text', name: 'Brand', x: 60, y: 970, w: 360, h: 38, text: 'Akshar  •  २०८३', fontFamily: 'Anek Devanagari', fontSize: 21, fontWeight: 600, color: '#fde68a', align: 'left', shadowBlur: 10, shadowY: 2, shadowColor: 'rgba(0,0,0,0.9)' }),
    ],
  },

  // 7. Wedding — Authentic Handmade Nepali Lokta Paper Card (4:5 — Matching aNepali's Hit!)
  {
    id: 'wedding-lokta-paper',
    keywords: 'wedding bihe bibaha marriage lokta nepali paper nimantrana card vivah',
    name: 'नेपाली कागजमा विवाह निमन्त्रणा',
    category: 'Wedding',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    previewImg: 'assets/photo-nepali-paper-wedding.jpg',
    bg: { type: 'image', color: '#f5e9d3', src: 'assets/photo-nepali-paper-wedding.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'text', name: 'Shloka', x: 120, y: 128, w: 840, h: 42, text: '॥ श्री गणेशाय नमः ॥', fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 30, fontWeight: 400, color: '#7a1313', align: 'center' }),
      makeLayer({ type: 'text', name: 'Heading', x: 100, y: 196, w: 880, h: 125, text: 'शुभ विवाह निमन्त्रणा', fontFamily: 'Rozha One', fontSize: 78, fontWeight: 400, color: '#7a1313', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Rule Top', x: 340, y: 320, w: 400, h: 2, shapeId: 'rect', fill: '#7a1313', opacity: 0.75 }),
      makeLayer({ type: 'text', name: 'Intro', x: 130, y: 356, w: 820, h: 128, text: 'श्रीमान् एवं श्रीमती शर्मा परिवारको तर्फबाट\nआदरणीय आफन्तजन एवं इष्टमित्रहरूलाई\nनिम्नानुसार शुभ विवाह समारोहमा सादर निमन्त्रणा गर्दछौं।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 28, fontWeight: 400, color: '#451a1a', align: 'center', lineHeight: 1.55 }),
      makeLayer({ type: 'text', name: 'Groom', x: 120, y: 530, w: 840, h: 102, text: 'आयुष्मान् सौरभ', fontFamily: 'Amita', fontSize: 72, fontWeight: 700, color: '#7a1313', align: 'center' }),
      makeLayer({ type: 'text', name: 'Weds', x: 400, y: 636, w: 280, h: 46, text: 'सङ्ग', fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 34, fontWeight: 400, color: '#9a3412', align: 'center' }),
      makeLayer({ type: 'text', name: 'Bride', x: 120, y: 682, w: 840, h: 102, text: 'आयुष्मती आकृति', fontFamily: 'Amita', fontSize: 72, fontWeight: 700, color: '#7a1313', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Rule Mid', x: 240, y: 816, w: 600, h: 2, shapeId: 'rect', fill: '#7a1313', opacity: 0.55 }),
      makeLayer({ type: 'text', name: 'Venue', x: 140, y: 846, w: 800, h: 86, text: 'वि.सं. २०८३ माघ १५, शनिबार\nस्थान: सोल्टी होटल, ताहाचल, काठमाडौं', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 700, color: '#3b1515', align: 'center', lineHeight: 1.45 }),
      makeLayer({ type: 'shape', name: 'Sched Top Line', x: 120, y: 988, w: 840, h: 2, shapeId: 'rect', fill: '#7a1313', opacity: 0.7 }),
      makeLayer({ type: 'shape', name: 'Sched Bot Line', x: 120, y: 1120, w: 840, h: 2, shapeId: 'rect', fill: '#7a1313', opacity: 0.7 }),
      makeLayer({ type: 'shape', name: 'Col Div 1', x: 399, y: 1008, w: 2, h: 92, shapeId: 'rect', fill: '#7a1313', opacity: 0.45 }),
      makeLayer({ type: 'shape', name: 'Col Div 2', x: 679, y: 1008, w: 2, h: 92, shapeId: 'rect', fill: '#7a1313', opacity: 0.45 }),
      makeLayer({ type: 'text', name: 'Sched 1', x: 120, y: 1014, w: 278, h: 82, text: 'जन्ती प्रस्थान\nबिहान १०:३० बजे', fontFamily: 'Tiro Devanagari Hindi', fontSize: 25, fontWeight: 400, color: '#7a1313', align: 'center', lineHeight: 1.48 }),
      makeLayer({ type: 'text', name: 'Sched 2', x: 401, y: 1014, w: 278, h: 82, text: 'शुभ लगन\nदिउँसो १:१५ बजे', fontFamily: 'Tiro Devanagari Hindi', fontSize: 25, fontWeight: 400, color: '#7a1313', align: 'center', lineHeight: 1.48 }),
      makeLayer({ type: 'text', name: 'Sched 3', x: 681, y: 1014, w: 278, h: 82, text: 'प्रीतिभोज\nसाँझ ६:०० बजे', fontFamily: 'Tiro Devanagari Hindi', fontSize: 25, fontWeight: 400, color: '#7a1313', align: 'center', lineHeight: 1.48 }),
      makeLayer({ type: 'text', name: 'Hosts', x: 140, y: 1170, w: 800, h: 52, text: 'दर्शनाभिलाषी: सम्पूर्ण परिवारजन  •  सम्पर्क: ९८०-०००-००००', fontFamily: 'Tiro Devanagari Hindi', fontSize: 24, fontWeight: 400, color: '#5c2626', align: 'center' }),
    ],
  },

  // 8. Wedding — Ivory Gold Foil Save The Date (1:1)
  {
    id: 'wedding-gold-foil',
    keywords: 'wedding bihe gold foil ivory save the date invitation royal',
    name: 'शाही विवाह — Save The Date',
    category: 'Wedding',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-wedding.jpg',
    bg: { type: 'image', color: '#fbf6ec', src: 'assets/bg-wedding.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'text', name: 'Shloka', x: 140, y: 148, w: 800, h: 42, text: '॥ श्री गणेशाय नमः ॥', fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 26, fontWeight: 400, color: '#92400e', align: 'center' }),
      makeLayer({ type: 'text', name: 'Title', x: 100, y: 214, w: 880, h: 108, text: 'शुभ विवाह', fontFamily: 'Rozha One', fontSize: 88, fontWeight: 400, color: '#7a1c1c', align: 'center' }),
      makeLayer({ type: 'photo-slot', name: 'Couple Photo', x: 385, y: 344, w: 310, h: 310, maskShape: 'circle', stroke: '#b8860b', strokeWidth: 6, hint: 'जोडीको फोटो' }),
      makeLayer({ type: 'text', name: 'Couple', x: 100, y: 680, w: 880, h: 86, text: 'आरव & सीता', fontFamily: 'Amita', fontSize: 58, fontWeight: 700, color: '#7a1c1c', align: 'center' }),
      makeLayer({ type: 'text', name: 'Date', x: 140, y: 780, w: 800, h: 84, text: '२०८३ माघ १५, शनिबार\nसोल्टी होटल, काठमाडौं', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 700, color: '#45281c', align: 'center', lineHeight: 1.45 }),
    ],
  },

  // 9. Sports — Man of the Match (4:5 Full-Bleed Action Cricket — Matching aNepali!)
  {
    id: 'sports-man-of-match',
    keywords: 'sports cricket npl man of the match player trophy stadium live',
    name: 'Man of the Match — क्रिकेट पोस्टर',
    category: 'Sports',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    previewImg: 'assets/photo-cricket-player.jpg',
    bg: { type: 'image', color: '#090e1c', src: 'assets/photo-cricket-player.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Top Vignette', x: 0, y: 0, w: 1080, h: 280, gradient: 'linear-gradient(180deg, rgba(6,10,22,0.82) 0%, rgba(6,10,22,0) 100%)' }),
      makeLayer({ type: 'overlay', name: 'Bottom Fade', x: 0, y: 740, w: 1080, h: 610, gradient: 'linear-gradient(180deg, rgba(6,10,22,0) 0%, rgba(18,12,4,0.86) 55%, rgba(10,6,2,0.96) 100%)' }),
      makeLayer({ type: 'text', name: 'League Top Left', x: 56, y: 48, w: 420, h: 42, text: 'Akshar Sports', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 800, color: '#f8fafc', align: 'left' }),
      makeLayer({ type: 'shape', name: 'Live Pill', x: 836, y: 44, w: 188, h: 52, shapeId: 'pill', fill: '#e03e2d' }),
      makeLayer({ type: 'text', name: 'League Badge', x: 836, y: 52, w: 188, h: 36, text: 'NPL 2083', fontFamily: 'Bebas Neue', fontSize: 29, fontWeight: 400, color: '#ffffff', align: 'center', letterSpacing: 2.5 }),
      makeLayer({ type: 'text', name: 'MAN', x: 60, y: 830, w: 960, h: 165, text: 'MAN', fontFamily: 'Bebas Neue', fontSize: 178, fontWeight: 400, color: '#facc15', colorMode: 'gradient', grad1: '#fffbeb', grad2: '#f59e0b', gradAngle: 180, depth3d: 8, depthColor: '#451a03', align: 'center', letterSpacing: 6 }),
      makeLayer({ type: 'text', name: 'OF THE MATCH', x: 60, y: 982, w: 960, h: 86, text: 'OF THE MATCH', fontFamily: 'Bebas Neue', fontSize: 82, fontWeight: 400, color: '#ffffff', align: 'center', letterSpacing: 5, effect: 'elevation' }),
      makeLayer({ type: 'shape', name: 'Player Name Pill', x: 240, y: 1086, w: 600, h: 90, shapeId: 'round-rect', fill: '#e11d48', radius: 12 }),
      makeLayer({ type: 'text', name: 'Player Name', x: 250, y: 1098, w: 580, h: 66, text: 'रविन नेपाली', fontFamily: 'Akshar', fontSize: 54, fontWeight: 700, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Match Stat', x: 56, y: 1244, w: 520, h: 46, text: '८४ रन (५२ बल)  •  २ विकेट', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 700, color: '#fde68a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Venue', x: 580, y: 1244, w: 444, h: 46, text: 'त्रि.वि. मैदान, कीर्तिपुर', fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 600, color: '#cbd5e1', align: 'right' }),
    ],
  },

  // 10. Sports — Match Day VS Poster (16:9)
  {
    id: 'sports-match-day',
    keywords: 'sports cricket npl match day vs fixture stadium night',
    name: 'म्याच डे VS पोस्टर (16:9)',
    category: 'Sports',
    width: 1280, height: 720, ratio: '16:9', group: 'landscape',
    previewImg: 'assets/bg-sports.jpg',
    bg: { type: 'image', color: '#090d16', src: 'assets/bg-sports.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Moody Fade', x: 0, y: 0, w: 1280, h: 720, gradient: 'linear-gradient(180deg, rgba(6,9,18,0.45) 0%, rgba(6,9,18,0.22) 50%, rgba(6,9,18,0.82) 100%)' }),
      makeLayer({ type: 'shape', name: 'Match Pill', x: 470, y: 66, w: 340, h: 52, shapeId: 'pill', fill: '#e03e2d' }),
      makeLayer({ type: 'text', name: 'Pill Text', x: 480, y: 74, w: 320, h: 36, text: 'MATCH DAY • LIVE', fontFamily: 'Bebas Neue', fontSize: 30, fontWeight: 400, color: '#ffffff', align: 'center', letterSpacing: 3 }),
      makeLayer({ type: 'text', name: 'Team A', x: 60, y: 210, w: 460, h: 170, text: 'काठमाडौं\nकिङ्स', fontFamily: 'Akshar', fontSize: 84, fontWeight: 700, color: '#38bdf8', align: 'center', lineHeight: 1.05, effect: 'elevation' }),
      makeLayer({ type: 'shape', name: 'VS Ring', x: 565, y: 225, w: 150, h: 150, shapeId: 'circle', fill: '#e11d48', stroke: '#fde047', strokeWidth: 5 }),
      makeLayer({ type: 'text', name: 'VS', x: 565, y: 262, w: 150, h: 78, text: 'VS', fontFamily: 'Bebas Neue', fontSize: 76, fontWeight: 400, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Team B', x: 760, y: 210, w: 460, h: 170, text: 'पोखरा\nराइनोज', fontFamily: 'Akshar', fontSize: 84, fontWeight: 700, color: '#fb7185', align: 'center', lineHeight: 1.05, effect: 'elevation' }),
      makeLayer({ type: 'shape', name: 'Info Bar', x: 220, y: 540, w: 840, h: 86, shapeId: 'round-rect', fill: '#0b0e16', stroke: '#f59e0b', strokeWidth: 2, radius: 14, opacity: 0.9 }),
      makeLayer({ type: 'text', name: 'Venue', x: 240, y: 558, w: 800, h: 52, text: 'त्रि.वि. क्रिकेट मैदान, कीर्तिपुर  •  आज दिउँसो १:१५ बजे', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 700, color: '#fde047', align: 'center' }),
    ],
  },

  // 11. Shraddhanjali — Serene White Lotus & Candle on Dark Slate (1:1)
  {
    id: 'shraddhanjali-real',
    keywords: 'shraddhanjali condolence obituary death samavedana tribute lotus candle',
    name: 'हार्दिक श्रद्धाञ्जली (फोटो फ्रेम)',
    category: 'Shraddhanjali',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/photo-shraddhanjali-lotus.jpg',
    bg: { type: 'image', color: '#14181f', src: 'assets/photo-shraddhanjali-lotus.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Calm Veil', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(12,15,22,0.58) 0%, rgba(12,15,22,0.28) 50%, rgba(10,13,18,0.62) 100%)' }),
      makeLayer({ type: 'shape', name: 'Fine Frame', x: 42, y: 42, w: 996, h: 996, shapeId: 'rect', fill: 'transparent', stroke: '#cbd5e1', strokeWidth: 2, opacity: 0.45 }),
      makeLayer({ type: 'text', name: 'Title', x: 100, y: 96, w: 880, h: 92, text: 'हार्दिक श्रद्धाञ्जली', fontFamily: 'Vesper Libre', fontSize: 72, fontWeight: 900, color: '#f8fafc', align: 'center', shadowBlur: 12 }),
      makeLayer({ type: 'photo-slot', name: 'Portrait Slot', x: 410, y: 224, w: 300, h: 350, radius: 14, stroke: '#e2e8f0', strokeWidth: 4, hint: 'तस्वीर राख्नुहोस्' }),
      makeLayer({ type: 'text', name: 'Name', x: 180, y: 604, w: 760, h: 64, text: 'स्व. नाम थर', fontFamily: 'Noto Serif Devanagari', fontSize: 48, fontWeight: 800, color: '#fde68a', align: 'center', shadowBlur: 10 }),
      makeLayer({ type: 'text', name: 'Dates', x: 180, y: 672, w: 760, h: 40, text: 'जन्म: वि.सं. २०१०  —  स्वर्गारोहण: वि.सं. २०८३', fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 600, color: '#e2e8f0', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Rule', x: 420, y: 728, w: 280, h: 1.5, shapeId: 'rect', fill: '#cbd5e1', opacity: 0.6 }),
      makeLayer({ type: 'text', name: 'Prayer', x: 240, y: 752, w: 680, h: 128, text: 'दिवंगत आत्माको चिरशान्तिको कामना गर्दै\nशोकसन्तप्त परिवारजनमा गहिरो\nसमवेदना व्यक्त गर्दछौं।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 28, fontWeight: 400, color: '#f1f5f9', align: 'center', lineHeight: 1.55 }),
      makeLayer({ type: 'text', name: 'From', x: 340, y: 924, w: 640, h: 42, text: '— हार्दिक समवेदना: परिवार तथा शुभचिन्तक', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 600, color: '#cbd5e1', align: 'right' }),
    ],
  },

  // 12. Birthday — Luxury Champagne Gold Balloons + Photo Frame (1:1)
  {
    id: 'birthday-gold-real',
    keywords: 'birthday janmadin wish happy party balloons photo frame gold',
    name: 'जन्मदिन शुभकामना — Gold Studio',
    category: 'Birthday',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/photo-birthday-bokeh.jpg',
    bg: { type: 'image', color: '#211812', src: 'assets/photo-birthday-bokeh.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Warm Fade', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(22,14,9,0.42) 0%, rgba(22,14,9,0.18) 50%, rgba(18,10,6,0.72) 100%)' }),
      makeLayer({ type: 'photo-slot', name: 'Birthday Portrait', x: 365, y: 122, w: 350, h: 350, maskShape: 'circle', stroke: '#f5d27a', strokeWidth: 8, hint: 'जन्मदिन फोटो' }),
      makeLayer({ type: 'text', name: 'Sub', x: 180, y: 498, w: 720, h: 48, text: 'Happy Birthday  •  मंगलमय कामना', fontFamily: 'Playfair Display', fontSize: 32, fontWeight: 700, color: '#fde68a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Headline', x: 140, y: 548, w: 800, h: 185, text: 'जन्मदिनको\nहार्दिक शुभकामना!', fontFamily: 'Jaini', fontSize: 92, fontWeight: 400, color: '#f5d27a', align: 'center', lineHeight: 0.96, effect: 'gold' }),
      makeLayer({ type: 'text', name: 'Name', x: 180, y: 760, w: 720, h: 56, text: 'प्रिय आकृति शर्मा', fontFamily: 'Amita', fontSize: 42, fontWeight: 700, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Wish', x: 200, y: 830, w: 680, h: 86, text: 'सु-स्वास्थ्य, दीर्घायु र अपार सफलताको\nहार्दिक कामना गर्दछौं।', fontFamily: 'Anek Devanagari', fontSize: 27, fontWeight: 500, color: '#fef3c7', align: 'center', lineHeight: 1.5 }),
    ],
  },

  // 13. Congratulations / Badhai — Photo Frame + Gold Studio (1:1)
  {
    id: 'badhai-congrats',
    keywords: 'congratulations badhai success graduation award promotion photo',
    name: 'हार्दिक बधाई — फोटो कार्ड',
    category: 'Congratulations',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/photo-birthday-bokeh.jpg',
    bg: { type: 'image', color: '#211812', src: 'assets/photo-birthday-bokeh.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Rich Tint', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(16,24,48,0.62) 0%, rgba(16,24,48,0.42) 50%, rgba(10,15,30,0.84) 100%)' }),
      makeLayer({ type: 'photo-slot', name: 'Achiever Photo', x: 380, y: 120, w: 320, h: 320, maskShape: 'circle', stroke: '#facc15', strokeWidth: 8, hint: 'तस्वीर राख्नुहोस्' }),
      makeLayer({ type: 'text', name: 'Title', x: 100, y: 468, w: 880, h: 120, text: 'हार्दिक बधाई !', fontFamily: 'Jaini', fontSize: 112, fontWeight: 400, color: '#facc15', align: 'center', effect: 'gold' }),
      makeLayer({ type: 'text', name: 'Name', x: 140, y: 604, w: 800, h: 66, text: 'श्री / सुश्री  नाम थर', fontFamily: 'Anek Devanagari', fontSize: 44, fontWeight: 800, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Rule', x: 400, y: 684, w: 280, h: 3, shapeId: 'rect', fill: '#facc15' }),
      makeLayer({ type: 'text', name: 'Body', x: 150, y: 712, w: 780, h: 124, text: 'तपाईंको उत्कृष्ट सफलता एवं उपलब्धिप्रति\nहार्दिक बधाई तथा उज्ज्वल भविष्यको शुभकामना !', fontFamily: 'Tiro Devanagari Hindi', fontSize: 31, fontWeight: 400, color: '#f1f5f9', align: 'center', lineHeight: 1.55 }),
      makeLayer({ type: 'text', name: 'Org', x: 140, y: 882, w: 800, h: 44, text: '— Akshar परिवार', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 700, color: '#fde68a', align: 'center' }),
    ],
  },

  // 14. News — Real Nepali Portal Editorial Card (Red Date Bar + White Headline Card!)
  {
    id: 'news-editorial-portal',
    keywords: 'news samachar portal breaking update date time khabar onlinekhabar setopati',
    name: 'ताजा समाचार — Portal Card',
    category: 'News',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-himalaya.jpg',
    bg: { type: 'image', color: '#0d1117', src: 'assets/bg-himalaya.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Bottom Shade', x: 0, y: 420, w: 1080, h: 660, gradient: 'linear-gradient(180deg, rgba(10,12,18,0) 0%, rgba(10,12,18,0.88) 70%, rgba(10,12,18,0.96) 100%)' }),
      makeLayer({ type: 'shape', name: 'Brand Bar', x: 0, y: 0, w: 1080, h: 86, shapeId: 'rect', fill: '#dc2626' }),
      makeLayer({ type: 'text', name: 'Portal Name', x: 48, y: 18, w: 500, h: 52, text: 'नेपाल खबर दैनिक', fontFamily: 'Akshar', fontSize: 40, fontWeight: 700, color: '#ffffff', align: 'left' }),
      makeLayer({ type: 'text', name: 'Date Right', x: 600, y: 24, w: 432, h: 38, text: '२०८३ पुष ११, शुक्रबार', fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 700, color: '#fef08a', align: 'right' }),
      makeLayer({ type: 'shape', name: 'Headline White Card', x: 46, y: 656, w: 988, h: 318, shapeId: 'round-rect', fill: '#ffffff', radius: 16 }),
      makeLayer({ type: 'shape', name: 'Breaking Red Tab', x: 76, y: 630, w: 230, h: 50, shapeId: 'round-rect', fill: '#dc2626', radius: 8 }),
      makeLayer({ type: 'text', name: 'Tab Text', x: 76, y: 636, w: 230, h: 38, text: 'मुख्य समाचार', fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 800, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Headline', x: 80, y: 702, w: 920, h: 175, text: 'सगरमाथा क्षेत्रको पर्यटनमा नयाँ कीर्तिमान,\nविदेशी पर्यटकको आगमन ४० प्रतिशतले वृद्धि', fontFamily: 'Tiro Devanagari Hindi', fontSize: 48, fontWeight: 400, color: '#111827', align: 'left', lineHeight: 1.32 }),
      makeLayer({ type: 'text', name: 'Sub', x: 80, y: 888, w: 920, h: 52, text: 'विस्तृत जानकारीका लागि क्याप्सन पढ्नुहोस्  •  nepalkhabar.com', fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 600, color: '#475569', align: 'left' }),
    ],
  },

  // 15. News — Dark Breaking Broadcast Banner (16:9)
  {
    id: 'news-broadcast-16x9',
    keywords: 'news breaking live tv broadcast youtube banner samachar',
    name: 'ब्रेकिङ न्यूज — Live Banner',
    category: 'News',
    width: 1280, height: 720, ratio: '16:9', group: 'landscape',
    previewImg: 'assets/bg-sports.jpg',
    bg: { type: 'image', color: '#090b10', src: 'assets/bg-sports.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Dark Editorial', x: 0, y: 0, w: 1280, h: 720, gradient: 'linear-gradient(90deg, rgba(10,12,18,0.92) 0%, rgba(10,12,18,0.65) 55%, rgba(10,12,18,0.3) 100%)' }),
      makeLayer({ type: 'shape', name: 'Tag Pill', x: 70, y: 128, w: 230, h: 48, shapeId: 'round-rect', fill: '#e03e2d', radius: 6 }),
      makeLayer({ type: 'text', name: 'Tag Text', x: 70, y: 134, w: 230, h: 36, text: '●  LIVE अपडेट', fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 800, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Headline', x: 70, y: 204, w: 860, h: 255, text: 'आजको मुख्य समाचार :\nप्रविधि क्षेत्रमा नेपाली युवाहरूको\nनयाँ ऐतिहासिक फड्को', fontFamily: 'Bakbak One', fontSize: 64, fontWeight: 400, color: '#ffffff', align: 'left', lineHeight: 1.24, effect: 'elevation' }),
      makeLayer({ type: 'shape', name: 'Yellow Rule', x: 70, y: 492, w: 180, h: 8, shapeId: 'rect', fill: '#facc15' }),
      makeLayer({ type: 'text', name: 'Footer', x: 70, y: 524, w: 720, h: 46, text: 'सम्पर्क एवं थप समाचार: aksharlabs.studio  •  २०८३ पुष ११', fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 600, color: '#fde68a', align: 'left' }),
    ],
  },

  // 16. New Year — Himalaya Golden Hour (1:1)
  {
    id: 'new-year-everest',
    keywords: 'new year naya barsha 2084 himalaya everest nepal mountain sunrise',
    name: 'नयाँ वर्ष २०८४ — हिमालय संस्करण',
    category: 'New Year',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-himalaya.jpg',
    bg: { type: 'image', color: '#141e30', src: 'assets/bg-himalaya.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Top Mist Fade', x: 0, y: 0, w: 1080, h: 520, gradient: 'linear-gradient(180deg, rgba(11,18,34,0.68) 0%, rgba(11,18,34,0) 100%)' }),
      makeLayer({ type: 'overlay', name: 'Bottom Slate', x: 0, y: 740, w: 1080, h: 340, gradient: 'linear-gradient(180deg, rgba(11,18,34,0) 0%, rgba(9,14,26,0.92) 100%)' }),
      makeLayer({ type: 'text', name: 'Greeting', x: 100, y: 120, w: 880, h: 52, text: 'हार्दिक मंगलमय शुभकामना', fontFamily: 'Anek Devanagari', fontSize: 32, fontWeight: 600, color: '#fde68a', align: 'center', shadowBlur: 10 }),
      makeLayer({ type: 'text', name: 'Main Year', x: 60, y: 170, w: 960, h: 175, text: 'नयाँ वर्ष २०८४', fontFamily: 'Eczar', fontSize: 118, fontWeight: 800, color: '#ffffff', align: 'center', effect: 'elevation' }),
      makeLayer({ type: 'text', name: 'Wish', x: 140, y: 842, w: 800, h: 98, text: 'नयाँ उमंग, नयाँ उत्साह र अपार सफलताको\nहार्दिक शुभकामना व्यक्त गर्दछौं।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 32, fontWeight: 400, color: '#fef3c7', align: 'center', lineHeight: 1.5 }),
      makeLayer({ type: 'text', name: 'Org', x: 140, y: 954, w: 800, h: 42, text: '— तपाईंको नाम / संस्था  •  Akshar', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 700, color: '#facc15', align: 'center' }),
    ],
  },

  // 17. Food / Cafe — Real Overhead Steaming Momo Menu (1:1)
  {
    id: 'food-momo-editorial',
    keywords: 'momo food khaja menu restaurant cafe dumpling achar offer',
    name: 'तातो स्टिम मोमो — Cafe Poster',
    category: 'Food',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-momo.jpg',
    bg: { type: 'image', color: '#141417', src: 'assets/bg-momo.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'text', name: 'Kicker', x: 76, y: 88, w: 680, h: 46, text: 'आजको विशेष स्वाद  •  HOT & FRESH', fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 700, color: '#f59e0b', align: 'left' }),
      makeLayer({ type: 'text', name: 'Dish', x: 72, y: 140, w: 720, h: 250, text: 'तातो–तातो\nस्टिम मोमो', fontFamily: 'Alkatra', fontSize: 112, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.0, effect: 'elevation' }),
      makeLayer({ type: 'shape', name: 'Price Badge', x: 790, y: 110, w: 215, h: 215, shapeId: 'circle', fill: '#dc2626', stroke: '#fde047', strokeWidth: 5 }),
      makeLayer({ type: 'text', name: 'Price', x: 790, y: 158, w: 215, h: 120, text: 'रु. १२०\nमात्र !', fontFamily: 'Akshar', fontSize: 54, fontWeight: 700, color: '#ffffff', align: 'center', lineHeight: 1.0 }),
      makeLayer({ type: 'shape', name: 'Divider', x: 76, y: 422, w: 180, h: 6, shapeId: 'rect', fill: '#dc2626' }),
      makeLayer({ type: 'text', name: 'Copy', x: 76, y: 448, w: 680, h: 98, text: 'ताजा गोलभेडा र टिमुरको पिरो अचारसँग।\nचिकेन, बफ र भेज उपलब्ध छ।', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 500, color: '#e5e7eb', align: 'left', lineHeight: 1.5 }),
      makeLayer({ type: 'shape', name: 'CTA Pill', x: 76, y: 566, w: 430, h: 68, shapeId: 'pill', fill: '#f59e0b' }),
      makeLayer({ type: 'text', name: 'CTA', x: 76, y: 578, w: 430, h: 44, text: 'अर्डर: ९८०-०००-००००', fontFamily: 'Anek Devanagari', fontSize: 29, fontWeight: 800, color: '#111827', align: 'center' }),
    ],
  },

  // 18. Quote — Fine Art Himalaya Sunrise Editorial Quote (1:1)
  {
    id: 'quote-himalaya-real',
    keywords: 'quote anmol vichar motivation status kavita himalaya',
    name: 'अनमोल वचन — Editorial Quote',
    category: 'Quotes',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-himalaya.jpg',
    bg: { type: 'image', color: '#0d1524', src: 'assets/bg-himalaya.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Moody Glass', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(10,16,30,0.72) 0%, rgba(10,16,30,0.58) 55%, rgba(10,16,30,0.88) 100%)' }),
      makeLayer({ type: 'shape', name: 'Editorial Frame', x: 72, y: 72, w: 936, h: 936, shapeId: 'rect', fill: 'transparent', stroke: '#fde68a', strokeWidth: 1.5, opacity: 0.45 }),
      makeLayer({ type: 'text', name: 'Mark', x: 110, y: 170, w: 120, h: 120, text: '“', fontFamily: 'Playfair Display', fontSize: 168, fontWeight: 800, color: '#f5d27a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Quote', x: 124, y: 318, w: 832, h: 350, text: 'उचाइ छुनका लागि पखेटा होइन,\nसपना देख्ने साहस र हरेक दिन\nहिँडिरहने धैर्य चाहिन्छ।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 54, fontWeight: 400, color: '#ffffff', align: 'center', lineHeight: 1.48 }),
      makeLayer({ type: 'shape', name: 'Rule', x: 460, y: 730, w: 160, h: 3, shapeId: 'rect', fill: '#f5d27a' }),
      makeLayer({ type: 'text', name: 'Author', x: 140, y: 760, w: 800, h: 52, text: '— आजको प्रेरणादायी विचार', fontFamily: 'Kalam', fontSize: 34, fontWeight: 700, color: '#fde68a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Handle', x: 140, y: 924, w: 800, h: 38, text: '@aksharlabs.studio', fontFamily: 'Plus Jakarta Sans', fontSize: 22, fontWeight: 600, color: '#94a3b8', align: 'center' }),
    ],
  },

  // 19. Certificate — A4 Landscape Ivory Gold Foil (Print-Ready!)
  {
    id: 'certificate-royal-a4',
    keywords: 'certificate prashansa pramanpatra award honour a4 print gold',
    name: 'प्रशंसा पत्र — Royal A4 Print',
    category: 'Certificate',
    width: 1123, height: 794, ratio: 'A4-L', group: 'landscape',
    previewImg: 'assets/bg-wedding.jpg',
    bg: { type: 'image', color: '#fbf6ec', src: 'assets/bg-wedding.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'text', name: 'Org', x: 160, y: 120, w: 803, h: 46, text: 'Akshar सिर्जनात्मक मञ्च, काठमाडौं', fontFamily: 'Noto Serif Devanagari', fontSize: 28, fontWeight: 700, color: '#7a1c1c', align: 'center' }),
      makeLayer({ type: 'text', name: 'Title', x: 120, y: 176, w: 883, h: 116, text: 'प्रशंसा पत्र', fontFamily: 'Rozha One', fontSize: 92, fontWeight: 400, color: '#7a1c1c', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Rule Top', x: 390, y: 294, w: 343, h: 2, shapeId: 'rect', fill: '#b8860b' }),
      makeLayer({ type: 'text', name: 'Sub', x: 160, y: 318, w: 803, h: 36, text: 'यो सम्मान पत्र सहर्ष प्रदान गरिन्छ', fontFamily: 'Tiro Devanagari Hindi', fontSize: 24, fontWeight: 400, color: '#5c4033', align: 'center' }),
      makeLayer({ type: 'text', name: 'Recipient', x: 160, y: 366, w: 803, h: 80, text: 'श्री / सुश्री  आरव श्रेष्ठ', fontFamily: 'Amita', fontSize: 54, fontWeight: 700, color: '#1e293b', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Name Rule', x: 310, y: 448, w: 503, h: 2, shapeId: 'rect', fill: '#b8860b' }),
      makeLayer({ type: 'text', name: 'Body', x: 170, y: 472, w: 783, h: 102, text: 'नेपाली ग्राफिक डिजाइन कार्यशाला २०८३ मा उत्कृष्ट योगदान एवं\nसक्रिय सहभागिता जनाउनुभएकोमा हार्दिक धन्यवाद सहित यो प्रशंसा पत्र प्रदान गरिन्छ।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 26, fontWeight: 400, color: '#3b2d1f', align: 'center', lineHeight: 1.5 }),
      makeLayer({ type: 'text', name: 'Sig L', x: 150, y: 618, w: 280, h: 68, text: '________________\nकार्यक्रम संयोजक', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 700, color: '#3b2d1f', align: 'center', lineHeight: 1.4 }),
      makeLayer({ type: 'shape', name: 'Wax Seal', x: 508, y: 590, w: 108, h: 108, shapeId: 'burst', fill: '#991b1b', stroke: '#e5a93b', strokeWidth: 4 }),
      makeLayer({ type: 'text', name: 'Seal Text', x: 508, y: 626, w: 108, h: 36, text: '२०८३', fontFamily: 'Eczar', fontSize: 24, fontWeight: 800, color: '#fde68a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Sig R', x: 693, y: 618, w: 280, h: 68, text: '________________\nअध्यक्ष', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 700, color: '#3b2d1f', align: 'center', lineHeight: 1.4 }),
    ],
  },

  // 20. YouTube Thumbnail — High CTR Real Studio Style (16:9)
  {
    id: 'yt-viral-real',
    keywords: 'youtube thumbnail viral video cover creator nepali tips',
    name: 'युट्युब थम्बनेल — High CTR',
    category: 'YouTube',
    width: 1280, height: 720, ratio: '16:9', group: 'landscape',
    previewImg: 'assets/photo-dashain-thali.jpg',
    bg: { type: 'image', color: '#1b0408', src: 'assets/photo-dashain-thali.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Contrast Scrim', x: 0, y: 0, w: 1280, h: 720, gradient: 'linear-gradient(90deg, rgba(16,4,6,0.92) 0%, rgba(16,4,6,0.52) 60%, rgba(16,4,6,0.12) 100%)' }),
      makeLayer({ type: 'shape', name: 'Tag Box', x: 62, y: 92, w: 286, h: 58, shapeId: 'round-rect', fill: '#facc15', radius: 8, rotation: -2 }),
      makeLayer({ type: 'text', name: 'Tag', x: 62, y: 98, w: 286, h: 46, text: '१००% फ्री टुल !', fontFamily: 'Akshar', fontSize: 36, fontWeight: 700, color: '#111827', align: 'center', rotation: -2 }),
      makeLayer({ type: 'text', name: 'Title', x: 58, y: 186, w: 860, h: 270, text: 'Photoshop जस्तै\nनेपाली पोस्टर बनाउनुस् !', fontFamily: 'Bakbak One', fontSize: 82, fontWeight: 400, color: '#ffffff', align: 'left', lineHeight: 1.15, effect: 'sticker', stroke: '#000000' }),
      makeLayer({ type: 'shape', name: 'Sub Box', x: 62, y: 500, w: 620, h: 80, shapeId: 'round-rect', fill: '#e03e2d', radius: 12 }),
      makeLayer({ type: 'text', name: 'Sub', x: 76, y: 514, w: 592, h: 52, text: 'बिना वाटरमार्क  •  ४K फुल HD डाउनलोड', fontFamily: 'Anek Devanagari', fontSize: 34, fontWeight: 800, color: '#ffffff', align: 'center' }),
    ],
  },

  // 21. Business Promo — Festival Mega Sale (1:1)
  {
    id: 'business-dashain-sale',
    keywords: 'business promo sale offer discount chhut dashain tihar shop marketing',
    name: 'चाडपर्व मेगा सेल — ५०% छुट',
    category: 'Business',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    previewImg: 'assets/bg-tihar.jpg',
    bg: { type: 'image', color: '#210b05', src: 'assets/bg-tihar.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Scrim', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(20,6,3,0.68) 0%, rgba(20,6,3,0.38) 55%, rgba(16,5,2,0.88) 100%)' }),
      makeLayer({ type: 'shape', name: 'Discount Burst', x: 760, y: 120, w: 230, h: 230, shapeId: 'burst', fill: '#dc2626', stroke: '#fde047', strokeWidth: 5 }),
      makeLayer({ type: 'text', name: 'Pct', x: 770, y: 176, w: 210, h: 120, text: '५०%\nछुट !', fontFamily: 'Akshar', fontSize: 58, fontWeight: 700, color: '#ffffff', align: 'center', lineHeight: 0.96 }),
      makeLayer({ type: 'text', name: 'Kicker', x: 80, y: 180, w: 660, h: 48, text: 'सीमित अवधिको लागि मात्र', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 700, color: '#fde047', align: 'left' }),
      makeLayer({ type: 'text', name: 'Headline', x: 76, y: 238, w: 700, h: 255, text: 'चाडपर्व\nमहा–अफर !', fontFamily: 'Alkatra', fontSize: 112, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.0, effect: 'elevation' }),
      makeLayer({ type: 'text', name: 'Details', x: 80, y: 520, w: 860, h: 112, text: 'सबै प्रिमियम सामग्रीमा भारी छुट र नि:शुल्क होम डेलिभरी।\nआजै अर्डर गर्नुहोस्।', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 600, color: '#fef3c7', align: 'left', lineHeight: 1.5 }),
      makeLayer({ type: 'shape', name: 'CTA', x: 80, y: 678, w: 460, h: 76, shapeId: 'pill', fill: '#f59e0b' }),
      makeLayer({ type: 'text', name: 'CTA Txt', x: 80, y: 694, w: 460, h: 44, text: 'सम्पर्क: ९८०-०००-००००', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 800, color: '#111827', align: 'center' }),
      makeLayer({ type: 'text', name: 'Footer', x: 80, y: 974, w: 920, h: 42, text: 'Akshar Store  •  नयाँ बानेश्वर, काठमाडौं  •  www.yourstore.com', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 700, color: '#fde68a', align: 'center' }),
    ],
  },

  // 22. Dashain — Business Footer Banner (4:5)
  {
    id: 'dashain-corporate-4x5',
    keywords: 'dashain corporate business office banner 4:5 footer logo',
    name: 'दशैं कर्पोरेट ब्यानर (4:5)',
    category: 'Dashain',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    previewImg: 'assets/bg-dashain.jpg',
    bg: { type: 'image', color: '#4d0b14', src: 'assets/bg-dashain.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Vignette', x: 0, y: 0, w: 1080, h: 1350, gradient: 'linear-gradient(180deg, rgba(35,3,8,0.5) 0%, rgba(35,3,8,0.12) 45%, rgba(25,2,5,0.75) 100%)' }),
      makeLayer({ type: 'photo-slot', name: 'Company Logo', x: 465, y: 118, w: 150, h: 150, maskShape: 'circle', stroke: '#f5d27a', strokeWidth: 4, hint: 'लोगो' }),
      makeLayer({ type: 'text', name: 'Kicker', x: 100, y: 312, w: 880, h: 48, text: 'विजयादशमी २०८३ को पावन अवसरमा', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 600, color: '#fde68a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Title', x: 70, y: 374, w: 940, h: 280, text: 'विजयादशमीको\nहार्दिक शुभकामना', fontFamily: 'Jaini', fontSize: 118, fontWeight: 400, color: '#f5d27a', align: 'center', lineHeight: 0.96, effect: 'gold' }),
      makeLayer({ type: 'text', name: 'Copy', x: 130, y: 710, w: 820, h: 160, text: 'हाम्रा सम्पूर्ण ग्राहक, शुभेच्छुक एवं साझेदारहरूमा\nसुख, शान्ति, सु-स्वास्थ्य एवं समृद्धिको हार्दिक\nमंगलमय शुभकामना व्यक्त गर्दछौं।', fontFamily: 'Tiro Devanagari Hindi', fontSize: 32, fontWeight: 400, color: '#fef3c7', align: 'center', lineHeight: 1.55 }),
      makeLayer({ type: 'shape', name: 'Footer Strip', x: 0, y: 1218, w: 1080, h: 132, shapeId: 'rect', fill: '#1a0306', opacity: 0.92 }),
      makeLayer({ type: 'shape', name: 'Gold Line', x: 0, y: 1214, w: 1080, h: 4, shapeId: 'rect', fill: '#e5a93b' }),
      makeLayer({ type: 'text', name: 'Brand', x: 64, y: 1236, w: 540, h: 44, text: 'AksharLabs Studio', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 800, color: '#f5d27a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Info', x: 64, y: 1284, w: 680, h: 36, text: '☎ +977 980-0000000   •   काठमाडौं, नेपाल', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 500, color: '#f8fafc', align: 'left' }),
      makeLayer({ type: 'shape', name: 'CTA Btn', x: 790, y: 1252, w: 230, h: 60, shapeId: 'pill', fill: '#e5a93b' }),
      makeLayer({ type: 'text', name: 'CTA Text', x: 790, y: 1264, w: 230, h: 36, text: 'CONTACT US', fontFamily: 'Plus Jakarta Sans', fontSize: 19, fontWeight: 800, color: '#1a0306', align: 'center', letterSpacing: 1.5 }),
    ],
  },

  // 23. Chhath — Vertical Story (9:16)
  {
    id: 'chhath-story-9x16',
    keywords: 'chhath story reels tiktok vertical 9:16 sunset river',
    name: 'छठ पर्व स्टोरी / रील्स (9:16)',
    category: 'Story',
    width: 1080, height: 1920, ratio: '9:16', group: 'portrait',
    previewImg: 'assets/photo-chhath-sunset.jpg',
    bg: { type: 'image', color: '#2b1407', src: 'assets/photo-chhath-sunset.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Sky Fade', x: 0, y: 0, w: 1080, h: 1920, gradient: 'linear-gradient(180deg, rgba(28,10,3,0.72) 0%, rgba(28,10,3,0.1) 46%, rgba(22,8,2,0.72) 100%)' }),
      makeLayer({ type: 'text', name: 'Sub', x: 100, y: 260, w: 880, h: 52, text: 'सूर्य उपासनाको महापर्व', fontFamily: 'Anek Devanagari', fontSize: 36, fontWeight: 600, color: '#fef08a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Main', x: 60, y: 332, w: 960, h: 270, text: 'शुभ छठ पर्व\n२०८३', fontFamily: 'Jaini', fontSize: 132, fontWeight: 400, color: '#f5d27a', align: 'center', lineHeight: 0.96, effect: 'gold' }),
      makeLayer({ type: 'text', name: 'Sender', x: 120, y: 1620, w: 840, h: 58, text: '— तपाईंको नाम / परिवार', fontFamily: 'Anek Devanagari', fontSize: 36, fontWeight: 800, color: '#fde68a', align: 'center' }),
    ],
  },

  // 24. Business — Clean Visiting Card (1050×600)
  {
    id: 'visiting-card-dark',
    keywords: 'visiting card business card logo contact modern dark gold',
    name: 'प्रिमियम भिजिटिङ कार्ड',
    category: 'Business',
    width: 1050, height: 600, ratio: '1.75:1', group: 'landscape',
    previewImg: 'assets/bg-dashain.jpg',
    bg: { type: 'gradient', color: '#14161c', color2: '#090a0d', angle: 135 },
    layers: [
      makeLayer({ type: 'shape', name: 'Gold Side Strip', x: 0, y: 0, w: 18, h: 600, shapeId: 'rect', fill: '#e5a93b' }),
      makeLayer({ type: 'shape', name: 'Outer Fine Border', x: 40, y: 38, w: 970, h: 524, shapeId: 'rect', fill: 'transparent', stroke: '#e5a93b', strokeWidth: 1.5, opacity: 0.35 }),
      makeLayer({ type: 'photo-slot', name: 'Brand Logo', x: 80, y: 86, w: 112, h: 112, maskShape: 'circle', stroke: '#e5a93b', strokeWidth: 3, hint: 'लोगो' }),
      makeLayer({ type: 'text', name: 'Brand Name', x: 214, y: 98, w: 560, h: 54, text: 'AksharLabs Studio', fontFamily: 'Playfair Display', fontSize: 42, fontWeight: 800, color: '#f5d27a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Slogan', x: 214, y: 150, w: 560, h: 36, text: 'अक्षरदेखि अनुभूतिसम्म', fontFamily: 'Anek Devanagari', fontSize: 23, fontWeight: 600, color: '#cbd5e1', align: 'left' }),
      makeLayer({ type: 'shape', name: 'Rule', x: 80, y: 248, w: 890, h: 1.5, shapeId: 'rect', fill: '#e5a93b', opacity: 0.45 }),
      makeLayer({ type: 'text', name: 'Person Name', x: 80, y: 292, w: 600, h: 58, text: 'तपाईंको नाम थर', fontFamily: 'Anek Devanagari', fontSize: 44, fontWeight: 800, color: '#ffffff', align: 'left' }),
      makeLayer({ type: 'text', name: 'Role', x: 80, y: 350, w: 600, h: 38, text: 'Creative Director  •  Graphic Designer', fontFamily: 'Plus Jakarta Sans', fontSize: 22, fontWeight: 600, color: '#e5a93b', align: 'left' }),
      makeLayer({ type: 'text', name: 'Contact', x: 80, y: 432, w: 860, h: 86, text: '☎ +977 980-0000000    •    ✉ hello@aksharlabs.com\n⌖ नयाँ बानेश्वर, काठमाडौं, नेपाल    •    aksharlabs.studio', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 500, color: '#cbd5e1', align: 'left', lineHeight: 1.6 }),
    ],
  },
  // 25. Sports — Editorial Stat-Column Player Poster (4:5)
  {
    id: 'sports-stat-column',
    keywords: 'sports cricket football player of the match stat column npl score',
    name: 'Player of the Match (Stat Strip)',
    category: 'Sports',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    previewImg: 'assets/photo-cricket-player.jpg',
    bg: { type: 'image', color: '#090e1c', src: 'assets/photo-cricket-player.jpg', fit: 'cover' },
    layers: [
      makeLayer({ type: 'overlay', name: 'Bottom Vignette', x: 0, y: 680, w: 1080, h: 670, gradient: 'linear-gradient(180deg, rgba(8,11,22,0) 0%, rgba(8,11,22,0.88) 70%, rgba(8,11,22,0.96) 100%)' }),
      makeLayer({ type: 'shape', name: 'Right Stat Strip', x: 856, y: 0, w: 224, h: 1350, shapeId: 'rect', fill: '#be123c', opacity: 0.92 }),
      makeLayer({ type: 'shape', name: 'Strip Accent', x: 852, y: 0, w: 4, h: 1350, shapeId: 'rect', fill: '#fde047' }),
      makeLayer({ type: 'text', name: 'Top Title', x: 56, y: 48, w: 680, h: 40, text: 'AKSHAR SPORTS  •  MATCH REPORT', fontFamily: 'Space Grotesk', fontSize: 22, fontWeight: 700, color: '#fde68a', align: 'left', letterSpacing: 2 }),
      makeLayer({ type: 'text', name: 'Stat 1 Num', x: 866, y: 260, w: 204, h: 110, text: '८४', fontFamily: 'Akshar', fontSize: 96, fontWeight: 700, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Stat 1 Lbl', x: 866, y: 368, w: 204, h: 36, text: 'रन (Runs)', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 600, color: '#fecdd3', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Stat Div 1', x: 912, y: 428, w: 112, h: 2, shapeId: 'rect', fill: '#ffffff', opacity: 0.3 }),
      makeLayer({ type: 'text', name: 'Stat 2 Num', x: 866, y: 472, w: 204, h: 110, text: '५२', fontFamily: 'Akshar', fontSize: 96, fontWeight: 700, color: '#ffffff', align: 'center' }),
      makeLayer({ type: 'text', name: 'Stat 2 Lbl', x: 866, y: 580, w: 204, h: 36, text: 'बल (Balls)', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 600, color: '#fecdd3', align: 'center' }),
      makeLayer({ type: 'shape', name: 'Stat Div 2', x: 912, y: 640, w: 112, h: 2, shapeId: 'rect', fill: '#ffffff', opacity: 0.3 }),
      makeLayer({ type: 'text', name: 'Stat 3 Num', x: 866, y: 684, w: 204, h: 110, text: '२', fontFamily: 'Akshar', fontSize: 96, fontWeight: 700, color: '#fde047', align: 'center' }),
      makeLayer({ type: 'text', name: 'Stat 3 Lbl', x: 866, y: 792, w: 204, h: 36, text: 'विकेट (Wkts)', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 600, color: '#fef08a', align: 'center' }),
      makeLayer({ type: 'text', name: 'Badge Kicker', x: 56, y: 978, w: 740, h: 46, text: 'PLAYER OF THE MATCH', fontFamily: 'Bebas Neue', fontSize: 44, fontWeight: 400, color: '#fde047', align: 'left', letterSpacing: 4 }),
      makeLayer({ type: 'shape', name: 'Name Bar', x: 56, y: 1034, w: 720, h: 112, shapeId: 'rect', fill: '#ffffff' }),
      makeLayer({ type: 'text', name: 'Player Name', x: 80, y: 1046, w: 672, h: 88, text: 'रविन नेपाली', fontFamily: 'Akshar', fontSize: 74, fontWeight: 700, color: '#0f172a', align: 'left' }),
      makeLayer({ type: 'text', name: 'Venue', x: 56, y: 1172, w: 720, h: 42, text: 'त्रि.वि. क्रिकेट मैदान, कीर्तिपुर  •  २०८३', fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 600, color: '#e2e8f0', align: 'left' }),
      makeLayer({ type: 'text', name: 'Footer R', x: 866, y: 1262, w: 204, h: 38, text: 'NPL 2083', fontFamily: 'Bebas Neue', fontSize: 32, fontWeight: 400, color: '#ffffff', align: 'center', letterSpacing: 2 }),
    ],
  },
];

TEMPLATES.push(...EXTRA_TEMPLATES, ...TEMPLATES_17CAT);

// Map legacy categories onto the exact 17 revised Nepali categories
const CAT_REMAP = {
  'Dashain': CAT.FESTIVAL,
  'Tihar': CAT.FESTIVAL,
  'Chhath': CAT.FESTIVAL,
  'Festivals': CAT.FESTIVAL,
  'New Year': CAT.FESTIVAL,
  'Lhosar': CAT.CULTURE,
  'Wedding': CAT.WEDDING,
  'Birthday': CAT.BIRTHDAY,
  'Congratulations': CAT.BIRTHDAY,
  'Shraddhanjali': CAT.BIRTHDAY,
  'Quotes': CAT.QUOTES,
  'Business': CAT.BUSINESS,
  'Food': CAT.BUSINESS,
  'News': CAT.NEWS,
  'Notices': CAT.NEWS,
  'Sports': CAT.NEWS,
  'Certificate': CAT.EDUCATION,
  'YouTube': CAT.YOUTUBE,
  'Story': CAT.INSTAGRAM,
};
TEMPLATES.forEach((tpl) => {
  if (CAT_REMAP[tpl.category]) tpl.category = CAT_REMAP[tpl.category];
});

// Fill library cleanly to exact 550 distinct editable Nepali designs
TEMPLATES.push(...buildGeneratedTemplates(550, TEMPLATES.length));

export function cloneTemplateToDoc(tpl) {
  return {
    id: 'doc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    title: tpl.name,
    width: tpl.width,
    height: tpl.height,
    clipContent: true,
    updatedAt: Date.now(),
    pages: [
      {
        id: 'page_1',
        name: 'Slide 1',
        bg: JSON.parse(JSON.stringify(tpl.bg)),
        layers: JSON.parse(JSON.stringify(tpl.layers)).map((l) => ({ ...l, id: lid(l.type) })),
      },
    ],
  };
}
