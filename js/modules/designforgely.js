/* DesignForgeLy business module — local-first graphic design / social media image tool.
   Template-driven social sizes (Instagram Post/Story, X Post, Facebook Cover, LinkedIn
   Banner, YouTube Thumbnail), editable text/shape layers, brand kits, and PNG/PDF export.
   Free: up to 3 exports per month with a small watermark. Pro: unlimited, no watermark,
   PDF export, brand kits, and template packs. All templates and kits are self-built;
   no Canva / Adobe Express / PosterMyWall asset is reused. Local-first, no AI. */
export const MODULE = {
  id: 'designforgely',
  title: 'Design',
  order: 40,
  async init(ctx) {
    const api = makeDesignForgeLy(ctx);
    ctx.designforgely = api;
    return api;
  },
  render(el) {
    renderEditor(el);
  }
};

/* ------------------------------------------------------------------ */
/* Social sizes (px).                                                  */
const SIZES = [
  { id: 'igpost', label: 'Instagram Post (1080×1080)', w: 1080, h: 1080 },
  { id: 'igstory', label: 'Instagram Story (1080×1920)', w: 1080, h: 1920 },
  { id: 'xpost', label: 'X / Twitter Post (1600×900)', w: 1600, h: 900 },
  { id: 'fbcover', label: 'Facebook Cover (1640×924)', w: 1640, h: 924 },
  { id: 'lifbanner', label: 'LinkedIn Banner (1584×396)', w: 1584, h: 396 },
  { id: 'ythumb', label: 'YouTube Thumbnail (1280×720)', w: 1280, h: 720 }
];
const FREE_EXPORT_LIMIT = 3;
const BRAND_KITS = [
  { id: 'ocean', label: 'Ocean', theme: { primary: '#0e7490', accent: '#06b6d4', ink: '#0f172a', mute: '#475569', font: 'sans-serif' } },
  { id: 'sunset', label: 'Sunset', theme: { primary: '#b45309', accent: '#f97316', ink: '#1c1917', mute: '#78716c', font: 'sans-serif' } },
  { id: 'forest', label: 'Forest', theme: { primary: '#15803d', accent: '#22c55e', ink: '#052e16', mute: '#4b5563', font: 'sans-serif' } },
  { id: 'royal', label: 'Royal', theme: { primary: '#3730a3', accent: '#6366f1', ink: '#0f172a', mute: '#64748b', font: 'sans-serif' } },
  { id: 'mono', label: 'Mono', theme: { primary: '#0f172a', accent: '#64748b', ink: '#0f172a', mute: '#475569', font: 'sans-serif' } }
];

/* Self-built templates (no third-party design asset reused). */
const TEMPLATES = [
  {
    id: 'promo', label: 'Promo Post', sizeId: 'igpost',
    theme: { primary: '#0e7490', accent: '#06b6d4', ink: '#0f172a', mute: '#475569', font: 'sans-serif' },
    title: 'Launch week', subtitle: '30% off all plans', cta: 'Claim offer',
    elements: [
      { kind: 'shape', shape: 'rect', x: 0.06, y: 0.08, w: 0.88, h: 0.18, color: '#ffffff', alpha: 0.9 },
      { kind: 'text', x: 0.1, y: 0.12, text: 'Launch week', size: 0.09, color: '#0e7490', bold: true },
      { kind: 'text', x: 0.1, y: 0.42, text: '30% off all plans', size: 0.06, color: '#0f172a' },
      { kind: 'shape', shape: 'circle', x: 0.7, y: 0.55, w: 0.22, h: 0.22, color: '#06b6d4' },
      { kind: 'text', x: 0.74, y: 0.62, text: 'CTA', size: 0.05, color: '#ffffff', bold: true }
    ]
  },
  {
    id: 'story', label: 'Story', sizeId: 'igstory',
    theme: { primary: '#b45309', accent: '#f97316', ink: '#1c1917', mute: '#78716c', font: 'sans-serif' },
    title: 'Weekly digest', subtitle: 'Top stories in one image', cta: 'Swipe up',
    elements: [
      { kind: 'shape', shape: 'rect', x: 0.05, y: 0.3, w: 0.9, h: 0.14, color: '#ffffff', alpha: 0.9 },
      { kind: 'text', x: 0.1, y: 0.33, text: 'Weekly digest', size: 0.06, color: '#b45309', bold: true },
      { kind: 'text', x: 0.1, y: 0.5, text: 'Top stories in one image', size: 0.045, color: '#1c1917' }
    ]
  },
  {
    id: 'banner', label: 'Banner', sizeId: 'lifbanner',
    theme: { primary: '#15803d', accent: '#22c55e', ink: '#052e16', mute: '#4b5563', font: 'sans-serif' },
    title: 'DesignForgeLy', subtitle: 'Social & graphic design, local-first', cta: 'Try it free',
    elements: [
      { kind: 'shape', shape: 'rect', x: 0, y: 0, w: 1, h: 1, color: '#15803d' },
      { kind: 'text', x: 0.06, y: 0.35, text: 'DesignForgeLy', size: 0.18, color: '#ffffff', bold: true },
      { kind: 'text', x: 0.06, y: 0.58, text: 'Social & graphic design, local-first', size: 0.07, color: '#d1fae5' }
    ]
  },
  {
    id: 'card', label: 'Card', sizeId: 'xpost',
    theme: { primary: '#3730a3', accent: '#6366f1', ink: '#0f172a', mute: '#64748b', font: 'sans-serif' },
    title: 'New release', subtitle: 'A short explainer on local-first tools', cta: 'Read more',
    elements: [
      { kind: 'shape', shape: 'rect', x: 0.06, y: 0.1, w: 0.4, h: 0.5, color: '#6366f1', alpha: 0.9 },
      { kind: 'text', x: 0.52, y: 0.18, text: 'New release', size: 0.08, color: '#3730a3', bold: true },
      { kind: 'text', x: 0.52, y: 0.4, text: 'A short explainer on local-first tools', size: 0.04, color: '#0f172a' }
    ]
  },
  {
    id: 'thumb', label: 'Thumbnail', sizeId: 'ythumb',
    theme: { primary: '#0f172a', accent: '#64748b', ink: '#0f172a', mute: '#475569', font: 'sans-serif' },
    title: 'How to record your screen', subtitle: 'A 5-minute tutorial', cta: 'Watch now',
    elements: [
      { kind: 'shape', shape: 'rect', x: 0, y: 0, w: 1, h: 1, color: '#0f172a' },
      { kind: 'text', x: 0.08, y: 0.4, text: 'How to record your screen', size: 0.11, color: '#ffffff', bold: true },
      { kind: 'shape', shape: 'circle', x: 0.82, y: 0.38, w: 0.12, h: 0.12, color: '#ef4444' }
    ]
  }
];

/* Template pack extension (Pro): additional scenarios. */
const TEMPLATE_PACKS = [
  { id: 'webinar', label: 'Webinar', sizeId: 'igpost', theme: BRAND_KITS[0].theme, title: 'Live webinar', subtitle: 'Register now', cta: 'Join', elements: [{ kind: 'text', x: 0.1, y: 0.2, text: 'Live webinar', size: 0.09, color: '#0e7490', bold: true }] },
  { id: 'sale', label: 'Sale', sizeId: 'xpost', theme: BRAND_KITS[1].theme, title: 'Flash sale', subtitle: 'Ends Sunday', cta: 'Shop', elements: [{ kind: 'text', x: 0.1, y: 0.2, text: 'Flash sale', size: 0.09, color: '#b45309', bold: true }] },
  { id: 'quote', label: 'Quote', sizeId: 'igstory', theme: BRAND_KITS[4].theme, title: '"Design is intelligence"', subtitle: '— a quote', cta: '', elements: [{ kind: 'text', x: 0.1, y: 0.3, text: '"Design is intelligence"', size: 0.06, color: '#0f172a' }] },
  { id: 'event', label: 'Event', sizeId: 'fbcover', theme: BRAND_KITS[2].theme, title: 'Community meetup', subtitle: 'Saturday 10:00', cta: 'RSVP', elements: [{ kind: 'text', x: 0.08, y: 0.4, text: 'Community meetup', size: 0.1, color: '#ffffff', bold: true }] },
  { id: 'product', label: 'Product', sizeId: 'ythumb', theme: BRAND_KITS[3].theme, title: 'Product tour', subtitle: 'See it in action', cta: 'Play', elements: [{ kind: 'shape', shape: 'rect', x: 0.5, y: 0.3, w: 0.4, h: 0.4, color: '#6366f1' }] }
];

/* ------------------------------------------------------------------ */
const EXPORT_PREFIX = 'designforgely_export_';
function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function monthKey() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
}
function exportCount() {
  try { return parseInt(window.localStorage.getItem(EXPORT_PREFIX + monthKey()) || '0', 10) || 0; }
  catch (e) { return 0; }
}
function recordExport() {
  try { window.localStorage.setItem(EXPORT_PREFIX + monthKey(), String(exportCount() + 1)); } catch (e) {}
}
function sizeById(id) {
  return SIZES.find((s) => s.id === id) || SIZES[0];
}
function templateById(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}
function makeDesignFromTemplate(t) {
  return {
    sizeId: t.sizeId || 'igpost',
    theme: Object.assign({}, t.theme),
    title: t.title, subtitle: t.subtitle, cta: t.cta,
    elements: (t.elements || []).map((e) => Object.assign({ id: 'e_' + Math.random().toString(36).slice(2, 6) }, e)),
    pack: t.pack || null
  };
}

/* ------------------------------------------------------------------ */
function makeDesignForgeLy(ctx) {
  const cfg = (ctx.config && ctx.config.designforgely) || {};
  const api = {
    freeExportLimit: cfg.freeExportLimit || FREE_EXPORT_LIMIT,
    isPro: () => Boolean(ctx.pro && ctx.pro.isPro && ctx.pro.isPro()),
    sizes: SIZES,
    templates: TEMPLATES,
    templatePacks: TEMPLATE_PACKS,
    brandKits: BRAND_KITS,
    monthKey, exportCount, recordExport,
    makeDesignFromTemplate,
    renderDesign,
    async saveDesign(rec) {
      const now = Date.now();
      const clean = Object.assign({}, rec, { updatedAt: now });
      if (rec.id) return ctx.db.update('designs', rec.id, clean);
      clean.createdAt = now;
      return ctx.db.add('designs', clean);
    },
    async listDesigns() { return ctx.db.getAll('designs'); }
  };
  ctx.designforgely = api;
  return api;
}

/* ------------------------------------------------------------------ */
/* Canvas rendering.                                                    */
function renderDesign(canvas, design, opts) {
  const d = sizeById(design.sizeId);
  canvas.width = d.w; canvas.height = d.h;
  const ctx = canvas.getContext('2d');
  const t = design.theme;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, d.w, d.h);
  for (const e of (design.elements || [])) {
    const x = e.x * d.w, y = e.y * d.h, w = e.w * d.w, h = e.h * d.h;
    if (e.kind === 'shape') {
      ctx.globalAlpha = e.alpha == null ? 1 : e.alpha;
      ctx.fillStyle = e.color || t.primary;
      if (e.shape === 'circle') { ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, Math.min(w, h) / 2, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
    } else if (e.kind === 'text') {
      ctx.fillStyle = e.color || t.ink;
      ctx.font = (e.bold ? '700 ' : '400 ') + Math.round(e.size * d.h) + 'px ' + (e.font || t.font || 'sans-serif');
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(e.text || '', x, y + Math.round(e.size * d.h));
    }
  }
  /* Watermark (free tier). */
  if (opts && opts.watermark) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#111827';
    ctx.font = '700 ' + Math.round(d.h * 0.035) + 'px ' + t.font;
    ctx.textAlign = 'right';
    ctx.fillText('DesignForgeLy', d.w - Math.round(d.w * 0.02), d.h - Math.round(d.h * 0.04));
    ctx.restore();
  }
}

/* Minimal single-image PDF (same writer as the poster factory). */
function makePdfFromJpeg(jpegDataUrl, wPt, hPt, jpgW, jpgH) {
  const b64 = String(jpegDataUrl).split(',')[1] || '';
  const bin = atob(b64);
  const img = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) img[i] = bin.charCodeAt(i);
  const content = 'q\n' + wPt + ' 0 0 ' + hPt + ' 0 0 cm\n/Im0 Do\nQ\n';
  const contentBytes = new TextEncoder().encode(content);
  const objs = [];
  objs.push('<< /Type /Catalog /Pages 2 0 R >>');
  objs.push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  objs.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + wPt + ' ' + hPt + '] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
  objs.push('<< /Length ' + contentBytes.length + ' >>\nstream\n' + content + 'endstream');
  objs.push('<< /Type /XObject /Subtype /Image /Width ' + jpgW + ' /Height ' + jpgH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n');
  let out = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objs.length; i++) {
    offsets.push(out.length);
    out += (i + 1) + ' 0 obj\n' + objs[i] + (i === 4 ? '\n' : '\nendobj\n');
  }
  const xrefPos = out.length;
  out += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i <= objs.length; i++) out += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  out += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n';
  const head = new TextEncoder().encode(out);
  const tail = new Uint8Array(head.length + img.length);
  tail.set(head, 0);
  tail.set(img, head.length);
  return new Blob([tail], { type: 'application/pdf' });
}

/* ------------------------------------------------------------------ */
async function exportPng(api, design) {
  const cnv = document.createElement('canvas');
  renderDesign(cnv, design, { watermark: !api.isPro() });
  const blob = await new Promise((r) => cnv.toBlob(r, 'image/png'));
  if (!blob) throw new Error('PNG export failed.');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (design.title || 'design').replace(/[^a-z0-9]+/gi, '-').slice(0, 40) + '.png';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return blob.size;
}
async function exportPdf(api, design) {
  const cnv = document.createElement('canvas');
  renderDesign(cnv, design, { watermark: false });
  const dataUrl = cnv.toDataURL('image/jpeg', 0.92);
  const d = sizeById(design.sizeId);
  const wPt = Math.round((d.w / 96) * 72);
  const hPt = Math.round((d.h / 96) * 72);
  const blob = makePdfFromJpeg(dataUrl, wPt, hPt, cnv.width, cnv.height);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (design.title || 'design').replace(/[^a-z0-9]+/gi, '-').slice(0, 40) + '.pdf';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return blob.size;
}

/* ------------------------------------------------------------------ */
/* UI.                                                                */
let state = { design: null, sel: null };
function renderEditor(el) {
  const api = el.__api;
  el.innerHTML =
    '<section class="panel">' +
      '<div class="row between"><div><h2>Design Studio</h2>' +
      '<p class="muted small">Pick a self-built template, choose a social size, edit text and shapes, reorder layers, and export a PNG or a PDF at the exact size. Everything stays on your device.</p></div>' +
      '<button class="ghost" data-x="new">New</button></div>' +
      '<div class="chips" data-x="templates"></div>' +
      '<div class="chips" data-x="packs" style="margin-top:6px"></div>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px">' +
        '<label class="inline"><span style="margin:0 6px 0 0">Size</span><select data-x="size"></select></label>' +
        '<label class="inline"><span style="margin:0 6px 0 0">Brand kit</span><select data-x="brand"></select></label>' +
        '<button class="primary" data-x="png">Export PNG</button>' +
        '<button class="ghost" data-x="pdf">Export PDF (Pro)</button>' +
        '<button class="ghost" data-x="save">Save design</button>' +
        '<button class="ghost" data-x="load">Load designs</button>' +
      '</div>' +
      '<p class="muted small" data-x="status"></p>' +
    '</section>' +
    '<div class="grid2">' +
      '<section class="panel"><div style="overflow:auto;max-height:75vh"><canvas data-x="canvas" style="width:100%;height:auto;border:1px solid var(--line,#e5e7eb);border-radius:8px;background:#fff"></canvas></div></section>' +
      '<section class="panel">' +
        '<h3>Title</h3>' +
        '<label><input data-x="title" /></label>' +
        '<label><span>Subtitle</span><input data-x="subtitle" /></label>' +
        '<label><span>CTA</span><input data-x="cta" /></label>' +
        '<h3 style="margin-top:14px">Layers</h3>' +
        '<div data-x="layers"></div>' +
        '<div class="row" style="gap:8px;margin-top:8px"><button class="ghost" data-x="addText">Add text</button><button class="ghost" data-x="addShape">Add shape</button></div>' +
        '<h3 style="margin-top:14px">Colours</h3>' +
        '<div class="grid2">' +
          '<label><span>Primary</span><input type="color" data-x="primary" /></label>' +
          '<label><span>Accent</span><input type="color" data-x="accent" /></label>' +
        '</div>' +
      '</section>' +
    '</div>';

  const q = (x) => el.querySelector('[data-x="' + x + '"]');
  const canvas = q('canvas');
  const status = q('status');
  function setStatus(t) { status.textContent = t || ''; }
  function design() { return state.design; }
  function draw() { if (design()) renderDesign(canvas, design(), { watermark: !api.isPro() && api.exportCount() >= api.freeExportLimit }); }
  function refresh() { draw(); renderLayers(); }

  /* Template chips. */
  const tplBox = q('templates');
  tplBox.innerHTML = api.templates.map((t) => '<button class="chip" data-tpl="' + t.id + '">' + esc(t.label) + '</button>').join('');
  tplBox.querySelectorAll('[data-tpl]').forEach((b) => {
    b.addEventListener('click', () => {
      state.design = api.makeDesignFromTemplate(templateById(b.dataset.tpl));
      state.sel = null; syncForm(); refresh();
      setStatus('Loaded "' + templateById(b.dataset.tpl).label + '" template.');
    });
  });

  /* Template packs (Pro). */
  const packBox = q('packs');
  packBox.innerHTML = api.templatePacks.map((p) => '<button class="chip" data-pack="' + p.id + '" title="Pro">' + esc(p.label) + ' (Pro)</button>').join('');
  packBox.querySelectorAll('[data-pack]').forEach((b) => {
    b.addEventListener('click', () => {
      if (!api.isPro()) { setStatus('Template packs are a Pro feature. Upgrade in the Pro tab.'); return; }
      const p = api.templatePacks.find((x) => x.id === b.dataset.pack);
      const d = api.makeDesignFromTemplate(p); d.pack = p.id;
      state.design = d; state.sel = null; syncForm(); refresh();
      setStatus('Loaded "' + p.label + '" template pack.');
    });
  });

  /* Size + brand kit. */
  q('size').innerHTML = api.sizes.map((s) => '<option value="' + s.id + '">' + esc(s.label) + '</option>').join('');
  q('size').addEventListener('change', () => { if (design()) { design().sizeId = q('size').value; draw(); } });
  q('brand').innerHTML = api.brandKits.map((k) => '<option value="' + k.id + '">' + esc(k.label) + '</option>').join('');
  q('brand').addEventListener('change', () => {
    if (!api.isPro()) { setStatus('Brand kits are a Pro feature. Upgrade in the Pro tab.'); return; }
    if (design()) { const k = api.brandKits.find((x) => x.id === q('brand').value); if (k) { design().theme = Object.assign({}, k.theme); draw(); setStatus('Brand kit "' + k.label + '" applied.'); } }
  });

  [['title', 'title'], ['subtitle', 'subtitle'], ['cta', 'cta']].forEach(([x, k]) => {
    q(x).addEventListener('input', () => { if (design()) { design()[k] = q(x).value; draw(); } });
  });
  q('primary').addEventListener('input', () => { if (design()) { design().theme.primary = q('primary').value; draw(); } });
  q('accent').addEventListener('input', () => { if (design()) { design().theme.accent = q('accent').value; draw(); } });

  function syncForm() {
    if (!design()) return;
    q('title').value = design().title || '';
    q('subtitle').value = design().subtitle || '';
    q('cta').value = design().cta || '';
    q('size').value = design().sizeId;
    q('primary').value = design().theme.primary || '#0e7490';
    q('accent').value = design().theme.accent || '#06b6d4';
  }

  /* Layers list. */
  function renderLayers() {
    const box = q('layers');
    if (!design()) { box.innerHTML = ''; return; }
    box.innerHTML = design().elements.map((e, i) =>
      '<div class="item" style="padding:6px 8px"><div class="row between"><span class="small">' + (i + 1) + '. ' + esc(e.kind === 'shape' ? 'Shape' : 'Text') + '</span>' +
      '<span class="row" style="gap:4px"><button class="btn-inline" data-ly="up" data-idx="' + i + '">↑</button>' +
      '<button class="btn-inline" data-ly="down" data-idx="' + i + '">↓</button>' +
      '<button class="btn-inline danger" data-ly="del" data-idx="' + i + '">Delete</button></span></div>' +
      (e.kind === 'text' ? '<input data-ly="text" data-idx="' + i + '" value="' + esc(e.text) + '" style="width:100%;margin-top:4px" />' : '') +
      '</div>').join('');
    box.querySelectorAll('[data-ly]').forEach((inp) => {
      const i = Number(inp.dataset.idx);
      const act = inp.dataset.ly;
      if (act === 'up' || act === 'down' || act === 'del') {
        inp.addEventListener('click', () => {
          const arr = design().elements;
          if (act === 'del') { arr.splice(i, 1); state.sel = null; }
          else { const j = act === 'up' ? i - 1 : i + 1; if (j < 0 || j >= arr.length) return; const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; state.sel = j; }
          refresh();
        });
        return;
      }
      inp.addEventListener('input', () => { if (design().elements[i]) { design().elements[i].text = inp.value; draw(); } });
    });
  }

  q('addText').addEventListener('click', () => {
    if (!design()) return;
    design().elements.push({ id: 'e_' + Date.now(), kind: 'text', x: 0.1, y: 0.2, text: 'New text', size: 0.06, color: design().theme.ink });
    refresh();
  });
  q('addShape').addEventListener('click', () => {
    if (!design()) return;
    design().elements.push({ id: 'e_' + Date.now(), kind: 'shape', shape: 'rect', x: 0.1, y: 0.3, w: 0.3, h: 0.2, color: design().theme.accent });
    refresh();
  });

  /* Export. */
  q('png').addEventListener('click', async () => {
    if (!design()) { setStatus('Load a template first.'); return; }
    const free = !api.isPro();
    if (free && api.exportCount() >= api.freeExportLimit) {
      setStatus('Free tier: up to ' + api.freeExportLimit + ' exports per month. Upgrade to Pro for unlimited exports and no watermark.');
      return;
    }
    try {
      setStatus('Rendering PNG…');
      const size = await exportPng(api, design());
      api.recordExport();
      setStatus('Exported PNG (' + Math.round(size / 1024) + ' KB).' + (free ? ' ' + (api.freeExportLimit - api.exportCount()) + ' free export' + (api.freeExportLimit - api.exportCount() === 1 ? '' : 's') + ' left this month.' : ''));
      draw();
    } catch (e) { setStatus('Export failed: ' + (e.message || e)); }
  });
  q('pdf').addEventListener('click', async () => {
    if (!design()) { setStatus('Load a template first.'); return; }
    if (!api.isPro()) { setStatus('PDF export is a Pro feature. Upgrade in the Pro tab.'); return; }
    try {
      setStatus('Rendering PDF…');
      const size = await exportPdf(api, design());
      setStatus('Exported PDF (' + Math.round(size / 1024) + ' KB).');
    } catch (e) { setStatus('Export failed: ' + (e.message || e)); }
  });

  /* Save / load. */
  q('save').addEventListener('click', async () => {
    if (!design()) { setStatus('Load a template first.'); return; }
    const name = (design().title || 'design').slice(0, 40);
    await api.saveDesign({ id: null, name, design: JSON.parse(JSON.stringify(design())), ts: Date.now() });
    setStatus('Saved "' + name + '" to local storage.');
  });
  q('load').addEventListener('click', async () => {
    const list = await api.listDesigns();
    if (!list.length) { setStatus('No saved designs yet.'); return; }
    const last = list[list.length - 1];
    state.design = JSON.parse(JSON.stringify(last.design));
    state.sel = null; syncForm(); refresh();
    setStatus('Loaded "' + (last.name || 'design') + '".');
  });

  q('new').addEventListener('click', () => {
    state.design = api.makeDesignFromTemplate(TEMPLATES[0]);
    state.sel = null; syncForm(); refresh();
    setStatus('New design from "' + TEMPLATES[0].label + '".');
  });

  /* Initial render. */
  state.design = api.makeDesignFromTemplate(TEMPLATES[0]);
  state.sel = null;
  syncForm(); refresh();
  setStatus('Free tier: up to ' + api.freeExportLimit + ' exports per month (with a small watermark). Pro: unlimited exports, no watermark, PDF export, brand kits, and template packs.');
}
