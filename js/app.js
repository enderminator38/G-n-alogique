/**
 * Famille Herpson — Application généalogique interactive (1676–2026)
 * 5 vues : Arbre (Éventail & Lignées), Archives (Visionneuse sombre),
 * Chronologie, Lieux (Carte Leaflet), Récit (Livre familial illustré).
 */

import {
  BRANCH_META,
  DEFAULT_PEOPLE,
  ARTIFACTS,
  TIMELINE_EVENTS,
  PLACES,
  DEMOGRAPHICS,
  INSEE_REGISTER_SAMPLE,
  CHAPTERS
} from './data.js?v=8';
import { renderFanChart } from './fanChart.js?v=8';

const STORAGE_KEY_OVERRIDES = 'herpson_family_overrides_v4';
const STORAGE_KEY_NOTES = 'herpson_family_notes_v1';

const state = {
  view: 'tree',
  treeMode: 'fan',
  maxGenerations: 4,
  transform: { x: 0, y: 0, scale: 1 },
  selectedPersonId: null,
  drawerTab: 'story',
  artifactCategory: 'Tous',
  tlFilter: 'all',
  tlBranch: 'all',
  selectedPlaceId: 'grenoble',
  activeArtifactId: null,
  activeHighlightId: null,
  map: null,
  mapMarkers: new Map(),
  people: [],
  notes: {}
};

// ============================================================================
// Persistence (localStorage overrides for bridge parents/grandparents + notes)
// ============================================================================

function loadState() {
  let overrides = {};
  try {
    overrides = JSON.parse(localStorage.getItem(STORAGE_KEY_OVERRIDES) || '{}');
  } catch {
    overrides = {};
  }
  try {
    state.notes = JSON.parse(localStorage.getItem(STORAGE_KEY_NOTES) || '{}');
  } catch {
    state.notes = {};
  }

  state.people = DEFAULT_PEOPLE.map((base) => {
    const patch = overrides[base.id];
    if (!patch) return structuredClone(base);
    return {
      ...structuredClone(base),
      ...patch
    };
  });
}

function saveOverrides(map) {
  let existing = {};
  try {
    existing = JSON.parse(localStorage.getItem(STORAGE_KEY_OVERRIDES) || '{}');
  } catch {
    existing = {};
  }
  const merged = { ...existing, ...map };
  localStorage.setItem(STORAGE_KEY_OVERRIDES, JSON.stringify(merged));
  loadState();
}

function savePersonNote(personId, text) {
  state.notes[personId] = text;
  localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(state.notes));
  showToast('Note enregistrée sur cet appareil');
}

function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function getPerson(id) {
  return state.people.find((p) => p.id === id) || null;
}

function statusLabel(status) {
  switch (status) {
    case 'verified':
      return 'Archivé';
    case 'probable':
      return 'À confirmer';
    case 'bridge':
      return 'Pont 75 ans';
    case 'historical_cluster':
      return 'Souche Aisne';
    default:
      return 'Note';
  }
}

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ============================================================================
// Navigation between the 5 Views
// ============================================================================

function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'places') {
    setTimeout(() => initOrRefreshMap(), 60);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ============================================================================
// VIEW 1: ARBRE (Fan Chart + Pan/Zoom + Branches List)
// ============================================================================

function renderTreeView() {
  const fanStage = document.getElementById('fan-stage');
  const branchesStage = document.getElementById('branches-stage');
  const zoomControls = document.getElementById('zoom-controls');
  const genWrap = document.getElementById('gen-select-wrap');

  const isFan = state.treeMode === 'fan';
  fanStage.classList.toggle('hidden', !isFan);
  document.getElementById('fan-legend').classList.toggle('hidden', !isFan);
  branchesStage.classList.toggle('hidden', isFan);
  zoomControls.classList.toggle('hidden', !isFan);
  genWrap.classList.toggle('hidden', !isFan);

  if (isFan) {
    renderFanChart({
      svg: document.getElementById('fan-svg'),
      tooltip: document.getElementById('fan-tooltip'),
      people: state.people,
      maxGenerations: state.maxGenerations,
      transform: state.transform,
      onSelectPerson: openPersonDrawer
    });
    document.getElementById('zoom-label').textContent = `${Math.round(state.transform.scale * 100)}%`;
    renderLegend();
  } else {
    renderBranchesDirectory();
  }
}

function renderLegend() {
  const legend = document.getElementById('fan-legend');
  legend.innerHTML = `
    <span class="legend-item">
      <span class="legend-swatch" style="background:#DFCEBC;border:1px solid #8B6B4F"></span>
      <span>Paternel · Herpson</span>
    </span>
    <span class="legend-item">
      <span class="legend-swatch" style="background:#EBD3C5;border:1px solid #B2673E"></span>
      <span>Paternel · Silvestri (Italie)</span>
    </span>
    <span class="legend-item">
      <span class="legend-swatch" style="background:#DED3E8;border:1px solid #7C6C8A"></span>
      <span>Maternel · Nicod</span>
    </span>
    <span class="legend-item">
      <span class="legend-swatch" style="background:#F7F3EC;border:1px dashed #8C857B"></span>
      <span>À identifier</span>
    </span>
  `;
}

function renderBranchesDirectory() {
  const container = document.getElementById('branches-stage');
  const confirmedIds = [
    'tom-herpson',
    'stephane-herpson',
    'sandrine-nicod',
    'gp-paternel-herpson',
    'gm-paternelle',
    'gp-maternel-nicod',
    'gm-maternelle',
    'roger-herpson',
    'paulette-herpson',
    'espedito-silvestri'
  ];
  const confirmedSet = new Set(confirmedIds);
  const confirmedMembers = confirmedIds.map((id) => getPerson(id)).filter(Boolean);

  const renderCard = (p) => {
    const dates = [p.birthDate, p.deathDate].filter(Boolean).join(' – ');
    return `
      <button class="person-card" data-person-id="${p.id}" type="button">
        <div class="person-card-top">
          <span class="person-card-name">${escapeHtml(p.firstName)} ${escapeHtml(p.lastName)}</span>
          <span class="status-tag ${p.status}">${statusLabel(p.status)}</span>
        </div>
        <div class="person-card-dates">${escapeHtml(dates || 'Dates à renseigner')}</div>
        <div class="person-card-place">${escapeHtml(p.birthPlace || '')}</div>
        ${p.occupation ? `<div class="person-card-occ">${escapeHtml(p.occupation)}</div>` : ''}
      </button>`;
  };

  const confirmedSection = `
    <section class="branch-group">
      <div class="branch-group-header">
        <span class="legend-swatch" style="background:#4F745A;width:12px;height:12px"></span>
        <div>
          <h2>Ma famille confirmée (4 générations · 10 personnes)</h2>
          <p class="branch-group-desc">Toi (Tom), tes parents (Stéphane &amp; Sandrine), tes 4 grands-parents (Serge Herpson &amp; Monique Silvestri, Daniel &amp; Bernadette Nicod) et 3 arrière-grands-parents paternels (Roger Herpson, Paulette † juil. 2009 et Espedito Silvestri).</p>
        </div>
      </div>
      <div class="people-grid">
        ${confirmedMembers.map(renderCard).join('')}
      </div>
    </section>
  `;

  const disclaimerBox = `
    <div class="bridge-banner" style="margin: 8px 0 24px">
      <div class="bridge-banner-copy">
        <strong>Jonction en cours — Pistes d’archives de l’Aisne (1676–2026) :</strong> la correspondance INSEE unique de <strong>Roger Paul Herpson</strong> (né le 3 juin 1913 à <em>La Fère</em>, en plein cœur du triangle Versigny–Anguilcourt–Fourdrain–Crépy) rapproche fortement ta lignée de cette souche historique. Un dernier acte — l’acte de naissance public de 1913 à La Fère — permettra de souder officiellement les deux arbres jusqu’en 1676.
      </div>
    </div>
  `;

  const archivalOrder = ['crepy', 'anguilcourt', 'nord', 'grenoble'];
  const archivalSections = archivalOrder
    .map((branchKey) => {
      const meta = BRANCH_META[branchKey];
      const members = state.people
        .filter((p) => p.branch === branchKey && !confirmedSet.has(p.id))
        .sort((a, b) => (a.birthYear || 9999) - (b.birthYear || 9999));

      if (!members.length) return '';

      const title =
        branchKey === 'grenoble'
          ? 'Piste alpine · Aisne → Haute-Savoie (XXe s.)'
          : `Piste d’archives · ${meta.label}`;

      return `
        <section class="branch-group">
          <div class="branch-group-header">
            <span class="legend-swatch" style="background:${meta.color};width:12px;height:12px"></span>
            <div>
              <h2>${escapeHtml(title)}</h2>
              <p class="branch-group-desc">${escapeHtml(meta.description)}</p>
            </div>
          </div>
          <div class="people-grid">
            ${members.map(renderCard).join('')}
          </div>
        </section>`;
    })
    .join('');

  container.innerHTML = confirmedSection + disclaimerBox + archivalSections;

  container.querySelectorAll('.person-card').forEach((btn) => {
    btn.addEventListener('click', () => openPersonDrawer(btn.dataset.personId));
  });
}

function bindFanPanZoom() {
  const svg = document.getElementById('fan-svg');
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;
  let pinchDist = 0;

  function applyTransform() {
    const group = document.getElementById('fan-root-group');
    if (group) {
      group.setAttribute(
        'transform',
        `translate(${state.transform.x.toFixed(1)}, ${state.transform.y.toFixed(1)}) scale(${state.transform.scale.toFixed(3)})`
      );
    }
    document.getElementById('zoom-label').textContent = `${Math.round(state.transform.scale * 100)}%`;
  }

  svg.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.fan-wedge')) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = state.transform.x;
    origY = state.transform.y;
    svg.setPointerCapture(e.pointerId);
  });

  svg.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = 1100 / Math.max(rect.width, 1);
    const scaleY = 650 / Math.max(rect.height, 1);
    state.transform.x = origX + (e.clientX - startX) * scaleX;
    state.transform.y = origY + (e.clientY - startY) * scaleY;
    applyTransform();
  });

  svg.addEventListener('pointerup', () => {
    dragging = false;
  });

  svg.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.9;
      state.transform.scale = Math.min(2.6, Math.max(0.6, state.transform.scale * factor));
      applyTransform();
    },
    { passive: false }
  );

  // Two-finger pinch zoom on mobile
  svg.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchDist = Math.hypot(dx, dy);
      }
    },
    { passive: true }
  );

  svg.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length === 2 && pinchDist > 0) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const nextDist = Math.hypot(dx, dy);
        const ratio = nextDist / pinchDist;
        pinchDist = nextDist;
        state.transform.scale = Math.min(2.6, Math.max(0.6, state.transform.scale * ratio));
        applyTransform();
      }
    },
    { passive: true }
  );

  document.getElementById('zoom-in-btn').addEventListener('click', () => {
    state.transform.scale = Math.min(2.6, state.transform.scale * 1.2);
    applyTransform();
  });
  document.getElementById('zoom-out-btn').addEventListener('click', () => {
    state.transform.scale = Math.max(0.6, state.transform.scale * 0.84);
    applyTransform();
  });
  document.getElementById('zoom-reset-btn').addEventListener('click', () => {
    state.transform = { x: 0, y: 0, scale: 1 };
    applyTransform();
  });
}

// ============================================================================
// ANCESTOR DRAWER (Histoire | Famille | Sources | Notes)
// ============================================================================

function openPersonDrawer(personId) {
  const person = getPerson(personId);
  if (!person) return;
  state.selectedPersonId = personId;
  state.drawerTab = 'story';

  const branch = BRANCH_META[person.branch] || BRANCH_META.crepy;
  document.getElementById('drawer-badges').innerHTML = `
    <span class="status-tag ${person.status}">${statusLabel(person.status)}</span>
    <span class="status-tag" style="background:${branch.softBg};color:${branch.color}">${escapeHtml(branch.shortLabel)}</span>
    ${person.generation ? `<span class="status-tag" style="background:#F3EFE7;color:#57534E">Gén. ${person.generation}</span>` : ''}
  `;

  document.getElementById('drawer-person-name').textContent = `${person.firstName} ${person.lastName}`;
  const dates = [person.birthDate, person.deathDate].filter(Boolean).join(' – ');
  document.getElementById('drawer-person-meta').textContent = [dates, person.birthPlace].filter(Boolean).join(' · ');

  document.querySelectorAll('.drawer-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.drawerTab === 'story');
  });

  renderDrawerBody();
  document.getElementById('drawer-backdrop').classList.remove('hidden');
  document.getElementById('person-drawer').classList.remove('hidden');
}

function closePersonDrawer() {
  document.getElementById('drawer-backdrop').classList.add('hidden');
  document.getElementById('person-drawer').classList.add('hidden');
}

function renderDrawerBody() {
  const person = getPerson(state.selectedPersonId);
  if (!person) return;
  const body = document.getElementById('drawer-body');

  if (state.drawerTab === 'story') {
    const eventsHtml = (person.story || [])
      .map(
        (ev) => `
        <div class="drawer-event">
          <div class="drawer-event-head">
            <span>${escapeHtml(ev.year)}</span>
            <span>${escapeHtml(ev.place || '')}</span>
          </div>
          <h4>${escapeHtml(ev.title)}</h4>
          <p>${escapeHtml(ev.text)}</p>
          <div class="tl-footer">
            <span class="tag-chip">${escapeHtml(ev.source || 'Archive')}</span>
            ${
              ev.artifactId
                ? `<button class="tag-chip doc-chip" data-open-artifact="${ev.artifactId}" type="button">Voir le document ↗</button>`
                : ''
            }
          </div>
        </div>`
      )
      .join('');

    const bridgeAction =
      person.status === 'bridge' || person.status === 'probable'
        ? `<button class="primary-btn" id="drawer-edit-bridge" style="width:100%;margin-bottom:16px" type="button">Modifier ou confirmer cette fiche</button>`
        : '';

    body.innerHTML = `
      <p class="drawer-summary">${escapeHtml(person.summary || '')}</p>
      ${person.occupation ? `<p class="drawer-summary"><strong>Profession / rôle :</strong> ${escapeHtml(person.occupation)}</p>` : ''}
      ${bridgeAction}
      ${eventsHtml || '<p class="muted-copy">Aucun événement daté supplémentaire enregistré pour le moment.</p>'}
    `;

    body.querySelectorAll('[data-open-artifact]').forEach((btn) => {
      btn.addEventListener('click', () => openArtifactViewer(btn.dataset.openArtifact));
    });
    const editBtn = body.querySelector('#drawer-edit-bridge');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        closePersonDrawer();
        openEditorModal();
      });
    }
  } else if (state.drawerTab === 'family') {
    const parents = (person.parents || []).map(getPerson).filter(Boolean);
    const spouses = (person.spouses || []).map(getPerson).filter(Boolean);
    const children = state.people.filter((p) => (p.parents || []).includes(person.id));

    const renderRelList = (title, list) => `
      <div class="sidebar-section-title">${title}</div>
      ${
        list.length
          ? `<div class="place-people-list">${list
              .map(
                (rel) => `
                <button class="place-person-btn" data-jump-person="${rel.id}" type="button">
                  <div>
                    <strong>${escapeHtml(rel.firstName)} ${escapeHtml(rel.lastName)}</strong><br/>
                    <small style="color:var(--ink-muted)">${escapeHtml(rel.birthDate || '')} ${rel.birthPlace ? '· ' + escapeHtml(rel.birthPlace) : ''}</small>
                  </div>
                  <span>→</span>
                </button>`
              )
              .join('')}</div>`
          : '<p class="muted-copy">Non renseigné dans les archives publiques actuelles.</p>'
      }`;

    body.innerHTML = `
      ${renderRelList('Parents', parents)}
      ${renderRelList('Conjoint(e)', spouses)}
      ${renderRelList('Enfants documentés', children)}
    `;

    body.querySelectorAll('[data-jump-person]').forEach((btn) => {
      btn.addEventListener('click', () => openPersonDrawer(btn.dataset.jumpPerson));
    });
  } else if (state.drawerTab === 'sources') {
    const relatedArtifacts = ARTIFACTS.filter((a) => a.peopleIds.includes(person.id));
    const sourcesHtml = (person.sources || [])
      .map(
        (s) => `
        <div class="source-item">
          <div style="font-weight:600;margin-bottom:3px">${escapeHtml(s.title)}</div>
          <div style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:6px">${escapeHtml(s.detail)}</div>
          ${s.url ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">Consulter la source externe ↗</a>` : ''}
        </div>`
      )
      .join('');

    const artHtml = relatedArtifacts.length
      ? `
        <div class="sidebar-section-title">Documents associés</div>
        <div class="place-people-list">
          ${relatedArtifacts
            .map(
              (a) => `
              <button class="place-person-btn" data-open-artifact="${a.id}" type="button">
                <div>
                  <strong>${escapeHtml(a.title)}</strong><br/>
                  <small style="color:var(--ink-muted)">${escapeHtml(a.dateDisplay)} · ${escapeHtml(a.category)}</small>
                </div>
                <span>Ouvrir</span>
              </button>`
            )
            .join('')}
        </div>`
      : '';

    body.innerHTML = `
      <div class="sidebar-section-title">Références archivistiques</div>
      ${sourcesHtml || '<p class="muted-copy">Aucune référence directe enregistrée.</p>'}
      ${artHtml}
    `;

    body.querySelectorAll('[data-open-artifact]').forEach((btn) => {
      btn.addEventListener('click', () => openArtifactViewer(btn.dataset.openArtifact));
    });
  } else if (state.drawerTab === 'notes') {
    const existingNote = state.notes[person.id] || '';
    body.innerHTML = `
      <p class="muted-copy" style="margin-bottom:10px">Ajoute ici tes souvenirs de famille, anecdotes, photos à scanner ou pistes de recherche pour <strong>${escapeHtml(person.firstName)} ${escapeHtml(person.lastName)}</strong> (sauvegardé localement sur ton appareil).</p>
      <textarea id="drawer-note-input" class="notes-textarea" placeholder="Ex. Souvenir raconté à Noël, profession précise, adresse, tombe familiale…">${escapeHtml(existingNote)}</textarea>
      <button id="drawer-save-note" class="primary-btn" style="width:100%" type="button">Enregistrer la note</button>
    `;
    document.getElementById('drawer-save-note').addEventListener('click', () => {
      const val = document.getElementById('drawer-note-input').value;
      savePersonNote(person.id, val);
    });
  }
}

// ============================================================================
// VIEW 2: ARCHIVES & DARK VIEWER
// ============================================================================

function renderArtifactsView() {
  const categories = ['Tous', ...new Set(ARTIFACTS.map((a) => a.category))];
  const filterBar = document.getElementById('artifact-filters');
  filterBar.innerHTML = categories
    .map(
      (cat) => `
      <button class="filter-chip ${state.artifactCategory === cat ? 'active' : ''}" data-art-cat="${escapeHtml(cat)}" type="button">${escapeHtml(cat)}</button>`
    )
    .join('');

  filterBar.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.artifactCategory = btn.dataset.artCat;
      renderArtifactsView();
    });
  });

  const filtered =
    state.artifactCategory === 'Tous'
      ? ARTIFACTS
      : ARTIFACTS.filter((a) => a.category === state.artifactCategory);

  const grid = document.getElementById('artifacts-grid');
  grid.innerHTML = filtered
    .map(
      (art) => `
      <button class="artifact-card" data-art-id="${art.id}" type="button">
        <div class="artifact-thumb">
          <div class="artifact-mini-sheet">
            <div style="font-weight:600;margin-bottom:4px;font-size:10px;opacity:0.75">${escapeHtml(art.shortTitle)}</div>
            <div>${escapeHtml(art.manuscriptLines[0]?.text || '')}</div>
            <div style="margin-top:4px;opacity:0.85">${escapeHtml(art.manuscriptLines[1]?.text || '')}</div>
            <span class="artifact-mini-stamp">${escapeHtml(art.stamp.split('·')[0])}</span>
          </div>
        </div>
        <div class="artifact-body">
          <div class="artifact-meta-row">
            <span>${escapeHtml(art.category)}</span>
            <span>${escapeHtml(art.dateDisplay)}</span>
          </div>
          <h3>${escapeHtml(art.title)}</h3>
          <p>${escapeHtml(art.place)}</p>
        </div>
      </button>`
    )
    .join('');

  grid.querySelectorAll('.artifact-card').forEach((card) => {
    card.addEventListener('click', () => openArtifactViewer(card.dataset.artId));
  });

  renderInseeTable('');
}

function renderInseeTable(query) {
  const q = query.trim().toLowerCase();
  const rows = INSEE_REGISTER_SAMPLE.filter((row) => {
    if (!q) return true;
    return (
      row.name.toLowerCase().includes(q) ||
      row.birth.toLowerCase().includes(q) ||
      row.death.toLowerCase().includes(q) ||
      row.dept.toLowerCase().includes(q)
    );
  });

  const tbody = document.getElementById('insee-tbody');
  tbody.innerHTML = rows.length
    ? rows
        .map(
          (r) => `
        <tr>
          <td>${escapeHtml(r.name)}</td>
          <td>${escapeHtml(r.birth)}</td>
          <td>${escapeHtml(r.death)}</td>
          <td>${r.age} ans</td>
        </tr>`
        )
        .join('')
    : `<tr><td colspan="4" style="text-align:center;padding:18px">Aucun acte correspondant dans cet extrait.</td></tr>`;
}

function openArtifactViewer(artifactId) {
  const art = ARTIFACTS.find((a) => a.id === artifactId);
  if (!art) return;
  state.activeArtifactId = artifactId;
  state.activeHighlightId = art.extractedFields[0]?.highlightId || null;

  document.getElementById('viewer-category').textContent = art.category;
  document.getElementById('viewer-title').textContent = art.title;
  const extLink = document.getElementById('viewer-external-link');
  extLink.href = art.externalUrl || '#';
  extLink.classList.toggle('hidden', !art.externalUrl);

  renderArtifactViewerContent(art);
  document.getElementById('artifact-modal').classList.remove('hidden');
}

function renderArtifactViewerContent(art) {
  const docPane = document.getElementById('viewer-document-pane');
  const parsedPane = document.getElementById('viewer-parsed-pane');

  docPane.innerHTML = `
    <div class="parchment-sheet">
      <div class="parchment-header">${escapeHtml(art.manuscriptHeader)}</div>
      ${art.manuscriptLines
        .map(
          (line) => `
          <div class="parchment-line ${state.activeHighlightId === line.id ? 'highlighted' : ''}" data-hl-id="${line.id}">
            ${escapeHtml(line.text)}
          </div>`
        )
        .join('')}
      <div class="parchment-stamp">${escapeHtml(art.stamp)}</div>
      <div style="margin-top:16px;font-family:var(--font-mono);font-size:10.5px;color:#6E5840">
        Réf. : ${escapeHtml(art.archiveRef)}
      </div>
    </div>
  `;

  parsedPane.innerHTML = `
    <p class="parsed-section-label">Champs extraits (cliquer pour surligner)</p>
    <div class="extracted-list">
      ${art.extractedFields
        .map(
          (f) => `
          <button class="extracted-item ${state.activeHighlightId === f.highlightId ? 'active' : ''}" data-hl-id="${f.highlightId}" type="button">
            <small>${escapeHtml(f.label)}</small>
            <span>${escapeHtml(f.value)}</span>
          </button>`
        )
        .join('')}
    </div>

    <p class="parsed-section-label">Lecture &amp; contexte historique (Français)</p>
    ${art.modernText
      .map(
        (m) => `
        <div class="modern-passage ${state.activeHighlightId === m.highlightId ? 'active' : ''}" data-hl-id="${m.highlightId}">
          ${escapeHtml(m.text)}
        </div>`
      )
      .join('')}

    ${
      art.peopleIds.length
        ? `
        <p class="parsed-section-label" style="margin-top:18px">Ancêtres mentionnés</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${art.peopleIds
            .map((pid) => getPerson(pid))
            .filter(Boolean)
            .map(
              (p) =>
                `<button class="viewer-btn" data-viewer-person="${p.id}" type="button">${escapeHtml(p.firstName)} ${escapeHtml(p.lastName)}</button>`
            )
            .join('')}
        </div>`
        : ''
    }
  `;

  const syncHighlight = (hlId) => {
    state.activeHighlightId = hlId;
    renderArtifactViewerContent(art);
  };

  docPane.querySelectorAll('[data-hl-id]').forEach((el) => {
    el.addEventListener('click', () => syncHighlight(el.dataset.hlId));
  });
  parsedPane.querySelectorAll('[data-hl-id]').forEach((el) => {
    el.addEventListener('click', () => syncHighlight(el.dataset.hlId));
  });
  parsedPane.querySelectorAll('[data-viewer-person]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('artifact-modal').classList.add('hidden');
      openPersonDrawer(btn.dataset.viewerPerson);
    });
  });
}

// ============================================================================
// VIEW 3: CHRONOLOGIE
// ============================================================================

function renderTimelineView() {
  const branchWrap = document.getElementById('tl-branch-filters');
  const branches = [
    { id: 'all', shortLabel: 'Toutes les branches' },
    ...Object.values(BRANCH_META).filter((b) => b.id !== 'maternel')
  ];

  branchWrap.innerHTML = branches
    .map(
      (b) => `
      <button class="filter-chip ${state.tlBranch === b.id ? 'active' : ''}" data-tl-branch="${b.id}" type="button">${escapeHtml(b.shortLabel)}</button>`
    )
    .join('');

  branchWrap.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tlBranch = btn.dataset.tlBranch;
      renderTimelineView();
    });
  });

  const filtered = TIMELINE_EVENTS.filter((ev) => {
    if (state.tlFilter === 'story' && ev.type !== 'story') return false;
    if (state.tlBranch !== 'all' && ev.branch !== state.tlBranch) return false;
    return true;
  });

  const feed = document.getElementById('timeline-feed');
  feed.innerHTML = filtered
    .map((ev) => {
      const branch = BRANCH_META[ev.branch] || BRANCH_META.crepy;
      const peopleChips = (ev.peopleIds || [])
        .map(getPerson)
        .filter(Boolean)
        .map(
          (p) =>
            `<button class="tag-chip" data-tl-person="${p.id}" type="button">${escapeHtml(p.firstName)} ${escapeHtml(p.lastName)}</button>`
        )
        .join('');

      return `
        <article class="tl-item">
          <span class="tl-dot" style="background:${branch.color}"></span>
          <div class="tl-card">
            <div class="tl-top">
              <span class="tl-date">${escapeHtml(ev.dateDisplay)}</span>
              <span class="tl-place">${escapeHtml(ev.place)}</span>
            </div>
            <h3>${escapeHtml(ev.title)}</h3>
            <p>${escapeHtml(ev.summary)}</p>
            <div class="tl-footer">
              ${peopleChips}
              ${
                ev.artifactId
                  ? `<button class="tag-chip doc-chip" data-tl-art="${ev.artifactId}" type="button">Archive ↗</button>`
                  : ''
              }
            </div>
          </div>
        </article>`;
    })
    .join('');

  feed.querySelectorAll('[data-tl-person]').forEach((btn) => {
    btn.addEventListener('click', () => openPersonDrawer(btn.dataset.tlPerson));
  });
  feed.querySelectorAll('[data-tl-art]').forEach((btn) => {
    btn.addEventListener('click', () => openArtifactViewer(btn.dataset.tlArt));
  });
}

// ============================================================================
// VIEW 4: LIEUX (INTERACTIVE LEAFLET MAP)
// ============================================================================

function initOrRefreshMap() {
  if (typeof window.L === 'undefined') {
    document.getElementById('places-map').innerHTML =
      '<div style="padding:24px;color:var(--ink-secondary)">Chargement de la carte…</div>';
    renderPlaceSidebar(state.selectedPlaceId);
    return;
  }

  if (!state.map) {
    state.map = window.L.map('places-map', {
      center: [48.1, 4.1],
      zoom: 6,
      zoomControl: false
    });

    window.L.control.zoom({ position: 'bottomright' }).addTo(state.map);

    window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(state.map);

    // Subtle migration trajectories (Aisne -> Nord, Aisne -> Paris, Aisne -> Alpes/Grenoble, Jura/Nicod -> Grenoble)
    const migrationArcs = [
      { coords: [[49.6033, 3.5139], [50.4478, 3.4281]], color: '#4B6C85' },
      { coords: [[49.6033, 3.5139], [48.8566, 2.3522]], color: '#4B6C85' },
      { coords: [[49.5641, 3.6243], [45.9369, 6.6308], [45.198, 5.764]], color: '#9C5E63' },
      { coords: [[46.66, 5.91], [45.198, 5.764]], color: '#7C6C8A' }
    ];

    migrationArcs.forEach((arc) => {
      window.L.polyline(arc.coords, {
        color: arc.color,
        weight: 2,
        opacity: 0.55,
        dashArray: '5 7'
      }).addTo(state.map);
    });

    PLACES.forEach((place) => {
      const branch = BRANCH_META[place.branch] || BRANCH_META.crepy;
      const size = place.count > 100 ? 34 : place.count > 20 ? 28 : 24;
      const icon = window.L.divIcon({
        className: 'custom-map-pin-wrapper',
        html: `<div class="custom-map-pin ${place.id === state.selectedPlaceId ? 'selected' : ''}" data-pin-id="${place.id}" style="width:${size}px;height:${size}px;background:${branch.color}">${place.count}</div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2]
      });

      const marker = window.L.marker([place.lat, place.lng], { icon })
        .addTo(state.map)
        .on('click', () => selectPlace(place.id, true));

      marker.bindTooltip(`${place.name} (${place.span})`, { direction: 'top', offset: [0, -12] });
      state.mapMarkers.set(place.id, marker);
    });
  } else {
    state.map.invalidateSize();
  }

  renderPlaceSidebar(state.selectedPlaceId);
}

function selectPlace(placeId, fly = false) {
  state.selectedPlaceId = placeId;
  const place = PLACES.find((p) => p.id === placeId);
  if (!place) return;

  document.querySelectorAll('.custom-map-pin').forEach((el) => {
    el.classList.toggle('selected', el.dataset.pinId === placeId);
  });

  if (fly && state.map) {
    state.map.flyTo([place.lat, place.lng], place.id === 'grenoble' ? 11 : 10, { duration: 0.7 });
  }

  renderPlaceSidebar(placeId);
}

function renderPlaceSidebar(placeId) {
  const place = PLACES.find((p) => p.id === placeId) || PLACES[0];
  const branch = BRANCH_META[place.branch] || BRANCH_META.crepy;

  // Compute nearest places
  const nearby = PLACES.filter((p) => p.id !== place.id)
    .map((p) => ({
      ...p,
      distKm: Math.round(
        Math.hypot((p.lat - place.lat) * 111, (p.lng - place.lng) * 74)
      )
    }))
    .sort((a, b) => a.distKm - b.distKm)
    .slice(0, 4);

  const people = (place.peopleIds || []).map(getPerson).filter(Boolean);
  const docs = (place.artifactIds || [])
    .map((id) => ARTIFACTS.find((a) => a.id === id))
    .filter(Boolean);

  const container = document.getElementById('place-detail-content');
  container.innerHTML = `
    <span class="status-tag" style="background:${branch.softBg};color:${branch.color}">${escapeHtml(place.span)}</span>
    <h2 class="place-title">${escapeHtml(place.name)}</h2>
    <p class="place-region">${escapeHtml(place.region)} · ${place.count} mention${place.count > 1 ? 's' : ''}</p>
    <p class="place-desc">${escapeHtml(place.description)}</p>

    ${
      people.length
        ? `
    <div class="sidebar-section-title">Personnes associées (${people.length})</div>
    <div class="place-people-list">
      ${people
        .map(
          (p) => `
          <button class="place-person-btn" data-place-person="${p.id}" type="button">
            <div>
              <strong>${escapeHtml(p.firstName)} ${escapeHtml(p.lastName)}</strong><br/>
              <small style="color:var(--ink-muted)">${escapeHtml(p.birthDate || '')}</small>
            </div>
            <span>Fiche →</span>
          </button>`
        )
        .join('')}
    </div>`
        : `<p class="muted-copy" style="margin-bottom:14px">Simple piste patronymique — aucun membre de ta famille n’est encore rattaché par acte à ce lieu.</p>`
    }

    ${
      docs.length
        ? `
        <div class="sidebar-section-title">Archives liées</div>
        <div class="place-people-list">
          ${docs
            .map(
              (d) => `
              <button class="place-person-btn" data-place-art="${d.id}" type="button">
                <div>
                  <strong>${escapeHtml(d.shortTitle)}</strong><br/>
                  <small style="color:var(--ink-muted)">${escapeHtml(d.title)}</small>
                </div>
                <span>Ouvrir</span>
              </button>`
            )
            .join('')}
        </div>`
        : ''
    }

    <div class="sidebar-section-title">Lieux proches (${nearby.length})</div>
    <div class="nearby-list">
      ${nearby
        .map(
          (n) => `
          <button class="nearby-btn" data-jump-place="${n.id}" type="button">
            <div>
              <strong>${escapeHtml(n.name)}</strong><br/>
              <small style="color:var(--ink-muted)">${escapeHtml(n.span)}</small>
            </div>
            <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-muted)">${n.distKm} km</span>
          </button>`
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-place-person]').forEach((btn) => {
    btn.addEventListener('click', () => openPersonDrawer(btn.dataset.placePerson));
  });
  container.querySelectorAll('[data-place-art]').forEach((btn) => {
    btn.addEventListener('click', () => openArtifactViewer(btn.dataset.placeArt));
  });
  container.querySelectorAll('[data-jump-place]').forEach((btn) => {
    btn.addEventListener('click', () => selectPlace(btn.dataset.jumpPlace, true));
  });
}

function focusMapRegion(key) {
  if (!state.map) return;
  document.querySelectorAll('.map-chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.mapFocus === key);
  });
  if (key === 'france') {
    state.map.flyTo([47.9, 4.1], 6, { duration: 0.7 });
  } else if (key === 'aisne') {
    state.map.flyTo([49.64, 3.52], 11, { duration: 0.7 });
    selectPlace('anguilcourt', false);
  } else if (key === 'alpes') {
    state.map.flyTo([45.55, 6.1], 8, { duration: 0.7 });
    selectPlace('grenoble', false);
  } else if (key === 'nord') {
    state.map.flyTo([50.43, 3.2], 10, { duration: 0.7 });
    selectPlace('saint-amand', false);
  }
}

// ============================================================================
// VIEW 5: RÉCIT (ILLUSTRATED BOOK + CUSTOM LINE-ART LAONNOIS MAP + CHART)
// ============================================================================

function renderBookView() {
  const toc = document.getElementById('book-toc');
  toc.innerHTML = CHAPTERS.map(
    (ch) => `<a class="toc-pill" href="#chapter-${ch.number}">Ch. ${ch.number} · ${escapeHtml(ch.period)}</a>`
  ).join('');

  const chaptersWrap = document.getElementById('book-chapters');
  chaptersWrap.innerHTML = CHAPTERS.map((ch) => {
    const customMapHtml = ch.hasCustomMap ? renderLaonnoisLineMapSvg() : '';
    const demoChartHtml = ch.hasDemographicsChart ? renderDemographicsSvg() : '';

    return `
      <section class="chapter-block" id="chapter-${ch.number}">
        <p class="eyebrow">${escapeHtml(ch.eyebrow)}</p>
        <h2>${escapeHtml(ch.title)}</h2>
        <p class="chapter-lead">${escapeHtml(ch.lead)}</p>
        <div class="chapter-body">
          ${ch.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
        ${customMapHtml}
        ${demoChartHtml}
        <div class="chapter-footnote">${escapeHtml(ch.footnote)}</div>
      </section>`;
  }).join('');
}

/**
 * Custom editorial line-art regional map of the historic Laonnois Herpson cradle
 * (inspired by Tyler Beauchamp's Chapter 4 railway map).
 */
function renderLaonnoisLineMapSvg() {
  return `
    <figure class="editorial-figure">
      <svg viewBox="0 0 680 310" width="100%" role="img" aria-label="Carte schématique du berceau historique Herpson dans le Laonnois (Aisne)">
        <rect x="0" y="0" width="680" height="310" rx="10" fill="#FAF8F4" />
        <!-- River Oise & Serre subtle strokes -->
        <path d="M 35 160 C 120 150, 175 110, 250 100 C 330 88, 430 82, 645 62" fill="none" stroke="#B7CAD6" stroke-width="4" stroke-linecap="round" opacity="0.7" />
        <text x="530" y="54" fill="#6F8C9E" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="12">Vallée de la Serre</text>

        <!-- Forest of Saint-Gobain hatching -->
        <ellipse cx="220" cy="242" rx="110" ry="38" fill="#E6EFE7" stroke="#AFC6B3" stroke-dasharray="4 4" />
        <text x="220" y="246" text-anchor="middle" fill="#4F745A" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="12.5">Forêt de Saint-Gobain</text>

        <!-- Road / historic routes between villages -->
        <path d="M 118 158 L 235 102 L 268 145 L 330 198 L 415 190 L 555 215" fill="none" stroke="#8B6B4F" stroke-width="1.8" stroke-dasharray="5 4" />
        <path d="M 268 145 L 380 120 L 495 105" fill="none" stroke="#8B6B4F" stroke-width="1.4" stroke-dasharray="3 4" />

        <!-- Towns -->
        <g font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#1C1917">
          <circle cx="118" cy="158" r="5" fill="#FAF8F4" stroke="#1C1917" stroke-width="2" />
          <text x="118" y="182" text-anchor="middle" font-weight="600">La Fère</text>
          <text x="118" y="195" text-anchor="middle" font-size="10" fill="#8C857B">Notaire 1789</text>

          <circle cx="235" cy="102" r="7" fill="#4F745A" stroke="#FAF8F4" stroke-width="2" />
          <text x="235" y="84" text-anchor="middle" font-weight="700">Anguilcourt-le-Sart</text>
          <text x="235" y="70" text-anchor="middle" font-size="10" fill="#4F745A">Souche HERPSONT · 1715</text>

          <circle cx="268" cy="145" r="6.5" fill="#8B6B4F" stroke="#FAF8F4" stroke-width="2" />
          <text x="200" y="144" text-anchor="end" font-weight="600">Versigny</text>
          <text x="200" y="157" text-anchor="end" font-size="10" fill="#8C857B">215 mentions</text>

          <circle cx="330" cy="198" r="6" fill="#8B6B4F" stroke="#FAF8F4" stroke-width="2" />
          <text x="326" y="222" text-anchor="middle" font-weight="700">Fourdrain</text>
          <text x="326" y="235" text-anchor="middle" font-size="10" fill="#8C857B">Fratrie 1897–1913</text>

          <circle cx="415" cy="190" r="7" fill="#8B6B4F" stroke="#FAF8F4" stroke-width="2" />
          <text x="418" y="172" text-anchor="middle" font-weight="700">Crépy-en-Laonnois</text>
          <text x="418" y="159" text-anchor="middle" font-size="10" fill="#8B6B4F">1740 – 2022</text>

          <circle cx="380" cy="120" r="5" fill="#FAF8F4" stroke="#8B6B4F" stroke-width="2" />
          <text x="380" y="106" text-anchor="middle" font-weight="600">Couvron</text>

          <circle cx="495" cy="105" r="5" fill="#FAF8F4" stroke="#4F745A" stroke-width="2" />
          <text x="495" y="126" text-anchor="middle" font-weight="600">Froidmont &amp; Remies</text>

          <circle cx="555" cy="215" r="6.5" fill="#1C1917" stroke="#FAF8F4" stroke-width="2" />
          <text x="555" y="239" text-anchor="middle" font-weight="700">LAON</text>
          <text x="555" y="252" text-anchor="middle" font-size="10" fill="#8C857B">Préfecture · 02</text>
        </g>

        <!-- Scale bar -->
        <line x1="48" y1="286" x2="148" y2="286" stroke="#8C857B" stroke-width="1.5" />
        <line x1="48" y1="281" x2="48" y2="291" stroke="#8C857B" stroke-width="1.5" />
        <line x1="148" y1="281" x2="148" y2="291" stroke="#8C857B" stroke-width="1.5" />
        <text x="98" y="279" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#8C857B">≈ 10 km</text>
      </svg>
      <figcaption>D’Anguilcourt-le-Sart à Crépy-en-Laonnois et Fourdrain : moins de quinze kilomètres séparent les sept villages fondateurs de la famille Herpson / Herpsont.</figcaption>
    </figure>
  `;
}

function renderDemographicsSvg() {
  const maxVal = Math.max(...DEMOGRAPHICS.filaeBirths.map((b) => b.count));
  const bars = DEMOGRAPHICS.filaeBirths.map((item, i) => {
    const x = 60 + i * 145;
    const h = Math.round((item.count / maxVal) * 120);
    const y = 160 - h;
    return `
      <rect x="${x}" y="${y}" width="84" height="${h}" rx="6" fill="#8B6B4F" opacity="${0.55 + i * 0.14}" />
      <text x="${x + 42}" y="${y - 8}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" fill="#1C1917">${item.count}</text>
      <text x="${x + 42}" y="182" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" fill="#57534E">${item.period}</text>
    `;
  }).join('');

  return `
    <figure class="editorial-figure">
      <svg viewBox="0 0 640 205" width="100%" role="img" aria-label="Naissances du patronyme HERPSON en France entre 1891 et 1990">
        <line x1="36" y1="160" x2="604" y2="160" stroke="rgba(40,35,28,0.16)" stroke-width="1" />
        ${bars}
      </svg>
      <figcaption>Naissances du nom HERPSON en France par tranche de 25 ans (total : 197 naissances entre 1891 et 1990 — source : RNIPP / INSEE via Filae).</figcaption>
    </figure>
  `;
}

// ============================================================================
// GLOBAL SEARCH (⌘K)
// ============================================================================

function openSearchModal() {
  document.getElementById('search-modal').classList.remove('hidden');
  const input = document.getElementById('global-search-input');
  input.value = '';
  renderSearchResults('');
  setTimeout(() => input.focus(), 40);
}

function closeSearchModal() {
  document.getElementById('search-modal').classList.add('hidden');
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const container = document.getElementById('global-search-results');

  const matchedPeople = state.people.filter((p) =>
    `${p.firstName} ${p.lastName} ${p.birthPlace || ''} ${p.occupation || ''} ${p.birthDate || ''}`
      .toLowerCase()
      .includes(q)
  );

  const matchedPlaces = PLACES.filter((pl) =>
    `${pl.name} ${pl.region} ${pl.description}`.toLowerCase().includes(q)
  );

  const matchedArts = ARTIFACTS.filter((a) =>
    `${a.title} ${a.place} ${a.category} ${a.dateDisplay}`.toLowerCase().includes(q)
  );

  const sections = [];
  if (matchedPeople.length) {
    sections.push(`
      <div class="sidebar-section-title" style="padding:0 10px">Ancêtres &amp; famille (${matchedPeople.length})</div>
      ${matchedPeople
        .slice(0, 8)
        .map(
          (p) => `
          <button class="search-result-btn" data-sr-person="${p.id}" type="button">
            <div>
              <strong>${escapeHtml(p.firstName)} ${escapeHtml(p.lastName)}</strong><br/>
              <small style="color:var(--ink-muted)">${escapeHtml(p.birthDate || '')} · ${escapeHtml(p.birthPlace || '')}</small>
            </div>
            <span class="status-tag ${p.status}">${statusLabel(p.status)}</span>
          </button>`
        )
        .join('')}
    `);
  }

  if (matchedPlaces.length) {
    sections.push(`
      <div class="sidebar-section-title" style="padding:0 10px">Lieux (${matchedPlaces.length})</div>
      ${matchedPlaces
        .slice(0, 5)
        .map(
          (pl) => `
          <button class="search-result-btn" data-sr-place="${pl.id}" type="button">
            <div>
              <strong>${escapeHtml(pl.name)}</strong><br/>
              <small style="color:var(--ink-muted)">${escapeHtml(pl.region)} · ${escapeHtml(pl.span)}</small>
            </div>
            <span style="font-size:12px;color:var(--ink-muted)">Carte →</span>
          </button>`
        )
        .join('')}
    `);
  }

  if (matchedArts.length) {
    sections.push(`
      <div class="sidebar-section-title" style="padding:0 10px">Archives (${matchedArts.length})</div>
      ${matchedArts
        .slice(0, 4)
        .map(
          (a) => `
          <button class="search-result-btn" data-sr-art="${a.id}" type="button">
            <div>
              <strong>${escapeHtml(a.title)}</strong><br/>
              <small style="color:var(--ink-muted)">${escapeHtml(a.dateDisplay)} · ${escapeHtml(a.category)}</small>
            </div>
            <span style="font-size:12px;color:var(--ink-muted)">Ouvrir →</span>
          </button>`
        )
        .join('')}
    `);
  }

  container.innerHTML =
    sections.join('') || '<p class="muted-copy" style="padding:18px;text-align:center">Aucun résultat trouvé.</p>';

  container.querySelectorAll('[data-sr-person]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSearchModal();
      openPersonDrawer(btn.dataset.srPerson);
    });
  });
  container.querySelectorAll('[data-sr-place]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSearchModal();
      switchView('places');
      setTimeout(() => selectPlace(btn.dataset.srPlace, true), 120);
    });
  });
  container.querySelectorAll('[data-sr-art]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSearchModal();
      openArtifactViewer(btn.dataset.srArt);
    });
  });
}

// ============================================================================
// FAMILY BRIDGE EDITOR & GEDCOM 5.5.1 / JSON EXPORT
// ============================================================================

function splitFullName(str, fallbackFirst, fallbackLast) {
  const parts = str.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: fallbackFirst, lastName: fallbackLast };
  if (parts.length === 1) return { firstName: parts[0], lastName: fallbackLast };
  const lastName = parts.pop();
  return { firstName: parts.join(' '), lastName };
}

function openEditorModal() {
  const fill = (id, nameInputId, metaInputId) => {
    const p = getPerson(id);
    if (!p) return;
    document.getElementById(nameInputId).value = `${p.firstName} ${p.lastName}`.replace(/\s*\(à renseigner\)|\s*\(Nom de jeune fille à renseigner\)/gi, '').trim();
    document.getElementById(metaInputId).value = [p.birthDate, p.birthPlace].filter(Boolean).join(' · ');
  };

  fill('stephane-herpson', 'ed-father-name', 'ed-father-meta');
  fill('sandrine-nicod', 'ed-mother-name', 'ed-mother-meta');
  fill('gp-paternel-herpson', 'ed-gpp-name', 'ed-gpp-meta');
  fill('gm-paternelle', 'ed-gmp-name', 'ed-gmp-meta');
  fill('gp-maternel-nicod', 'ed-gpm-name', 'ed-gpm-meta');
  fill('gm-maternelle', 'ed-gmm-name', 'ed-gmm-meta');

  document.getElementById('editor-modal').classList.remove('hidden');
}

function closeEditorModal() {
  document.getElementById('editor-modal').classList.add('hidden');
}

function handleEditorSubmit(e) {
  e.preventDefault();
  const updates = {};

  const applyField = (id, nameEl, metaEl, fallbackFirst, fallbackLast) => {
    const nameVal = document.getElementById(nameEl).value.trim();
    const metaVal = document.getElementById(metaEl).value.trim();
    if (!nameVal && !metaVal) return;

    const { firstName, lastName } = splitFullName(nameVal, fallbackFirst, fallbackLast);
    const metaParts = metaVal.split('·').map((s) => s.trim());
    updates[id] = {
      firstName,
      lastName,
      birthDate: metaParts[0] || 'Confirmé',
      birthPlace: metaParts[1] || metaVal || 'France',
      status: 'verified'
    };
  };

  applyField('stephane-herpson', 'ed-father-name', 'ed-father-meta', 'Stéphane', 'Herpson');
  applyField('sandrine-nicod', 'ed-mother-name', 'ed-mother-meta', 'Sandrine', 'Nicod');
  applyField('gp-paternel-herpson', 'ed-gpp-name', 'ed-gpp-meta', 'Grand-père', 'Herpson');
  applyField('gm-paternelle', 'ed-gmp-name', 'ed-gmp-meta', 'Grand-mère', 'Paternelle');
  applyField('gp-maternel-nicod', 'ed-gpm-name', 'ed-gpm-meta', 'Grand-père', 'Nicod');
  applyField('gm-maternelle', 'ed-gmm-name', 'ed-gmm-meta', 'Grand-mère', 'Maternelle');

  saveOverrides(updates);
  closeEditorModal();
  document.getElementById('bridge-banner').classList.add('hidden');
  renderTreeView();
  showToast('Lignée familiale mise à jour et sauvegardée');
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportGedcom() {
  const lines = [
    '0 HEAD',
    '1 SOUR ATLAS_HERPSON',
    '2 NAME Famille Herpson — Atlas généalogique',
    '1 GEDC',
    '2 VERS 5.5.1',
    '2 FORM LINEAGE-LINKED',
    '1 CHAR UTF-8'
  ];

  const idToIndi = new Map();
  state.people.forEach((p, idx) => idToIndi.set(p.id, `@I${idx + 1}@`));

  state.people.forEach((p) => {
    const indi = idToIndi.get(p.id);
    lines.push(`0 ${indi} INDI`);
    lines.push(`1 NAME ${p.firstName} /${p.lastName}/`);
    lines.push(`1 SEX ${p.sex || 'U'}`);
    if (p.birthDate || p.birthPlace) {
      lines.push('1 BIRT');
      if (p.birthDate) lines.push(`2 DATE ${p.birthDate}`);
      if (p.birthPlace) lines.push(`2 PLAC ${p.birthPlace}`);
    }
    if (p.deathDate || p.deathPlace) {
      lines.push('1 DEAT');
      if (p.deathDate) lines.push(`2 DATE ${p.deathDate}`);
      if (p.deathPlace) lines.push(`2 PLAC ${p.deathPlace}`);
    }
    if (p.occupation) lines.push(`1 OCCU ${p.occupation}`);
    if (state.notes[p.id]) lines.push(`1 NOTE ${state.notes[p.id].replace(/\r?\n/g, ' ')}`);
  });

  // Family links (parent pairs)
  let famIdx = 1;
  const famMap = new Map();
  state.people.forEach((child) => {
    if (!child.parents || !child.parents.length) return;
    const key = [...child.parents].sort().join('|');
    if (!famMap.has(key)) {
      famMap.set(key, { id: `@F${famIdx++}@`, parents: child.parents, children: [] });
    }
    famMap.get(key).children.push(child.id);
  });

  famMap.forEach((fam) => {
    lines.push(`0 ${fam.id} FAM`);
    fam.parents.forEach((pid) => {
      const p = getPerson(pid);
      const tag = p?.sex === 'F' ? 'WIFE' : 'HUSB';
      if (idToIndi.has(pid)) lines.push(`1 ${tag} ${idToIndi.get(pid)}`);
    });
    fam.children.forEach((cid) => {
      if (idToIndi.has(cid)) lines.push(`1 CHIL ${idToIndi.get(cid)}`);
    });
  });

  lines.push('0 TRLR');
  downloadFile('famille-herpson.ged', lines.join('\n') + '\n', 'text/plain;charset=utf-8');
  showToast('Fichier GEDCOM (.ged) téléchargé');
}

function exportJson() {
  const payload = {
    exportedAt: new Date().toISOString(),
    people: state.people,
    notes: state.notes
  };
  downloadFile('famille-herpson.json', JSON.stringify(payload, null, 2), 'application/json');
  showToast('Export JSON téléchargé');
}

// ============================================================================
// INIT & EVENT LISTENERS
// ============================================================================

function init() {
  loadState();

  // Bottom nav
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  document.getElementById('brand-btn').addEventListener('click', () => switchView('tree'));

  // Tree mode toggle (Fan / Branches)
  document.querySelectorAll('[data-tree-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.treeMode = btn.dataset.treeMode;
      document.querySelectorAll('[data-tree-mode]').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      renderTreeView();
    });
  });

  // Generations dropdown
  document.getElementById('gen-select').addEventListener('change', (e) => {
    state.maxGenerations = Number(e.target.value);
    renderTreeView();
  });

  // Bridge banner
  document.getElementById('banner-edit-btn').addEventListener('click', openEditorModal);
  document.getElementById('banner-close-btn').addEventListener('click', () => {
    document.getElementById('bridge-banner').classList.add('hidden');
  });

  // Drawer listeners
  document.getElementById('drawer-backdrop').addEventListener('click', closePersonDrawer);
  document.getElementById('drawer-close-btn').addEventListener('click', closePersonDrawer);
  document.querySelectorAll('.drawer-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.drawerTab = tab.dataset.drawerTab;
      document.querySelectorAll('.drawer-tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderDrawerBody();
    });
  });

  // Artifact viewer listeners
  document.getElementById('viewer-close-btn').addEventListener('click', () => {
    document.getElementById('artifact-modal').classList.add('hidden');
  });
  document.getElementById('viewer-toggle-parsed').addEventListener('click', (e) => {
    const ws = document.querySelector('.viewer-workspace');
    ws.classList.toggle('parsed-hidden');
    e.currentTarget.classList.toggle('active', !ws.classList.contains('parsed-hidden'));
  });

  // INSEE search input
  document.getElementById('insee-filter-input').addEventListener('input', (e) => {
    renderInseeTable(e.target.value);
  });

  // Timeline filters
  document.querySelectorAll('[data-tl-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tlFilter = btn.dataset.tlFilter;
      document.querySelectorAll('[data-tl-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderTimelineView();
    });
  });

  // Map region quick chips
  document.querySelectorAll('.map-chip').forEach((chip) => {
    chip.addEventListener('click', () => focusMapRegion(chip.dataset.mapFocus));
  });

  // Global search modal + ⌘K / Ctrl+K shortcut
  document.getElementById('open-search-btn').addEventListener('click', openSearchModal);
  document.getElementById('search-close-btn').addEventListener('click', closeSearchModal);
  document.getElementById('search-modal').addEventListener('click', (e) => {
    if (e.target.id === 'search-modal') closeSearchModal();
  });
  document.getElementById('global-search-input').addEventListener('input', (e) => {
    renderSearchResults(e.target.value);
  });

  // Editor modal
  document.getElementById('open-editor-btn').addEventListener('click', openEditorModal);
  document.getElementById('editor-close-btn').addEventListener('click', closeEditorModal);
  document.getElementById('editor-modal').addEventListener('click', (e) => {
    if (e.target.id === 'editor-modal') closeEditorModal();
  });
  document.getElementById('bridge-form').addEventListener('submit', handleEditorSubmit);
  document.getElementById('export-gedcom-btn').addEventListener('click', exportGedcom);
  document.getElementById('export-json-btn').addEventListener('click', exportJson);
  document.getElementById('reset-data-btn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY_OVERRIDES);
    localStorage.removeItem(STORAGE_KEY_NOTES);
    loadState();
    closeEditorModal();
    renderTreeView();
    showToast('Données d’archives réinitialisées');
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeSearchModal();
      closeEditorModal();
      closePersonDrawer();
      document.getElementById('artifact-modal').classList.add('hidden');
    }
  });

  // Initial renders
  bindFanPanZoom();
  renderTreeView();
  renderArtifactsView();
  renderTimelineView();
  renderBookView();
}

document.addEventListener('DOMContentLoaded', init);
