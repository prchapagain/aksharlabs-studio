// AksharLabs Studio — Reactive State Store, Multi-Page Slides, Undo/Redo History & Local Drafts

import { TEMPLATES, cloneTemplateToDoc } from './templates.js';

const STORAGE_KEY = 'aksharlabs_studio_drafts_v1';
const ACTIVE_KEY = 'aksharlabs_studio_active_v1';
const MAX_HISTORY = 50;
const MAX_DRAFTS = 40;

export const state = {
  view: 'templates', // 'templates' | 'editor' | 'drafts'
  theme: localStorage.getItem('aksharlabs_theme_v2') || 'light',
  drawer: 'layers',
  drawerCollapsed: false,
  tool: 'select', // 'select' | 'pan'
  zoom: 'fit', // 'fit' | number
  computedScale: 0.5,
  panX: 0,
  panY: 0,
  showGuides: false,
  translitEnabled: false,
  doc: cloneTemplateToDoc(TEMPLATES[0]),
  pageIndex: 0,
  selectedIds: [],
  editingTextId: null,
  history: [],
  historyIndex: -1,
  drafts: [],
  dirty: false,
};

export function getActivePage() {
  return state.doc.pages[state.pageIndex] || state.doc.pages[0];
}

export function getSelectedLayers() {
  const page = getActivePage();
  return page.layers.filter((l) => state.selectedIds.includes(l.id));
}

export function getPrimarySelected() {
  const list = getSelectedLayers();
  return list.length === 1 ? list[0] : null;
}

export function pushHistory() {
  const snap = JSON.stringify({ doc: state.doc, pageIndex: state.pageIndex });
  // Drop redo future
  if (state.historyIndex < state.history.length - 1) {
    state.history = state.history.slice(0, state.historyIndex + 1);
  }
  if (state.history[state.history.length - 1] === snap) return;
  state.history.push(snap);
  if (state.history.length > MAX_HISTORY) state.history.shift();
  state.historyIndex = state.history.length - 1;
}

export function undo() {
  if (state.historyIndex <= 0) return false;
  state.historyIndex--;
  const snap = JSON.parse(state.history[state.historyIndex]);
  state.doc = snap.doc;
  state.pageIndex = Math.min(snap.pageIndex, state.doc.pages.length - 1);
  state.selectedIds = [];
  state.editingTextId = null;
  saveDraftDebounced();
  return true;
}

export function redo() {
  if (state.historyIndex >= state.history.length - 1) return false;
  state.historyIndex++;
  const snap = JSON.parse(state.history[state.historyIndex]);
  state.doc = snap.doc;
  state.pageIndex = Math.min(snap.pageIndex, state.doc.pages.length - 1);
  state.selectedIds = [];
  state.editingTextId = null;
  saveDraftDebounced();
  return true;
}

export function loadDrafts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state.drafts = raw ? JSON.parse(raw) : [];
  } catch {
    state.drafts = [];
  }
}

export function saveCurrentDraft() {
  state.doc.updatedAt = Date.now();
  try {
    localStorage.setItem(ACTIVE_KEY, JSON.stringify(state.doc));
    const idx = state.drafts.findIndex((d) => d.id === state.doc.id);
    const clone = JSON.parse(JSON.stringify(state.doc));
    if (idx >= 0) state.drafts[idx] = clone;
    else state.drafts.unshift(clone);
    state.drafts.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (state.drafts.length > MAX_DRAFTS) state.drafts = state.drafts.slice(0, MAX_DRAFTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.drafts));
    state.dirty = false;
  } catch (e) {
    console.warn('Local draft storage full:', e);
  }
}

let _saveTimer = null;
export function saveDraftDebounced(onSaved) {
  state.dirty = true;
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => {
    saveCurrentDraft();
    onSaved?.();
  }, 500);
}

export function deleteDraft(docId) {
  state.drafts = state.drafts.filter((d) => d.id !== docId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.drafts));
}

export function loadActiveOrDefault() {
  loadDrafts();
  try {
    const raw = localStorage.getItem(ACTIVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.pages) && parsed.pages.length) {
        state.doc = parsed;
      }
    }
  } catch { /* ignore */ }
  pushHistory();
}

export function createBlankDoc(width = 1080, height = 1080, title = 'Untitled Design') {
  return {
    id: 'doc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
    title,
    width,
    height,
    clipContent: true,
    updatedAt: Date.now(),
    pages: [
      {
        id: 'page_1',
        name: 'Slide 1',
        bg: { type: 'gradient', color: '#1b1f2a', color2: '#0f1116', angle: 135 },
        layers: [],
      },
    ],
  };
}
