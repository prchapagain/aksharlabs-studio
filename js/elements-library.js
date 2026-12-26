// AksharLabs Studio — Canvas Presets, Vector Shapes, Nepali Cultural SVG Art, Snippets & Color Themes

export const CANVAS_PRESETS = [
  { id: 'ig-post', name: 'Instagram Post', width: 1080, height: 1080, ratio: '1:1', group: 'square' },
  { id: 'ig-portrait', name: 'Instagram Portrait', width: 1080, height: 1350, ratio: '4:5', group: 'portrait' },
  { id: 'story', name: 'Story / Reels / TikTok', width: 1080, height: 1920, ratio: '9:16', group: 'portrait' },
  { id: 'fb-post', name: 'Facebook Post', width: 1200, height: 630, ratio: '1.9:1', group: 'landscape' },
  { id: 'yt-thumb', name: 'YouTube Thumbnail', width: 1280, height: 720, ratio: '16:9', group: 'landscape' },
  { id: 'a4-p', name: 'A4 Portrait', width: 794, height: 1123, ratio: 'A4', group: 'portrait' },
  { id: 'a4-l', name: 'A4 Landscape', width: 1123, height: 794, ratio: 'A4-L', group: 'landscape' },
  { id: 'card', name: 'Visiting Card', width: 1050, height: 600, ratio: '1.75:1', group: 'landscape' },
];

export const BUILTIN_BACKDROPS = [
  { id: 'dashain-thali', label: 'Dashain Jamara Thali', url: 'assets/photo-dashain-thali.jpg', tag: 'Dashain' },
  { id: 'dashain', label: 'Dashain Crimson Mandala', url: 'assets/bg-dashain.jpg', tag: 'Dashain' },
  { id: 'tihar', label: 'Tihar Diya & Sayapatri', url: 'assets/bg-tihar.jpg', tag: 'Tihar' },
  { id: 'chhath', label: 'Chhath Sunset River', url: 'assets/photo-chhath-sunset.jpg', tag: 'Chhath' },
  { id: 'lokta-wedding', label: 'Lokta Paper Wedding', url: 'assets/photo-nepali-paper-wedding.jpg', tag: 'Wedding' },
  { id: 'wedding', label: 'Gold Foil Wedding Ivory', url: 'assets/bg-wedding.jpg', tag: 'Wedding' },
  { id: 'cricket', label: 'Cricket Celebration', url: 'assets/photo-cricket-player.jpg', tag: 'Sports' },
  { id: 'sports', label: 'Stadium Floodlights', url: 'assets/bg-sports.jpg', tag: 'Sports' },
  { id: 'birthday', label: 'Luxury Gold Balloons', url: 'assets/photo-birthday-bokeh.jpg', tag: 'Birthday' },
  { id: 'shraddhanjali', label: 'White Lotus & Candle', url: 'assets/photo-shraddhanjali-lotus.jpg', tag: 'Tribute' },
  { id: 'himalaya', label: 'Himalaya Golden Hour', url: 'assets/bg-himalaya.jpg', tag: 'Nepal' },
  { id: 'momo', label: 'Steaming Momo Slate', url: 'assets/bg-momo.jpg', tag: 'Food' },
];

export const COLOR_SWATCHES = [
  '#ffffff', '#f5e9d3', '#e5a93b', '#f59e0b', '#e03e2d', '#b91c1c',
  '#7f1d1d', '#450a0a', '#111827', '#0f172a', '#1e3a8a', '#0284c7',
  '#0f766e', '#15803d', '#ec4899', '#fb7185', '#facc15', '#94a3b8',
];

export const COLOR_THEMES = [
  { id: 'royal-dashain', name: 'Dashain Crimson & Gold', bg: '#5a0f18', bg2: '#2d060b', primary: '#f5d27a', secondary: '#ffffff', accent: '#e5a93b', muted: '#f0b8b8' },
  { id: 'tihar-glow', name: 'Tihar Amber Night', bg: '#2c1308', bg2: '#120703', primary: '#ffca5a', secondary: '#fff5e0', accent: '#f97316', muted: '#d6a47c' },
  { id: 'himalayan-dusk', name: 'Himalayan Slate', bg: '#0f2035', bg2: '#07111e', primary: '#ffffff', secondary: '#fde68a', accent: '#38bdf8', muted: '#94a3b8' },
  { id: 'newsroom', name: 'Newsroom Red', bg: '#111318', bg2: '#090a0d', primary: '#ffffff', secondary: '#facc15', accent: '#e03e2d', muted: '#a1a1aa' },
  { id: 'ivory-wedding', name: 'Ivory Royal Gold', bg: '#fbf6ec', bg2: '#f0e5d0', primary: '#7a1c1c', secondary: '#2c2218', accent: '#b8860b', muted: '#6b5c49' },
  { id: 'emerald-valley', name: 'Emerald Valley', bg: '#063329', bg2: '#031c16', primary: '#fef3c7', secondary: '#ffffff', accent: '#34d399', muted: '#86efac' },
  { id: 'obsidian-gold', name: 'Obsidian Luxury', bg: '#0e0e11', bg2: '#1b1a16', primary: '#e5c158', secondary: '#f4f4f5', accent: '#d97706', muted: '#9ca3af' },
  { id: 'marigold', name: 'Marigold Festival', bg: '#9a3412', bg2: '#431407', primary: '#fef08a', secondary: '#ffffff', accent: '#fb923c', muted: '#fed7aa' },
];

export const TEXT_EFFECTS = [
  { id: 'none', name: 'Clean' },
  { id: 'sticker', name: 'Sticker' },
  { id: 'retro', name: 'Retro 3D' },
  { id: 'neon', name: 'Neon' },
  { id: 'elevation', name: 'Shadow' },
  { id: 'hollow', name: 'Outline' },
  { id: 'gold', name: 'Gold Foil' },
  { id: 'banner', name: 'Highlight' },
  { id: 'glitch', name: 'Glitch' },
];

// Clean reusable vector shapes (rendered with customizable fill/stroke)
export const SHAPES = [
  { id: 'rect', name: 'Rectangle', cat: 'basic', path: '<rect x="6" y="18" width="88" height="64"/>' },
  { id: 'round-rect', name: 'Rounded', cat: 'basic', path: '<rect x="6" y="18" width="88" height="64" rx="16"/>' },
  { id: 'pill', name: 'Pill', cat: 'basic', path: '<rect x="4" y="28" width="92" height="44" rx="22"/>' },
  { id: 'circle', name: 'Circle', cat: 'basic', path: '<circle cx="50" cy="50" r="44"/>' },
  { id: 'triangle', name: 'Triangle', cat: 'basic', path: '<polygon points="50,8 94,90 6,90"/>' },
  { id: 'diamond', name: 'Diamond', cat: 'basic', path: '<polygon points="50,6 94,50 50,94 6,50"/>' },
  { id: 'pentagon', name: 'Pentagon', cat: 'poly', path: '<polygon points="50,6 94,38 78,92 22,92 6,38"/>' },
  { id: 'hexagon', name: 'Hexagon', cat: 'poly', path: '<polygon points="50,4 92,27 92,73 50,96 8,73 8,27"/>' },
  { id: 'star', name: 'Star', cat: 'poly', path: '<polygon points="50,5 62,36 96,38 69,59 78,93 50,74 22,93 31,59 4,38 38,36"/>' },
  { id: 'burst', name: 'Seal Badge', cat: 'badge', path: '<polygon points="50,3 59,14 73,9 76,23 90,26 86,40 97,50 86,60 90,74 76,77 73,91 59,86 50,97 41,86 27,91 24,77 10,74 14,60 3,50 14,40 10,26 24,23 27,9 41,14"/>' },
  { id: 'heart', name: 'Heart', cat: 'badge', path: '<path d="M50 88C25 68 8 53 8 34c0-13 10-22 22-22 8 0 15 4 20 11 5-7 12-11 20-11 12 0 22 9 22 22 0 19-17 34-42 54z"/>' },
  { id: 'shield', name: 'Shield', cat: 'badge', path: '<path d="M50 6 88 20v30c0 24-16 37-38 44C28 87 12 74 12 50V20L50 6z"/>' },
  { id: 'ribbon', name: 'Ribbon', cat: 'badge', path: '<path d="M4 26h92l-10 24 10 24H4l10-24L4 26z"/>' },
  { id: 'arrow-r', name: 'Arrow', cat: 'badge', path: '<path d="M6 34h52V14l36 36-36 36V66H6V34z"/>' },
  { id: 'arch', name: 'Temple Arch', cat: 'badge', path: '<path d="M10 94V44C10 22 28 6 50 6s40 16 40 38v50H10z"/>' },
  { id: 'chat', name: 'Speech', cat: 'badge', path: '<path d="M8 14h84v56H42L20 90V70H8V14z"/>' },
];

// Authentic Nepali Cultural Vector Illustrations (Free, scalable SVG!)
export const NEPALI_ART = [
  {
    id: 'mandala',
    name: 'Mandala',
    color: '#e5a93b',
    viewBox: '0 0 120 120',
    svg: `<g fill="none" stroke="COLOR" stroke-width="1.7" opacity="0.95">
      <circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="46" stroke-dasharray="3 3"/>
      <circle cx="60" cy="60" r="32"/><circle cx="60" cy="60" r="14"/>
      <circle cx="60" cy="60" r="5" fill="COLOR"/>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M60 14 Q68 28 60 46 Q52 28 60 14Z" transform="rotate(${i * 30} 60 60)"/>`).join('')}
      ${Array.from({ length: 12 }, (_, i) => `<path d="M60 6 L64 14 L56 14Z" fill="COLOR" transform="rotate(${i * 30 + 15} 60 60)"/>`).join('')}
    </g>`,
  },
  {
    id: 'diya',
    name: 'Tihar Diya',
    color: '#f59e0b',
    viewBox: '0 0 120 120',
    svg: `<g>
      <ellipse cx="60" cy="36" rx="11" ry="20" fill="#ff9f1c"/>
      <path d="M60 12 C69 26 70 40 60 50 C50 40 51 26 60 12Z" fill="#fde047"/>
      <ellipse cx="60" cy="40" rx="4" ry="8" fill="#ffffff" opacity="0.9"/>
      <path d="M16 62 Q60 48 104 62 Q94 94 60 98 Q26 94 16 62Z" fill="COLOR" stroke="#78350f" stroke-width="2"/>
      <ellipse cx="60" cy="62" rx="42" ry="9" fill="#92400e"/>
      <path d="M28 74 Q60 88 92 74" fill="none" stroke="#fef3c7" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="42" y="96" width="36" height="8" rx="4" fill="#b45309"/>
    </g>`,
  },
  {
    id: 'lotus',
    name: 'Kamal Lotus',
    color: '#f472b6',
    viewBox: '0 0 120 100',
    svg: `<g fill="COLOR" stroke="#831843" stroke-width="1.4" opacity="0.95">
      <path d="M60 12 C74 30 74 58 60 76 C46 58 46 30 60 12Z"/>
      <path d="M60 76 C40 68 24 48 28 24 C46 30 56 50 60 76Z" opacity="0.88"/>
      <path d="M60 76 C80 68 96 48 92 24 C74 30 64 50 60 76Z" opacity="0.88"/>
      <path d="M60 78 C34 80 12 64 10 42 C32 42 50 58 60 78Z" opacity="0.72"/>
      <path d="M60 78 C86 80 108 64 110 42 C88 42 70 58 60 78Z" opacity="0.72"/>
      <path d="M36 82 Q60 92 84 82" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
    </g>`,
  },
  {
    id: 'himalaya',
    name: 'Himal Peaks',
    color: '#e5e7eb',
    viewBox: '0 0 160 80',
    svg: `<g>
      <polygon points="8,76 48,22 88,76" fill="COLOR" opacity="0.55"/>
      <polygon points="52,76 96,10 144,76" fill="COLOR"/>
      <polygon points="96,10 112,34 102,31 95,40 88,30 80,34" fill="#ffffff"/>
      <polygon points="98,76 128,36 156,76" fill="COLOR" opacity="0.7"/>
      <path d="M6 76 L154 76" stroke="COLOR" stroke-width="2.5" stroke-linecap="round"/>
    </g>`,
  },
  {
    id: 'nepal-crest',
    name: 'Sun & Moon',
    color: '#facc15',
    viewBox: '0 0 100 120',
    svg: `<g fill="COLOR">
      <path d="M26 24 A24 24 0 1 0 74 24 A19 19 0 1 1 26 24Z"/>
      <polygon points="50,18 54,28 64,28 56,34 59,44 50,38 41,44 44,34 36,28 46,28"/>
      <g transform="translate(50 82)">
        <circle r="16"/>
        ${Array.from({ length: 12 }, (_, i) => `<polygon points="0,-28 4,-16 -4,-16" transform="rotate(${i * 30})"/>`).join('')}
      </g>
    </g>`,
  },
  {
    id: 'garland',
    name: 'Sayapatri Mala',
    color: '#f97316',
    viewBox: '0 0 200 60',
    svg: `<g>
      <path d="M0 10 Q50 52 100 16 Q150 52 200 10" fill="none" stroke="#15803d" stroke-width="2.5"/>
      ${[12, 28, 44, 60, 76, 92, 108, 124, 140, 156, 172, 188].map((x, idx) => {
        const t = (x % 100) / 100;
        const y = 10 + Math.sin(t * Math.PI) * 26;
        const col = idx % 2 === 0 ? 'COLOR' : '#facc15';
        return `<circle cx="${x}" cy="${y}" r="8.5" fill="${col}" stroke="#9a3412" stroke-width="1"/>`;
      }).join('')}
    </g>`,
  },
  {
    id: 'dhaka-band',
    name: 'Dhaka Strip',
    color: '#e03e2d',
    viewBox: '0 0 200 32',
    svg: `<g>
      <rect width="200" height="32" fill="#18181b"/>
      <rect y="2" width="200" height="2" fill="#e5a93b"/>
      <rect y="28" width="200" height="2" fill="#e5a93b"/>
      ${Array.from({ length: 10 }, (_, i) => {
        const x = i * 20;
        return `<polygon points="${x + 10},5 ${x + 19},16 ${x + 10},27 ${x + 1},16" fill="COLOR"/>
                <polygon points="${x + 10},10 ${x + 15},16 ${x + 10},22 ${x + 5},16" fill="#fef08a"/>`;
      }).join('')}
    </g>`,
  },
  {
    id: 'ornament-line',
    name: 'Gold Divider',
    color: '#e5a93b',
    viewBox: '0 0 220 26',
    svg: `<g fill="COLOR" stroke="COLOR" stroke-width="1.8">
      <line x1="8" y1="13" x2="90" y2="13" stroke-linecap="round"/>
      <line x1="130" y1="13" x2="212" y2="13" stroke-linecap="round"/>
      <polygon points="110,4 122,13 110,22 98,13"/>
      <circle cx="92" cy="13" r="2.8"/><circle cx="128" cy="13" r="2.8"/>
    </g>`,
  },
  {
    id: 'corner-frame',
    name: 'Royal Corner',
    color: '#e5a93b',
    viewBox: '0 0 100 100',
    svg: `<g fill="none" stroke="COLOR" stroke-width="3" stroke-linecap="round">
      <path d="M8 92 V18 Q8 8 18 8 H92"/>
      <path d="M18 82 V24 Q18 18 24 18 H82" stroke-width="1.4"/>
      <circle cx="18" cy="18" r="5" fill="COLOR"/>
      <path d="M8 42 Q26 42 26 24" stroke-width="1.6"/>
      <path d="M42 8 Q42 26 24 26" stroke-width="1.6"/>
    </g>`,
  },
  {
    id: 'kalash',
    name: 'Shubha Kalash',
    color: '#f59e0b',
    viewBox: '0 0 100 120',
    svg: `<g>
      <path d="M22 46 Q50 22 78 46" fill="#16a34a" opacity="0.9"/>
      <path d="M16 40 Q40 28 50 44 Q60 28 84 40" fill="#22c55e"/>
      <ellipse cx="50" cy="30" rx="14" ry="18" fill="#92400e"/>
      <ellipse cx="50" cy="46" rx="22" ry="6" fill="#d97706"/>
      <path d="M26 52 Q14 80 34 102 H66 Q86 80 74 52 Z" fill="COLOR" stroke="#78350f" stroke-width="2"/>
      <path d="M28 76 Q50 86 72 76" fill="none" stroke="#fef3c7" stroke-width="3"/>
      <circle cx="50" cy="70" r="5" fill="#dc2626"/>
      <rect x="30" y="102" width="40" height="8" rx="3" fill="#b45309"/>
    </g>`,
  },
  {
    id: 'flag-nepal',
    name: 'Nepal Flag',
    color: '#dc2626',
    viewBox: '0 0 100 124',
    svg: `<g>
      <path d="M10 8 L90 54 L46 54 L94 114 L10 114 Z" fill="COLOR" stroke="#1e3a8a" stroke-width="7" stroke-linejoin="round"/>
      <path d="M24 38 A12 12 0 1 0 46 38 A9 9 0 1 1 24 38Z" fill="#ffffff"/>
      <circle cx="35" cy="40" r="4" fill="#ffffff"/>
      <g transform="translate(36 86)">
        <circle r="11" fill="#ffffff"/>
        ${Array.from({ length: 12 }, (_, i) => `<polygon points="0,-18 3,-11 -3,-11" fill="#ffffff" transform="rotate(${i * 30})"/>`).join('')}
      </g>
    </g>`,
  },
  {
    id: 'live-badge',
    name: 'LIVE Tag',
    color: '#e03e2d',
    viewBox: '0 0 140 44',
    svg: `<g>
      <rect x="2" y="2" width="136" height="40" rx="8" fill="COLOR"/>
      <circle cx="24" cy="22" r="7" fill="#ffffff"/>
      <text x="80" y="29" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="21" font-weight="800" text-anchor="middle" letter-spacing="2">LIVE</text>
    </g>`,
  },
];

// Ready-to-drop Composite Design Snippets (Free — no Pro wall!)
export const SNIPPETS = [
  {
    id: 'news-ticker',
    name: 'ताजा समाचार Lower-Third',
    desc: 'Broadcast-style breaking news strip with headline',
    build: (w, h) => [
      { type: 'shape', name: 'News Bar BG', x: 40, y: h - 180, w: w - 80, h: 120, shapeId: 'round-rect', fill: '#0f1116', stroke: '#e03e2d', strokeWidth: 3, radius: 14, opacity: 0.96 },
      { type: 'shape', name: 'Breaking Pill', x: 64, y: h - 202, w: 220, h: 42, shapeId: 'pill', fill: '#e03e2d', strokeWidth: 0, radius: 22 },
      { type: 'text', name: 'Breaking Label', x: 64, y: h - 196, w: 220, h: 32, text: 'ताजा समाचार', fontFamily: 'Noto Sans Devanagari', fontSize: 22, fontWeight: 800, color: '#ffffff', align: 'center' },
      { type: 'text', name: 'News Headline', x: 68, y: h - 148, w: w - 136, h: 74, text: 'यहाँ मुख्य समाचारको शीर्षक लेख्नुहोस्...', fontFamily: 'Noto Sans Devanagari', fontSize: 34, fontWeight: 800, color: '#facc15', align: 'left' },
    ],
  },
  {
    id: 'festival-header',
    name: 'शुभकामना Crest Header',
    desc: 'Gold divider + decorative header greeting',
    build: (w) => [
      { type: 'art', name: 'Gold Divider', x: w / 2 - 180, y: 76, w: 360, h: 42, artId: 'ornament-line', fill: '#e5a93b' },
      { type: 'text', name: 'Top Blessing', x: 60, y: 126, w: w - 120, h: 58, text: '॥ श्री गणेशाय नमः ॥', fontFamily: 'Rozha One', fontSize: 38, fontWeight: 400, color: '#f5d27a', align: 'center' },
    ],
  },
  {
    id: 'contact-footer',
    name: 'Contact Footer Bar',
    desc: 'Business phone, location & website strip',
    build: (w, h) => [
      { type: 'shape', name: 'Footer Strip', x: 0, y: h - 92, w, h: 92, shapeId: 'rect', fill: '#111318', strokeWidth: 0, opacity: 0.92 },
      { type: 'shape', name: 'Gold Top Rule', x: 0, y: h - 94, w, h: 4, shapeId: 'rect', fill: '#e5a93b', strokeWidth: 0 },
      { type: 'text', name: 'Contact Info', x: 40, y: h - 70, w: w - 80, h: 48, text: '☎ +977 9800000000   •   काठमाडौं, नेपाल   •   www.yourbrand.com', fontFamily: 'Noto Sans Devanagari', fontSize: 22, fontWeight: 600, color: '#ffffff', align: 'center' },
    ],
  },
  {
    id: 'offer-badge',
    name: '५०% छुट Seal Badge',
    desc: 'Eye-catching festive discount burst sticker',
    build: (w) => [
      { type: 'art', name: 'Sale Burst', x: w - 250, y: 60, w: 190, h: 190, shapeId: 'burst', isShape: true, fill: '#e03e2d', stroke: '#fde047', strokeWidth: 5 },
      { type: 'text', name: 'Discount Text', x: w - 240, y: 108, w: 170, h: 96, text: '५०%\nछुट!', fontFamily: 'Baloo 2', fontSize: 44, fontWeight: 800, color: '#ffffff', align: 'center', lineHeight: 0.95 },
    ],
  },
  {
    id: 'name-card',
    name: 'Name & Title Plate',
    desc: 'Clean sender attribution card for greeting posters',
    build: (w, h) => [
      { type: 'shape', name: 'Name Pill', x: w / 2 - 220, y: h - 180, w: 440, h: 96, shapeId: 'round-rect', fill: '#000000', stroke: '#e5a93b', strokeWidth: 2, radius: 16, opacity: 0.65 },
      { type: 'text', name: 'Sender Name', x: w / 2 - 210, y: h - 168, w: 420, h: 42, text: 'तपाईंको नाम / संस्था', fontFamily: 'Noto Sans Devanagari', fontSize: 28, fontWeight: 800, color: '#f5d27a', align: 'center' },
      { type: 'text', name: 'Designation', x: w / 2 - 210, y: h - 128, w: 420, h: 32, text: 'अध्यक्ष / परिवारजन', fontFamily: 'Noto Sans Devanagari', fontSize: 19, fontWeight: 500, color: '#f4f4f5', align: 'center' },
    ],
  },
];
