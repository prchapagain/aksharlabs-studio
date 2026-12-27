// AksharLabs Studio — Main Application Controller
import { getAllFonts, loadCustomFontFile, loadSavedCustomFonts, getFontByFamily, isLegacyPreetiFont } from './fonts.js';
import {
  transliterateWord, transliterateText, unicodeToPreeti, preetiToUnicode, hasDevanagari,
  toNepaliDigits, toEnglishDigits, getTodayNepaliDate, fetchLiveNepaliDate, getNepalClock, createVoiceTyper,
} from './nepali-engine.js';
import {
  CANVAS_PRESETS, BUILTIN_BACKDROPS, COLOR_SWATCHES, COLOR_THEMES,
  TEXT_EFFECTS, SHAPES, NEPALI_ART, SNIPPETS,
} from './elements-library.js';
import { TEMPLATES, TEMPLATE_CATEGORIES, makeLayer, cloneTemplateToDoc } from './templates.js';
import { generateQRSvg } from './qr.js';
import { BgRemoverEngine } from './bg-remover.js';
import {
  buildLayerSvgString, renderPageToCanvas, renderPageToSvg,
  canvasesToPdfBlob, downloadBlob,
} from './exporter.js';
import {
  state, getActivePage, getSelectedLayers, getPrimarySelected,
  pushHistory, undo, redo, saveCurrentDraft, saveDraftDebounced,
  deleteDraft, loadActiveOrDefault, createBlankDoc,
} from './store.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let voiceTyper = null;
let tplSearch = '';
let tplCategory = 'All';
let tplRatio = 'all';
let tplLimit = 24;
let spaceDown = false;
let dragLayerIdx = null;
let replaceTargetId = null;
let copiedTextStyle = null;
let nudgeStep = 5;
const TEXT_GRADIENTS = [
  ['Royal Gold', '#fff3b0', '#b45309', 180],
  ['Crimson Fire', '#fef08a', '#dc143c', 180],
  ['Himal Ice', '#ffffff', '#38bdf8', 180],
  ['Sunset Glow', '#fde047', '#f97316', 135],
  ['Emerald', '#d1fae5', '#059669', 180],
  ['Rose Gold', '#ffe4e6', '#be123c', 135],
  ['Copper', '#fed7aa', '#9a3412', 180],
  ['Chrome', '#ffffff', '#94a3b8', 180],
];
const TEXTURE_PRESETS = [
  ['Diya Gold', 'assets/bg-tihar.jpg'],
  ['Festival Red', 'assets/bg-dashain.jpg'],
  ['Himal Snow', 'assets/bg-himalaya.jpg'],
  ['Lokta Paper', 'assets/photo-nepali-paper-wedding.jpg'],
  ['Chhath Sun', 'assets/photo-chhath-sunset.jpg'],
  ['Bokeh Glow', 'assets/photo-birthday-bokeh.jpg'],
];

// ─── Utilities ───────────────────────────────────────────────────────
function toast(msg, kind = 'info') {
  const wrap = $('#toast-container');
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sanitizeFile(name) {
  return (name || 'aksharlabs-design').toLowerCase().replace(/[^a-z0-9\u0900-\u097f_-]+/gi, '-').replace(/^-|-$/g, '') || 'aksharlabs-design';
}

function setSaveStatus(saved = true) {
  const el = $('#save-status');
  if (!el) return;
  el.innerHTML = saved
    ? '<i class="save-dot"></i> Saved'
    : '<i class="save-dot" style="background:var(--gold);"></i> Saving...';
}

function commitChange(skipHistory = false) {
  if (!skipHistory) pushHistory();
  setSaveStatus(false);
  saveDraftDebounced(() => {
    setSaveStatus(true);
    updateDraftsBadge();
  });
  updateUndoRedoButtons();
}

function updateUndoRedoButtons() {
  const canU = state.historyIndex > 0;
  const canR = state.historyIndex < state.history.length - 1;
  ['#btn-undo', '#mob-btn-undo'].forEach((id) => { const el = $(id); if (el) el.disabled = !canU; });
  ['#btn-redo', '#mob-btn-redo'].forEach((id) => { const el = $(id); if (el) el.disabled = !canR; });
}

function updateDraftsBadge() {
  const b = $('#drafts-count-badge');
  if (b) b.textContent = state.drafts.length ? `(${state.drafts.length})` : '';
  const sb = $('#sidebar-drafts-count');
  if (sb) sb.textContent = String(state.drafts.length || 0);
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('aksharlabs_theme_v2', state.theme);
}

// ─── View Switching ──────────────────────────────────────────────────
function closeMobileSheets() {
  $('#side-drawer')?.classList.remove('mob-open');
  $('#inspector')?.classList.remove('mob-open');
  const bd = $('#mobile-sheet-backdrop');
  bd?.classList.remove('open');
  bd?.classList.remove('non-blocking');
  $$('.mob-tool-btn').forEach((b) => b.classList.remove('active'));
}

function openMobileSheet(target) {
  closeMobileSheets();
  const bd = $('#mobile-sheet-backdrop');
  if (target === 'inspector') {
    renderInspector();
    $('#inspector')?.classList.add('mob-open');
    bd?.classList.add('open', 'non-blocking');
  } else {
    state.drawer = target;
    state.drawerCollapsed = false;
    renderDrawer();
    $('#side-drawer')?.classList.add('mob-open');
    bd?.classList.add('open');
  }
  $$(`.mob-tool-btn[data-mob-sheet="${target}"]`).forEach((b) => b.classList.add('active'));
}

let handlingPopState = false;

function switchView(view, { skipHistory = false } = {}) {
  const prevView = state.view;
  state.view = view;
  document.body.className = 'view-' + view;
  closeMobileSheets();
  $$('[data-view]').forEach((t) => t.classList.toggle('active', t.dataset.view === view));
  $('#view-templates').classList.toggle('hidden', view !== 'templates');
  $('#view-drafts').classList.toggle('hidden', view !== 'drafts');
  $('#view-editor').classList.toggle('hidden', view !== 'editor');
  $$('.editor-only').forEach((el) => el.classList.toggle('hidden', view !== 'editor'));
  const mNav = $('#mobile-bottom-nav');
  const mFab = $('#mob-fab-new');
  if (mNav) mNav.classList.toggle('hidden', view === 'editor');
  if (mFab) mFab.classList.toggle('hidden', view === 'editor');

  if (!skipHistory && !handlingPopState && prevView !== view) {
    try { history.pushState({ view, akshar: true }, '', view === 'templates' ? '#home' : `#${view}`); } catch { /* ignore */ }
  }

  if (view === 'templates') { renderGallery(); $('.gallery-main')?.scrollTo({ top: 0, behavior: 'auto' }); }
  if (view === 'drafts') renderDrafts();
  if (view === 'editor') {
    $('#doc-title-input').value = state.doc.title || 'Untitled Design';
    renderEditorAll();
    requestAnimationFrame(() => fitZoom());
  }
}

// ─── Render Scaled Preview Thumbnail (Used in Gallery & Drafts) ────
function buildScaledArtboardNode(doc, page, maxSize = 236) {
  const scale = Math.min(maxSize / doc.width, maxSize / doc.height);
  const el = document.createElement('div');
  el.className = 'tpl-thumb-inner';
  el.style.width = doc.width + 'px';
  el.style.height = doc.height + 'px';
  el.style.transform = `translate(-50%, -50%) scale(${scale})`;
  el.style.overflow = 'hidden';

  const bg = page.bg || { type: 'solid', color: '#1a1a1f' };
  const bgDiv = document.createElement('div');
  bgDiv.style.cssText = 'position:absolute;inset:0;';
  if (bg.type === 'gradient') {
    bgDiv.style.background = `linear-gradient(${bg.angle || 135}deg, ${bg.color}, ${bg.color2 || '#0b0c10'})`;
  } else if (bg.type === 'image' && bg.src) {
    bgDiv.style.background = `${bg.color || '#111'} url("${bg.src}") center/cover no-repeat`;
  } else {
    bgDiv.style.background = bg.color || '#1a1a1f';
  }
  el.appendChild(bgDiv);

  for (const l of page.layers) {
    if (l.visible === false) continue;
    const node = createLayerDomElement(l, false);
    el.appendChild(node);
  }
  return el;
}

// ─── Gallery View ───────────────
const CATEGORY_META = [
  { id: 'नेपाली चाडपर्व तथा शुभकामना', label: 'चाडपर्व', bg: '#fce7f3', back: '#f9a8d4', img: 'assets/photo-dashain-thali.jpg' },
  { id: 'दैनिक पात्रो तथा तिथि', label: 'दैनिक पात्रो', bg: '#fef3c7', back: '#fbbf24', img: 'assets/bg-tihar.jpg' },
  { id: 'धार्मिक, आध्यात्मिक तथा ज्योतिषीय डिजाइन', label: 'धार्मिक / राशिफल', bg: '#ede9fe', back: '#a78bfa', img: 'assets/bg-dashain.jpg' },
  { id: 'नेपाली संस्कृति तथा परम्परा', label: 'संस्कृति', bg: '#ffedd5', back: '#fb923c', img: 'assets/bg-himalaya.jpg' },
  { id: 'विवाह तथा निमन्त्रणा कार्ड', label: 'विवाह कार्ड', bg: '#fee2e2', back: '#f87171', img: 'assets/photo-nepali-paper-wedding.jpg' },
  { id: 'जन्मदिन तथा विशेष अवसर', label: 'जन्मदिन / बधाई', bg: '#fae8ff', back: '#f0abfc', img: 'assets/photo-birthday-bokeh.jpg' },
  { id: 'सामाजिक सञ्जालका पोस्ट', label: 'Social पोस्ट', bg: '#e0f2fe', back: '#38bdf8', img: 'assets/bg-sports.jpg' },
  { id: 'प्रेरणादायी तथा नेपाली उद्धरण', label: 'प्रेरक उद्धरण', bg: '#dbeafe', back: '#60a5fa', img: 'assets/bg-himalaya.jpg' },
  { id: 'व्यवसायिक विज्ञापन तथा ब्रान्ड प्रमोशन', label: 'व्यवसायिक विज्ञापन', bg: '#dcfce7', back: '#4ade80', img: 'assets/bg-momo.jpg' },
  { id: 'समाचार तथा सार्वजनिक सूचना', label: 'समाचार / सूचना', bg: '#fee2e2', back: '#ef4444', img: 'assets/photo-cricket-player.jpg' },
  { id: 'शिक्षा तथा जानकारीमूलक डिजाइन', label: 'शिक्षा', bg: '#ccfbf1', back: '#2dd4bf', img: 'assets/bg-wedding.jpg' },
  { id: 'पर्यटन तथा नेपालको प्राकृतिक सौन्दर्य', label: 'पर्यटन', bg: '#e0f2fe', back: '#0ea5e9', img: 'assets/bg-himalaya.jpg' },
  { id: 'सांगीतिक तथा सांस्कृतिक कार्यक्रम', label: 'सांगीतिक कार्यक्रम', bg: '#f3e8ff', back: '#c084fc', img: 'assets/bg-sports.jpg' },
  { id: 'राजनीतिक तथा सामाजिक कार्यक्रम', label: 'सामाजिक अभियान', bg: '#ffe4e6', back: '#fb7185', img: 'assets/photo-chhath-sunset.jpg' },
  { id: 'YouTube thumbnails', label: 'YouTube', bg: '#fee2e2', back: '#dc2626', img: 'assets/photo-dashain-thali.jpg' },
  { id: 'Facebook covers', label: 'Facebook Covers', bg: '#dbeafe', back: '#2563eb', img: 'assets/bg-himalaya.jpg' },
  { id: 'Instagram posts तथा stories', label: 'IG Posts / Stories', bg: '#fce7f3', back: '#ec4899', img: 'assets/photo-chhath-sunset.jpg' },
];

function renderGallery() {
  // Resume last design bar
  const contBar = $('#continue-bar');
  if (contBar && state.doc) {
    $('#continue-title').textContent = state.doc.title || 'Untitled Design';
    $('#continue-sub').textContent = 'Your last design · Saved locally';
    const mini = $('#continue-mini');
    mini.innerHTML = '';
    mini.appendChild(buildScaledArtboardNode(state.doc, state.doc.pages[0], 44));
    $('#btn-continue-design').onclick = () => switchView('editor');
  }

  // Pastel tilted stacked category cards
  const strip = $('#category-strip');
  if (strip) {
    strip.innerHTML = '';
    CATEGORY_META.forEach((cm) => {
      const count = TEMPLATES.filter((t) => t.category === cm.id).length;
      if (!count) return;
      const btn = document.createElement('button');
      btn.className = `cat-card ${tplCategory === cm.id ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="cat-visual" style="background:${cm.bg};">
          <div class="cat-visual-back" style="background:${cm.back};"></div>
          <img class="cat-visual-front" src="${cm.img}" alt="${escapeHtml(cm.label)}" loading="lazy" />
        </div>
        <span class="cat-name">${escapeHtml(cm.label)}</span>
        <span class="cat-count">${count} template${count > 1 ? 's' : ''}</span>
      `;
      btn.onclick = () => {
        tplCategory = tplCategory === cm.id ? 'All' : cm.id;
        tplLimit = 24;
        renderGallery();
        $('#explore-heading')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      };
      strip.appendChild(btn);
    });
  }

  // Category Pills
  const pills = $('#tpl-category-pills');
  pills.innerHTML = TEMPLATE_CATEGORIES.map((c) =>
    `<button class="pill ${tplCategory === c ? 'active' : ''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
  ).join('');
  $$('.pill', pills).forEach((b) => {
    b.onclick = () => { tplCategory = b.dataset.cat; tplLimit = 24; renderGallery(); };
  });

  // Featured Natural Aspect-Ratio Horizontal Row (show when viewing All & empty search)
  const featSec = $('#featured-section');
  const q = tplSearch.trim().toLowerCase();
  const showFeat = tplCategory === 'All' && !q && tplRatio === 'all';
  if (featSec) featSec.classList.toggle('hidden', !showFeat);
  const featRow = $('#featured-row');
  if (featRow && showFeat) {
    featRow.innerHTML = '';
    const featIds = ['congrats-ceo-ribbon', 'notice-missing-red', 'cert-clean-crimson', 'wedding-cover-crimson', 'lhosar-tamu-halo', 'news-left-bar-gdp', 'news-grid-7photo', 'news-split-kathmandu', 'wedding-twopanel-red', 'sports-stat-column', 'dashain-jamara-real', 'wedding-lokta-paper'];
    const rowH = window.innerWidth <= 860 ? 184 : 206;
    featIds.forEach((id) => {
      const tpl = TEMPLATES.find((t) => t.id === id);
      if (!tpl) return;
      const aspect = tpl.width / tpl.height;
      const cardW = Math.round(Math.max(120, Math.min(340, rowH * aspect)));
      const card = document.createElement('div');
      card.className = 'featured-card';
      card.style.width = cardW + 'px';
      const thumb = document.createElement('div');
      thumb.className = 'featured-thumb';
      thumb.style.height = rowH + 'px';
      thumb.style.width = cardW + 'px';
      thumb.appendChild(buildScaledArtboardNode({ width: tpl.width, height: tpl.height }, { bg: tpl.bg, layers: tpl.layers }, Math.max(cardW, rowH)));
      const cta = document.createElement('div');
      cta.className = 'tpl-hover-cta';
      cta.innerHTML = '<button class="btn btn-primary btn-sm">Edit</button>';
      thumb.appendChild(cta);
      const meta = document.createElement('div');
      meta.innerHTML = `<div class="tpl-name" style="width:${cardW}px;">${escapeHtml(tpl.name)}</div><div class="tpl-sub">${escapeHtml(tpl.category)}</div>`;
      card.append(thumb, meta);
      card.onclick = () => openTemplate(tpl);
      featRow.appendChild(card);
    });
  }

  // Filtered Explore Grid
  const filtered = TEMPLATES.filter((t) => {
    if (tplCategory !== 'All' && t.category !== tplCategory) return false;
    if (tplRatio !== 'all' && t.group !== tplRatio) return false;
    if (q && !(t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.ratio.toLowerCase().includes(q) || (t.keywords || '').toLowerCase().includes(q))) return false;
    return true;
  });
  $('#tpl-count-label').textContent = `${TEMPLATES.length} templates`;
  const heading = $('#explore-heading');
  if (heading) heading.textContent = tplCategory === 'All' ? `Explore more designs (${filtered.length})` : `${tplCategory} designs (${filtered.length})`;

  const grid = $('#template-grid');
  grid.innerHTML = '';
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>No matching templates</h3><p>Try clearing search or start from a blank design.</p></div>`;
    return;
  }

  const visible = filtered.slice(0, tplLimit);
  const HOUSE_ADS = [
    {
      cls: 'ad-crimson',
      tag: 'Akshar Studio · New',
      title: 'Akshar Pro 3D & Texture Fill',
      sub: 'अक्षरभित्रै गोल्ड, फायर वा आफ्नै फोटो Texture राख्नुहोस् — 100% Free & Zero Watermark',
      cta: 'अहिले Try गर्नुहोस् →',
      action: () => switchView('editor'),
    },
    {
      cls: 'ad-royal',
      tag: 'Free Tool',
      title: 'Unicode ↔ Preeti Instant Converter',
      sub: 'एक क्लिकमै Unicode र Preeti रूपान्तरण — सिधै पोस्टरमा राख्नुहोस्',
      cta: 'Converter खोल्नुहोस् →',
      action: () => openConverterModal(),
    },
    {
      cls: 'ad-gold',
      tag: 'Pro Feature · Free',
      title: 'आफ्नै Font (Preeti / AMS / TTF) Save गर्नुहोस्',
      sub: 'IndexedDB मा स्थायी save — पेज रिफ्रेस गर्दा पनि तपाईंको font हराउँदैन',
      cta: 'Font Upload गर्नुहोस् →',
      action: () => $('#input-font-upload')?.click(),
    },
  ];
  visible.forEach((tpl, idx) => {
    const card = document.createElement('div');
    card.className = 'tpl-card';
    const thumb = document.createElement('div');
    thumb.className = 'tpl-thumb';
    const aspect = tpl.width / tpl.height;
    thumb.style.aspectRatio = aspect > 1.3 ? '16 / 10' : aspect < 0.7 ? '9 / 12' : '4 / 4.4';
    const fitTarget = aspect > 1.3 ? 196 : 184;
    thumb.appendChild(buildScaledArtboardNode({ width: tpl.width, height: tpl.height }, { bg: tpl.bg, layers: tpl.layers }, fitTarget));
    const cta = document.createElement('div');
    cta.className = 'tpl-hover-cta';
    cta.innerHTML = `<button class="btn btn-primary btn-sm">Edit Template</button>`;
    thumb.appendChild(cta);
    card.onclick = () => openTemplate(tpl);

    const meta = document.createElement('div');
    meta.className = 'tpl-meta';
    meta.innerHTML = `<div style="min-width:0;flex:1;"><div class="tpl-name">${escapeHtml(tpl.name)}</div><div class="tpl-sub">${escapeHtml(tpl.category)} · ${tpl.ratio}</div></div>`;
    card.append(thumb, meta);
    grid.appendChild(card);

    if ((idx + 1) % 8 === 0 && tplCategory === 'All' && !q) {
      const ad = HOUSE_ADS[Math.floor((idx + 1) / 8 - 1) % HOUSE_ADS.length];
      const banner = document.createElement('div');
      banner.className = `akshar-house-ad ${ad.cls}`;
      banner.innerHTML = `
        <div class="house-ad-copy">
          <span class="house-ad-tag">${ad.tag}</span>
          <h3>${ad.title}</h3>
          <p>${ad.sub}</p>
        </div>
        <button class="btn btn-gold btn-sm house-ad-cta">${ad.cta}</button>
      `;
      banner.onclick = (ev) => { ev.stopPropagation(); ad.action(); };
      grid.appendChild(banner);
    }
  });

  if (filtered.length > tplLimit) {
    const moreWrap = document.createElement('div');
    moreWrap.style.cssText = 'grid-column:1/-1;display:flex;justify-content:center;padding:24px 0 10px;';
    const moreBtn = document.createElement('button');
    moreBtn.className = 'btn btn-primary btn-lg';
    moreBtn.textContent = `Load More Designs (${filtered.length - tplLimit} remaining)`;
    moreBtn.onclick = () => { tplLimit += 24; renderGallery(); };
    moreWrap.appendChild(moreBtn);
    grid.appendChild(moreWrap);
  }
}

function openTemplate(tpl) {
  state.doc = cloneTemplateToDoc(tpl);
  state.pageIndex = 0;
  state.selectedIds = [];
  state.editingTextId = null;
  state.history = [];
  state.historyIndex = -1;
  pushHistory();
  saveCurrentDraft();
  updateDraftsBadge();
  switchView('editor');
  closeMobileSheets();
  toast(`Opened "${tpl.name}"`, 'success');
}

function openNewBlank(w = 1080, h = 1080) {
  state.doc = createBlankDoc(w, h, 'Untitled Design');
  state.pageIndex = 0;
  state.selectedIds = [];
  state.editingTextId = null;
  state.history = [];
  state.historyIndex = -1;
  pushHistory();
  saveCurrentDraft();
  updateDraftsBadge();
  switchView('editor');
}

// ─── Drafts View ─────────────────────────────────────────────────────
function renderDrafts() {
  const grid = $('#drafts-grid');
  grid.innerHTML = '';
  if (!state.drafts.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>No saved drafts yet</h3><p>Open any template or start a blank canvas — edits save automatically in your browser.</p></div>`;
    return;
  }
  state.drafts.forEach((doc) => {
    const card = document.createElement('div');
    card.className = 'tpl-card';
    const thumb = document.createElement('div');
    thumb.className = 'tpl-thumb';
    thumb.appendChild(buildScaledArtboardNode(doc, doc.pages[0], 240));
    const cta = document.createElement('div');
    cta.className = 'tpl-hover-cta';
    cta.innerHTML = `<button class="btn btn-primary btn-sm">Open Draft</button>`;
    thumb.appendChild(cta);
    thumb.onclick = () => {
      state.doc = JSON.parse(JSON.stringify(doc));
      state.pageIndex = 0;
      state.selectedIds = [];
      state.history = [];
      state.historyIndex = -1;
      pushHistory();
      switchView('editor');
    };

    const meta = document.createElement('div');
    meta.className = 'tpl-meta';
    const when = doc.updatedAt ? new Date(doc.updatedAt).toLocaleDateString() : 'Local';
    meta.innerHTML = `<div style="min-width:0;"><div class="tpl-name">${escapeHtml(doc.title || 'Untitled')}</div><div class="tpl-sub">${doc.pages.length} slide${doc.pages.length > 1 ? 's' : ''} · ${when}</div></div>`;
    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn sm';
    delBtn.title = 'Delete Draft';
    delBtn.innerHTML = '✕';
    delBtn.onclick = (e) => {
      e.stopPropagation();
      deleteDraft(doc.id);
      updateDraftsBadge();
      renderDrafts();
      toast('Draft deleted');
    };
    meta.appendChild(delBtn);

    card.append(thumb, meta);
    grid.appendChild(card);
  });
}

// ─── Artboard Rendering ──────────────────────────────────────────────
function getTextEffectCss(l) {
  const fs = l.fontSize || 40;
  const eff = l.effect || 'none';
  const base = {};
  if (l.italic) base.fontStyle = 'italic';
  if (l.underline) base.textDecoration = 'underline';

  const shadows = [];
  const depth = Number(l.depth3d || 0);
  if (depth > 0) {
    const dCol = l.depthColor || '#1e1b24';
    for (let d = 1; d <= depth; d++) shadows.push(`${(d * 0.9).toFixed(1)}px ${(d * 0.9).toFixed(1)}px 0 ${dCol}`);
  }

  if (l.colorMode === 'texture' && l.textureSrc) {
    const texScale = Math.max(20, Math.min(300, Number(l.textureScale || 100)));
    base.backgroundImage = `url("${l.textureSrc}")`;
    base.backgroundSize = `${texScale}%`;
    base.backgroundPosition = 'center';
    base.backgroundRepeat = 'repeat';
    base.webkitBackgroundClip = 'text';
    base.backgroundClip = 'text';
    base.color = 'transparent';
    if (l.shadowBlur > 0) base.filter = `drop-shadow(0 ${l.shadowY ?? 5}px ${l.shadowBlur}px ${l.shadowColor || 'rgba(0,0,0,0.55)'})`;
  } else if (l.colorMode === 'gradient' && l.grad1 && l.grad2) {
    base.backgroundImage = `linear-gradient(${l.gradAngle ?? 180}deg, ${l.grad1}, ${l.grad2})`;
    base.webkitBackgroundClip = 'text';
    base.backgroundClip = 'text';
    base.color = 'transparent';
    if (l.shadowBlur > 0) base.filter = `drop-shadow(0 ${l.shadowY ?? 5}px ${l.shadowBlur}px ${l.shadowColor || 'rgba(0,0,0,0.55)'})`;
  } else if (eff === 'gold') {
    base.backgroundImage = 'linear-gradient(180deg, #fff3b0 0%, #e5a93b 45%, #f5d27a 75%, #9a6510 100%)';
    base.webkitBackgroundClip = 'text';
    base.backgroundClip = 'text';
    base.color = 'transparent';
    base.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))';
  } else if (eff === 'sticker') {
    base.webkitTextStroke = `${Math.max(5, fs * 0.08)}px ${l.stroke || '#000000'}`;
    base.paintOrder = 'stroke fill';
    base.filter = 'drop-shadow(0 6px 6px rgba(0,0,0,0.45))';
  } else if (eff === 'retro') {
    shadows.push('2px 2px 0 #111827', '4px 4px 0 #7f1d1d', '6px 6px 0 #111827', '8px 8px 0 #7f1d1d');
  } else if (eff === 'neon') {
    const c = l.color || '#f59e0b';
    base.color = '#ffffff';
    shadows.push(`0 0 8px ${c}`, `0 0 20px ${c}`, `0 0 38px ${c}`);
  } else if (eff === 'elevation') {
    shadows.push('0 6px 18px rgba(0,0,0,0.62)');
  } else if (eff === 'hollow') {
    base.color = 'transparent';
    base.webkitTextStroke = `${Math.max(2, fs * 0.04)}px ${l.color || '#ffffff'}`;
  } else if (eff === 'glitch') {
    shadows.push('-3px 0 rgba(0,240,255,0.85)', '3px 0 rgba(255,0,90,0.85)');
  }

  if (l.strokeWidth > 0 && eff !== 'sticker' && eff !== 'hollow') {
    base.webkitTextStroke = `${l.strokeWidth}px ${l.stroke || '#000000'}`;
    base.paintOrder = 'stroke fill';
  }
  if (l.shadowBlur > 0 && l.colorMode !== 'gradient' && l.colorMode !== 'texture' && eff !== 'gold') {
    shadows.push(`${l.shadowX || 0}px ${l.shadowY ?? 5}px ${l.shadowBlur}px ${l.shadowColor || 'rgba(0,0,0,0.58)'}`);
  }
  if (shadows.length) base.textShadow = shadows.join(', ');
  return base;
}

function createLayerDomElement(l, interactive = true) {
  const el = document.createElement('div');
  el.className = 'layer-item';
  el.dataset.id = l.id;
  if (l.locked) el.classList.add('locked');
  if (interactive && state.selectedIds.includes(l.id)) el.classList.add('selected');
  if (interactive && state.editingTextId === l.id) el.classList.add('is-editing');

  el.style.left = l.x + 'px';
  el.style.top = l.y + 'px';
  el.style.width = l.w + 'px';
  el.style.height = l.h + 'px';
  el.style.opacity = l.opacity ?? 1;
  el.style.mixBlendMode = l.blendMode || 'normal';
  const sx = l.flipX ? -1 : 1;
  const sy = l.flipY ? -1 : 1;
  el.style.transform = `rotate(${l.rotation || 0}deg) skew(${l.skewX || 0}deg, ${l.skewY || 0}deg) scale(${sx}, ${sy})`;

  const content = document.createElement('div');
  content.className = 'layer-item-content';

  if (l.type === 'text') {
    const rawText = String(l.text || '');
    const useLegacy = l.fontEncoding === 'preeti' || (l.fontEncoding !== 'unicode' && isLegacyPreetiFont(l.fontFamily));
    const displayText = useLegacy && hasDevanagari(rawText) && !(interactive && state.editingTextId === l.id)
      ? unicodeToPreeti(rawText)
      : rawText;
    const isDev = hasDevanagari(displayText);

    const t = document.createElement('div');
    t.className = 'text-node';
    t.style.fontFamily = `"${l.fontFamily || 'Noto Sans Devanagari'}", "Noto Sans Devanagari", sans-serif`;
    t.style.fontSize = (l.fontSize || 40) + 'px';
    t.style.fontWeight = l.fontWeight || 700;
    t.style.color = l.color || '#ffffff';
    t.style.textAlign = l.align || 'center';
    t.style.lineHeight = l.lineHeight || 1.25;
    t.style.letterSpacing = isDev ? '0px' : (l.letterSpacing || 0) + 'px';
    if (l.effect === 'banner' || l.highlight || l.bgEnabled) {
      t.style.background = l.bgColor || l.highlight || '#dc143c';
      t.style.padding = `${l.bgPadY ?? 6}px ${l.bgPadX ?? 16}px`;
      t.style.borderRadius = `${l.bgRadius ?? 8}px`;
      t.style.display = 'inline-block';
      t.style.width = 'auto';
      t.style.alignSelf = l.align === 'left' ? 'flex-start' : l.align === 'right' ? 'flex-end' : 'center';
    }
    const curveVal = Number(l.curve || 0);
    if (Math.abs(curveVal) >= 5 && !displayText.includes('\n') && !(interactive && state.editingTextId === l.id)) {
      const vw = Math.max(120, l.w);
      const vh = Math.max(80, l.h);
      const cy = vh / 2 + (curveVal > 0 ? -curveVal * 0.2 : Math.abs(curveVal) * 0.2);
      const dip = curveVal * 1.1;
      const pid = 'cp_' + l.id;
      t.innerHTML = `<svg viewBox="0 0 ${vw} ${vh}" width="100%" height="100%" style="overflow:visible;">
        <defs><path id="${pid}" d="M 10 ${cy + dip * 0.45} Q ${vw / 2} ${cy - dip} ${vw - 10} ${cy + dip * 0.45}" fill="none"/></defs>
        <text fill="${l.color || '#ffffff'}" stroke="${l.strokeWidth > 0 ? (l.stroke || '#000') : 'none'}" stroke-width="${(l.strokeWidth || 0) * 2}" paint-order="stroke" font-family="${escapeHtml(l.fontFamily || 'Noto Sans Devanagari')}, sans-serif" font-size="${l.fontSize || 40}" font-weight="${l.fontWeight || 700}" text-anchor="middle">
          <textPath href="#${pid}" startOffset="50%">${escapeHtml(displayText)}</textPath>
        </text>
      </svg>`;
    } else {
      const hasGradOrGold = (l.colorMode === 'texture' && l.textureSrc) || (l.colorMode === 'gradient' && l.grad1 && l.grad2) || l.effect === 'gold';
      const has3d = Number(l.depth3d || 0) > 0;
      if (hasGradOrGold && has3d && !(interactive && state.editingTextId === l.id)) {
        // Two-layer stack so Chromium paints 3D extrusion BEHIND the gleaming gradient face!
        const wrap = document.createElement('div');
        wrap.style.cssText = 'position:relative;width:100%;display:grid;';
        const back = document.createElement('div');
        back.textContent = displayText;
        const dCol = l.depthColor || '#1e1b24';
        const steps = [];
        for (let d = 1; d <= Number(l.depth3d); d++) steps.push(`${(d * 0.9).toFixed(1)}px ${(d * 0.9).toFixed(1)}px 0 ${dCol}`);
        back.style.cssText = `grid-area:1/1;color:${dCol};text-shadow:${steps.join(',')};pointer-events:none;white-space:pre-wrap;`;
        const front = document.createElement('div');
        front.textContent = displayText;
        const fCss = getTextEffectCss({ ...l, depth3d: 0 });
        Object.assign(front.style, fCss, { gridArea: '1/1', position: 'relative', zIndex: '1', whiteSpace: 'pre-wrap' });
        wrap.append(back, front);
        t.appendChild(wrap);
      } else {
        Object.assign(t.style, getTextEffectCss(l));
        t.textContent = displayText;
      }
    }

    if (interactive && state.editingTextId === l.id) {
      t.contentEditable = 'true';
      t.spellcheck = false;
      t.addEventListener('input', () => {
        l.text = t.innerText;
        commitChange(true);
      });
      t.addEventListener('keydown', (ev) => {
        ev.stopPropagation();
        if (ev.key === 'Escape') {
          state.editingTextId = null;
          pushHistory();
          renderArtboard();
          renderInspector();
          return;
        }
        // Live Romanized -> Nepali transliteration on Space / Enter
        if (state.translitEnabled && (ev.key === ' ' || ev.key === 'Enter')) {
          const sel = window.getSelection();
          if (sel && sel.rangeCount) {
            const range = sel.getRangeAt(0);
            const node = range.startContainer;
            if (node.nodeType === 3) {
              const before = node.textContent.slice(0, range.startOffset);
              const m = before.match(/([A-Za-z]+)$/);
              if (m) {
                const nep = transliterateWord(m[1]);
                const after = node.textContent.slice(range.startOffset);
                const newBefore = before.slice(0, -m[1].length) + nep;
                node.textContent = newBefore + after;
                const nr = document.createRange();
                nr.setStart(node, newBefore.length);
                nr.collapse(true);
                sel.removeAllRanges();
                sel.addRange(nr);
                l.text = t.innerText;
                const prev = $('#translit-preview');
                if (prev) prev.textContent = nep;
              }
            }
          }
        }
      });
      t.addEventListener('keyup', () => {
        if (!state.translitEnabled) return;
        const sel = window.getSelection();
        if (sel && sel.rangeCount && sel.getRangeAt(0).startContainer.nodeType === 3) {
          const before = sel.getRangeAt(0).startContainer.textContent.slice(0, sel.getRangeAt(0).startOffset);
          const m = before.match(/([A-Za-z]+)$/);
          const prev = $('#translit-preview');
          if (prev) prev.textContent = m ? transliterateWord(m[1]) : 'टाइप गर्नुस्';
        }
      });
      t.addEventListener('blur', () => {
        setTimeout(() => {
          if (state.editingTextId === l.id) {
            l.text = t.innerText;
            state.editingTextId = null;
            pushHistory();
            saveDraftDebounced();
            renderArtboard();
            renderInspector();
          }
        }, 120);
      });
    }
    content.appendChild(t);
  } else if (l.type === 'overlay') {
    const ov = document.createElement('div');
    ov.style.cssText = `width:100%;height:100%;background:${l.gradient || 'rgba(0,0,0,0.4)'};pointer-events:none;`;
    content.appendChild(ov);
  } else if (l.type === 'photo-slot' && !l.src) {
    const slot = document.createElement('div');
    slot.className = 'img-frame';
    slot.style.borderRadius = l.maskShape === 'circle' ? '50%' : (l.radius || 16) + 'px';
    slot.style.border = `${l.strokeWidth || 6}px solid ${l.stroke || '#f5d27a'}`;
    slot.style.background = 'rgba(20, 22, 28, 0.56)';
    slot.style.backdropFilter = 'blur(4px)';
    slot.style.display = 'flex';
    slot.style.flexDirection = 'column';
    slot.style.alignItems = 'center';
    slot.style.justifyContent = 'center';
    slot.style.gap = '10px';
    slot.style.color = '#fde68a';
    slot.style.boxShadow = '0 14px 40px rgba(0,0,0,0.45)';
    slot.innerHTML = `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" style="opacity:0.88;"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
      <span style="font-family:'Anek Devanagari',sans-serif;font-size:22px;font-weight:700;text-align:center;padding:0 14px;">${escapeHtml(l.hint || 'फोटो यहाँ राख्नुहोस्')}</span>
      ${interactive && l.w >= 210 ? '<span style="font-size:13px;color:rgba(255,255,255,0.78);font-family:Plus Jakarta Sans,sans-serif;text-align:center;line-height:1.25;">Double-click to import photo</span>' : ''}`;
    content.appendChild(slot);
  } else if (l.type === 'image' || (l.type === 'photo-slot' && l.src)) {
    const frame = document.createElement('div');
    frame.className = 'img-frame';
    frame.style.borderRadius = l.maskShape === 'circle' ? '50%' : (l.radius || 0) + 'px';
    frame.style.boxShadow = '0 14px 40px rgba(0,0,0,0.42)';
    if (l.strokeWidth > 0) {
      frame.style.border = `${l.strokeWidth}px solid ${l.stroke || '#ffffff'}`;
    }
    const img = document.createElement('img');
    img.src = l.src;
    img.draggable = false;
    const f = l.filters || {};
    img.style.filter = `brightness(${f.brightness ?? 100}%) contrast(${f.contrast ?? 100}%) saturate(${f.saturate ?? 100}%) sepia(${f.sepia ?? 0}%) grayscale(${f.grayscale ?? 0}%) blur(${f.blur ?? 0}px)`;
    frame.appendChild(img);
    content.appendChild(frame);
  } else {
    const box = document.createElement('div');
    box.className = 'shape-box';
    box.innerHTML = buildLayerSvgString(l);
    content.appendChild(box);
  }

  el.appendChild(content);

  if (interactive) {
    el.addEventListener('mousedown', (ev) => onLayerMouseDown(ev, l));
    el.addEventListener('touchstart', (ev) => { if (ev.touches.length === 1) { const t = ev.touches[0]; onLayerMouseDown({ clientX: t.clientX, clientY: t.clientY, shiftKey: false, altKey: false, stopPropagation: () => ev.stopPropagation() }, l); } }, { passive: true });
    el.addEventListener('dblclick', (ev) => {
      ev.stopPropagation();
      if (l.type === 'photo-slot' && !l.locked) {
        replaceTargetId = l.id;
        $('#input-image-replace').click();
        return;
      }
      if (l.type === 'text' && !l.locked) {
        state.editingTextId = l.id;
        renderArtboard();
        const t = el.querySelector('.text-node');
        const active = $(`.layer-item[data-id="${l.id}"] .text-node`);
        if (active) {
          active.focus();
          const range = document.createRange();
          range.selectNodeContents(active);
          range.collapse(false);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    });
  }
  return el;
}

function renderArtboard() {
  const board = $('#artboard');
  if (!board) return;
  const page = getActivePage();
  const { width, height, clipContent } = state.doc;

  board.style.width = width + 'px';
  board.style.height = height + 'px';
  board.classList.toggle('no-clip', clipContent === false);
  board.innerHTML = '';

  // Background
  const bgDiv = document.createElement('div');
  bgDiv.className = 'artboard-bg';
  const bg = page.bg || { type: 'solid', color: '#1a1a1f' };
  if (bg.type === 'gradient') {
    bgDiv.style.background = `linear-gradient(${bg.angle || 135}deg, ${bg.color}, ${bg.color2 || '#0b0c10'})`;
  } else if (bg.type === 'image' && bg.src) {
    bgDiv.style.background = `${bg.color || '#111'} url("${bg.src}") center/cover no-repeat`;
  } else {
    bgDiv.style.background = bg.color || '#1a1a1f';
  }
  board.appendChild(bgDiv);

  // Layers
  for (const l of page.layers) {
    if (l.visible === false) continue;
    board.appendChild(createLayerDomElement(l, true));
  }

  // Safe zone guides
  if (state.showGuides) {
    const guide = document.createElement('div');
    guide.className = 'safe-zone-overlay';
    board.appendChild(guide);
  }

  renderSelectionOverlay();
  updateFloatingTextBar();
  applyViewportTransform();
  $('#canvas-dim-label').textContent = `${width} × ${height}`;
}

function renderSelectionOverlay() {
  const ov = $('#selection-overlay');
  if (!ov) return;
  const selected = getSelectedLayers();
  if (!selected.length || state.editingTextId) {
    ov.classList.add('hidden');
    ov.innerHTML = '';
    return;
  }
  ov.classList.remove('hidden');

  if (selected.length === 1) {
    const l = selected[0];
    ov.style.left = l.x + 'px';
    ov.style.top = l.y + 'px';
    ov.style.width = l.w + 'px';
    ov.style.height = l.h + 'px';
    ov.style.transform = `rotate(${l.rotation || 0}deg)`;
    ov.innerHTML = `
      <div class="selection-box ${l.locked ? 'locked' : ''}"></div>
      ${l.locked ? '' : `
        ${['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map((h) => `<div class="resize-handle" data-h="${h}"></div>`).join('')}
        <div class="rotate-handle" data-rot="1" title="Rotate (hold Shift to snap 15°)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>
        </div>
      `}
      <div class="size-badge">${Math.round(l.w)} × ${Math.round(l.h)}</div>
    `;
    $$('.resize-handle', ov).forEach((h) => {
      h.addEventListener('mousedown', (ev) => onResizeMouseDown(ev, l, h.dataset.h));
    });
    const rot = $('.rotate-handle', ov);
    if (rot) rot.addEventListener('mousedown', (ev) => onRotateMouseDown(ev, l));
  } else {
    // Multi-selection bounding box
    const minX = Math.min(...selected.map((l) => l.x));
    const minY = Math.min(...selected.map((l) => l.y));
    const maxX = Math.max(...selected.map((l) => l.x + l.w));
    const maxY = Math.max(...selected.map((l) => l.y + l.h));
    ov.style.left = minX + 'px';
    ov.style.top = minY + 'px';
    ov.style.width = maxX - minX + 'px';
    ov.style.height = maxY - minY + 'px';
    ov.style.transform = 'none';
    ov.innerHTML = `<div class="selection-box"></div><div class="size-badge">${selected.length} layers selected</div>`;
  }
}

function updateFloatingTextBar() {
  const bar = $('#floating-text-bar');
  const chip = $('#translit-chip');
  const hasSel = state.selectedIds.length > 0;
  bar.classList.toggle('hidden', !hasSel);
  const label = $('#translit-label');
  if (label) label.textContent = state.translitEnabled ? 'नेपाली ON' : 'EN';
  $('#btn-translit-toggle').classList.toggle('active', state.translitEnabled);
  chip.classList.toggle('hidden', !(state.translitEnabled && state.editingTextId));
}

function applyViewportTransform() {
  const stage = $('#artboard-stage');
  if (!stage) return;
  const vp = $('#canvas-viewport');
  const isMob = window.innerWidth <= 860;
  const vw = Math.max(180, vp.clientWidth - (isMob ? 24 : 64));
  const vh = Math.max(180, vp.clientHeight - (isMob ? 24 : 72));
  let scale = state.zoom === 'fit'
    ? Math.min(vw / state.doc.width, vh / state.doc.height, 1.2)
    : Number(state.zoom);
  scale = Math.max(0.12, Math.min(3, scale));
  state.computedScale = scale;
  stage.style.transform = `translate(calc(-50% + ${state.panX}px), calc(-50% + ${state.panY}px)) scale(${scale})`;
  const sel = $('#zoom-select');
  if (sel) sel.value = state.zoom === 'fit' ? 'fit' : String(state.zoom);
}

function fitZoom() {
  state.zoom = 'fit';
  state.panX = 0;
  state.panY = 0;
  applyViewportTransform();
}

// ─── Pointer Interactions (Move / Resize / Rotate / Snap Guides) ────
function clearSnapGuides() {
  $$('.snap-guide-h, .snap-guide-v', $('#artboard')).forEach((el) => el.remove());
}

function showSnapGuide(axis, pos, isCenter = false) {
  const g = document.createElement('div');
  g.className = `${axis === 'h' ? 'snap-guide-h' : 'snap-guide-v'}${isCenter ? ' center' : ''}`;
  if (axis === 'h') g.style.top = pos + 'px';
  else g.style.left = pos + 'px';
  $('#artboard').appendChild(g);
}

function onLayerMouseDown(ev, l) {
  if (state.tool === 'pan' || spaceDown) return;
  if (state.editingTextId === l.id) return;
  ev.stopPropagation();

  if (ev.shiftKey) {
    if (state.selectedIds.includes(l.id)) {
      state.selectedIds = state.selectedIds.filter((id) => id !== l.id);
    } else {
      state.selectedIds.push(l.id);
    }
  } else if (!state.selectedIds.includes(l.id)) {
    state.selectedIds = [l.id];
  }
  state.editingTextId = null;
  renderSelectionOverlay();
  updateFloatingTextBar();
  renderLayersDrawerIfOpen();
  renderInspector();

  const selected = getSelectedLayers().filter((x) => !x.locked);
  if (!selected.length) return;

  const startX = ev.clientX;
  const startY = ev.clientY;
  const origins = selected.map((x) => ({ layer: x, x: x.x, y: x.y }));
  let moved = false;

  const page = getActivePage();
  const others = page.layers.filter((x) => !state.selectedIds.includes(x.id) && x.visible !== false);

  const onMove = (me) => {
    const dx = (me.clientX - startX) / state.computedScale;
    const dy = (me.clientY - startY) / state.computedScale;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
    clearSnapGuides();

    let snapDx = dx;
    let snapDy = dy;

    if (origins.length === 1 && !me.altKey) {
      const o = origins[0];
      const thresh = 7 / state.computedScale;
      const cx = o.x + dx + o.layer.w / 2;
      const cy = o.y + dy + o.layer.h / 2;
      const canvasCx = state.doc.width / 2;
      const canvasCy = state.doc.height / 2;

      if (Math.abs(cx - canvasCx) < thresh) {
        snapDx = canvasCx - o.layer.w / 2 - o.x;
        showSnapGuide('v', canvasCx, true);
      }
      if (Math.abs(cy - canvasCy) < thresh) {
        snapDy = canvasCy - o.layer.h / 2 - o.y;
        showSnapGuide('h', canvasCy, true);
      }
      for (const oth of others) {
        const ocx = oth.x + oth.w / 2;
        const ocy = oth.y + oth.h / 2;
        if (Math.abs(cx - ocx) < thresh) { snapDx = ocx - o.layer.w / 2 - o.x; showSnapGuide('v', ocx); }
        if (Math.abs(cy - ocy) < thresh) { snapDy = ocy - o.layer.h / 2 - o.y; showSnapGuide('h', ocy); }
      }
    }

    origins.forEach((o) => {
      o.layer.x = Math.round(o.x + snapDx);
      o.layer.y = Math.round(o.y + snapDy);
      const dom = $(`.layer-item[data-id="${o.layer.id}"]`);
      if (dom) {
        dom.style.left = o.layer.x + 'px';
        dom.style.top = o.layer.y + 'px';
      }
    });
    renderSelectionOverlay();
  };

  const onUp = () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    clearSnapGuides();
    if (moved) {
      commitChange();
      renderInspector();
    }
  };

  const onTouchMove = (te) => { if (te.touches.length === 1) onMove({ clientX: te.touches[0].clientX, clientY: te.touches[0].clientY, altKey: false }); };
  const onTouchEnd = () => { window.removeEventListener('touchmove', onTouchMove); window.removeEventListener('touchend', onTouchEnd); onUp(); };
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
  window.addEventListener('touchmove', onTouchMove, { passive: true });
  window.addEventListener('touchend', onTouchEnd);
}

function onResizeMouseDown(ev, l, handle) {
  ev.stopPropagation();
  const startX = ev.clientX;
  const startY = ev.clientY;
  const orig = { x: l.x, y: l.y, w: l.w, h: l.h, fs: l.fontSize || 40 };
  const ratio = orig.w / Math.max(1, orig.h);

  const onMove = (me) => {
    const dx = (me.clientX - startX) / state.computedScale;
    const dy = (me.clientY - startY) / state.computedScale;
    let { x, y, w, h } = orig;

    if (handle.includes('e')) w = Math.max(20, orig.w + dx);
    if (handle.includes('s')) h = Math.max(20, orig.h + dy);
    if (handle.includes('w')) {
      const nw = Math.max(20, orig.w - dx);
      x = orig.x + (orig.w - nw);
      w = nw;
    }
    if (handle.includes('n')) {
      const nh = Math.max(20, orig.h - dy);
      y = orig.y + (orig.h - nh);
      h = nh;
    }
    if (me.shiftKey && handle.length === 2) {
      h = Math.max(20, w / ratio);
    }

    l.x = Math.round(x);
    l.y = Math.round(y);
    l.w = Math.round(w);
    l.h = Math.round(h);
    const dom = $(`.layer-item[data-id="${l.id}"]`);
    if (dom) {
      dom.style.left = l.x + 'px';
      dom.style.top = l.y + 'px';
      dom.style.width = l.w + 'px';
      dom.style.height = l.h + 'px';
    }
    renderSelectionOverlay();
  };

  const onUp = () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    commitChange();
    renderInspector();
  };
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
}

function onRotateMouseDown(ev, l) {
  ev.stopPropagation();
  const ov = $('#selection-overlay');
  const rect = ov.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  const onMove = (me) => {
    let ang = Math.atan2(me.clientY - cy, me.clientX - cx) * (180 / Math.PI) + 90;
    if (me.shiftKey) ang = Math.round(ang / 15) * 15;
    l.rotation = Math.round(ang);
    const dom = $(`.layer-item[data-id="${l.id}"]`);
    const sx = l.flipX ? -1 : 1;
    const sy = l.flipY ? -1 : 1;
    if (dom) dom.style.transform = `rotate(${l.rotation}deg) scale(${sx}, ${sy})`;
    renderSelectionOverlay();
  };
  const onUp = () => {
    window.removeEventListener('mousemove', onMove);
    window.removeEventListener('mouseup', onUp);
    commitChange();
    renderInspector();
  };
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
}

// ─── Left Side Drawers ───────────────────────────────────────────────
const DRAWER_TITLES = {
  layers: 'Layers',
  templates: 'Templates',
  text: 'Text & Nepali Date',
  elements: 'Shapes & Overlays',
  assets: 'News / Footer / Offer Blocks',
  photos: 'Studio Photos & Backdrops',
  themes: '1-Click Color Themes',
  tools: 'Pro Tools (Free)',
};

function renderDrawer() {
  const drawer = $('#side-drawer');
  drawer.classList.toggle('collapsed', state.drawerCollapsed);
  $$('.rail-btn[data-drawer]').forEach((b) => b.classList.toggle('active', b.dataset.drawer === state.drawer && !state.drawerCollapsed));
  $('#drawer-title').textContent = DRAWER_TITLES[state.drawer] || 'Panel';
  const body = $('#drawer-body');
  body.innerHTML = '';

  if (state.drawer === 'layers') renderLayersDrawer(body);
  else if (state.drawer === 'templates') renderTemplatesDrawer(body);
  else if (state.drawer === 'text') renderTextDrawer(body);
  else if (state.drawer === 'elements') renderElementsDrawer(body);
  else if (state.drawer === 'assets') renderSnippetsDrawer(body);
  else if (state.drawer === 'photos') renderMediaDrawer(body);
  else if (state.drawer === 'themes') renderThemesDrawer(body);
  else if (state.drawer === 'tools') renderToolsDrawer(body);
}

function renderLayersDrawerIfOpen() {
  if (state.view === 'editor' && state.drawer === 'layers' && !state.drawerCollapsed) {
    renderLayersDrawer($('#drawer-body'));
  }
}

function renderLayersDrawer(body) {
  const page = getActivePage();
  body.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--text-muted);">
    <span>${page.layers.length} layers · Drag to reorder</span>
    <button class="btn btn-ghost btn-sm" id="btn-clear-layers" style="padding:2px 6px;color:#f87171;">Clear</button>
  </div>`;
  $('#btn-clear-layers', body).onclick = () => {
    if (!page.layers.length) return;
    page.layers = [];
    state.selectedIds = [];
    commitChange();
    renderEditorAll();
  };

  const list = document.createElement('div');
  list.className = 'layer-list';
  // Display top-most layer first
  [...page.layers].reverse().forEach((l, revIdx) => {
    const actualIdx = page.layers.length - 1 - revIdx;
    const row = document.createElement('div');
    row.className = `layer-row ${state.selectedIds.includes(l.id) ? 'selected' : ''} ${l.visible === false ? 'hidden-layer' : ''}`;
    row.draggable = true;
    const badge = l.type === 'text' ? 'T' : l.type === 'photo-slot' ? 'PIC' : l.type === 'overlay' ? 'FX' : l.type === 'image' ? 'IMG' : l.type === 'qr' ? 'QR' : '◇';
    row.innerHTML = `
      <span class="layer-badge">${badge}</span>
      <span class="layer-name">${escapeHtml(l.name || l.text || l.type)}</span>
      <button class="icon-btn sm" data-act="vis" title="Show/Hide" style="opacity:${l.visible === false ? '0.45' : '0.85'};">${l.visible === false
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'}</button>
      <button class="icon-btn sm" data-act="lock" title="Lock/Unlock" style="opacity:${l.locked ? '1' : '0.4'};color:${l.locked ? 'var(--gold)' : 'inherit'};">${l.locked
        ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
        : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>'}</button>
    `;
    row.onclick = (ev) => {
      const actBtn = ev.target.closest('[data-act]');
      if (actBtn?.dataset.act === 'vis') {
        l.visible = l.visible === false;
        commitChange();
        renderEditorAll();
        return;
      }
      if (actBtn?.dataset.act === 'lock') {
        l.locked = !l.locked;
        commitChange();
        renderEditorAll();
        return;
      }
      state.selectedIds = [l.id];
      renderArtboard();
      renderLayersDrawer(body);
      renderInspector();
    };

    row.addEventListener('dragstart', () => { dragLayerIdx = actualIdx; row.style.opacity = '0.5'; });
    row.addEventListener('dragend', () => { row.style.opacity = ''; $$('.layer-row', list).forEach((r) => r.classList.remove('drag-over')); });
    row.addEventListener('dragover', (e) => { e.preventDefault(); row.classList.add('drag-over'); });
    row.addEventListener('dragleave', () => row.classList.remove('drag-over'));
    row.addEventListener('drop', (e) => {
      e.preventDefault();
      if (dragLayerIdx === null || dragLayerIdx === actualIdx) return;
      const [moved] = page.layers.splice(dragLayerIdx, 1);
      page.layers.splice(actualIdx, 0, moved);
      dragLayerIdx = null;
      commitChange();
      renderEditorAll();
    });
    list.appendChild(row);
  });
  body.appendChild(list);
}

function renderTemplatesDrawer(body) {
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;';
  TEMPLATES.slice(0, 40).forEach((tpl) => {
    const c = document.createElement('button');
    c.className = 'preset-card';
    c.style.padding = '5px';
    const thumb = document.createElement('div');
    thumb.style.cssText = 'position:relative;width:100%;aspect-ratio:1;overflow:hidden;border-radius:5px;background:var(--bg-canvas-well);';
    thumb.appendChild(buildScaledArtboardNode({ width: tpl.width, height: tpl.height }, { bg: tpl.bg, layers: tpl.layers }, 118));
    const nm = document.createElement('strong');
    nm.style.cssText = 'font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    nm.textContent = tpl.name;
    c.append(thumb, nm);
    c.onclick = () => openTemplate(tpl);
    grid.appendChild(c);
  });
  body.appendChild(grid);
}

function renderTextDrawer(body) {
  const bs = getTodayNepaliDate();
  body.innerHTML = `
    <button class="btn btn-primary btn-full" id="btn-add-heading">+ मुख्य शीर्षक (Heading)</button>
    <button class="btn btn-secondary btn-full" id="btn-add-sub">+ उप–शीर्षक (Subheading)</button>
    <button class="btn btn-secondary btn-full" id="btn-add-body">+ साधारण टेक्स्ट (Body Text)</button>
    <button class="btn btn-gold btn-full" id="btn-add-bs-date">📅 आजको मिति: ${escapeHtml(bs.formattedNe)}</button>
    <button class="btn btn-secondary btn-full" id="btn-add-panchang">🕉️ आजको पञ्चाङ्ग (Live API)</button>
    <div style="border-top:1px solid var(--border-subtle);padding-top:10px;">
      <div class="field-label" style="margin-bottom:6px;">Nepali Display Pairings</div>
      <div class="snippet-list">
        <button class="snippet-card" data-p="dashain"><strong style="font-family:'Jaini';font-size:21px;color:var(--gold);">दशैंको शुभकामना</strong><span>Jaini · Gold Foil</span></button>
        <button class="snippet-card" data-p="news"><strong style="font-family:'Akshar';font-size:20px;color:#facc15;">ताजा समाचार !</strong><span>Akshar · Bold Headline</span></button>
        <button class="snippet-card" data-p="kalam"><strong style="font-family:'Amita';font-size:19px;">हार्दिक बधाई</strong><span>Amita · Calligraphy</span></button>
        <button class="snippet-card" data-p="neon"><strong style="font-family:'Baloo 2';font-size:18px;color:#fb923c;">शुभ दीपावली</strong><span>Baloo 2 · Neon Glow</span></button>
      </div>
    </div>
  `;
  const addTxt = (opts) => {
    const l = makeLayer({
      type: 'text',
      name: opts.name || 'Text',
      x: Math.round(state.doc.width / 2 - (opts.w || 680) / 2),
      y: Math.round(state.doc.height / 2 - (opts.h || 110) / 2),
      w: opts.w || 680,
      h: opts.h || 110,
      color: '#ffffff',
      align: 'center',
      ...opts,
    });
    getActivePage().layers.push(l);
    state.selectedIds = [l.id];
    commitChange();
    renderEditorAll();
  };
  $('#btn-add-heading', body).onclick = () => addTxt({ name: 'Heading', text: 'हार्दिक शुभकामना', fontFamily: 'Rozha One', fontSize: 82, fontWeight: 400, color: '#f5d27a', h: 120 });
  $('#btn-add-sub', body).onclick = () => addTxt({ name: 'Subheading', text: 'सुख, शान्ति र समृद्धिको कामना', fontFamily: 'Noto Sans Devanagari', fontSize: 42, fontWeight: 700, h: 74 });
  $('#btn-add-body', body).onclick = () => addTxt({ name: 'Body', text: 'डबल क्लिक गरेर नेपाली वा अंग्रेजीमा टाइप गर्नुहोस्।', fontFamily: 'Noto Sans Devanagari', fontSize: 28, fontWeight: 500, h: 60 });
  $('#btn-add-bs-date', body).onclick = () => addTxt({ name: 'BS Date Stamp', text: bs.formattedNe, fontFamily: 'Noto Sans Devanagari', fontSize: 32, fontWeight: 700, color: '#fde68a', h: 56 });
  $('#btn-add-panchang', body).onclick = async () => {
    const live = await fetchLiveNepaliDate();
    addTxt({
      name: 'Live Panchang',
      text: live.panchangCardText || live.formattedNe,
      fontFamily: 'Anek Devanagari',
      fontSize: 28,
      fontWeight: 600,
      lineHeight: 1.45,
      color: '#fef3c7',
      w: Math.min(state.doc.width - 120, 760),
      h: 220,
      bgEnabled: true,
      bgColor: 'rgba(17, 24, 39, 0.72)',
      bgPadX: 24,
      bgPadY: 16,
      bgRadius: 16,
    });
    toast(live.source === 'live' ? 'Live NepDate पञ्चाङ्ग थपियो!' : 'Local BS मिति थपियो!', 'success');
  };
  $$('[data-p]', body).forEach((btn) => {
    btn.onclick = () => {
      const p = btn.dataset.p;
      if (p === 'dashain') addTxt({ name: 'Gold Title', text: 'दशैंको शुभकामना', fontFamily: 'Rozha One', fontSize: 84, fontWeight: 400, effect: 'gold', h: 130 });
      if (p === 'news') addTxt({ name: 'Viral Sticker', text: 'ताजा समाचार !', fontFamily: 'Modak', fontSize: 96, fontWeight: 400, color: '#facc15', effect: 'sticker', h: 135 });
      if (p === 'kalam') addTxt({ name: 'Calligraphy', text: 'हार्दिक बधाई', fontFamily: 'Kalam', fontSize: 74, fontWeight: 700, color: '#fde68a', effect: 'elevation', h: 112 });
      if (p === 'neon') addTxt({ name: 'Neon Diwali', text: 'शुभ दीपावली', fontFamily: 'Baloo 2', fontSize: 82, fontWeight: 800, color: '#f59e0b', effect: 'neon', h: 118 });
    };
  });
}

function renderElementsDrawer(body) {
  body.innerHTML = `<div class="field-label">Nepali Cultural SVG Art (All Free)</div><div class="element-grid" id="grid-nepali-art"></div>
    <div class="field-label" style="margin-top:8px;">Vector Shapes</div><div class="element-grid" id="grid-shapes"></div>`;

  const artGrid = $('#grid-nepali-art', body);
  NEPALI_ART.forEach((a) => {
    const t = document.createElement('button');
    t.className = 'element-tile';
    t.innerHTML = `<svg viewBox="${a.viewBox}">${a.svg.replace(/COLOR/g, a.color)}</svg><span>${a.name}</span>`;
    t.onclick = () => {
      const l = makeLayer({ type: 'art', name: a.name, artId: a.id, fill: a.color, x: Math.round(state.doc.width / 2 - 120), y: Math.round(state.doc.height / 2 - 120), w: 240, h: 240 });
      getActivePage().layers.push(l);
      state.selectedIds = [l.id];
      commitChange();
      renderEditorAll();
    };
    artGrid.appendChild(t);
  });

  const shapeGrid = $('#grid-shapes', body);
  SHAPES.forEach((s) => {
    const t = document.createElement('button');
    t.className = 'element-tile';
    t.innerHTML = `<svg viewBox="0 0 100 100" fill="currentColor">${s.path}</svg><span>${s.name}</span>`;
    t.onclick = () => {
      const l = makeLayer({ type: 'shape', name: s.name, shapeId: s.id, fill: '#e03e2d', stroke: '#ffffff', strokeWidth: 0, radius: s.id === 'round-rect' ? 20 : 0, x: Math.round(state.doc.width / 2 - 120), y: Math.round(state.doc.height / 2 - 100), w: 240, h: 200 });
      getActivePage().layers.push(l);
      state.selectedIds = [l.id];
      commitChange();
      renderEditorAll();
    };
    shapeGrid.appendChild(t);
  });
}

function renderSnippetsDrawer(body) {
  body.innerHTML = `<p style="margin:0;font-size:11.5px;color:var(--text-secondary);">Ready-made multi-layer Nepali design blocks — drop in one click.</p><div class="snippet-list" id="snippets-list"></div>`;
  const list = $('#snippets-list', body);
  SNIPPETS.forEach((s) => {
    const card = document.createElement('button');
    card.className = 'snippet-card';
    card.innerHTML = `<strong>${escapeHtml(s.name)}</strong><span>${escapeHtml(s.desc)}</span>`;
    card.onclick = () => {
      const built = s.build(state.doc.width, state.doc.height).map((cfg) => makeLayer(cfg));
      getActivePage().layers.push(...built);
      state.selectedIds = built.map((x) => x.id);
      commitChange();
      renderEditorAll();
      toast(`Added "${s.name}"`, 'success');
    };
    list.appendChild(card);
  });
}

function renderMediaDrawer(body) {
  body.innerHTML = `
    <button class="btn btn-primary btn-full" id="btn-drawer-upload">↑ Upload Photo from Device</button>
    <div class="field-label" style="margin-top:6px;">Studio Cultural Backdrops (No Watermark)</div>
    <div class="photo-grid" id="backdrop-grid"></div>
  `;
  $('#btn-drawer-upload', body).onclick = () => $('#input-image-upload').click();
  const grid = $('#backdrop-grid', body);
  BUILTIN_BACKDROPS.forEach((b) => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.title = 'Click to set as Canvas Background';
    card.innerHTML = `<img src="${b.url}" alt="${escapeHtml(b.label)}" /><span>${escapeHtml(b.label)}</span>`;
    card.onclick = () => {
      getActivePage().bg = { type: 'image', color: '#111', src: b.url, fit: 'cover' };
      commitChange();
      renderEditorAll();
      toast(`Backdrop set: ${b.label}`, 'success');
    };
    grid.appendChild(card);
  });
}

function renderThemesDrawer(body) {
  body.innerHTML = `<p style="margin:0;font-size:11.5px;color:var(--text-secondary);">Harmoniously re-theme your entire active poster in a single click.</p><div class="snippet-list" id="themes-list"></div>`;
  const list = $('#themes-list', body);
  COLOR_THEMES.forEach((th) => {
    const btn = document.createElement('button');
    btn.className = 'palette-card';
    btn.innerHTML = `<span style="font-weight:700;font-size:12px;">${escapeHtml(th.name)}</span>
      <span class="palette-dots">
        <i style="background:${th.bg}"></i><i style="background:${th.primary}"></i><i style="background:${th.accent}"></i>
      </span>`;
    btn.onclick = () => {
      const page = getActivePage();
      page.bg = { type: 'gradient', color: th.bg, color2: th.bg2, angle: 135 };
      page.layers.forEach((l) => {
        if (l.type === 'text') {
          if (l.fontSize >= 56) l.color = th.primary;
          else if (l.fontSize >= 32) l.color = th.secondary;
          else l.color = th.muted;
        } else if (l.type === 'shape' && l.fill !== 'transparent') {
          l.fill = th.accent;
          if (l.strokeWidth > 0) l.stroke = th.primary;
        } else if (l.type === 'art') {
          l.fill = th.primary;
        }
      });
      commitChange();
      renderEditorAll();
      toast(`Applied theme: ${th.name}`, 'success');
    };
    list.appendChild(btn);
  });
}

function renderToolsDrawer(body) {
  body.innerHTML = `
    <div class="insp-section" style="padding:10px;background:var(--bg-elevated);border-radius:8px;border:1px solid var(--border-subtle);">
      <div class="field-label">Vector QR Code Generator</div>
      <input class="input" id="qr-input-text" value="https://aksharlabs.studio" placeholder="URL, phone, or text..." />
      <div class="row-2">
        <label class="color-control"><input type="color" id="qr-fg" value="#111827" /><span style="font-size:11px;color:var(--text-muted);font-weight:600;">QR</span></label>
        <label class="color-control"><input type="color" id="qr-bg" value="#ffffff" /><span style="font-size:11px;color:var(--text-muted);font-weight:600;">BG</span></label>
      </div>
      <button class="btn btn-primary btn-sm btn-full" id="btn-add-qr">+ Insert Crisp Vector QR</button>
    </div>

    <div class="insp-section" style="padding:10px;background:var(--bg-elevated);border-radius:8px;border:1px solid var(--border-subtle);">
      <div class="field-label">Nepali Typography Power Tools</div>
      <button class="btn btn-secondary btn-sm btn-full" id="btn-tool-converter">अ ↔ A  Unicode ↔ Preeti Converter</button>
      <button class="btn btn-secondary btn-sm btn-full" id="btn-tool-font">↑ Load Custom Font (.ttf / .otf / .woff2)</button>
    </div>

    <div class="insp-section" style="padding:10px;background:var(--bg-elevated);border-radius:8px;border:1px solid var(--border-subtle);">
      <div class="field-label">Local AI-Free Photo Studio</div>
      <button class="btn btn-gold btn-sm btn-full" id="btn-tool-bgrm">✂ Open Background Remover</button>
      <button class="btn btn-primary btn-sm btn-full" id="btn-tool-save-tpl">★ Save as Custom Template</button>
      <button class="btn btn-secondary btn-sm btn-full" id="btn-tool-export-json">💾 Export Project JSON</button>
    </div>
  `;
  $('#btn-add-qr', body).onclick = () => {
    const qrText = $('#qr-input-text', body).value.trim() || 'https://aksharlabs.studio';
    const l = makeLayer({
      type: 'qr', name: 'QR Code', qrText,
      qrFg: $('#qr-fg', body).value, qrBg: $('#qr-bg', body).value,
      x: state.doc.width - 240, y: state.doc.height - 240, w: 190, h: 190,
    });
    getActivePage().layers.push(l);
    state.selectedIds = [l.id];
    commitChange();
    renderEditorAll();
    toast('Vector QR added!', 'success');
  };
  $('#btn-tool-converter', body).onclick = openConverterModal;
  $('#btn-tool-font', body).onclick = () => $('#input-font-upload').click();
  $('#btn-tool-bgrm', body).onclick = () => {
    const l = getPrimarySelected();
    if (l && l.type === 'image') openBgRemoverModal(l);
    else toast('Select an image layer on the canvas first.', 'info');
  };
  const stBtn = $('#btn-tool-save-tpl', body);
  if (stBtn) stBtn.onclick = () => {
    const page = getActivePage();
    const customTpl = {
      id: 'custom_' + Date.now().toString(36),
      name: (state.doc.title || 'My Template') + ' (Custom)',
      category: 'Business',
      keywords: 'custom saved my template ' + (state.doc.title || ''),
      width: state.doc.width,
      height: state.doc.height,
      ratio: state.doc.width === state.doc.height ? '1:1' : (state.doc.width > state.doc.height ? 'L' : 'P'),
      group: state.doc.width === state.doc.height ? 'square' : (state.doc.width > state.doc.height ? 'landscape' : 'portrait'),
      bg: JSON.parse(JSON.stringify(page.bg)),
      layers: JSON.parse(JSON.stringify(page.layers)),
    };
    TEMPLATES.unshift(customTpl);
    try {
      const saved = JSON.parse(localStorage.getItem('akshar_custom_templates_v1') || '[]');
      saved.unshift(customTpl);
      localStorage.setItem('akshar_custom_templates_v1', JSON.stringify(saved.slice(0, 60)));
    } catch {}
    toast('Saved to Templates library!', 'success');
  };
  $('#btn-tool-export-json', body).onclick = () => {
    downloadBlob(new Blob([JSON.stringify(state.doc, null, 2)], { type: 'application/json' }), `${sanitizeFile(state.doc.title)}.aksharlabs.json`);
    toast('Project JSON saved!', 'success');
  };
}

// ─── Right Properties Inspector ──────────────────────────────────────
function renderInspector() {
  const body = $('#inspector-body');
  const sel = getSelectedLayers();
  const title = $('#inspector-title');
  const badge = $('#inspector-badge');
  body.innerHTML = '';

  if (sel.length === 0) {
    title.textContent = 'Canvas';
    badge.textContent = `${state.doc.width}×${state.doc.height}`;
    renderCanvasInspector(body);
  } else if (sel.length > 1) {
    title.textContent = `${sel.length} Layers`;
    badge.textContent = 'Multi';
    renderAlignInspector(body, sel);
  } else {
    const l = sel[0];
    title.textContent = l.type === 'text' ? 'Text' : l.type === 'photo-slot' ? 'Photo Frame' : l.type === 'overlay' ? 'Gradient Scrim' : l.type === 'image' ? 'Image' : l.type === 'qr' ? 'QR Code' : l.type === 'art' ? 'Art' : 'Shape';
    badge.textContent = `${Math.round(l.w)}×${Math.round(l.h)}`;
    renderAlignInspector(body, [l]);
    renderTransformInspector(body, l);
    if (l.type === 'text') renderTextInspector(body, l);
    if (l.type === 'shape' || l.type === 'art') renderShapeInspector(body, l);
    if (l.type === 'qr') renderQrInspector(body, l);
    if (l.type === 'image' || l.type === 'photo-slot') renderImageInspector(body, l);
    renderLayerOrderInspector(body, l);
  }
}

function renderCanvasInspector(body) {
  const page = getActivePage();
  const bg = page.bg || { type: 'solid', color: '#1a1a1f' };

  const sec1 = document.createElement('div');
  sec1.className = 'insp-section';
  sec1.innerHTML = `
    <div class="insp-title">Canvas Size Presets</div>
    <div class="preset-grid">
      ${CANVAS_PRESETS.map((p) => `<button class="preset-card" data-preset="${p.id}"><strong>${p.name}</strong><span>${p.width}×${p.height}</span></button>`).join('')}
    </div>
    <div class="row-2" style="margin-top:4px;">
      <label class="input-prefix"><span>W</span><input type="number" id="cw" value="${state.doc.width}" min="100" max="4000"/></label>
      <label class="input-prefix"><span>H</span><input type="number" id="ch" value="${state.doc.height}" min="100" max="4000"/></label>
    </div>
    <label class="toggle-row"><span>Clip content outside artboard</span><input type="checkbox" id="c-clip" ${state.doc.clipContent !== false ? 'checked' : ''}/></label>
  `;
  $$('[data-preset]', sec1).forEach((b) => {
    b.onclick = () => {
      const p = CANVAS_PRESETS.find((x) => x.id === b.dataset.preset);
      state.doc.width = p.width;
      state.doc.height = p.height;
      commitChange();
      renderEditorAll();
      fitZoom();
    };
  });
  $('#cw', sec1).onchange = (e) => { state.doc.width = Math.max(100, Number(e.target.value) || 1080); commitChange(); renderEditorAll(); fitZoom(); };
  $('#ch', sec1).onchange = (e) => { state.doc.height = Math.max(100, Number(e.target.value) || 1080); commitChange(); renderEditorAll(); fitZoom(); };
  $('#c-clip', sec1).onchange = (e) => { state.doc.clipContent = e.target.checked; renderArtboard(); };

  const sec2 = document.createElement('div');
  sec2.className = 'insp-section';
  sec2.innerHTML = `
    <div class="insp-title">Background Fill</div>
    <div class="segmented">
      <button data-bgt="solid" class="${bg.type === 'solid' ? 'active' : ''}">Solid</button>
      <button data-bgt="gradient" class="${bg.type === 'gradient' ? 'active' : ''}">Gradient</button>
      <button data-bgt="image" class="${bg.type === 'image' ? 'active' : ''}">Image</button>
    </div>
    <div class="row-2">
      <label class="color-control"><input type="color" id="bg-c1" value="${bg.color || '#1a1a1f'}" /><input type="text" id="bg-c1-t" value="${bg.color || '#1a1a1f'}"/></label>
      ${bg.type === 'gradient' ? `<label class="color-control"><input type="color" id="bg-c2" value="${bg.color2 || '#0b0c10'}" /><input type="text" id="bg-c2-t" value="${bg.color2 || '#0b0c10'}"/></label>` : `<button class="btn btn-secondary btn-sm" id="bg-pick-media">Media</button>`}
    </div>
    ${bg.type === 'gradient' ? `<div class="slider-row"><span class="field-label" style="min-width:42px;">Angle</span><input type="range" id="bg-ang" min="0" max="360" value="${bg.angle || 135}"/><span class="slider-val">${bg.angle || 135}°</span></div>` : ''}
    <div class="swatch-grid">${COLOR_SWATCHES.map((c) => `<button class="swatch" style="background:${c}" data-sw="${c}" title="${c}"></button>`).join('')}</div>
  `;
  $$('[data-bgt]', sec2).forEach((b) => {
    b.onclick = () => {
      page.bg = { ...bg, type: b.dataset.bgt, color: bg.color || '#5a0f18', color2: bg.color2 || '#180508', angle: bg.angle || 135 };
      if (b.dataset.bgt === 'image' && !page.bg.src) page.bg.src = BUILTIN_BACKDROPS[0].url;
      commitChange();
      renderEditorAll();
    };
  });
  $('#bg-c1', sec2).oninput = (e) => { page.bg.color = e.target.value; $('#bg-c1-t', sec2).value = e.target.value; renderArtboard(); };
  $('#bg-c1', sec2).onchange = () => commitChange();
  const c2 = $('#bg-c2', sec2);
  if (c2) {
    c2.oninput = (e) => { page.bg.color2 = e.target.value; $('#bg-c2-t', sec2).value = e.target.value; renderArtboard(); };
    c2.onchange = () => commitChange();
  }
  const ang = $('#bg-ang', sec2);
  if (ang) {
    ang.oninput = (e) => { page.bg.angle = Number(e.target.value); ang.nextElementSibling.textContent = e.target.value + '°'; renderArtboard(); };
    ang.onchange = () => commitChange();
  }
  const pm = $('#bg-pick-media', sec2);
  if (pm) pm.onclick = () => { state.drawer = 'photos'; state.drawerCollapsed = false; renderDrawer(); };
  $$('[data-sw]', sec2).forEach((sw) => {
    sw.onclick = () => { page.bg.color = sw.dataset.sw; if (page.bg.type === 'image') page.bg.type = 'solid'; commitChange(); renderEditorAll(); };
  });

  body.append(sec1, sec2);
}

function renderAlignInspector(body, sel) {
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  sec.innerHTML = `<div class="insp-title">Align to Canvas</div>
    <div class="row-6">
      <button class="icon-btn sm" data-al="left" title="Align Left">◧</button>
      <button class="icon-btn sm" data-al="center" title="Center Horizontally">◫</button>
      <button class="icon-btn sm" data-al="right" title="Align Right">◨</button>
      <button class="icon-btn sm" data-al="top" title="Align Top">⬒</button>
      <button class="icon-btn sm" data-al="middle" title="Center Vertically">⊟</button>
      <button class="icon-btn sm" data-al="bottom" title="Align Bottom">⬓</button>
    </div>`;
  $$('[data-al]', sec).forEach((b) => {
    b.onclick = () => {
      const a = b.dataset.al;
      sel.forEach((l) => {
        if (a === 'left') l.x = 0;
        if (a === 'center') l.x = Math.round((state.doc.width - l.w) / 2);
        if (a === 'right') l.x = Math.round(state.doc.width - l.w);
        if (a === 'top') l.y = 0;
        if (a === 'middle') l.y = Math.round((state.doc.height - l.h) / 2);
        if (a === 'bottom') l.y = Math.round(state.doc.height - l.h);
      });
      commitChange();
      renderArtboard();
      renderInspector();
    };
  });
  body.appendChild(sec);
}

function renderTransformInspector(body, l) {
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  sec.innerHTML = `
    <div class="insp-title">Position &amp; Appearance</div>
    <div class="row-2">
      <label class="input-prefix"><span>X</span><input type="number" id="lx" value="${Math.round(l.x)}"/></label>
      <label class="input-prefix"><span>Y</span><input type="number" id="ly" value="${Math.round(l.y)}"/></label>
      <label class="input-prefix"><span>W</span><input type="number" id="lw" value="${Math.round(l.w)}" min="10"/></label>
      <label class="input-prefix"><span>H</span><input type="number" id="lh" value="${Math.round(l.h)}" min="10"/></label>
    </div>
    <div class="row-3">
      <label class="input-prefix"><span>↻</span><input type="number" id="lrot" value="${l.rotation || 0}"/></label>
      <button class="btn btn-secondary btn-sm" id="l-fh">Flip H</button>
      <button class="btn btn-secondary btn-sm" id="l-fv">Flip V</button>
    </div>
    <div class="slider-row"><span class="field-label" style="min-width:48px;">Opacity</span><input type="range" id="lop" min="0" max="100" value="${Math.round((l.opacity ?? 1) * 100)}"/><span class="slider-val">${Math.round((l.opacity ?? 1) * 100)}%</span></div>
    <div class="row-2">
      <div class="slider-row"><span class="field-label" style="min-width:34px;">TiltX</span><input type="range" id="lskewx" min="-28" max="28" value="${l.skewX || 0}"/><span class="slider-val">${l.skewX || 0}°</span></div>
      <div class="slider-row"><span class="field-label" style="min-width:34px;">TiltY</span><input type="range" id="lskewy" min="-28" max="28" value="${l.skewY || 0}"/><span class="slider-val">${l.skewY || 0}°</span></div>
    </div>
    <div class="insp-title" style="margin-top:4px;">Position Nudger (Precision D-Pad)
      <select id="dpad-step" style="font-size:10px;padding:1px 4px;border:1px solid var(--border-default);border-radius:4px;background:var(--bg-input);">
        <option value="1" ${nudgeStep === 1 ? 'selected' : ''}>1px</option>
        <option value="5" ${nudgeStep === 5 ? 'selected' : ''}>5px</option>
        <option value="15" ${nudgeStep === 15 ? 'selected' : ''}>15px</option>
      </select>
    </div>
    <div class="dpad-grid">
      <span class="dpad-btn empty"></span>
      <button class="dpad-btn" data-nudge="u" title="Move Up">↑</button>
      <span class="dpad-btn empty"></span>
      <button class="dpad-btn" data-nudge="l" title="Move Left">←</button>
      <button class="dpad-btn" data-nudge="c" title="Center Canvas" style="font-size:10px;">CTR</button>
      <button class="dpad-btn" data-nudge="r" title="Move Right">→</button>
      <span class="dpad-btn empty"></span>
      <button class="dpad-btn" data-nudge="d" title="Move Down">↓</button>
      <span class="dpad-btn empty"></span>
    </div>
    <div class="field"><span class="field-label">Blend Mode</span>
      <select class="select" id="lblend">
        ${['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'soft-light'].map((m) => `<option value="${m}" ${(l.blendMode || 'normal') === m ? 'selected' : ''}>${m}</option>`).join('')}
      </select>
    </div>
  `;
  const bindNum = (id, key) => {
    $(id, sec).onchange = (e) => { l[key] = Number(e.target.value) || 0; commitChange(); renderArtboard(); };
  };
  bindNum('#lx', 'x'); bindNum('#ly', 'y'); bindNum('#lw', 'w'); bindNum('#lh', 'h'); bindNum('#lrot', 'rotation');
  $('#l-fh', sec).onclick = () => { l.flipX = !l.flipX; commitChange(); renderArtboard(); };
  $('#l-fv', sec).onclick = () => { l.flipY = !l.flipY; commitChange(); renderArtboard(); };
  $('#lop', sec).oninput = (e) => { l.opacity = Number(e.target.value) / 100; e.target.nextElementSibling.textContent = e.target.value + '%'; renderArtboard(); };
  $('#lop', sec).onchange = () => commitChange();
  $('#lblend', sec).onchange = (e) => { l.blendMode = e.target.value; commitChange(); renderArtboard(); };
  $('#lskewx', sec).oninput = (e) => { l.skewX = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value + '°'; renderArtboard(); };
  $('#lskewx', sec).onchange = () => commitChange();
  $('#lskewy', sec).oninput = (e) => { l.skewY = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value + '°'; renderArtboard(); };
  $('#lskewy', sec).onchange = () => commitChange();
  $('#dpad-step', sec).onchange = (e) => { nudgeStep = Number(e.target.value) || 5; };
  $$('[data-nudge]', sec).forEach((btn) => {
    btn.onclick = () => {
      const dir = btn.dataset.nudge;
      if (dir === 'u') l.y -= nudgeStep;
      if (dir === 'd') l.y += nudgeStep;
      if (dir === 'l') l.x -= nudgeStep;
      if (dir === 'r') l.x += nudgeStep;
      if (dir === 'c') { l.x = Math.round((state.doc.width - l.w) / 2); l.y = Math.round((state.doc.height - l.h) / 2); }
      commitChange(); renderArtboard(); renderInspector();
    };
  });
  body.appendChild(sec);
}

function renderTextInspector(body, l) {
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  const mode = l.colorMode === 'gradient' ? 'gradient' : l.colorMode === 'texture' ? 'texture' : 'solid';
  sec.innerHTML = `
    <div class="insp-title">Typography &amp; Nepali Tools</div>
    <textarea class="textarea" id="t-val" rows="2">${escapeHtml(l.text)}</textarea>
    <div class="row-2">
      <button class="btn btn-secondary btn-sm" id="t-to-ne">Roman → नेपाली</button>
      <button class="btn btn-secondary btn-sm" id="t-digits">१२३ ↔ 123</button>
    </div>
    <div class="row-2">
      <button class="btn btn-ghost btn-sm" id="t-copy-style" style="border:1px solid var(--border-subtle);">Copy Style</button>
      <button class="btn btn-ghost btn-sm" id="t-paste-style" style="border:1px solid var(--border-subtle);" ${copiedTextStyle ? '' : 'disabled'}>Paste Style</button>
    </div>
    <button class="btn btn-secondary btn-full" id="t-open-font" style="justify-content:space-between;">
      <span style="font-family:'${escapeHtml(l.fontFamily || 'Noto Sans Devanagari')}';font-size:15px;">${escapeHtml(getFontByFamily(l.fontFamily).label)}</span>
      <span style="color:var(--text-muted);font-size:11px;">Font ▾</span>
    </button>
    <div class="row-2">
      <label class="input-prefix"><span>Sz</span><input type="number" id="t-size" value="${l.fontSize || 40}" min="8" max="360"/></label>
      <select class="select" id="t-weight">
        ${[400, 500, 600, 700, 800, 900].map((w) => `<option value="${w}" ${(l.fontWeight || 700) === w ? 'selected' : ''}>${w}</option>`).join('')}
      </select>
    </div>
    <div class="row-2">
      <div class="segmented">
        ${['left', 'center', 'right'].map((al) => `<button data-ta="${al}" class="${(l.align || 'center') === al ? 'active' : ''}">${al[0].toUpperCase()}</button>`).join('')}
      </div>
      <div class="segmented">
        <button id="t-italic" class="${l.italic ? 'active' : ''}" title="Italic"><em>I</em></button>
        <button id="t-underline" class="${l.underline ? 'active' : ''}" title="Underline"><u>U</u></button>
      </div>
    </div>
    <div class="row-2">
      <label class="input-prefix"><span>LH</span><input type="number" step="0.05" id="t-lh" value="${l.lineHeight || 1.25}"/></label>
      <label class="input-prefix"><span>LS</span><input type="number" step="0.5" id="t-ls" value="${l.letterSpacing || 0}"/></label>
    </div>

    <div class="insp-title" style="margin-top:4px;">Text Fill (Solid / Gradient / Texture)</div>
    <div class="segmented" id="t-cmode">
      <button data-cm="solid" class="${mode === 'solid' ? 'active' : ''}">Solid</button>
      <button data-cm="gradient" class="${mode === 'gradient' ? 'active' : ''}">Gradient</button>
      <button data-cm="texture" class="${mode === 'texture' ? 'active' : ''}">Texture</button>
    </div>
    ${mode === 'solid' ? `
      <label class="color-control"><input type="color" id="t-col" value="${l.color || '#ffffff'}"/><input type="text" id="t-col-t" value="${l.color || '#ffffff'}"/></label>
      <div class="swatch-grid">${COLOR_SWATCHES.slice(0, 12).map((c) => `<button class="swatch" style="background:${c}" data-tsw="${c}"></button>`).join('')}</div>
    ` : mode === 'gradient' ? `
      <div class="row-2">
        <label class="color-control"><input type="color" id="t-g1" value="${l.grad1 || '#fff3b0'}"/><span style="font-size:10.5px;color:var(--text-muted);">C1</span></label>
        <label class="color-control"><input type="color" id="t-g2" value="${l.grad2 || '#b45309'}"/><span style="font-size:10.5px;color:var(--text-muted);">C2</span></label>
      </div>
      <div class="slider-row"><span class="field-label" style="min-width:42px;">Angle</span><input type="range" id="t-gang" min="0" max="360" value="${l.gradAngle ?? 180}"/><span class="slider-val">${l.gradAngle ?? 180}°</span></div>
      <div class="grad-presets">
        ${TEXT_GRADIENTS.map(([nm, g1, g2, ang], idx) => `<button class="grad-chip" data-gp="${idx}" title="${nm}" style="background:linear-gradient(${ang}deg, ${g1}, ${g2});"></button>`).join('')}
      </div>
    ` : `
      <div class="texture-presets">
        ${TEXTURE_PRESETS.map(([nm, src], idx) => `<button class="texture-chip ${l.textureSrc === src ? 'active' : ''}" data-tp="${idx}" style="background-image:url('${src}');" title="${nm}">${nm}</button>`).join('')}
      </div>
      <button class="btn btn-secondary btn-sm btn-full" id="t-tex-upload">Upload Texture / Photo Inside Text</button>
      <div class="slider-row"><span class="field-label" style="min-width:42px;">Scale</span><input type="range" id="t-tex-scale" min="30" max="260" value="${l.textureScale ?? 100}"/><span class="slider-val">${l.textureScale ?? 100}%</span></div>
    `}

    <div class="insp-title" style="margin-top:4px;">3D Depth, Curve &amp; Stroke</div>
    <div class="slider-row"><span class="field-label" style="min-width:48px;">3D</span><input type="range" id="t-3d" min="0" max="22" value="${l.depth3d || 0}"/><span class="slider-val">${l.depth3d || 0}</span></div>
    ${l.depth3d > 0 ? `<label class="color-control"><input type="color" id="t-3dc" value="${l.depthColor || '#1e1b24'}"/><span style="font-size:10.5px;color:var(--text-muted);">3D Side</span></label>` : ''}
    <div class="slider-row"><span class="field-label" style="min-width:48px;">Curve</span><input type="range" id="t-curve" min="-90" max="90" value="${l.curve || 0}"/><span class="slider-val">${l.curve || 0}°</span></div>
    <div class="row-2">
      <label class="color-control"><input type="color" id="t-stroke-col" value="${l.stroke || '#000000'}"/><input type="number" id="t-stroke-w" value="${l.strokeWidth || 0}" min="0" max="24" style="width:38px;background:transparent;border:none;font-family:var(--font-mono);font-size:11px;"/></label>
      <label class="color-control"><input type="color" id="t-sh-col" value="${l.shadowColor && l.shadowColor.startsWith('#') ? l.shadowColor : '#000000'}"/><input type="number" id="t-sh-blur" value="${l.shadowBlur || 0}" min="0" max="40" title="Shadow Blur" style="width:38px;background:transparent;border:none;font-family:var(--font-mono);font-size:11px;"/></label>
    </div>

    <div class="insp-title" style="margin-top:4px;">Text Background Pill</div>
    <label class="toggle-row"><span>Enable pill background</span><input type="checkbox" id="t-bg-on" ${l.bgEnabled ? 'checked' : ''}/></label>
    ${l.bgEnabled ? `
      <div class="row-2">
        <label class="color-control"><input type="color" id="t-bg-col" value="${l.bgColor || '#dc143c'}"/><span style="font-size:10.5px;color:var(--text-muted);">BG</span></label>
        <label class="input-prefix"><span>R</span><input type="number" id="t-bg-r" value="${l.bgRadius ?? 8}" min="0" max="60"/></label>
      </div>
      <div class="row-2">
        <label class="input-prefix"><span>PX</span><input type="number" id="t-bg-px" value="${l.bgPadX ?? 16}" min="0" max="80"/></label>
        <label class="input-prefix"><span>PY</span><input type="number" id="t-bg-py" value="${l.bgPadY ?? 6}" min="0" max="50"/></label>
      </div>
    ` : ''}

    <div class="insp-title" style="margin-top:4px;">Style Effects</div>
    <div class="effect-grid">
      ${TEXT_EFFECTS.map((ef) => `<button class="effect-tile ${(l.effect || 'none') === ef.id ? 'active' : ''}" data-eff="${ef.id}">
        <span class="effect-preview" style="${ef.id === 'gold' ? 'color:#d97706' : ef.id === 'neon' ? 'color:#f59e0b;text-shadow:0 0 8px #f59e0b' : ef.id === 'hollow' ? 'color:transparent;-webkit-text-stroke:1.2px var(--text-primary)' : ef.id === 'glitch' ? 'text-shadow:-2px 0 #0ff,2px 0 #f05' : ef.id === 'banner' ? 'background:#dc143c;color:#fff;padding:0 5px;border-radius:3px' : ''}">Ak</span>
        <small>${ef.name}</small>
      </button>`).join('')}
    </div>
  `;

  $('#t-val', sec).oninput = (e) => { l.text = e.target.value; renderArtboard(); };
  $('#t-val', sec).onchange = () => commitChange();
  $('#t-to-ne', sec).onclick = () => { l.text = transliterateText(l.text || ''); $('#t-val', sec).value = l.text; commitChange(); renderArtboard(); toast('Transliterated to Nepali!', 'success'); };
  $('#t-digits', sec).onclick = () => { l.text = /[०-९]/.test(l.text) ? toEnglishDigits(l.text) : toNepaliDigits(l.text); $('#t-val', sec).value = l.text; commitChange(); renderArtboard(); };
  $('#t-copy-style', sec).onclick = () => {
    const { fontFamily, fontSize, fontWeight, italic, underline, color, colorMode, grad1, grad2, gradAngle, textureSrc, textureScale, depth3d, depthColor, stroke, strokeWidth, shadowBlur, shadowColor, effect, bgEnabled, bgColor, bgPadX, bgPadY, bgRadius } = l;
    copiedTextStyle = { fontFamily, fontSize, fontWeight, italic, underline, color, colorMode, grad1, grad2, gradAngle, textureSrc, textureScale, depth3d, depthColor, stroke, strokeWidth, shadowBlur, shadowColor, effect, bgEnabled, bgColor, bgPadX, bgPadY, bgRadius };
    renderInspector();
    toast('Style copied! Select another text & Paste.', 'success');
  };
  $('#t-paste-style', sec).onclick = () => {
    if (!copiedTextStyle) return;
    Object.assign(l, JSON.parse(JSON.stringify(copiedTextStyle)));
    commitChange(); renderArtboard(); renderInspector(); toast('Style applied!', 'success');
  };
  $('#t-open-font', sec).onclick = () => openFontPickerModal(l);
  $('#t-size', sec).onchange = (e) => { l.fontSize = Math.max(8, Number(e.target.value) || 40); commitChange(); renderArtboard(); };
  $('#t-weight', sec).onchange = (e) => { l.fontWeight = Number(e.target.value); commitChange(); renderArtboard(); };
  $('#t-italic', sec).onclick = () => { l.italic = !l.italic; commitChange(); renderArtboard(); renderInspector(); };
  $('#t-underline', sec).onclick = () => { l.underline = !l.underline; commitChange(); renderArtboard(); renderInspector(); };
  $$('[data-ta]', sec).forEach((b) => { b.onclick = () => { l.align = b.dataset.ta; commitChange(); renderArtboard(); renderInspector(); }; });
  $('#t-lh', sec).onchange = (e) => { l.lineHeight = Number(e.target.value) || 1.25; commitChange(); renderArtboard(); };
  $('#t-ls', sec).onchange = (e) => { l.letterSpacing = Number(e.target.value) || 0; commitChange(); renderArtboard(); };

  $$('#t-cmode button', sec).forEach((b) => {
    b.onclick = () => {
      l.colorMode = b.dataset.cm;
      if (l.colorMode === 'gradient' && !l.grad1) { l.grad1 = '#fff3b0'; l.grad2 = '#b45309'; l.gradAngle = 180; }
      if (l.colorMode === 'texture' && !l.textureSrc) { l.textureSrc = TEXTURE_PRESETS[0][1]; l.textureScale = 100; }
      commitChange(); renderArtboard(); renderInspector();
    };
  });
  if ($('#t-col', sec)) {
    $('#t-col', sec).oninput = (e) => { l.color = e.target.value; $('#t-col-t', sec).value = e.target.value; if (l.effect === 'gold') l.effect = 'none'; renderArtboard(); };
    $('#t-col', sec).onchange = () => commitChange();
  }
  $$('[data-tsw]', sec).forEach((b) => { b.onclick = () => { l.color = b.dataset.tsw; l.colorMode = 'solid'; if (l.effect === 'gold') l.effect = 'none'; commitChange(); renderArtboard(); renderInspector(); }; });
  if ($('#t-g1', sec)) {
    $('#t-g1', sec).oninput = (e) => { l.grad1 = e.target.value; renderArtboard(); };
    $('#t-g2', sec).oninput = (e) => { l.grad2 = e.target.value; renderArtboard(); };
    $('#t-gang', sec).oninput = (e) => { l.gradAngle = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value + '°'; renderArtboard(); };
    $('#t-gang', sec).onchange = () => commitChange();
    $$('[data-gp]', sec).forEach((b) => {
      b.onclick = () => {
        const [, g1, g2, ang] = TEXT_GRADIENTS[Number(b.dataset.gp)];
        l.grad1 = g1; l.grad2 = g2; l.gradAngle = ang; l.colorMode = 'gradient';
        commitChange(); renderArtboard(); renderInspector();
      };
    });
  }
  $$('[data-tp]', sec).forEach((b) => {
    b.onclick = () => {
      const [, src] = TEXTURE_PRESETS[Number(b.dataset.tp)];
      l.textureSrc = src; l.colorMode = 'texture'; if (!l.textureScale) l.textureScale = 100;
      if (!l.shadowBlur) { l.shadowBlur = 10; l.shadowColor = 'rgba(0,0,0,0.6)'; }
      if (!l.strokeWidth) { l.strokeWidth = 1.5; l.stroke = 'rgba(255,235,180,0.75)'; }
      commitChange(); renderArtboard(); renderInspector();
    };
  });
  if ($('#t-tex-upload', sec)) {
    $('#t-tex-upload', sec).onclick = () => $('#input-texture-upload').click();
  }
  if ($('#t-tex-scale', sec)) {
    $('#t-tex-scale', sec).oninput = (e) => { l.textureScale = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value + '%'; renderArtboard(); };
    $('#t-tex-scale', sec).onchange = () => commitChange();
  }

  $('#t-3d', sec).oninput = (e) => { l.depth3d = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value; renderArtboard(); };
  $('#t-3d', sec).onchange = () => { commitChange(); renderInspector(); };
  if ($('#t-3dc', sec)) { $('#t-3dc', sec).oninput = (e) => { l.depthColor = e.target.value; renderArtboard(); }; $('#t-3dc', sec).onchange = () => commitChange(); }
  $('#t-curve', sec).oninput = (e) => { l.curve = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value + '°'; renderArtboard(); };
  $('#t-curve', sec).onchange = () => commitChange();
  $('#t-stroke-col', sec).oninput = (e) => { l.stroke = e.target.value; renderArtboard(); };
  $('#t-stroke-w', sec).onchange = (e) => { l.strokeWidth = Number(e.target.value) || 0; commitChange(); renderArtboard(); };
  $('#t-sh-col', sec).oninput = (e) => { l.shadowColor = e.target.value; renderArtboard(); };
  $('#t-sh-blur', sec).onchange = (e) => { l.shadowBlur = Number(e.target.value) || 0; commitChange(); renderArtboard(); };

  $('#t-bg-on', sec).onchange = (e) => { l.bgEnabled = e.target.checked; if (l.bgEnabled && !l.bgColor) l.bgColor = '#dc143c'; commitChange(); renderArtboard(); renderInspector(); };
  if ($('#t-bg-col', sec)) {
    $('#t-bg-col', sec).oninput = (e) => { l.bgColor = e.target.value; renderArtboard(); };
    $('#t-bg-r', sec).onchange = (e) => { l.bgRadius = Number(e.target.value) || 0; commitChange(); renderArtboard(); };
    $('#t-bg-px', sec).onchange = (e) => { l.bgPadX = Number(e.target.value) || 0; commitChange(); renderArtboard(); };
    $('#t-bg-py', sec).onchange = (e) => { l.bgPadY = Number(e.target.value) || 0; commitChange(); renderArtboard(); };
  }

  $$('[data-eff]', sec).forEach((b) => { b.onclick = () => { l.effect = b.dataset.eff; if (l.effect === 'gold') l.colorMode = 'solid'; commitChange(); renderArtboard(); renderInspector(); }; });
  body.appendChild(sec);
}

function renderShapeInspector(body, l) {
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  sec.innerHTML = `
    <div class="insp-title">Fill &amp; Outline</div>
    <div class="row-2">
      <label class="color-control"><input type="color" id="sh-fill" value="${l.fill && l.fill !== 'transparent' ? l.fill : '#e03e2d'}"/><input type="text" id="sh-fill-t" value="${l.fill || '#e03e2d'}"/></label>
      <label class="color-control"><input type="color" id="sh-stroke" value="${l.stroke || '#ffffff'}"/><input type="number" id="sh-sw" value="${l.strokeWidth || 0}" min="0" max="40" style="width:40px;background:transparent;border:none;font-family:var(--font-mono);font-size:11px;"/></label>
    </div>
    ${l.shapeId === 'round-rect' ? `<div class="slider-row"><span class="field-label">Radius</span><input type="range" id="sh-rad" min="0" max="80" value="${l.radius || 16}"/><span class="slider-val">${l.radius || 16}</span></div>` : ''}
    <div class="swatch-grid">${COLOR_SWATCHES.slice(0, 12).map((c) => `<button class="swatch" style="background:${c}" data-shsw="${c}"></button>`).join('')}</div>
  `;
  $('#sh-fill', sec).oninput = (e) => { l.fill = e.target.value; $('#sh-fill-t', sec).value = e.target.value; renderArtboard(); };
  $('#sh-fill', sec).onchange = () => commitChange();
  $('#sh-stroke', sec).oninput = (e) => { l.stroke = e.target.value; renderArtboard(); };
  $('#sh-sw', sec).onchange = (e) => { l.strokeWidth = Number(e.target.value) || 0; commitChange(); renderArtboard(); };
  const rad = $('#sh-rad', sec);
  if (rad) { rad.oninput = (e) => { l.radius = Number(e.target.value); rad.nextElementSibling.textContent = e.target.value; renderArtboard(); }; rad.onchange = () => commitChange(); }
  $$('[data-shsw]', sec).forEach((b) => { b.onclick = () => { l.fill = b.dataset.shsw; commitChange(); renderArtboard(); renderInspector(); }; });
  body.appendChild(sec);
}

function renderQrInspector(body, l) {
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  sec.innerHTML = `
    <div class="insp-title">QR Code Content</div>
    <input class="input" id="qr-edit-txt" value="${escapeHtml(l.qrText || '')}"/>
    <div class="row-2">
      <label class="color-control"><input type="color" id="qr-edit-fg" value="${l.qrFg || '#111827'}"/><span style="font-size:11px;color:var(--text-muted);font-weight:600;">Dots</span></label>
      <label class="color-control"><input type="color" id="qr-edit-bg" value="${l.qrBg || '#ffffff'}"/><span style="font-size:11px;color:var(--text-muted);font-weight:600;">BG</span></label>
    </div>
  `;
  $('#qr-edit-txt', sec).oninput = (e) => { l.qrText = e.target.value; renderArtboard(); };
  $('#qr-edit-txt', sec).onchange = () => commitChange();
  $('#qr-edit-fg', sec).oninput = (e) => { l.qrFg = e.target.value; renderArtboard(); };
  $('#qr-edit-bg', sec).oninput = (e) => { l.qrBg = e.target.value; renderArtboard(); };
  body.appendChild(sec);
}

function renderImageInspector(body, l) {
  const f = l.filters || {};
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  sec.innerHTML = `
    <div class="insp-title">Photo Actions &amp; Mask</div>
    <div class="row-2">
      <button class="btn btn-gold btn-sm" id="img-bgrm">✂ Remove BG</button>
      <button class="btn btn-secondary btn-sm" id="img-rep">${l.src ? 'Replace Photo' : 'Import Photo'}</button>
    </div>
    <div class="segmented">
      <button data-mask="" class="${!l.maskShape ? 'active' : ''}">Rect</button>
      <button data-mask="circle" class="${l.maskShape === 'circle' ? 'active' : ''}">Circle</button>
    </div>
    <div class="slider-row"><span class="field-label" style="min-width:52px;">Radius</span><input type="range" id="im-rad" min="0" max="200" value="${l.radius || 0}"/><span class="slider-val">${l.radius || 0}</span></div>
    <div class="insp-title" style="margin-top:4px;">Color Filters</div>
    <div class="slider-row"><span class="field-label" style="min-width:62px;">Bright</span><input type="range" data-flt="brightness" min="30" max="200" value="${f.brightness ?? 100}"/><span class="slider-val">${f.brightness ?? 100}%</span></div>
    <div class="slider-row"><span class="field-label" style="min-width:62px;">Contrast</span><input type="range" data-flt="contrast" min="30" max="200" value="${f.contrast ?? 100}"/><span class="slider-val">${f.contrast ?? 100}%</span></div>
    <div class="slider-row"><span class="field-label" style="min-width:62px;">Saturate</span><input type="range" data-flt="saturate" min="0" max="220" value="${f.saturate ?? 100}"/><span class="slider-val">${f.saturate ?? 100}%</span></div>
    <div class="slider-row"><span class="field-label" style="min-width:62px;">Sepia</span><input type="range" data-flt="sepia" min="0" max="100" value="${f.sepia ?? 0}"/><span class="slider-val">${f.sepia ?? 0}%</span></div>
    <div class="slider-row"><span class="field-label" style="min-width:62px;">Blur</span><input type="range" data-flt="blur" min="0" max="20" value="${f.blur ?? 0}"/><span class="slider-val">${f.blur ?? 0}px</span></div>
    <button class="btn btn-ghost btn-sm" id="im-reset-flt">Reset Filters</button>
  `;
  $('#img-bgrm', sec).onclick = () => { if (!l.src) { replaceTargetId = l.id; $('#input-image-replace').click(); return; } openBgRemoverModal(l); };
  $('#img-rep', sec).onclick = () => { replaceTargetId = l.id; $('#input-image-replace').click(); };
  $$('[data-mask]', sec).forEach((b) => { b.onclick = () => { l.maskShape = b.dataset.mask; commitChange(); renderArtboard(); renderInspector(); }; });
  $('#im-rad', sec).oninput = (e) => { l.radius = Number(e.target.value); e.target.nextElementSibling.textContent = e.target.value; renderArtboard(); };
  $('#im-rad', sec).onchange = () => commitChange();
  $$('[data-flt]', sec).forEach((inp) => {
    inp.oninput = () => {
      l.filters = l.filters || {};
      const k = inp.dataset.flt;
      l.filters[k] = Number(inp.value);
      inp.nextElementSibling.textContent = inp.value + (k === 'blur' ? 'px' : '%');
      renderArtboard();
    };
    inp.onchange = () => commitChange();
  });
  $('#im-reset-flt', sec).onclick = () => { l.filters = {}; commitChange(); renderArtboard(); renderInspector(); };
  body.appendChild(sec);
}

function renderLayerOrderInspector(body, l) {
  const sec = document.createElement('div');
  sec.className = 'insp-section';
  sec.innerHTML = `
    <div class="insp-title">Layer Actions</div>
    <div class="row-2">
      <button class="btn btn-secondary btn-sm" id="ord-front">⇈ Front</button>
      <button class="btn btn-secondary btn-sm" id="ord-back">⇊ Back</button>
      <button class="btn btn-secondary btn-sm" id="ord-up">↑ Up</button>
      <button class="btn btn-secondary btn-sm" id="ord-dn">↓ Down</button>
      <button class="btn btn-secondary btn-sm" id="act-dup">Duplicate</button>
      <button class="btn btn-danger btn-sm" id="act-del">Delete</button>
    </div>
  `;
  $('#ord-front', sec).onclick = () => moveLayerZ(l.id, 999);
  $('#ord-back', sec).onclick = () => moveLayerZ(l.id, -999);
  $('#ord-up', sec).onclick = () => moveLayerZ(l.id, 1);
  $('#ord-dn', sec).onclick = () => moveLayerZ(l.id, -1);
  $('#act-dup', sec).onclick = duplicateSelected;
  $('#act-del', sec).onclick = deleteSelected;
  body.appendChild(sec);
}

function moveLayerZ(id, delta) {
  const layers = getActivePage().layers;
  const idx = layers.findIndex((x) => x.id === id);
  const target = Math.max(0, Math.min(layers.length - 1, idx + delta));
  if (idx < 0 || target === idx) return;
  const [m] = layers.splice(idx, 1);
  layers.splice(target, 0, m);
  commitChange();
  renderEditorAll();
}

function duplicateSelected() {
  const page = getActivePage();
  const created = [];
  getSelectedLayers().forEach((l) => {
    const copy = JSON.parse(JSON.stringify(l));
    copy.id = 'l_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    copy.x += 24;
    copy.y += 24;
    page.layers.push(copy);
    created.push(copy.id);
  });
  if (created.length) {
    state.selectedIds = created;
    commitChange();
    renderEditorAll();
  }
}

function deleteSelected() {
  const page = getActivePage();
  if (!state.selectedIds.length) return;
  page.layers = page.layers.filter((l) => !state.selectedIds.includes(l.id));
  state.selectedIds = [];
  state.editingTextId = null;
  commitChange();
  renderEditorAll();
}

// ─── Multi-Page / Carousel Bar ───────────────────────────────────────
function renderPagesBar() {
  const list = $('#pages-list');
  if (!list) return;
  list.innerHTML = '';
  state.doc.pages.forEach((p, idx) => {
    const chip = document.createElement('button');
    chip.className = `page-chip ${idx === state.pageIndex ? 'active' : ''}`;
    chip.innerHTML = `<span>Slide ${idx + 1}</span>${state.doc.pages.length > 1 ? `<span class="page-chip-del" data-del="${idx}" title="Delete Slide">×</span>` : ''}`;
    chip.onclick = (e) => {
      if (e.target.dataset.del !== undefined) {
        state.doc.pages.splice(idx, 1);
        state.pageIndex = Math.max(0, Math.min(state.pageIndex, state.doc.pages.length - 1));
        state.selectedIds = [];
        commitChange();
        renderEditorAll();
        return;
      }
      state.pageIndex = idx;
      state.selectedIds = [];
      state.editingTextId = null;
      renderEditorAll();
    };
    list.appendChild(chip);
  });
}

function renderEditorAll() {
  renderArtboard();
  renderDrawer();
  renderInspector();
  renderPagesBar();
  updateUndoRedoButtons();
}

// ─── Modals ──────────────────────────────────────────────────────────
function openModal(html, { lg = false, onMount } = {}) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="modal-backdrop" id="active-backdrop"><div class="modal ${lg ? 'modal-lg' : ''}" role="dialog" aria-modal="true">${html}</div></div>`;
  const close = () => { root.innerHTML = ''; };
  $('#active-backdrop').addEventListener('click', (e) => { if (e.target.id === 'active-backdrop') close(); });
  $$('[data-close-modal]', root).forEach((b) => b.onclick = close);
  onMount?.(root, close);
}

// Export Studio Modal (PNG / JPEG / WebP / SVG / PDF, 1x–4x, Transparent, Zero Watermark!)
function openExportModal() {
  let fmt = 'png';
  let scale = 2;
  let quality = 0.92;
  let transparent = false;

  openModal(`
    <div class="modal-header">
      <h3>Export Design — Zero Watermark, Full HD</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body">
      <div class="export-layout">
        <div class="export-preview-well" id="exp-prev-well">
          <span style="color:var(--text-muted);font-size:12px;">Rendering crisp preview…</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div class="field">
            <span class="field-label">Format (All 5 Free)</span>
            <div class="segmented" id="exp-fmt">
              <button data-f="png" class="active">PNG</button>
              <button data-f="jpeg">JPG</button>
              <button data-f="webp">WebP</button>
              <button data-f="svg">SVG</button>
              <button data-f="pdf">PDF</button>
            </div>
          </div>
          <div class="field" id="exp-scale-wrap">
            <span class="field-label">Resolution <span id="exp-res-label" class="mono"></span></span>
            <div class="segmented" id="exp-scale">
              <button data-s="1">1x</button>
              <button data-s="2" class="active">2x HD</button>
              <button data-s="3">3x</button>
              <button data-s="4">4x 4K</button>
            </div>
          </div>
          <div class="slider-row hidden" id="exp-qual-wrap">
            <span class="field-label">Quality</span>
            <input type="range" id="exp-qual" min="40" max="100" value="92"/>
            <span class="slider-val">92%</span>
          </div>
          <label class="toggle-row" id="exp-trans-wrap">
            <span>Transparent background (PNG cutout)</span>
            <input type="checkbox" id="exp-trans"/>
          </label>
          <div style="padding:10px;border-radius:8px;background:var(--success-soft);border:1px solid rgba(34,197,94,0.28);font-size:11.5px;color:var(--success);">
            ✓ No watermark, no login, no ads, unlimited exports.
          </div>
          <button class="btn btn-primary btn-lg btn-full" id="btn-do-download">Download File</button>
          <div class="row-2">
            <button class="btn btn-secondary btn-sm" id="btn-do-share">Share (WA / FB)</button>
            <button class="btn btn-secondary btn-sm" id="btn-do-copy">Copy PNG</button>
          </div>
          ${state.doc.pages.length > 1 ? `<button class="btn btn-gold btn-sm btn-full" id="btn-do-pdf-all">Export All ${state.doc.pages.length} Slides as PDF</button>` : ''}
        </div>
      </div>
    </div>
  `, {
    lg: true,
    onMount: async (root, close) => {
      const refreshPreview = async () => {
        const well = $('#exp-prev-well', root);
        $('#exp-res-label', root).textContent = fmt === 'svg' ? 'Infinite Vector' : `${state.doc.width * scale}×${state.doc.height * scale}`;
        $('#exp-scale-wrap', root).classList.toggle('hidden', fmt === 'svg');
        $('#exp-trans-wrap', root).classList.toggle('hidden', fmt !== 'png');
        $('#exp-qual-wrap', root).classList.toggle('hidden', !(fmt === 'jpeg' || fmt === 'webp'));
        const c = await renderPageToCanvas(state.doc, getActivePage(), 0.5, { transparent: fmt === 'png' && transparent });
        well.innerHTML = `<img src="${c.toDataURL('image/png')}" alt="Export Preview"/>`;
      };
      $$('#exp-fmt button', root).forEach((b) => {
        b.onclick = () => {
          fmt = b.dataset.f;
          $$('#exp-fmt button', root).forEach((x) => x.classList.toggle('active', x === b));
          refreshPreview();
        };
      });
      $$('#exp-scale button', root).forEach((b) => {
        b.onclick = () => {
          scale = Number(b.dataset.s);
          $$('#exp-scale button', root).forEach((x) => x.classList.toggle('active', x === b));
          refreshPreview();
        };
      });
      $('#exp-qual', root).oninput = (e) => { quality = Number(e.target.value) / 100; e.target.nextElementSibling.textContent = e.target.value + '%'; };
      $('#exp-trans', root).onchange = (e) => { transparent = e.target.checked; refreshPreview(); };

      const shareBtn = $('#btn-do-share', root);
      if (shareBtn) {
        shareBtn.onclick = async () => {
          try {
            const base = sanitizeFile(state.doc.title);
            const c = await renderPageToCanvas(state.doc, getActivePage(), scale, { transparent: fmt === 'png' && transparent });
            const mime = fmt === 'jpeg' ? 'image/jpeg' : fmt === 'webp' ? 'image/webp' : 'image/png';
            const ext = fmt === 'jpeg' ? 'jpg' : fmt === 'webp' ? 'webp' : 'png';
            const blob = await new Promise((res) => c.toBlob(res, mime, quality));
            if (!blob) return toast('Export failed.', 'error');
            const file = new File([blob], `${base}.${ext}`, { type: mime });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              await navigator.share({ title: state.doc.title || 'अक्षर डिजाइन', text: 'अक्षर — AksharLabs Studio बाट बनाइएको डिजाइन', files: [file] });
            } else if (navigator.share) {
              await navigator.share({ title: 'अक्षर — AksharLabs Studio', url: 'https://aksharlabs.prchapagain.com.np/' });
            } else {
              downloadBlob(blob, `${base}.${ext}`);
              toast('Direct share not supported here — file downloaded!', 'info');
            }
          } catch (err) {
            if (err?.name !== 'AbortError') toast('Could not share right now.', 'error');
          }
        };
      }

      $('#btn-do-download', root).onclick = async () => {
        const base = sanitizeFile(state.doc.title);
        if (fmt === 'svg') {
          const svg = await renderPageToSvg(state.doc, getActivePage());
          downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), `${base}.svg`);
          toast('Vector SVG downloaded!', 'success');
        } else if (fmt === 'pdf') {
          const c = await renderPageToCanvas(state.doc, getActivePage(), scale);
          downloadBlob(canvasesToPdfBlob([c], state.doc.width, state.doc.height), `${base}.pdf`);
          toast('Print-ready PDF downloaded!', 'success');
        } else {
          const c = await renderPageToCanvas(state.doc, getActivePage(), scale, { transparent: fmt === 'png' && transparent });
          const mime = fmt === 'png' ? 'image/png' : fmt === 'jpeg' ? 'image/jpeg' : 'image/webp';
          c.toBlob((blob) => {
            if (blob) downloadBlob(blob, `${base}-${scale}x.${fmt === 'jpeg' ? 'jpg' : fmt}`);
            toast(`${fmt.toUpperCase()} downloaded (no watermark)!`, 'success');
          }, mime, quality);
        }
        close();
      };

      $('#btn-do-copy', root).onclick = async () => {
        try {
          const c = await renderPageToCanvas(state.doc, getActivePage(), Math.min(2, scale), { transparent });
          c.toBlob(async (blob) => {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            toast('Copied PNG to clipboard!', 'success');
          }, 'image/png');
        } catch {
          toast('Clipboard copy blocked in this browser context.', 'error');
        }
      };

      const pdfAll = $('#btn-do-pdf-all', root);
      if (pdfAll) {
        pdfAll.onclick = async () => {
          toast(`Rendering ${state.doc.pages.length} slides…`);
          const list = [];
          for (const p of state.doc.pages) {
            list.push(await renderPageToCanvas(state.doc, p, scale));
          }
          downloadBlob(canvasesToPdfBlob(list, state.doc.width, state.doc.height), `${sanitizeFile(state.doc.title)}-carousel.pdf`);
          toast('Multi-page PDF downloaded!', 'success');
          close();
        };
      }
      refreshPreview();
    },
  });
}

// Unicode <-> Preeti Converter Modal with Proofread Word Pairs
function openConverterModal() {
  let mode = 'u2p';
  openModal(`
    <div class="modal-header">
      <h3>Unicode ↔ Preeti Converter &amp; Proofreader</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body">
      <div class="segmented" id="conv-mode">
        <button data-m="u2p" class="active">Unicode → Preeti</button>
        <button data-m="p2u">Preeti → Unicode</button>
        <button data-m="r2n">Romanized → Nepali</button>
      </div>
      <div class="row-2">
        <div class="field">
          <span class="field-label">Input</span>
          <textarea class="textarea" id="conv-in" rows="5" placeholder="यहाँ टाइप वा पेस्ट गर्नुहोस्...">नमस्ते नेपाल, विजयादशमीको शुभकामना</textarea>
        </div>
        <div class="field">
          <span class="field-label">Converted Output</span>
          <textarea class="textarea mono" id="conv-out" rows="5" readonly></textarea>
        </div>
      </div>
      <div class="field">
        <span class="field-label">Proofread Mode (Word-by-Word Comparison)</span>
        <div class="proofread-grid" id="conv-proof"></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary btn-sm" id="conv-copy">Copy Output</button>
      <button class="btn btn-primary btn-sm" id="conv-insert">+ Insert onto Canvas</button>
    </div>
  `, {
    lg: true,
    onMount: (root, close) => {
      const update = () => {
        const inp = $('#conv-in', root).value;
        const out = mode === 'u2p' ? unicodeToPreeti(inp) : mode === 'p2u' ? preetiToUnicode(inp) : transliterateText(inp);
        $('#conv-out', root).value = out;
        const srcWords = inp.trim().split(/\s+/).filter(Boolean);
        const dstWords = out.trim().split(/\s+/).filter(Boolean);
        $('#conv-proof', root).innerHTML = srcWords.map((w, i) => `<div class="proofread-chip"><span>${escapeHtml(w)}</span><strong>${escapeHtml(dstWords[i] || '')}</strong></div>`).join('');
      };
      $$('#conv-mode button', root).forEach((b) => {
        b.onclick = () => {
          mode = b.dataset.m;
          $$('#conv-mode button', root).forEach((x) => x.classList.toggle('active', x === b));
          update();
        };
      });
      $('#conv-in', root).oninput = update;
      $('#conv-copy', root).onclick = () => {
        navigator.clipboard?.writeText($('#conv-out', root).value);
        toast('Converted text copied!', 'success');
      };
      $('#conv-insert', root).onclick = () => {
        const val = $('#conv-out', root).value.trim();
        if (!val) return;
        const l = makeLayer({
          type: 'text', name: 'Converted Text', text: val,
          fontFamily: mode === 'u2p' ? 'JetBrains Mono' : 'Noto Sans Devanagari',
          fontSize: 42, fontWeight: 700, color: '#ffffff',
          x: Math.round(state.doc.width / 2 - 340), y: Math.round(state.doc.height / 2 - 50), w: 680, h: 120, align: 'center',
        });
        getActivePage().layers.push(l);
        state.selectedIds = [l.id];
        commitChange();
        switchView('editor');
        close();
        toast('Inserted onto canvas!', 'success');
      };
      update();
    },
  });
}

// Font Picker Modal
function openFontPickerModal(layer) {
  let scriptFilter = 'all';
  let q = '';
  const samplePreview = (layer.text || 'पत्र • शुभकामना • नेपाल').split('\n')[0].slice(0, 28);

  openModal(`
    <div class="modal-header">
      <h3>Choose Font (${getAllFonts().length} Fonts + Custom Upload)</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <input class="input" id="fp-search" placeholder="Search font (Preeti, Kantipur, Rozha...)" style="flex:1;min-width:150px;"/>
        <div class="segmented" id="fp-tabs" style="width:auto;">
          <button data-sc="all" class="active">All</button>
          <button data-sc="ne">नेपाली</button>
          <button data-sc="legacy">Legacy</button>
          <button data-sc="en">EN</button>
        </div>
        <button class="btn btn-gold btn-sm" id="fp-upload">+ Upload .ttf</button>
      </div>
      <div id="fp-legacy-note" class="hidden" style="font-size:11.5px;color:var(--text-secondary);background:var(--gold-soft);padding:8px 10px;border-radius:8px;border:1px solid rgba(217,119,6,0.28);">
        <strong>Auto-Convert चालु छ:</strong> Unicode मै लेख्दा पनि <b>Preeti, Kantipur, Ganesh, Ananda</b> जस्ता legacy font मा स्वत: convert भएर देखिन्छ। (तपाईंको Licensed <code>.ttf/.otf</code> एक पटक Upload गर्नुहोस् — स्थायी save हुन्छ।)
      </div>
      <div class="font-list" id="fp-list"></div>
    </div>
  `, {
    onMount: (root, close) => {
      const render = () => {
        const list = $('#fp-list', root);
        $('#fp-legacy-note', root)?.classList.toggle('hidden', scriptFilter !== 'legacy');
        const filtered = getAllFonts().filter((f) => {
          if (scriptFilter === 'legacy' && f.category !== 'Legacy' && f.encoding !== 'preeti') return false;
          if (scriptFilter === 'ne' && (f.script !== 'ne' || f.category === 'Legacy')) return false;
          if (scriptFilter === 'en' && f.script !== 'en') return false;
          if (q && !f.label.toLowerCase().includes(q.toLowerCase()) && !f.family.toLowerCase().includes(q.toLowerCase())) return false;
          return true;
        });
        list.innerHTML = filtered.map((f) => {
          const isLeg = f.encoding === 'preeti' || f.category === 'Legacy';
          const previewText = f.script === 'en' ? f.sample : (isLeg ? unicodeToPreeti(samplePreview) : samplePreview);
          return `
          <button class="font-row ${layer.fontFamily === f.family ? 'active' : ''}" data-fam="${escapeHtml(f.family)}" data-enc="${isLeg ? 'preeti' : 'unicode'}">
            <div style="min-width:0;flex:1;">
              <div class="font-sample" style="font-family:'${escapeHtml(f.family)}','Noto Sans Devanagari',sans-serif;">${escapeHtml(previewText)}</div>
              <div style="font-size:10.5px;color:var(--text-muted);">${escapeHtml(f.label)}${isLeg ? ' • Auto Preeti' : ''}</div>
            </div>
            <span class="font-tag">${f.category}</span>
          </button>`;
        }).join('');
        $$('[data-fam]', list).forEach((b) => {
          b.onclick = () => {
            layer.fontFamily = b.dataset.fam;
            layer.fontEncoding = b.dataset.enc || 'unicode';
            commitChange();
            renderArtboard();
            renderInspector();
            if (b.dataset.enc === 'preeti') toast(`${b.dataset.fam} selected — Auto Unicode→Legacy ON!`, 'success');
            close();
          };
        });
      };
      $('#fp-search', root).oninput = (e) => { q = e.target.value; render(); };
      $$('#fp-tabs button', root).forEach((b) => {
        b.onclick = () => { scriptFilter = b.dataset.sc; $$('#fp-tabs button', root).forEach((x) => x.classList.toggle('active', x === b)); render(); };
      });
      $('#fp-upload', root).onclick = () => $('#input-font-upload').click();
      render();
    },
  });
}

// Local On-Device Background Remover Modal
function openBgRemoverModal(layer) {
  let tool = 'wand'; // 'wand' | 'erase' | 'restore'
  let engine = null;

  openModal(`
    <div class="modal-header">
      <h3>On-Device Smart Background Remover (100% Free &amp; Private)</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body">
      <div class="bg-rm-stage"><canvas id="bgrm-canvas"></canvas></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
        <button class="btn btn-primary btn-sm" id="bgrm-auto">✨ Auto Remove Background</button>
        <div class="segmented" id="bgrm-tool" style="width:240px;">
          <button data-t="wand" class="active">Click Key</button>
          <button data-t="erase">Erase Brush</button>
          <button data-t="restore">Restore</button>
        </div>
        <button class="btn btn-ghost btn-sm" id="bgrm-reset">Reset</button>
      </div>
      <div class="row-2">
        <div class="slider-row"><span class="field-label" style="min-width:64px;">Tolerance</span><input type="range" id="bgrm-tol" min="5" max="90" value="34"/><span class="slider-val">34</span></div>
        <div class="slider-row"><span class="field-label" style="min-width:64px;">Feather</span><input type="range" id="bgrm-fea" min="0" max="35" value="12"/><span class="slider-val">12</span></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary btn-sm" data-close-modal>Cancel</button>
      <button class="btn btn-primary btn-sm" id="bgrm-apply">Apply Cutout to Layer</button>
    </div>
  `, {
    lg: true,
    onMount: (root, close) => {
      const canvas = $('#bgrm-canvas', root);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        engine = new BgRemoverEngine(canvas, img);
      };
      img.src = layer.src;

      const coords = (ev) => {
        const r = canvas.getBoundingClientRect();
        return [(ev.clientX - r.left) * (canvas.width / r.width), (ev.clientY - r.top) * (canvas.height / r.height)];
      };
      let drawing = false;
      canvas.addEventListener('mousedown', (ev) => {
        if (!engine) return;
        const [x, y] = coords(ev);
        if (tool === 'wand') {
          engine.removeColorAt(x, y, Number($('#bgrm-tol', root).value), Number($('#bgrm-fea', root).value));
        } else {
          drawing = true;
          engine.paintBrush(x, y, 22, tool);
        }
      });
      canvas.addEventListener('mousemove', (ev) => {
        if (!drawing || !engine) return;
        const [x, y] = coords(ev);
        engine.paintBrush(x, y, 22, tool);
      });
      window.addEventListener('mouseup', () => { drawing = false; });

      $('#bgrm-auto', root).onclick = () => {
        if (!engine) return;
        engine.autoRemoveEdges(Number($('#bgrm-tol', root).value), Number($('#bgrm-fea', root).value));
      };
      $('#bgrm-reset', root).onclick = () => engine?.reset();
      $('#bgrm-tol', root).oninput = (e) => { e.target.nextElementSibling.textContent = e.target.value; };
      $('#bgrm-fea', root).oninput = (e) => { e.target.nextElementSibling.textContent = e.target.value; };
      $$('#bgrm-tool button', root).forEach((b) => {
        b.onclick = () => { tool = b.dataset.t; $$('#bgrm-tool button', root).forEach((x) => x.classList.toggle('active', x === b)); };
      });
      $('#bgrm-apply', root).onclick = () => {
        if (!engine) return;
        layer.src = engine.toDataURL();
        commitChange();
        renderArtboard();
        close();
        toast('Background removed locally!', 'success');
      };
    },
  });
}

function openShortcutsModal() {
  const rows = [
    ['Select / Move tool', 'V'],
    ['Pan canvas', 'H / Space+Drag'],
    ['Undo / Redo', 'Ctrl+Z / Ctrl+Y'],
    ['Duplicate layer', 'Ctrl+D'],
    ['Delete layer', 'Delete'],
    ['Add Text', 'T'],
    ['Add Rectangle / Circle', 'R / O'],
    ['Upload Image', 'Ctrl+I'],
    ['Fit to Screen', 'Ctrl+0'],
    ['100% Zoom', 'Ctrl+1'],
    ['Zoom In / Out', 'Ctrl++ / Ctrl+-'],
    ['Safe Zones / Guides', 'G'],
    ['Nepali Typing Toggle', 'Alt+L'],
    ['Nepali Voice Typing', 'Alt+M'],
    ['Nudge 1px / 10px', 'Arrows / Shift'],
    ['Export Modal', 'Ctrl+E'],
    ['Save Draft', 'Ctrl+S'],
    ['Shortcuts Help', 'Ctrl+/'],
  ];
  openModal(`
    <div class="modal-header"><h3>Keyboard Shortcuts</h3><button class="icon-btn sm" data-close-modal>✕</button></div>
    <div class="modal-body"><div class="shortcut-grid">${rows.map(([k, v]) => `<div class="shortcut-row"><span>${k}</span><kbd>${v}</kbd></div>`).join('')}</div></div>
  `);
}

// ─── अन्य (More) Menu: Tools, Fonts, Privacy Policy & About ──────────
function openRomanNepaliModal() {
  openModal(`
    <div class="modal-header">
      <h3>Roman → नेपाली Typing Tool</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body">
      <label class="field-label">Type in Romanized English (e.g. namaste nepal, shubha dashain, patra)</label>
      <textarea class="textarea" id="rn-in" rows="3" placeholder="namaste nepal, patra, shubhakamana..."></textarea>
      <label class="field-label">Nepali Unicode Output</label>
      <textarea class="textarea" id="rn-out" rows="3" readonly style="font-family:'Anek Devanagari','Noto Sans Devanagari',sans-serif;font-size:18px;"></textarea>
      <div class="row-2">
        <button class="btn btn-secondary" id="rn-copy">Copy Nepali</button>
        <button class="btn btn-primary" id="rn-insert">Insert on Canvas</button>
      </div>
    </div>
  `, {
    onMount: (root, close) => {
      const inp = $('#rn-in', root);
      const out = $('#rn-out', root);
      inp.oninput = () => { out.value = transliterateText(inp.value || ''); };
      $('#rn-copy', root).onclick = () => {
        if (!out.value) return;
        navigator.clipboard?.writeText(out.value).catch(() => {});
        toast('Nepali text copied!', 'success');
      };
      $('#rn-insert', root).onclick = () => {
        if (!out.value.trim()) return;
        if (state.view !== 'editor') switchView('editor');
        const nl = makeLayer({ type: 'text', name: 'Nepali Text', text: out.value.trim(), fontFamily: 'Anek Devanagari', fontSize: 56, fontWeight: 700, color: '#ffffff', x: 120, y: Math.round(state.doc.height / 2 - 50), w: state.doc.width - 240, h: 110, align: 'center' });
        getActivePage().layers.push(nl);
        state.selectedIds = [nl.id];
        commitChange(); renderEditorAll(); close();
        toast('Inserted onto canvas!', 'success');
      };
    },
  });
}

function openPrivacyModal() {
  openModal(`
    <div class="modal-header">
      <h3>Privacy Policy — अक्षर (AksharLabs Studio)</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body" style="font-size:13px;line-height:1.65;color:var(--text-secondary);">
      <p><strong style="color:var(--text-primary);">१००% Private &amp; Browser-Local Design Studio</strong></p>
      <p>• <strong>No Uploads to Servers:</strong> तपाईंले Upload गर्नुभएको फोटो, डिजाइन, draft, र custom font तपाईंको आफ्नै ब्राउजरको <code>localStorage</code> / <code>IndexedDB</code> भित्र मात्र सुरक्षित रहन्छ।</p>
      <p>• <strong>No Login, No Tracking:</strong> हामी कुनै account, email, phone number वा व्यक्तिगत विवरण संकलन गर्दैनौं।</p>
      <p>• <strong>External APIs:</strong> आजको मिति र पञ्चाङ्ग देखाउन <code>nepdate-api.khumnath.com.np</code> बाट सार्वजनिक मिति जानकारी मात्र fetch हुन्छ।</p>
      <p>• <strong>Fonts &amp; Assets:</strong> Google Fonts खुला लाइसेन्समा प्रयोग गरिन्छन्। तपाईंले अपलोड गर्नुभएको Legacy/Custom font (Preeti, Kantipur, Ganesh, Ananda आदि) तपाईंको डिभाइसमै मात्र save हुन्छ।</p>
      <p style="font-size:11.5px;color:var(--text-muted);margin-top:8px;">Updated: December 2026 • aksharlabs.prchapagain.com.np</p>
    </div>
  `);
}

function openAboutModal() {
  openModal(`
    <div class="modal-header">
      <h3>About अक्षर — AksharLabs Studio</h3>
      <button class="icon-btn sm" data-close-modal>✕</button>
    </div>
    <div class="modal-body" style="font-size:13px;line-height:1.65;color:var(--text-secondary);text-align:center;">
      <img src="assets/icon-akshar.svg" alt="अक्षर" style="width:64px;height:64px;border-radius:16px;margin:4px auto 8px;display:block;box-shadow:var(--shadow-md);" />
      <h4 style="margin:0;font-family:'Anek Devanagari',sans-serif;font-size:20px;color:var(--text-primary);">अक्षर — AksharLabs Studio</h4>
      <p style="margin:2px 0 12px;color:var(--accent);font-weight:700;">अक्षरदेखि अनुभूतिसम्म • Free Forever</p>
      <p style="text-align:left;">नेपाली डिजाइनर, मिडियाकर्मी, व्यापारी, विद्यार्थी र सिर्जनाकर्ताहरूका लागि बनाइएको छिटो, नि:शुल्क र Zero-Watermark नेपाली ग्राफिक डिजाइन स्टुडियो।</p>
      <div style="text-align:left;background:var(--bg-elevated);border-radius:12px;padding:12px;margin:10px 0;font-size:12.5px;">
        ✓ ५५०+ एडिटेबल नेपाली टेम्पलेट (१७ क्याटेगोरी)<br/>
        ✓ ५४+ Unicode नेपाली फन्ट + Legacy Auto-Convert (Preeti/Kantipur/Ganesh/Ananda)<br/>
        ✓ लाइभ NepDate पात्रो र पञ्चाङ्ग कार्ड (Asia/Kathmandu)<br/>
        ✓ 3D Extrusion, Gradient, Texture Fill र 4K Export (PNG/JPG/WebP/SVG/PDF)
      </div>
      <p style="font-size:11.5px;color:var(--text-muted);">© 2026 AksharLabs Studio • aksharlabs.prchapagain.com.np</p>
    </div>
  `);
}

const CATEGORY_HASH_MAP = {
  festival: 'नेपाली चाडपर्व तथा शुभकामना',
  patro: 'दैनिक पात्रो तथा तिथि',
  rashifal: 'धार्मिक, आध्यात्मिक तथा ज्योतिषीय डिजाइन',
  wedding: 'विवाह तथा निमन्त्रणा कार्ड',
  birthday: 'जन्मदिन तथा विशेष अवसर',
  quotes: 'प्रेरणादायी तथा नेपाली उद्धरण',
  business: 'व्यवसायिक विज्ञापन तथा ब्रान्ड प्रमोशन',
  news: 'समाचार तथा सार्वजनिक सूचना',
  tourism: 'पर्यटन तथा नेपालको प्राकृतिक सौन्दर्य',
  youtube: 'YouTube thumbnails',
  facebook: 'Facebook covers',
  instagram: 'Instagram posts तथा stories',
};

let deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  const sub = $('#anya-install-sub');
  if (sub) sub.textContent = 'Ready to install · 1-tap';
});

function closeAnyaDrawer() {
  const dr = $('#anya-drawer');
  const bd = $('#anya-backdrop');
  if (!dr) return;
  dr.classList.remove('open');
  dr.setAttribute('aria-hidden', 'true');
  bd?.classList.remove('open');
}

function openAnyaDrawer() {
  const dr = $('#anya-drawer');
  const bd = $('#anya-backdrop');
  if (!dr) return;
  closeMobileSheets();
  dr.classList.add('open');
  dr.setAttribute('aria-hidden', 'false');
  bd?.classList.add('open');
}

function applyCategoryHash(hashKey) {
  const cat = CATEGORY_HASH_MAP[hashKey];
  if (!cat) return false;
  tplCategory = cat;
  tplLimit = 24;
  switchView('templates', { skipHistory: true });
  document.title = `${cat} | अक्षर — AksharLabs Studio`;
  try { history.pushState({ view: 'templates', hash: hashKey, akshar: true }, '', `#${hashKey}`); } catch { /* ignore */ }
  $('#explore-heading')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  return true;
}

function openMoreMenuModal() {
  openAnyaDrawer();
}

function wireAnyaDrawer() {
  $('#btn-close-anya')?.addEventListener('click', closeAnyaDrawer);
  $('#anya-backdrop')?.addEventListener('click', closeAnyaDrawer);
  $('#anya-converter')?.addEventListener('click', () => { closeAnyaDrawer(); openConverterModal(); });
  $('#anya-roman')?.addEventListener('click', () => { closeAnyaDrawer(); openRomanNepaliModal(); });
  $('#anya-fonts')?.addEventListener('click', () => { closeAnyaDrawer(); $('#input-font-upload')?.click(); });
  $('#anya-shortcuts')?.addEventListener('click', () => { closeAnyaDrawer(); openShortcutsModal(); });
  $('#anya-theme')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    closeAnyaDrawer();
  });
  $('#anya-privacy')?.addEventListener('click', () => { closeAnyaDrawer(); openPrivacyModal(); });
  $('#anya-about')?.addEventListener('click', () => { closeAnyaDrawer(); openAboutModal(); });
  $('#anya-install')?.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      if (outcome === 'accepted') toast('अक्षर app installed!', 'success');
      closeAnyaDrawer();
    } else {
      closeAnyaDrawer();
      toast('Browser menu → "Add to Home Screen" बाट install गर्नुहोस्।', 'info');
    }
  });
  $$('[data-anya-hash]').forEach((btn) => {
    btn.onclick = () => {
      closeAnyaDrawer();
      applyCategoryHash(btn.dataset.anyaHash);
    };
  });
}

// ─── Global Event Wiring ─────────────────────────────────────────────
function bindEvents() {
  applyTheme();
  wireAnyaDrawer();
  $('#btn-theme-toggle').onclick = () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  };

  $('#btn-brand-home').onclick = () => switchView('templates');
  $('#btn-editor-back')?.addEventListener('click', () => {
    if (document.body.classList.contains('mob-sheet-active') || $('#side-drawer')?.classList.contains('mob-open') || $('#inspector')?.classList.contains('mob-open')) {
      closeMobileSheets();
    } else {
      switchView('templates');
    }
  });
  $('#hero-btn-create')?.addEventListener('click', () => openNewBlank());
  $('#hero-btn-font')?.addEventListener('click', () => $('#input-font-upload')?.click());
  $$('[data-view]').forEach((b) => { b.onclick = () => switchView(b.dataset.view); });
  $('#btn-sidebar-new').onclick = () => openNewBlank();
  $('#btn-sidebar-search').onclick = () => { switchView('templates'); $('#tpl-search-input')?.focus(); };
  $('#btn-reset-cat').onclick = () => { tplCategory = 'All'; tplSearch = ''; $('#tpl-search-input').value = ''; renderGallery(); };
  $('#btn-nav-more')?.addEventListener('click', openMoreMenuModal);
  $('#btn-sidebar-more')?.addEventListener('click', openMoreMenuModal);
  $('#mob-nav-more')?.addEventListener('click', openMoreMenuModal);
  $('#btn-nav-converter')?.addEventListener('click', openConverterModal);
  $('#mob-nav-search').onclick = () => { switchView('templates'); setTimeout(() => $('#tpl-search-input')?.focus(), 80); };
  $('#mob-fab-new').onclick = () => openNewBlank();
  $('#mob-btn-home').onclick = () => switchView('templates');
  $('#mob-btn-fit').onclick = fitZoom;
  $('#mob-btn-undo').onclick = () => { if (undo()) renderEditorAll(); };
  $('#mob-btn-redo').onclick = () => { if (redo()) renderEditorAll(); };
  $('#mob-btn-export').onclick = openExportModal;
  $('#btn-close-inspector').onclick = closeMobileSheets;
  $('#mobile-sheet-backdrop').onclick = closeMobileSheets;
  $$('[data-mob-sheet]').forEach((b) => { b.onclick = () => openMobileSheet(b.dataset.mobSheet); });
  $('#btn-drafts-new').onclick = () => openNewBlank();

  $('#btn-open-converter')?.addEventListener('click', openConverterModal);
  $('#btn-open-shortcuts')?.addEventListener('click', openShortcutsModal);
  $('#btn-open-export').onclick = openExportModal;

  $('#tpl-search-input').oninput = (e) => { tplSearch = e.target.value; tplLimit = 24; renderGallery(); };
  $('#tpl-ratio-filter').onchange = (e) => { tplRatio = e.target.value; tplLimit = 24; renderGallery(); };

  $('#doc-title-input').oninput = (e) => { state.doc.title = e.target.value; saveDraftDebounced(); };
  $('#btn-undo').onclick = () => { if (undo()) renderEditorAll(); };
  $('#btn-redo').onclick = () => { if (redo()) renderEditorAll(); };

  // Rail & Drawer
  $$('.rail-btn[data-drawer]').forEach((b) => {
    b.onclick = () => {
      if (state.drawer === b.dataset.drawer && !state.drawerCollapsed) {
        state.drawerCollapsed = true;
      } else {
        state.drawer = b.dataset.drawer;
        state.drawerCollapsed = false;
      }
      renderDrawer();
    };
  });
  $('#btn-toggle-drawer').onclick = () => { state.drawerCollapsed = !state.drawerCollapsed; renderDrawer(); };
  $('#btn-close-drawer').onclick = () => { if (window.innerWidth <= 860) closeMobileSheets(); else { state.drawerCollapsed = true; renderDrawer(); } };

  // Canvas toolbar
  $('#tool-select').onclick = () => { state.tool = 'select'; $('#tool-select').classList.add('active'); $('#tool-pan').classList.remove('active'); $('#canvas-viewport').classList.remove('pan-mode'); };
  $('#tool-pan').onclick = () => { state.tool = 'pan'; $('#tool-pan').classList.add('active'); $('#tool-select').classList.remove('active'); $('#canvas-viewport').classList.add('pan-mode'); };
  $('#btn-toggle-guides').onclick = () => { state.showGuides = !state.showGuides; $('#btn-toggle-guides').classList.toggle('active', state.showGuides); renderArtboard(); };

  $('#btn-quick-text').onclick = () => {
    const l = makeLayer({ type: 'text', name: 'Text', text: 'नयाँ टेक्स्ट', fontFamily: 'Noto Sans Devanagari', fontSize: 48, fontWeight: 700, color: '#ffffff', x: Math.round(state.doc.width / 2 - 220), y: Math.round(state.doc.height / 2 - 40), w: 440, h: 80, align: 'center' });
    getActivePage().layers.push(l);
    state.selectedIds = [l.id];
    commitChange();
    renderEditorAll();
  };
  $('#btn-quick-rect').onclick = () => {
    const l = makeLayer({ type: 'shape', name: 'Rectangle', shapeId: 'round-rect', fill: '#e03e2d', radius: 18, x: Math.round(state.doc.width / 2 - 140), y: Math.round(state.doc.height / 2 - 90), w: 280, h: 180 });
    getActivePage().layers.push(l);
    state.selectedIds = [l.id];
    commitChange();
    renderEditorAll();
  };
  $('#btn-quick-circle').onclick = () => {
    const l = makeLayer({ type: 'shape', name: 'Circle', shapeId: 'circle', fill: '#e5a93b', x: Math.round(state.doc.width / 2 - 110), y: Math.round(state.doc.height / 2 - 110), w: 220, h: 220 });
    getActivePage().layers.push(l);
    state.selectedIds = [l.id];
    commitChange();
    renderEditorAll();
  };
  $('#btn-quick-image').onclick = () => $('#input-image-upload').click();

  $('#btn-zoom-in').onclick = () => { state.zoom = Math.min(2.5, +(state.computedScale + 0.15).toFixed(2)); applyViewportTransform(); };
  $('#btn-zoom-out').onclick = () => { state.zoom = Math.max(0.15, +(state.computedScale - 0.15).toFixed(2)); applyViewportTransform(); };
  const zf = $('#btn-zoom-fit'); if (zf) zf.onclick = fitZoom;
  $('#zoom-select').onchange = (e) => { state.zoom = e.target.value === 'fit' ? 'fit' : Number(e.target.value); if (state.zoom === 'fit') { state.panX = 0; state.panY = 0; } applyViewportTransform(); };

  // Floating bar actions
  $('#btn-translit-toggle').onclick = () => {
    state.translitEnabled = !state.translitEnabled;
    updateFloatingTextBar();
    toast(state.translitEnabled ? 'Romanized Nepali typing ON (type + Space)' : 'English typing mode', 'info');
  };
  $('#btn-float-duplicate').onclick = duplicateSelected;
  $('#btn-float-delete').onclick = deleteSelected;

  voiceTyper = createVoiceTyper({
    lang: 'ne-NP',
    onStateChange: (rec) => $('#btn-voice-type').classList.toggle('recording', rec),
    onError: (msg) => toast(msg, 'error'),
    onResult: (spoken) => {
      const l = getPrimarySelected();
      if (l && l.type === 'text') {
        l.text = (l.text ? l.text + ' ' : '') + spoken;
        commitChange();
        renderArtboard();
        renderInspector();
      } else {
        const nl = makeLayer({ type: 'text', name: 'Voice Text', text: spoken, fontFamily: 'Noto Sans Devanagari', fontSize: 44, fontWeight: 700, color: '#ffffff', x: 140, y: state.doc.height / 2 - 40, w: state.doc.width - 280, h: 90, align: 'center' });
        getActivePage().layers.push(nl);
        state.selectedIds = [nl.id];
        commitChange();
        renderEditorAll();
      }
      toast('Voice text inserted!', 'success');
    },
  });
  $('#btn-voice-type').onclick = () => {
    if (voiceTyper.isActive?.()) voiceTyper.stop();
    else voiceTyper.start();
  };

  // Multi-page slides
  $('#btn-add-page').onclick = () => {
    const num = state.doc.pages.length + 1;
    state.doc.pages.push({ id: 'page_' + Date.now(), name: `Slide ${num}`, bg: JSON.parse(JSON.stringify(getActivePage().bg)), layers: [] });
    state.pageIndex = state.doc.pages.length - 1;
    state.selectedIds = [];
    commitChange();
    renderEditorAll();
  };
  $('#btn-dup-page').onclick = () => {
    const copy = JSON.parse(JSON.stringify(getActivePage()));
    copy.id = 'page_' + Date.now();
    copy.layers.forEach((l) => { l.id = 'l_' + Math.random().toString(36).slice(2, 9); });
    state.doc.pages.splice(state.pageIndex + 1, 0, copy);
    state.pageIndex++;
    commitChange();
    renderEditorAll();
    toast('Slide duplicated', 'success');
  };

  // Viewport click deselect & pan
  const vp = $('#canvas-viewport');
  vp.addEventListener('mousedown', (ev) => {
    if (state.tool === 'pan' || spaceDown || ev.button === 1) {
      vp.classList.add('panning');
      const sx = ev.clientX, sy = ev.clientY, ox = state.panX, oy = state.panY;
      const onM = (m) => { state.panX = ox + (m.clientX - sx); state.panY = oy + (m.clientY - sy); applyViewportTransform(); };
      const onU = () => { vp.classList.remove('panning'); window.removeEventListener('mousemove', onM); window.removeEventListener('mouseup', onU); };
      window.addEventListener('mousemove', onM);
      window.addEventListener('mouseup', onU);
      return;
    }
    if (ev.target === vp || ev.target.id === 'artboard' || ev.target.classList.contains('artboard-bg')) {
      state.selectedIds = [];
      state.editingTextId = null;
      renderArtboard();
      renderLayersDrawerIfOpen();
      renderInspector();
    }
  });
  vp.addEventListener('wheel', (ev) => {
    if (ev.ctrlKey || ev.metaKey) {
      ev.preventDefault();
      state.zoom = Math.max(0.15, Math.min(2.5, +(state.computedScale + (ev.deltaY < 0 ? 0.08 : -0.08)).toFixed(2)));
      applyViewportTransform();
    }
  }, { passive: false });

  // Mobile 2-finger pinch-to-zoom & pan on canvas viewport
  let pinchState = null;
  vp.addEventListener('touchstart', (ev) => {
    if (ev.touches.length === 2) {
      const [a, b] = ev.touches;
      pinchState = {
        dist: Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY),
        mx: (a.clientX + b.clientX) / 2,
        my: (a.clientY + b.clientY) / 2,
        zoom: state.computedScale || 1,
        panX: state.panX || 0,
        panY: state.panY || 0,
      };
    }
  }, { passive: true });
  vp.addEventListener('touchmove', (ev) => {
    if (ev.touches.length === 2 && pinchState) {
      ev.preventDefault();
      const [a, b] = ev.touches;
      const dist = Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
      const mx = (a.clientX + b.clientX) / 2;
      const my = (a.clientY + b.clientY) / 2;
      const ratio = dist / Math.max(10, pinchState.dist);
      state.zoom = Math.min(3, Math.max(0.18, +(pinchState.zoom * ratio).toFixed(3)));
      state.panX = pinchState.panX + (mx - pinchState.mx);
      state.panY = pinchState.panY + (my - pinchState.my);
      applyViewportTransform();
    }
  }, { passive: false });
  vp.addEventListener('touchend', () => { pinchState = null; }, { passive: true });

  // File Inputs
  $('#input-image-upload').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(500 / img.width, 500 / img.height, 1);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const l = makeLayer({ type: 'image', name: file.name, src: reader.result, x: Math.round((state.doc.width - w) / 2), y: Math.round((state.doc.height - h) / 2), w, h });
        getActivePage().layers.push(l);
        state.selectedIds = [l.id];
        commitChange();
        renderEditorAll();
        toast('Image added!', 'success');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  $('#input-image-replace').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !replaceTargetId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const target = getActivePage().layers.find((x) => x.id === replaceTargetId);
      if (target) { target.src = reader.result; commitChange(); renderEditorAll(); toast('Photo placed inside frame!', 'success'); }
      replaceTargetId = null;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  $('#input-texture-upload').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const sel = getPrimarySelected();
      if (sel && sel.type === 'text') {
        sel.colorMode = 'texture';
        sel.textureSrc = reader.result;
        sel.textureScale = sel.textureScale || 100;
        commitChange();
        renderArtboard();
        renderInspector();
        toast('Texture applied inside text!', 'success');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  $('#input-font-upload').onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const f = await loadCustomFontFile(file);
      const sel = getPrimarySelected();
      if (sel && sel.type === 'text') { sel.fontFamily = f.family; commitChange(); renderArtboard(); renderInspector(); }
      toast(`Custom font loaded: ${f.label}`, 'success');
    } catch {
      toast('Could not load font file.', 'error');
    }
    e.target.value = '';
  };

  $('#btn-export-backup').onclick = () => {
    downloadBlob(new Blob([JSON.stringify(state.drafts, null, 2)], { type: 'application/json' }), 'aksharlabs-all-drafts.json');
    toast('All drafts exported!', 'success');
  };
  $('#btn-import-backup').onclick = () => $('#input-backup-upload').click();
  $('#input-backup-upload').onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed)) {
          state.drafts = [...parsed, ...state.drafts];
        } else if (parsed.pages) {
          state.doc = parsed;
          state.pageIndex = 0;
          saveCurrentDraft();
          switchView('editor');
        }
        updateDraftsBadge();
        renderDrafts();
        toast('Backup restored!', 'success');
      } catch { toast('Invalid JSON backup file.', 'error'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Keyboard shortcuts
  window.addEventListener('keydown', (ev) => {
    if (ev.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !state.editingTextId) {
      spaceDown = true;
      vp.classList.add('pan-mode');
    }
    const mod = ev.ctrlKey || ev.metaKey;
    if (mod && ev.key === '/') { ev.preventDefault(); openShortcutsModal(); return; }
    if (mod && ev.key.toLowerCase() === 's') { ev.preventDefault(); saveCurrentDraft(); setSaveStatus(true); updateDraftsBadge(); toast('Draft saved locally!', 'success'); return; }
    if (mod && ev.key.toLowerCase() === 'e') { ev.preventDefault(); openExportModal(); return; }
    if (state.view !== 'editor') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) || state.editingTextId) return;

    if (mod && ev.key.toLowerCase() === 'z' && !ev.shiftKey) { ev.preventDefault(); if (undo()) renderEditorAll(); }
    else if (mod && (ev.key.toLowerCase() === 'y' || (ev.shiftKey && ev.key.toLowerCase() === 'z'))) { ev.preventDefault(); if (redo()) renderEditorAll(); }
    else if (mod && ev.key.toLowerCase() === 'd') { ev.preventDefault(); duplicateSelected(); }
    else if (mod && ev.key.toLowerCase() === 'i') { ev.preventDefault(); $('#input-image-upload').click(); }
    else if (mod && ev.key === '0') { ev.preventDefault(); fitZoom(); }
    else if (mod && ev.key === '1') { ev.preventDefault(); state.zoom = 1; applyViewportTransform(); }
    else if (mod && (ev.key === '=' || ev.key === '+')) { ev.preventDefault(); state.zoom = Math.min(2.5, +(state.computedScale + 0.15).toFixed(2)); applyViewportTransform(); }
    else if (mod && ev.key === '-') { ev.preventDefault(); state.zoom = Math.max(0.15, +(state.computedScale - 0.15).toFixed(2)); applyViewportTransform(); }
    else if (ev.altKey && ev.key.toLowerCase() === 'l') { ev.preventDefault(); $('#btn-translit-toggle').click(); }
    else if (ev.altKey && ev.key.toLowerCase() === 'm') { ev.preventDefault(); $('#btn-voice-type').click(); }
    else if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); deleteSelected(); }
    else if (ev.key.toLowerCase() === 'v') { $('#tool-select').click(); }
    else if (ev.key.toLowerCase() === 'h') { $('#tool-pan').click(); }
    else if (ev.key.toLowerCase() === 'g') { $('#btn-toggle-guides').click(); }
    else if (ev.key.toLowerCase() === 't') { $('#btn-quick-text').click(); }
    else if (ev.key.toLowerCase() === 'r') { $('#btn-quick-rect').click(); }
    else if (ev.key.toLowerCase() === 'o') { $('#btn-quick-circle').click(); }
    else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key) && state.selectedIds.length) {
      ev.preventDefault();
      const step = ev.shiftKey ? 10 : 1;
      getSelectedLayers().filter((l) => !l.locked).forEach((l) => {
        if (ev.key === 'ArrowLeft') l.x -= step;
        if (ev.key === 'ArrowRight') l.x += step;
        if (ev.key === 'ArrowUp') l.y -= step;
        if (ev.key === 'ArrowDown') l.y += step;
      });
      commitChange();
      renderArtboard();
      renderInspector();
    }
  });
  window.addEventListener('keyup', (ev) => {
    if (ev.code === 'Space') { spaceDown = false; if (state.tool !== 'pan') vp.classList.remove('pan-mode'); }
  });
  window.addEventListener('resize', () => {
    if (state.view === 'editor') applyViewportTransform();
  });
}

// ─── Live NepDate Strip, NPT Clock & One-Click Panchang Card ─────────
function updateNepalClock() {
  const el = $('#live-patro-clock');
  if (!el) return;
  const clk = getNepalClock();
  el.textContent = `🕐 ${clk.en}`;
  el.title = clk.ne ? `नेपाल समय: ${clk.ne}` : 'Nepal Standard Time (Asia/Kathmandu)';
}

function updateLivePatroStrip(info = getTodayNepaliDate()) {
  const bsEl = $('#live-patro-bs');
  const metaEl = $('#live-patro-meta');
  const dotEl = $('#live-patro-dot');
  if (bsEl) bsEl.textContent = `📅 ${info.formattedNe}`;
  if (metaEl) {
    const parts = [info.formattedEn];
    if (info.panchanga?.tithiFull) parts.push(`तिथि: ${info.panchanga.tithiFull}`);
    if (info.panchanga?.nakshatra) parts.push(`नक्षत्र: ${info.panchanga.nakshatra}`);
    if (info.timings?.sunrise) parts.push(`सूर्योदय: ${info.timings.sunrise}`);
    metaEl.textContent = parts.join(' • ');
  }
  if (dotEl) dotEl.classList.toggle('is-live', info.source === 'live');
  updateNepalClock();
}

function openLivePatroCard(info = getTodayNepaliDate()) {
  const p = info.panchanga || {};
  const t = info.timings || {};
  const doc = {
    id: 'doc_patro_' + Date.now(),
    title: `आजको पात्रो — ${info.compactNe || info.formattedNe}`,
    width: 1080,
    height: 1080,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    pages: [{
      id: 'page_' + Date.now(),
      name: 'Slide 1',
      bg: { type: 'image', src: 'assets/bg-dashain.jpg', color: '#3b0712' },
      layers: [
        makeLayer({ type: 'overlay', name: 'Scrim', x: 0, y: 0, w: 1080, h: 1080, gradient: 'linear-gradient(180deg, rgba(24,4,10,0.68) 0%, rgba(45,8,16,0.52) 45%, rgba(16,4,8,0.88) 100%)', locked: true }),
        makeLayer({ type: 'shape', shapeId: 'round-rect', name: 'Gold Border', x: 36, y: 36, w: 1008, h: 1008, fill: 'transparent', stroke: '#f5d27a', strokeWidth: 4, radius: 28 }),
        makeLayer({ type: 'text', name: 'Label', text: '॥ आजको दैनिक पञ्चाङ्ग तथा तिथि ॥', x: 90, y: 92, w: 900, h: 58, fontFamily: 'Tiro Devanagari Sanskrit', fontSize: 34, fontWeight: 400, color: '#fde68a', align: 'center' }),
        makeLayer({ type: 'text', name: 'BS Day', text: toNepaliDigits(info.bsDay), x: 140, y: 170, w: 800, h: 195, fontFamily: 'Rozha One', fontSize: 180, fontWeight: 400, colorMode: 'gradient', grad1: '#fff7c2', grad2: '#d97706', gradAngle: 180, depth3d: 8, depthColor: '#3b0712', align: 'center' }),
        makeLayer({ type: 'text', name: 'BS Month Year', text: `${info.bsMonth} ${toNepaliDigits(info.bsYear)}`, x: 120, y: 378, w: 840, h: 92, fontFamily: 'Anek Devanagari', fontSize: 66, fontWeight: 800, color: '#ffffff', align: 'center' }),
        makeLayer({ type: 'text', name: 'Weekday AD', text: `${info.weekdayNe}  •  ${info.formattedEn}`, x: 120, y: 478, w: 840, h: 58, fontFamily: 'Mukta', fontSize: 34, fontWeight: 700, color: '#fde68a', align: 'center', bgEnabled: true, bgColor: '#dc143c', bgPadX: 28, bgPadY: 8, bgRadius: 999 }),
        makeLayer({ type: 'shape', shapeId: 'round-rect', name: 'Panchang Card', x: 108, y: 572, w: 864, h: 270, fill: 'rgba(17, 7, 12, 0.72)', stroke: 'rgba(245, 210, 122, 0.55)', strokeWidth: 2, radius: 22 }),
        makeLayer({
          type: 'text',
          name: 'Panchang Details',
          text: [
            p.tithiFull ? `तिथि: ${p.tithiFull}` : 'शुभ दिनको हार्दिक मङ्गलमय कामना',
            [p.nakshatra ? `नक्षत्र: ${p.nakshatra}` : '', p.yoga ? `योग: ${p.yoga}` : ''].filter(Boolean).join('   |   '),
            [p.karana ? `करण: ${p.karana}` : '', p.moonRashi ? `चन्द्र राशि: ${p.moonRashi}` : ''].filter(Boolean).join('   |   '),
            [t.sunrise ? `सूर्योदय: ${t.sunrise}` : '', t.sunset ? `सूर्यास्त: ${t.sunset}` : ''].filter(Boolean).join('   |   '),
          ].filter(Boolean).join('\n'),
          x: 136, y: 604, w: 808, h: 210, fontFamily: 'Anek Devanagari', fontSize: 30, fontWeight: 600, lineHeight: 1.55, color: '#fef3c7', align: 'center',
        }),
        makeLayer({ type: 'text', name: 'Nepal Sambat', text: info.nepalSambat || 'नेपाल संवत्', x: 120, y: 882, w: 840, h: 48, fontFamily: 'Mukta', fontSize: 28, fontWeight: 600, color: '#f5d27a', align: 'center' }),
        makeLayer({ type: 'text', name: 'Brand', text: 'अक्षर • AksharLabs Studio', x: 120, y: 940, w: 840, h: 40, fontFamily: 'Plus Jakarta Sans', fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.82)', align: 'center' }),
      ],
    }],
  };
  state.doc = doc;
  state.pageIndex = 0;
  state.selectedIds = [];
  state.editingTextId = null;
  state.history = [JSON.stringify(doc)];
  state.historyIndex = 0;
  saveCurrentDraft();
  updateDraftsBadge();
  switchView('editor');
  toast(info.source === 'live' ? 'Live NepDate पात्रो कार्ड तयार!' : 'आजको पात्रो कार्ड तयार!', 'success');
}

// ─── Native Mobile App Back Button (History Guard) ──────────────────
function setupAppBackNavigation() {
  const initHash = (location.hash || '').replace(/^#/, '').toLowerCase();
  try {
    if (!history.state || !history.state.akshar) {
      history.replaceState({ view: 'templates', hash: initHash || 'home', akshar: true }, '', initHash ? `#${initHash}` : '#home');
    }
  } catch { /* ignore */ }

  window.addEventListener('popstate', (ev) => {
    if ($('#anya-drawer')?.classList.contains('open')) {
      closeAnyaDrawer();
      try { history.pushState({ view: state.view, akshar: true }, '', state.view === 'templates' ? '#home' : `#${state.view}`); } catch { /* ignore */ }
      return;
    }
    const modalRoot = $('#modal-root');
    if (modalRoot && modalRoot.children.length > 0) {
      modalRoot.innerHTML = '';
      try { history.pushState({ view: state.view, akshar: true }, '', state.view === 'templates' ? '#home' : `#${state.view}`); } catch { /* ignore */ }
      return;
    }
    const drawerOpen = $('#side-drawer')?.classList.contains('mob-open') || $('#inspector')?.classList.contains('mob-open');
    if (drawerOpen) {
      closeMobileSheets();
      try { history.pushState({ view: state.view, akshar: true }, '', state.view === 'templates' ? '#home' : `#${state.view}`); } catch { /* ignore */ }
      return;
    }
    const targetView = ev.state?.view;
    handlingPopState = true;
    if (targetView && ['templates', 'editor', 'drafts'].includes(targetView)) {
      switchView(targetView, { skipHistory: true });
    } else if (state.view !== 'templates') {
      switchView('templates', { skipHistory: true });
    } else if (tplCategory !== 'All' || tplSearch) {
      tplCategory = 'All';
      tplSearch = '';
      const s = $('#tpl-search-input');
      if (s) s.value = '';
      document.title = 'अक्षर — AksharLabs Studio | Free Nepali Poster & Graphic Design App';
      renderGallery();
      try { history.pushState({ view: 'templates', akshar: true }, '', '#home'); } catch { /* ignore */ }
    }
    handlingPopState = false;
  });
}

// ─── Boot ────────────────────────────────────────────────────────────
loadActiveOrDefault();
bindEvents();
setupAppBackNavigation();
updateDraftsBadge();
const _initHashKey = (location.hash || '').replace(/^#/, '').toLowerCase();
if (_initHashKey && CATEGORY_HASH_MAP[_initHashKey]) {
  applyCategoryHash(_initHashKey);
} else {
  renderGallery();
}
updateLivePatroStrip();
setInterval(updateNepalClock, 15000);

const btnTodayPatro = $('#btn-create-today-patro');
if (btnTodayPatro) {
  btnTodayPatro.onclick = async () => {
    const live = await fetchLiveNepaliDate();
    updateLivePatroStrip(live);
    openLivePatroCard(live);
  };
}

// Hydrate IndexedDB custom fonts & live NepDate API in background
loadSavedCustomFonts().then((count) => {
  if (count > 0 && state.view === 'editor') renderArtboard();
});
fetchLiveNepaliDate().then((live) => {
  updateLivePatroStrip(live);
});
