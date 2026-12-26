// AksharLabs Studio — Real-World Nepali Poster Archetypes Pack (100% Original Assets & Akshar Branding)
// Built from everyday Nepali graphic design patterns:
//  - Appointment / Congratulations (bright sky + crimson ribbon + wave)
//  - Missing Person Notice (मानिस बेपत्ता — bold crimson top/bottom + portrait + details)
//  - Certificate (प्रमाणपत्र — subtle paper + ornate corners + crimson title)
//  - Wedding Cover Envelope (हार्दिक निमन्त्रणा — crimson + gold lines)
//  - Wedding 2-Panel Print Card (निमन्त्रणा / शुभ विवाह)
//  - Tamu Lhosar / Cultural Halo Portrait (royal navy + coral circle halo)
//  - News Left-Bar Editorial (full-bleed photo + thick amber vertical bar)
//  - News Split White Card (top photo + overlapping crimson pill + white bottom)
//  - News Multi-Photo Grid (crimson photo collage + amber headline card)
//  - Job Vacancy (आवश्यकता), School Admission, Anniversary, Holi, Maghe Sankranti, Teej, etc.

let _pid = 1;
const pid = (prefix = 'p') => `${prefix}_${Date.now().toString(36)}_${(_pid++).toString(36)}`;

function L(overrides = {}) {
  return {
    id: overrides.id || pid(overrides.type || 'l'),
    type: 'text',
    name: 'Layer',
    x: 100, y: 100, w: 300, h: 100,
    rotation: 0, opacity: 1, visible: true, locked: false,
    flipX: false, flipY: false, blendMode: 'normal', radius: 0,
    ...overrides,
  };
}

// 10-Archetype Core Builders (Original Layouts, Zero Scraped Assets)
function buildAppointmentCongrats({ id, name, category = 'Congratulations', keywords, title, person, role, body, accent = '#dc2626', bg1 = '#f0f9ff', bg2 = '#dbeafe', barColor = '#1d4ed8', barAccent = '#f59e0b' }) {
  return {
    id, keywords, name, category,
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    bg: { type: 'gradient', color: bg1, color2: bg2, angle: 180 },
    layers: [
      L({ type: 'shape', name: 'Soft Circle Glow', x: 190, y: 110, w: 700, h: 700, shapeId: 'circle', fill: '#ffffff', opacity: 0.65 }),
      L({ type: 'text', name: 'Brand Tag', x: 64, y: 54, w: 320, h: 42, text: 'Akshar Studio', fontFamily: 'Plus Jakarta Sans', fontSize: 26, fontWeight: 800, color: accent, align: 'left' }),
      L({ type: 'photo-slot', name: 'Portrait Frame', x: 305, y: 130, w: 470, h: 520, radius: 22, stroke: '#ffffff', strokeWidth: 10, hint: 'तस्वीर राख्नुहोस्' }),
      L({ type: 'shape', name: 'Ribbon Left Tail', x: 170, y: 634, w: 120, h: 92, shapeId: 'ribbon', fill: '#991b1b', rotation: 0 }),
      L({ type: 'shape', name: 'Ribbon Right Tail', x: 790, y: 634, w: 120, h: 92, shapeId: 'ribbon', fill: '#991b1b', flipX: true }),
      L({ type: 'shape', name: 'Main Ribbon', x: 230, y: 612, w: 620, h: 106, shapeId: 'round-rect', fill: accent, stroke: '#f59e0b', strokeWidth: 4, radius: 12 }),
      L({ type: 'text', name: 'Ribbon Title', x: 240, y: 628, w: 600, h: 74, text: title, fontFamily: 'Playfair Display', fontSize: 56, fontWeight: 800, color: '#ffffff', align: 'center', italic: true }),
      L({ type: 'text', name: 'Person Name', x: 100, y: 760, w: 880, h: 66, text: person, fontFamily: 'Plus Jakarta Sans', fontSize: 48, fontWeight: 800, color: '#0f172a', align: 'center' }),
      L({ type: 'text', name: 'Role', x: 120, y: 826, w: 840, h: 42, text: role, fontFamily: 'Playfair Display', fontSize: 28, fontWeight: 600, color: '#334155', align: 'center', italic: true }),
      L({ type: 'text', name: 'Body Message', x: 120, y: 904, w: 840, h: 220, text: body, fontFamily: 'Anek Devanagari', fontSize: 34, fontWeight: 600, color: '#1e293b', align: 'center', lineHeight: 1.55 }),
      L({ type: 'shape', name: 'Bottom Accent Swoosh', x: -80, y: 1208, w: 1240, h: 90, shapeId: 'pill', fill: barAccent, rotation: -3 }),
      L({ type: 'shape', name: 'Bottom Primary Wave', x: -80, y: 1236, w: 1240, h: 170, shapeId: 'pill', fill: barColor, rotation: -2 }),
      L({ type: 'text', name: 'Footer Info', x: 80, y: 1296, w: 920, h: 38, text: 'तपाईंको संस्थाको नाम   •   काठमाडौं, नेपाल', fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 700, color: '#ffffff', align: 'center', shadowBlur: 6, shadowColor: 'rgba(0,0,0,0.45)' }),
    ],
  };
}

function buildMissingPerson({ id, name, keywords, heading, personName, ageGender, line1, line2, line3, contactLabel, phone, accent = '#dc2626' }) {
  return {
    id, keywords, name, category: 'Notices',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    bg: { type: 'solid', color: '#ffffff' },
    layers: [
      L({ type: 'shape', name: 'Top Banner', x: 0, y: 0, w: 1080, h: 176, shapeId: 'rect', fill: accent }),
      L({ type: 'text', name: 'Header Text', x: 60, y: 36, w: 960, h: 104, text: heading, fontFamily: 'Akshar', fontSize: 96, fontWeight: 700, color: '#ffffff', align: 'center' }),
      L({ type: 'photo-slot', name: 'Person Photo', x: 56, y: 274, w: 416, h: 610, radius: 10, stroke: '#cbd5e1', strokeWidth: 3, hint: 'फोटो राख्नुहोस्' }),
      L({ type: 'text', name: 'Person Name', x: 514, y: 400, w: 510, h: 80, text: personName, fontFamily: 'Anek Devanagari', fontSize: 58, fontWeight: 800, color: accent, align: 'left' }),
      L({ type: 'text', name: 'Age Gender', x: 514, y: 482, w: 510, h: 52, text: ageGender, fontFamily: 'Anek Devanagari', fontSize: 38, fontWeight: 700, color: '#0f172a', align: 'left' }),
      L({ type: 'shape', name: 'Detail Rule', x: 514, y: 552, w: 480, h: 3, shapeId: 'rect', fill: accent, opacity: 0.28 }),
      L({ type: 'text', name: 'Details', x: 514, y: 576, w: 510, h: 196, text: `${line1}\n${line2}\n${line3}`, fontFamily: 'Anek Devanagari', fontSize: 29, fontWeight: 600, color: '#1e293b', align: 'left', lineHeight: 1.65 }),
      L({ type: 'text', name: 'Share Note', x: 514, y: 800, w: 510, h: 42, text: 'कृपया सक्दो सेयर गरिदिनुहोला 🙏', fontFamily: 'Anek Devanagari', fontSize: 24, fontWeight: 700, color: '#475569', align: 'left' }),
      L({ type: 'shape', name: 'Bottom Banner', x: 0, y: 1070, w: 1080, h: 280, shapeId: 'rect', fill: accent }),
      L({ type: 'text', name: 'Contact Label', x: 60, y: 1122, w: 960, h: 50, text: contactLabel, fontFamily: 'Anek Devanagari', fontSize: 36, fontWeight: 700, color: '#fef2f2', align: 'center' }),
      L({ type: 'text', name: 'Phone Number', x: 60, y: 1184, w: 960, h: 116, text: phone, fontFamily: 'Teko', fontSize: 118, fontWeight: 700, color: '#ffffff', align: 'center', letterSpacing: 4 }),
    ],
  };
}

function buildCleanCertificate({ id, name, keywords, eyebrow, title, recipient, body, signerName, signerRole, accent = '#dc143c', bg1 = '#fafaf8', bg2 = '#f3f1ec' }) {
  return {
    id, keywords, name, category: 'Certificate',
    width: 1123, height: 794, ratio: 'A4-L', group: 'landscape',
    bg: { type: 'gradient', color: bg1, color2: bg2, angle: 135 },
    layers: [
      L({ type: 'shape', name: 'Outer Border', x: 26, y: 26, w: 1071, h: 742, shapeId: 'rect', fill: 'transparent', stroke: accent, strokeWidth: 2, opacity: 0.25 }),
      L({ type: 'art', name: 'Corner TL', x: 34, y: 34, w: 120, h: 120, artId: 'corner-frame', fill: '#18181b' }),
      L({ type: 'art', name: 'Corner TR', x: 969, y: 34, w: 120, h: 120, artId: 'corner-frame', fill: '#18181b', flipX: true }),
      L({ type: 'art', name: 'Corner BL', x: 34, y: 640, w: 120, h: 120, artId: 'corner-frame', fill: '#18181b', flipY: true }),
      L({ type: 'art', name: 'Corner BR', x: 969, y: 640, w: 120, h: 120, artId: 'corner-frame', fill: '#18181b', flipX: true, flipY: true }),
      L({ type: 'shape', name: 'Medal Outer', x: 184, y: 86, w: 94, h: 94, shapeId: 'burst', fill: '#d97706', stroke: '#fef08a', strokeWidth: 4 }),
      L({ type: 'shape', name: 'Medal Inner', x: 204, y: 106, w: 54, h: 54, shapeId: 'circle', fill: '#facc15' }),
      L({ type: 'photo-slot', name: 'Org Logo', x: 842, y: 86, w: 94, h: 94, radius: 18, stroke: accent, strokeWidth: 3, hint: 'लोगो' }),
      L({ type: 'text', name: 'Eyebrow', x: 290, y: 74, w: 543, h: 42, text: eyebrow, fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 700, color: accent, align: 'center' }),
      L({ type: 'text', name: 'Cert Title', x: 270, y: 112, w: 583, h: 94, text: title, fontFamily: 'Rozha One', fontSize: 78, fontWeight: 400, color: accent, align: 'center' }),
      L({ type: 'text', name: 'Recipient', x: 140, y: 290, w: 843, h: 66, text: recipient, fontFamily: 'Anek Devanagari', fontSize: 48, fontWeight: 800, color: accent, align: 'center' }),
      L({ type: 'text', name: 'Cert Body', x: 130, y: 374, w: 863, h: 162, text: body, fontFamily: 'Anek Devanagari', fontSize: 29, fontWeight: 500, color: '#1e293b', align: 'center', lineHeight: 1.65 }),
      L({ type: 'shape', name: 'Signature Line', x: 382, y: 616, w: 360, h: 2.5, shapeId: 'rect', fill: '#111827' }),
      L({ type: 'text', name: 'Signer Name', x: 312, y: 634, w: 500, h: 40, text: signerName, fontFamily: 'Anek Devanagari', fontSize: 27, fontWeight: 800, color: '#111827', align: 'center' }),
      L({ type: 'text', name: 'Signer Role', x: 312, y: 672, w: 500, h: 36, text: signerRole, fontFamily: 'Anek Devanagari', fontSize: 23, fontWeight: 600, color: '#475569', align: 'center' }),
    ],
  };
}

function buildWeddingCover({ id, name, keywords, heading, groom, bride, guestName, bg1 = '#8f0d14', bg2 = '#5e050a', gold = '#f59e0b' }) {
  return {
    id, keywords, name, category: 'Wedding',
    width: 1123, height: 794, ratio: 'A4-L', group: 'landscape',
    bg: { type: 'gradient', color: bg1, color2: bg2, angle: 145 },
    layers: [
      L({ type: 'art', name: 'Corner TL', x: 26, y: 26, w: 120, h: 120, artId: 'corner-frame', fill: gold }),
      L({ type: 'art', name: 'Corner TR', x: 977, y: 26, w: 120, h: 120, artId: 'corner-frame', fill: gold, flipX: true }),
      L({ type: 'art', name: 'Corner BL', x: 26, y: 648, w: 120, h: 120, artId: 'corner-frame', fill: gold, flipY: true }),
      L({ type: 'art', name: 'Corner BR', x: 977, y: 648, w: 120, h: 120, artId: 'corner-frame', fill: gold, flipX: true, flipY: true }),
      L({ type: 'text', name: 'Couple Top', x: 110, y: 92, w: 160, h: 40, text: bride, fontFamily: 'Kalam', fontSize: 26, fontWeight: 700, color: '#fde68a', align: 'center' }),
      L({ type: 'text', name: 'Couple Bot', x: 110, y: 158, w: 160, h: 40, text: groom, fontFamily: 'Kalam', fontSize: 26, fontWeight: 700, color: '#fde68a', align: 'center' }),
      L({ type: 'text', name: 'Main Heading', x: 270, y: 90, w: 590, h: 120, text: heading, fontFamily: 'Yatra One', fontSize: 78, fontWeight: 400, color: gold, align: 'center', shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.4)' }),
      L({ type: 'text', name: 'Prefix', x: 110, y: 360, w: 340, h: 48, text: 'श्रीमान् / श्रीमती / सुश्री', fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 600, color: '#ffffff', align: 'left' }),
      L({ type: 'text', name: 'Guest Name', x: 454, y: 356, w: 540, h: 52, text: guestName, fontFamily: 'Amita', fontSize: 32, fontWeight: 700, color: '#fde047', align: 'left' }),
      L({ type: 'shape', name: 'Write Line 1', x: 446, y: 416, w: 550, h: 3, shapeId: 'rect', fill: '#f8fafc', opacity: 0.9 }),
      L({ type: 'shape', name: 'Write Line 2', x: 110, y: 492, w: 886, h: 3, shapeId: 'rect', fill: '#f8fafc', opacity: 0.9 }),
      L({ type: 'text', name: 'Sub Line', x: 110, y: 690, w: 903, h: 38, text: '॥ मङ्गलम् भगवान् विष्णुः, मङ्गलम् गरुडध्वजः ॥', fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 22, fontWeight: 400, color: '#fde68a', align: 'center', opacity: 0.85 }),
    ],
  };
}

function buildWeddingTwoPanel({ id, name, keywords, topTitle, bottomTitle, para, bride, groom, dateLine, venueLine, familyList, requester, ink = '#b91c1c' }) {
  return {
    id, keywords, name, category: 'Wedding',
    width: 1123, height: 794, ratio: 'A4-L', group: 'landscape',
    bg: { type: 'solid', color: '#ffffff' },
    layers: [
      L({ type: 'shape', name: 'Top Panel Border', x: 26, y: 24, w: 1071, h: 350, shapeId: 'rect', fill: '#fffdfd', stroke: ink, strokeWidth: 2 }),
      L({ type: 'text', name: 'Shloka L', x: 160, y: 50, w: 300, h: 66, text: 'मङ्गलम् भगवान् विष्णुः\nमङ्गलम् पुण्डरीकाक्षः', fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 20, fontWeight: 400, color: ink, align: 'center', lineHeight: 1.4 }),
      L({ type: 'text', name: 'Shloka R', x: 660, y: 50, w: 300, h: 66, text: 'मङ्गलम् गरुडध्वजः\nमङ्गलाय तनो हरिः', fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 20, fontWeight: 400, color: ink, align: 'center', lineHeight: 1.4 }),
      L({ type: 'text', name: 'Top Title', x: 200, y: 120, w: 723, h: 104, text: topTitle, fontFamily: 'Yatra One', fontSize: 78, fontWeight: 400, color: ink, align: 'center' }),
      L({ type: 'text', name: 'Main Para', x: 100, y: 238, w: 923, h: 110, text: para, fontFamily: 'Tiro Devanagari Hindi', fontSize: 23, fontWeight: 400, color: '#3b1515', align: 'center', lineHeight: 1.6 }),
      L({ type: 'shape', name: 'Bot Panel Border', x: 26, y: 404, w: 1071, h: 364, shapeId: 'rect', fill: '#fffdfd', stroke: ink, strokeWidth: 2 }),
      L({ type: 'text', name: 'Bot Title', x: 240, y: 424, w: 643, h: 98, text: bottomTitle, fontFamily: 'Yatra One', fontSize: 76, fontWeight: 400, color: ink, align: 'center' }),
      L({ type: 'shape', name: 'Heart L', x: 856, y: 432, w: 104, h: 104, shapeId: 'heart', fill: 'transparent', stroke: ink, strokeWidth: 4 }),
      L({ type: 'shape', name: 'Heart R', x: 938, y: 432, w: 104, h: 104, shapeId: 'heart', fill: '#fffdfd', stroke: ink, strokeWidth: 4 }),
      L({ type: 'text', name: 'Groom Heart', x: 852, y: 462, w: 106, h: 52, text: groom, fontFamily: 'Anek Devanagari', fontSize: 16, fontWeight: 700, color: ink, align: 'center', lineHeight: 1.25 }),
      L({ type: 'text', name: 'Bride Heart', x: 938, y: 462, w: 106, h: 52, text: bride, fontFamily: 'Anek Devanagari', fontSize: 16, fontWeight: 700, color: ink, align: 'center', lineHeight: 1.25 }),
      L({ type: 'text', name: 'Prog H', x: 180, y: 560, w: 420, h: 46, text: 'वैवाहिक कार्यक्रम', fontFamily: 'Anek Devanagari', fontSize: 32, fontWeight: 800, color: ink, align: 'left' }),
      L({ type: 'text', name: 'Prog Body', x: 180, y: 614, w: 420, h: 112, text: `${dateLine}\n${venueLine}`, fontFamily: 'Tiro Devanagari Hindi', fontSize: 22, fontWeight: 400, color: '#3b1515', align: 'left', lineHeight: 1.65 }),
      L({ type: 'text', name: 'Fam H', x: 640, y: 560, w: 300, h: 46, text: 'दर्शनाभिलाषी', fontFamily: 'Anek Devanagari', fontSize: 32, fontWeight: 800, color: ink, align: 'left' }),
      L({ type: 'text', name: 'Fam Body', x: 640, y: 612, w: 280, h: 140, text: familyList, fontFamily: 'Tiro Devanagari Hindi', fontSize: 20, fontWeight: 400, color: '#3b1515', align: 'left', lineHeight: 1.55 }),
      L({ type: 'text', name: 'Prarthi', x: 900, y: 640, w: 170, h: 86, text: `प्रार्थी\n${requester}`, fontFamily: 'Anek Devanagari', fontSize: 21, fontWeight: 700, color: ink, align: 'center', lineHeight: 1.4 }),
    ],
  };
}

function buildCulturalHalo({ id, name, category, keywords, dateText, topWord, mainWord, subWish, orgName, orgPlace, phone, site, bg1 = '#1f2e52', bg2 = '#0f172a', halo = '#ea580c', accent = '#38bdf8' }) {
  return {
    id, keywords, name, category,
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    bg: { type: 'gradient', color: bg1, color2: bg2, angle: 180 },
    layers: [
      L({ type: 'text', name: 'Brand Top', x: 56, y: 46, w: 320, h: 42, text: 'Akshar Studio', fontFamily: 'Plus Jakarta Sans', fontSize: 26, fontWeight: 800, color: '#f8fafc', align: 'left' }),
      L({ type: 'text', name: 'Date Top', x: 700, y: 48, w: 324, h: 40, text: dateText, fontFamily: 'Anek Devanagari', fontSize: 26, fontWeight: 700, color: '#e2e8f0', align: 'right' }),
      L({ type: 'text', name: 'Top Word', x: 100, y: 120, w: 880, h: 66, text: topWord, fontFamily: 'Anek Devanagari', fontSize: 56, fontWeight: 800, color: accent, align: 'center' }),
      L({ type: 'text', name: 'Main Word', x: 60, y: 174, w: 960, h: 176, text: mainWord, fontFamily: 'Bakbak One', fontSize: 152, fontWeight: 400, color: '#ffffff', align: 'center', lineHeight: 0.96, shadowBlur: 18, shadowColor: 'rgba(0,0,0,0.38)' }),
      L({ type: 'shape', name: 'Outer Halo Ring', x: 148, y: 386, w: 784, h: 784, shapeId: 'circle', fill: 'transparent', stroke: '#ffffff', strokeWidth: 2, opacity: 0.25 }),
      L({ type: 'shape', name: 'Coral Halo Disc', x: 244, y: 482, w: 592, h: 592, shapeId: 'circle', fill: halo }),
      L({ type: 'photo-slot', name: 'Portrait Cutout', x: 270, y: 508, w: 540, h: 540, maskShape: 'circle', stroke: '#ffffff', strokeWidth: 6, hint: 'तस्वीर राख्नुहोस्' }),
      L({ type: 'text', name: 'Sub Wish', x: 100, y: 1110, w: 880, h: 56, text: subWish, fontFamily: 'Anek Devanagari', fontSize: 38, fontWeight: 800, color: '#ffffff', align: 'center' }),
      L({ type: 'text', name: 'Org Name', x: 56, y: 1236, w: 500, h: 38, text: orgName, fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 800, color: '#ffffff', align: 'left' }),
      L({ type: 'text', name: 'Org Place', x: 56, y: 1274, w: 500, h: 32, text: orgPlace, fontFamily: 'Anek Devanagari', fontSize: 20, fontWeight: 500, color: accent, align: 'left' }),
      L({ type: 'text', name: 'Phone R', x: 580, y: 1236, w: 444, h: 38, text: phone, fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 700, color: '#ffffff', align: 'right' }),
      L({ type: 'text', name: 'Site R', x: 580, y: 1274, w: 444, h: 32, text: site, fontFamily: 'Plus Jakarta Sans', fontSize: 20, fontWeight: 600, color: accent, align: 'right' }),
    ],
  };
}

function buildNewsLeftBar({ id, name, keywords, headline, accent = '#f59e0b', bgSrc = 'assets/bg-himalaya.jpg' }) {
  return {
    id, keywords, name, category: 'News',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    previewImg: bgSrc,
    bg: { type: 'image', color: '#090b10', src: bgSrc, fit: 'cover' },
    layers: [
      L({ type: 'overlay', name: 'Bottom Dark Fade', x: 0, y: 520, w: 1080, h: 830, gradient: 'linear-gradient(180deg, rgba(6,8,12,0) 0%, rgba(6,8,12,0.86) 52%, rgba(4,5,8,0.98) 100%)' }),
      L({ type: 'shape', name: 'Left Accent Bar', x: 76, y: 924, w: 22, h: 342, shapeId: 'rect', fill: accent }),
      L({ type: 'text', name: 'Headline', x: 124, y: 912, w: 890, h: 252, text: headline, fontFamily: 'Teko', fontSize: 106, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.04 }),
      L({ type: 'shape', name: 'Brand Pill', x: 126, y: 1198, w: 158, h: 56, shapeId: 'round-rect', fill: '#dc143c', radius: 10 }),
      L({ type: 'text', name: 'Brand Txt', x: 126, y: 1208, w: 158, h: 36, text: 'AKSHAR', fontFamily: 'Bebas Neue', fontSize: 32, fontWeight: 400, color: '#ffffff', align: 'center', letterSpacing: 2 }),
      L({ type: 'text', name: 'Sub Source', x: 304, y: 1206, w: 500, h: 42, text: 'नेपाल खबर  •  ताजा विश्लेषण', fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 700, color: accent, align: 'left' }),
    ],
  };
}

function buildNewsSplitWhite({ id, name, keywords, badgeText, headline, badgeColor = '#dc143c', bgSrc = 'assets/bg-himalaya.jpg' }) {
  return {
    id, keywords, name, category: 'News',
    width: 1080, height: 1350, ratio: '4:5', group: 'portrait',
    previewImg: bgSrc,
    bg: { type: 'image', color: '#0f172a', src: bgSrc, fit: 'cover' },
    layers: [
      L({ type: 'shape', name: 'White Bottom Panel', x: 0, y: 830, w: 1080, h: 520, shapeId: 'rect', fill: '#ffffff' }),
      L({ type: 'shape', name: 'Accent Hairline', x: 0, y: 826, w: 1080, h: 6, shapeId: 'rect', fill: '#f59e0b' }),
      L({ type: 'shape', name: 'Brand Pill', x: 46, y: 46, w: 162, h: 52, shapeId: 'round-rect', fill: badgeColor, radius: 10 }),
      L({ type: 'text', name: 'Brand Word', x: 46, y: 54, w: 162, h: 36, text: 'AKSHAR', fontFamily: 'Bebas Neue', fontSize: 30, fontWeight: 400, color: '#ffffff', align: 'center', letterSpacing: 2 }),
      L({ type: 'shape', name: 'Center Banner', x: 146, y: 782, w: 788, h: 98, shapeId: 'round-rect', fill: badgeColor, radius: 6 }),
      L({ type: 'text', name: 'Banner Text', x: 160, y: 798, w: 760, h: 66, text: badgeText, fontFamily: 'Anek Devanagari', fontSize: 52, fontWeight: 800, color: '#ffffff', align: 'center' }),
      L({ type: 'text', name: 'Main Headline', x: 90, y: 924, w: 900, h: 300, text: headline, fontFamily: 'Anek Devanagari', fontSize: 64, fontWeight: 700, color: '#0f172a', align: 'center', lineHeight: 1.32 }),
      L({ type: 'text', name: 'Footer', x: 90, y: 1268, w: 900, h: 36, text: 'aksharlabs.studio   •   २०८३ पुष', fontFamily: 'Anek Devanagari', fontSize: 22, fontWeight: 600, color: '#64748b', align: 'center' }),
    ],
  };
}

function buildNewsMultiGrid({ id, name, keywords, tag = 'Breaking News', headline, cardColor = '#fbbf24', sideColor = '#8f1d24' }) {
  return {
    id, keywords, name, category: 'News',
    width: 1280, height: 720, ratio: '16:9', group: 'landscape',
    bg: { type: 'solid', color: '#ffffff' },
    layers: [
      L({ type: 'shape', name: 'Left Panel BG', x: 0, y: 0, w: 688, h: 720, shapeId: 'rect', fill: sideColor }),
      L({ type: 'photo-slot', name: 'Photo 1', x: 166, y: 72, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '१' }),
      L({ type: 'photo-slot', name: 'Photo 2', x: 356, y: 72, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '२' }),
      L({ type: 'photo-slot', name: 'Photo 3', x: 74, y: 270, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '३' }),
      L({ type: 'photo-slot', name: 'Photo 4', x: 262, y: 270, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '४' }),
      L({ type: 'photo-slot', name: 'Photo 5', x: 450, y: 270, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '५' }),
      L({ type: 'photo-slot', name: 'Photo 6', x: 166, y: 468, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '६' }),
      L({ type: 'photo-slot', name: 'Photo 7', x: 356, y: 468, w: 168, h: 174, radius: 4, stroke: '#ffffff', strokeWidth: 5, hint: '७' }),
      L({ type: 'shape', name: 'Headline Card', x: 726, y: 54, w: 506, h: 612, shapeId: 'round-rect', fill: cardColor, radius: 28 }),
      L({ type: 'shape', name: 'Tag Box', x: 836, y: 120, w: 286, h: 58, shapeId: 'round-rect', fill: '#dc143c', radius: 6 }),
      L({ type: 'text', name: 'Tag Text', x: 836, y: 128, w: 286, h: 42, text: tag, fontFamily: 'Plus Jakarta Sans', fontSize: 28, fontWeight: 700, color: '#ffffff', align: 'center' }),
      L({ type: 'text', name: 'Headline', x: 760, y: 214, w: 438, h: 248, text: headline, fontFamily: 'Anek Devanagari', fontSize: 50, fontWeight: 800, color: '#0f172a', align: 'center', lineHeight: 1.32 }),
      L({ type: 'text', name: 'Logo Mark', x: 760, y: 498, w: 438, h: 42, text: 'Akshar News', fontFamily: 'Plus Jakarta Sans', fontSize: 28, fontWeight: 800, color: '#b91c1c', align: 'center' }),
      L({ type: 'shape', name: 'Progress Bar BG', x: 758, y: 574, w: 442, h: 6, shapeId: 'pill', fill: '#ffffff' }),
      L({ type: 'shape', name: 'Progress Bar Red', x: 758, y: 574, w: 168, h: 6, shapeId: 'pill', fill: '#dc143c' }),
      L({ type: 'text', name: 'Socials', x: 754, y: 598, w: 450, h: 36, text: '@aksharstudio  •  YT: @akshar  •  IG: @akshar', fontFamily: 'Plus Jakarta Sans', fontSize: 16, fontWeight: 700, color: '#0f172a', align: 'center' }),
    ],
  };
}

function buildJobVacancy({ id, name, keywords, org, role, count, salary, location, email, phone, accent = '#dc143c', bg1 = '#0f172a', bg2 = '#1e293b' }) {
  return {
    id, keywords, name, category: 'Notices',
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    bg: { type: 'gradient', color: bg1, color2: bg2, angle: 135 },
    layers: [
      L({ type: 'shape', name: 'Top Accent Strip', x: 0, y: 0, w: 1080, h: 16, shapeId: 'rect', fill: accent }),
      L({ type: 'shape', name: 'Hiring Pill', x: 76, y: 84, w: 284, h: 56, shapeId: 'pill', fill: accent }),
      L({ type: 'text', name: 'Hiring Text', x: 76, y: 94, w: 284, h: 36, text: 'आवश्यकता ! HIRING', fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 800, color: '#ffffff', align: 'center' }),
      L({ type: 'text', name: 'Org', x: 76, y: 178, w: 928, h: 52, text: org, fontFamily: 'Anek Devanagari', fontSize: 34, fontWeight: 700, color: '#fde68a', align: 'left' }),
      L({ type: 'text', name: 'Role', x: 76, y: 242, w: 928, h: 170, text: role, fontFamily: 'Akshar', fontSize: 92, fontWeight: 700, color: '#ffffff', align: 'left', lineHeight: 1.05 }),
      L({ type: 'shape', name: 'Info Card', x: 76, y: 458, w: 928, h: 320, shapeId: 'round-rect', fill: '#ffffff', radius: 22 }),
      L({ type: 'text', name: 'Info Details', x: 118, y: 500, w: 844, h: 244, text: `पद संख्या:  ${count}\nतलब सुविधा:  ${salary}\nकार्यस्थल:  ${location}\nयोग्यता:  सम्बन्धित विषयमा स्नातक / अनुभव`, fontFamily: 'Anek Devanagari', fontSize: 32, fontWeight: 700, color: '#0f172a', align: 'left', lineHeight: 1.8 }),
      L({ type: 'shape', name: 'Apply Box', x: 76, y: 830, w: 928, h: 162, shapeId: 'round-rect', fill: accent, radius: 18 }),
      L({ type: 'text', name: 'Apply Copy', x: 108, y: 862, w: 864, h: 102, text: `आजै आफ्नो CV पठाउनुहोस्\n✉ ${email}     •     ☎ ${phone}`, fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 800, color: '#ffffff', align: 'center', lineHeight: 1.55 }),
    ],
  };
}

function buildFestivalClassic({ id, name, category, keywords, dateText, title, sub, wish, bg1, bg2, accent, textCol = '#ffffff' }) {
  return {
    id, keywords, name, category,
    width: 1080, height: 1080, ratio: '1:1', group: 'square',
    bg: { type: 'gradient', color: bg1, color2: bg2, angle: 145 },
    layers: [
      L({ type: 'art', name: 'Mandala Watermark', x: 260, y: 260, w: 560, h: 560, artId: 'mandala', fill: accent, opacity: 0.14 }),
      L({ type: 'art', name: 'Corner TL', x: 32, y: 32, w: 110, h: 110, artId: 'corner-frame', fill: accent, opacity: 0.85 }),
      L({ type: 'art', name: 'Corner BR', x: 938, y: 938, w: 110, h: 110, artId: 'corner-frame', fill: accent, flipX: true, flipY: true, opacity: 0.85 }),
      L({ type: 'text', name: 'Date Top', x: 140, y: 120, w: 800, h: 44, text: dateText, fontFamily: 'Anek Devanagari', fontSize: 28, fontWeight: 700, color: accent, align: 'center' }),
      L({ type: 'photo-slot', name: 'Photo Frame', x: 390, y: 184, w: 300, h: 300, maskShape: 'circle', stroke: accent, strokeWidth: 7, hint: 'तस्वीर' }),
      L({ type: 'text', name: 'Main Title', x: 80, y: 506, w: 920, h: 158, text: title, fontFamily: 'Jaini', fontSize: 104, fontWeight: 400, color: textCol, align: 'center', lineHeight: 0.96, shadowBlur: 16, shadowColor: 'rgba(0,0,0,0.4)' }),
      L({ type: 'text', name: 'Sub Title', x: 120, y: 666, w: 840, h: 48, text: sub, fontFamily: 'Amita', fontSize: 34, fontWeight: 700, color: accent, align: 'center' }),
      L({ type: 'text', name: 'Wish Text', x: 130, y: 740, w: 820, h: 112, text: wish, fontFamily: 'Tiro Devanagari Hindi', fontSize: 28, fontWeight: 400, color: textCol, align: 'center', lineHeight: 1.55 }),
      L({ type: 'shape', name: 'Bottom Rule', x: 340, y: 888, w: 400, h: 2, shapeId: 'rect', fill: accent, opacity: 0.7 }),
      L({ type: 'text', name: 'Sender', x: 140, y: 908, w: 800, h: 46, text: '— तपाईंको नाम / संस्था  •  Akshar Studio', fontFamily: 'Anek Devanagari', fontSize: 25, fontWeight: 700, color: textCol, align: 'center' }),
    ],
  };
}

export const EXTRA_TEMPLATES = [
  // === 10 CORE ARCHETYPES INSPIRED BY REAL EVERYDAY NEPALI POSTERS ===
  buildAppointmentCongrats({
    id: 'congrats-ceo-ribbon',
    name: 'Congratulations — CEO / Appointment',
    keywords: 'congratulations badhai ceo appointment promotion ribbon sky blue photo',
    title: 'Congratulations',
    person: 'Mr. Subodh Parajuli',
    role: 'Chief Executive Officer (CEO)',
    body: 'ABC Company को CEO पदमा नियुक्त हुनुभएकोमा\nहार्दिक बधाई तथा सफल कार्यकालको शुभकामना।\nतपाईंको नेतृत्वमा कम्पनीले अझ नयाँ उचाइ र\nसफलता हासिल गरोस्।',
  }),
  buildAppointmentCongrats({
    id: 'congrats-emerald-ribbon',
    name: 'हार्दिक बधाई — सरकारी नियुक्ति',
    keywords: 'congratulations badhai promotion loksewa officer government award',
    title: 'हार्दिक बधाई',
    person: 'सुश्री अस्मिता अधिकारी',
    role: 'शाखा अधिकृत (लोक सेवा आयोग)',
    body: 'नेपाल सरकारको शाखा अधिकृत पदमा\nउत्कृष्ट सफलतापूर्वक नाम निकाल्न सफल हुनुभएकोमा\nहार्दिक बधाई एवं उज्ज्वल भविष्यको शुभकामना !',
    accent: '#b91c1c', bg1: '#ecfdf5', bg2: '#d1fae5', barColor: '#065f46', barAccent: '#f59e0b',
  }),
  buildMissingPerson({
    id: 'notice-missing-red',
    name: 'मानिस बेपत्ता — Missing Notice',
    keywords: 'missing person notice manis bepatta haraeko urgent help phone red',
    heading: 'मानिस बेपत्ता',
    personName: 'रबिन तिमल्सिना',
    ageGender: '२४ वर्ष, पुरुष',
    line1: 'हराएको मिति : २०८३/०४/०५',
    line2: 'हराएको स्थान : जिरीखिम्ती, तेह्रथुम',
    line3: 'पहिरन : रातो सर्ट र निलो पाइन्ट',
    contactLabel: 'सम्पर्क व्यक्ति : हरि तिमल्सिना (दाजु)',
    phone: '9876543210',
  }),
  buildMissingPerson({
    id: 'notice-missing-navy',
    name: 'सूचना — हराएको व्यक्ति (Blue)',
    keywords: 'missing notice alert blue urgent help contact nepal',
    heading: 'तत्काल सूचना',
    personName: 'नाम थर लेख्नुहोस्',
    ageGender: 'उमेर, पुरुष / महिला',
    line1: 'हराएको मिति : २०८३/०९/१०',
    line2: 'हराएको स्थान : काठमाडौं, नेपाल',
    line3: 'पहिरन : निलो ज्याकेट र कालो पाइन्ट',
    contactLabel: 'फेला पार्नुहुनेले तुरुन्त सम्पर्क गर्नुहोस्',
    phone: '9800000000',
    accent: '#1e3a8a',
  }),
  buildCleanCertificate({
    id: 'cert-clean-crimson',
    name: 'सहभागिताको प्रमाणपत्र (Clean)',
    keywords: 'certificate pramanpatra participation workshop clean corner white',
    eyebrow: 'सहभागिताको',
    title: 'प्रमाणपत्र',
    recipient: 'प्रिया खड्का',
    body: 'ले “डिजिटल सीप विकास कार्यशाला २०८३” मा सक्रिय सहभागिता\nजनाउनुभएकोमा यो प्रमाणपत्र प्रदान गरिएको छ।\nतपाईंको सहभागिताप्रति हार्दिक धन्यवाद।',
    signerName: 'सविन श्रेष्ठ',
    signerRole: 'कार्यक्रम संयोजक',
  }),
  buildCleanCertificate({
    id: 'cert-merit-navy',
    name: 'उत्कृष्टता प्रमाणपत्र (Navy & Gold)',
    keywords: 'certificate excellence award merit winner navy gold a4',
    eyebrow: 'उत्कृष्टताको',
    title: 'प्रशंसा पत्र',
    recipient: 'आरव पौडेल',
    body: 'राष्ट्रिय डिजाइन प्रतियोगिता २०८३ मा प्रथम स्थान हासिल\nगर्नुभएकोमा हार्दिक बधाई सहित यो सम्मान पत्र\nप्रदान गरिएको छ।',
    signerName: 'डा. सुमन अधिकारी',
    signerRole: 'अध्यक्ष, Akshar मञ्च',
    accent: '#1e3a8a', bg1: '#f8fafc', bg2: '#e2e8f0',
  }),
  buildWeddingCover({
    id: 'wedding-cover-crimson',
    name: 'हार्दिक निमन्त्रणा — विवाह कभर',
    keywords: 'wedding bihe envelope cover crimson gold hardik nimantrana',
    heading: 'हार्दिक निमन्त्रणा',
    bride: 'आयुशा',
    groom: 'आकाश',
    guestName: 'रमिता बिस्ट तथा समस्त बिस्ट परिवार',
  }),
  buildWeddingCover({
    id: 'wedding-cover-royal-blue',
    name: 'हार्दिक निमन्त्रणा — Royal Blue Cover',
    keywords: 'wedding bihe cover royal blue gold nimantrana',
    heading: 'हार्दिक निमन्त्रणा',
    bride: 'सीता',
    groom: 'राम',
    guestName: 'शर्मा परिवारजन, काठमाडौं',
    bg1: '#172554', bg2: '#0f172a', gold: '#fbbf24',
  }),
  buildWeddingTwoPanel({
    id: 'wedding-twopanel-red',
    name: '२–प्यानल विवाह कार्ड (Print Style)',
    keywords: 'wedding bihe 2 panel printed card white red nimantrana shubha vivah',
    topTitle: 'निमन्त्रणा',
    bottomTitle: 'शुभ विवाह',
    para: 'हाम्री आयुष्मती सुपुत्री सुमित्रा र सुपुत्र नवराजको शुभ विवाह मिति २०८३ वैशाख ९ गते गुरुवारका दिन\nसु–सम्पन्न हुने सुखद अवसरमा यहाँको गरिमामय उपस्थितिको लागि हार्दिक निमन्त्रणा गर्दछौं।',
    groom: 'नवराज\nचौलागाईं',
    bride: 'सुमित्रा\nखरेल',
    dateLine: 'शुभ विवाह: २०८३ वैशाख ९ गते',
    venueLine: 'स्थान: रोयल पार्टी प्यालेस, सूर्यविनायक',
    familyList: 'श्रीराम खरेल एवं परिवार\nहरिप्रसाद खरेल\nकमला खरेल\nसमस्त आफन्तजन',
    requester: 'सुश्री अस्मिता खरेल',
  }),
  buildCulturalHalo({
    id: 'lhosar-tamu-halo',
    name: 'तमु ल्होसार — Halo Portrait',
    keywords: 'tamu lhosar gurung festival 15 push halo navy coral portrait',
    category: 'Lhosar',
    dateText: '१५ पुस २०८३',
    topWord: 'तमु',
    mainWord: 'ल्होसार',
    subWish: 'को हार्दिक शुभकामना',
    orgName: 'तपाईंको संस्थाको नाम',
    orgPlace: 'काठमाडौं, नेपाल',
    phone: '०१-५५XXXXX',
    site: 'aksharlabs.studio',
  }),
  buildCulturalHalo({
    id: 'lhosar-sonam-halo',
    name: 'सोनाम ल्होसार — Royal Purple Halo',
    keywords: 'sonam lhosar tamang festival purple gold portrait',
    category: 'Lhosar',
    dateText: 'माघ शुक्ल प्रतिपदा',
    topWord: 'सोनाम',
    mainWord: 'ल्होसार',
    subWish: 'को मंगलमय शुभकामना',
    orgName: 'तपाईंको संस्थाको नाम',
    orgPlace: 'ललितपुर, नेपाल',
    phone: '९८०-०००००००',
    site: 'aksharlabs.studio',
    bg1: '#3b0764', bg2: '#1e1b4b', halo: '#f59e0b', accent: '#fde047',
  }),
  buildNewsLeftBar({
    id: 'news-left-bar-gdp',
    name: 'ताजा समाचार — Left Bar Editorial',
    keywords: 'news editorial gdp headline left amber bar full bleed photo',
    headline: '५ वर्षमै २०० प्रतिशतले\nGDP मा वृद्धि ?',
  }),
  buildNewsLeftBar({
    id: 'news-left-bar-sports',
    name: 'खेल समाचार — Left Bar Stadium',
    keywords: 'news sports cricket left bar crimson headline live',
    headline: 'नेपालको ऐतिहासिक जित,\nकीर्तिपुरमा समर्थकको उल्लास !',
    accent: '#ef4444', bgSrc: 'assets/bg-sports.jpg',
  }),
  buildNewsSplitWhite({
    id: 'news-split-kathmandu',
    name: 'सफा काठमाडौं — Split White News',
    keywords: 'news clean white split banner kathmandu tourism swayambhu',
    badgeText: 'सफा काठमाडौं',
    headline: 'काठमाडौं उपत्यकामा\nपर्यटकको चहलपहल बढ्यो,\nस्वयम्भू पुग्ने धेरै !',
  }),
  buildNewsSplitWhite({
    id: 'news-split-dashain',
    name: 'विशेष खबर — Dashain Travel',
    keywords: 'news travel dashain highway bus split white red',
    badgeText: 'दशैं विशेष खबर',
    headline: 'राजधानीबाट घर फर्कने\nयात्रुको संख्या ह्वात्तै बढ्यो,\nटिकट बुकिङ खुला !',
    bgSrc: 'assets/photo-dashain-thali.jpg', badgeColor: '#b91c1c',
  }),
  buildNewsMultiGrid({
    id: 'news-grid-7photo',
    name: 'Breaking News — 7-Photo Grid',
    keywords: 'breaking news 7 photo collage grid yellow crimson arrest update',
    tag: 'Breaking News',
    headline: 'सम्पत्ति शुद्धिकरण\nगिरोहमा ७ जना पक्राउ\nपरेका छन्।',
  }),
  buildNewsMultiGrid({
    id: 'news-grid-sports-cyan',
    name: 'Top Players — 7-Photo Sports Grid',
    keywords: 'sports players top 7 collage cricket squad nepal blue',
    tag: 'Squad Update',
    headline: 'नेपाल प्रिमियर लिगका\n७ उत्कृष्ट खेलाडी\nघोषणा !',
    cardColor: '#e0f2fe', sideColor: '#0f172a',
  }),

  // === EXTRA POPULAR NEPALI CATEGORIES (JOB, SCHOOL, ANNIVERSARY, FESTIVALS) ===
  buildJobVacancy({
    id: 'notice-job-hiring',
    name: 'आवश्यकता — Graphic Designer',
    keywords: 'job vacancy hiring notice designer career nepal kathmandu',
    org: 'AksharLabs Studio प्रा. लि.',
    role: 'Graphic Designer\n(Full Time)',
    count: '२ जना', salary: 'रु. ३५,००० – ६०,०००', location: 'नयाँ बानेश्वर, काठमाडौं',
    email: 'hr@aksharlabs.studio', phone: '980-0000000',
  }),
  buildJobVacancy({
    id: 'notice-school-admission',
    name: 'भर्ना खुल्यो — School Admission',
    keywords: 'school college admission notice education bharna khulyo',
    org: 'हिमालय आदर्श माध्यमिक विद्यालय',
    role: 'नयाँ शैक्षिक सत्र\nभर्ना खुल्यो !',
    count: 'प्लेग्रुप देखि कक्षा १० सम्म', salary: 'छात्रवृत्ति सुविधा उपलब्ध', location: 'पोखरा, नेपाल',
    email: 'info@himalayaschool.edu.np', phone: '061-550000',
    accent: '#059669', bg1: '#064e3b', bg2: '#022c22',
  }),
  buildFestivalClassic({
    id: 'festival-holi',
    name: 'फागु पूर्णिमा (होली) शुभकामना',
    category: 'Festivals',
    keywords: 'holi fagu purnima colors festival nepal wish',
    dateText: 'फागुन शुक्ल पूर्णिमा',
    title: 'शुभ होली',
    sub: 'रङ्गहरूको पर्व फागु पूर्णिमा',
    wish: 'रङ्ग र उमंगको पर्व होलीले तपाईंको जीवनमा\nखुसी, सद्भाव र नयाँ उत्साह ल्याओस्।',
    bg1: '#be185d', bg2: '#4c0519', accent: '#fde047',
  }),
  buildFestivalClassic({
    id: 'festival-maghe',
    name: 'माघे संक्रान्ति शुभकामना',
    category: 'Festivals',
    keywords: 'maghe sankranti maghi festival til ko laddu tarul nepal',
    dateText: '१ माघ २०८३',
    title: 'माघे संक्रान्ति',
    sub: 'हार्दिक मंगलमय शुभकामना',
    wish: 'माघे संक्रान्ति तथा माघी पर्वको पावन अवसरमा\nसु-स्वास्थ्य, सुख र समृद्धिको कामना गर्दछौं।',
    bg1: '#9a3412', bg2: '#431407', accent: '#fbbf24',
  }),
  buildFestivalClassic({
    id: 'festival-teej',
    name: 'हरितालिका तीज शुभकामना',
    category: 'Festivals',
    keywords: 'teej haritalika women festival red gold nepal',
    dateText: 'भाद्र शुक्ल तृतीया',
    title: 'शुभ तीज',
    sub: 'हरितालिका तीजको शुभकामना',
    wish: 'सबै दिदीबहिनीहरूमा सुख, शान्ति, सौभाग्य र\nसु-स्वास्थ्यको हार्दिक मंगलमय शुभकामना।',
    bg1: '#9f1239', bg2: '#4c0519', accent: '#facc15',
  }),
  buildFestivalClassic({
    id: 'festival-buddha-jayanti',
    name: 'बुद्ध जयन्ती शुभकामना',
    category: 'Festivals',
    keywords: 'buddha jayanti lumbini peace nepal festival white gold',
    dateText: 'बैशाख शुक्ल पूर्णिमा',
    title: 'बुद्ध जयन्ती',
    sub: 'शान्ति र करुणाका अग्रदूत',
    wish: 'विश्वभर शान्ति, मैत्री, अहिंसा र करुणाको\nसन्देश फैलाऔं — हार्दिक शुभकामना।',
    bg1: '#1e3a8a', bg2: '#0f172a', accent: '#fde68a',
  }),
  buildFestivalClassic({
    id: 'festival-mothers-day',
    name: 'आमाको मुख हेर्ने दिन',
    category: 'Festivals',
    keywords: 'mothers day aama ko mukh herne din mata tirtha aunsi',
    dateText: 'मातातीर्थ औंसी',
    title: 'आमाको सम्मान',
    sub: 'हार्दिक नमन एवं शुभकामना',
    wish: 'ममताकी खानी सम्पूर्ण आमाहरूमा सु-स्वास्थ्य,\nदीर्घायु र अनन्त खुसीको कामना।',
    bg1: '#701a75', bg2: '#2e1065', accent: '#f9a8d4',
  }),
  buildFestivalClassic({
    id: 'festival-janai-purnima',
    name: 'जनै पूर्णिमा तथा रक्षाबन्धन',
    category: 'Festivals',
    keywords: 'janai purnima rakshabandhan kwati festival nepal',
    dateText: 'श्रावण शुक्ल पूर्णिमा',
    title: 'रक्षाबन्धन',
    sub: 'जनै पूर्णिमाको शुभकामना',
    wish: 'स्नेह, विश्वास र सुरक्षाको यो पवित्र पर्वले\nसबैको जीवन मंगलमय बनाओस्।',
    bg1: '#b45309', bg2: '#451a03', accent: '#fef08a',
  }),
  buildFestivalClassic({
    id: 'festival-anniversary',
    name: 'वैवाहिक वर्षगाँठ शुभकामना',
    category: 'Birthday',
    keywords: 'anniversary wedding barsagath couple love wish',
    dateText: 'Happy Anniversary',
    title: 'शुभ वर्षगाँठ',
    sub: 'माया र विश्वासको सुन्दर यात्रा',
    wish: 'तपाईंहरूको दाम्पत्य जीवन सधैं प्रेम, खुसी र\nसमझदारीले भरिएको होस् — हार्दिक शुभकामना।',
    bg1: '#881337', bg2: '#1f0710', accent: '#fde68a',
  }),
  buildFestivalClassic({
    id: 'festival-shivaratri',
    name: 'महाशिवरात्रि शुभकामना',
    category: 'Festivals',
    keywords: 'mahashivaratri shiva pashupatinath nepal festival',
    dateText: 'फाल्गुन कृष्ण चतुर्दशी',
    title: 'महाशिवरात्रि',
    sub: 'ॐ नमः शिवाय',
    wish: 'भगवान शिवशंकरको कृपाले सबैमा सुख, शान्ति,\nशक्ति र सकारात्मक ऊर्जा प्राप्त होस्।',
    bg1: '#1e1b4b', bg2: '#09090b', accent: '#fbbf24',
  }),
  buildFestivalClassic({
    id: 'festival-republic-day',
    name: 'गणतन्त्र दिवस / संविधान दिवस',
    category: 'Festivals',
    keywords: 'constitution republic day nepal flag national day',
    dateText: 'राष्ट्रिय दिवस',
    title: 'हार्दिक शुभकामना',
    sub: 'समृद्ध नेपाल, सुखी नेपाली',
    wish: 'राष्ट्रिय एकता, स्वाभिमान र विकासको मार्गमा\nहामी सबै एकजुट होऔं — हार्दिक शुभकामना।',
    bg1: '#991b1b', bg2: '#1e3a8a', accent: '#fde047',
  }),
  buildFestivalClassic({
    id: 'festival-newyear-gold',
    name: 'नयाँ वर्ष २०८४ — Royal Gold',
    category: 'New Year',
    keywords: 'new year 2084 naya barsha baisakh 1 royal gold',
    dateText: 'बैशाख १, २०८४',
    title: 'नयाँ वर्ष २०८४',
    sub: 'नयाँ आशा, नयाँ सुरुवात',
    wish: 'नयाँ वर्षले तपाईंको जीवनमा अपार सफलता,\nउत्तम स्वास्थ्य र अनगिन्ती खुसीहरू ल्याओस्।',
    bg1: '#18181b', bg2: '#09090b', accent: '#f59e0b',
  }),
  buildFestivalClassic({
    id: 'festival-dashain-white',
    name: 'दशैं शुभकामना — Ivory Minimal',
    category: 'Dashain',
    keywords: 'dashain minimal ivory white red clean card',
    dateText: 'विजयादशमी २०८३',
    title: 'शुभ विजयादशमी',
    sub: 'सुख, शान्ति र समृद्धिको कामना',
    wish: 'असत्यमाथि सत्यको विजयको यो पावन पर्वले\nसबै परिवारजनमा मंगलमय उज्यालो ल्याओस्।',
    bg1: '#faf8f5', bg2: '#ede6d8', accent: '#b91c1c', textCol: '#1c1917',
  }),
];
