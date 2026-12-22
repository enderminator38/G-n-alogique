/**
 * Semicircular Interactive Fan Chart (Éventail généalogique)
 * Supports pan, pinch/wheel/button zoom, generation filtering, hover tooltips,
 * and tap-to-inspect ancestor drawer.
 */

import { BRANCH_META } from './data.js?v=3';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

/**
 * Compute polar coordinates on a 192-degree fan arc (from -186° to +6°).
 */
function polar(cx, cy, r, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad)
  };
}

function describeArcWedge(cx, cy, rInner, rOuter, startDeg, endDeg) {
  const p1 = polar(cx, cy, rOuter, startDeg);
  const p2 = polar(cx, cy, rOuter, endDeg);
  const p3 = polar(cx, cy, rInner, endDeg);
  const p4 = polar(cx, cy, rInner, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z'
  ].join(' ');
}

/**
 * Build display rings for the fan chart:
 * - Inner core: Sosa 1 (Tom Herpson, Grenoble)
 * - Ring 2: Parents (Stéphane & Sandrine)
 * - Ring 3: 4 Grandparents (bridge nodes)
 * - Rings 4..10: Verified historical Herpson / Herpsont branches (Fourdrain/Crépy, Anguilcourt-le-Sart, Nord/IDF, Alpes)
 *   arranged cleanly into 4 visual ancestral quadrants so every documented ancestor is clickable and legible!
 */
export function renderFanChart({
  svg,
  tooltip,
  people,
  maxGenerations = 10,
  transform,
  onSelectPerson
}) {
  svg.innerHTML = '';

  const width = 1180;
  const height = 670;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const cx = width / 2;
  const cy = height - 92;

  // Root transform group (for zoom & pan)
  const gRoot = el('g', {
    id: 'fan-root-group',
    transform: `translate(${transform.x}, ${transform.y}) scale(${transform.scale})`
  });
  svg.appendChild(gRoot);

  // Subtle decorative background rings
  const ringRadii = [82, 138, 198, 256, 312, 366, 418, 468, 514, 558];
  const visibleRings = Math.min(maxGenerations, ringRadii.length);

  for (let i = 1; i < visibleRings; i++) {
    const r = ringRadii[i];
    const pStart = polar(cx, cy, r, -186);
    const pEnd = polar(cx, cy, r, 6);
    gRoot.appendChild(
      el('path', {
        d: `M ${pStart.x} ${pStart.y} A ${r} ${r} 0 0 1 ${pEnd.x} ${pEnd.y}`,
        fill: 'none',
        stroke: 'rgba(40, 35, 28, 0.06)',
        'stroke-width': '1',
        'stroke-dasharray': i >= 3 ? '3 5' : 'none'
      })
    );
  }

  const byId = new Map(people.map((p) => [p.id, p]));
  const fanStart = -186;
  const fanEnd = 6;
  const fanSpan = fanEnd - fanStart; // 192°

  // Helper to draw a single wedge
  function drawWedge({ person, rIn, rOut, aStart, aEnd, fill, stroke, labelMode = 'tangent', customLabel = null }) {
    const d = describeArcWedge(cx, cy, rIn, rOut, aStart, aEnd);
    const wedge = el('path', {
      d,
      fill,
      stroke: stroke || '#FAF8F4',
      'stroke-width': person?.status === 'bridge' ? '1.6' : '1.4',
      class: `fan-wedge ${person?.status === 'bridge' ? 'is-bridge' : ''}`
    });

    if (person) {
      wedge.addEventListener('mouseenter', (ev) => showTooltip(ev, person));
      wedge.addEventListener('mousemove', (ev) => moveTooltip(ev));
      wedge.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
      wedge.addEventListener('click', (ev) => {
        ev.stopPropagation();
        tooltip.classList.add('hidden');
        onSelectPerson(person.id);
      });
    }

    gRoot.appendChild(wedge);

    // Label placement
    const aMid = (aStart + aEnd) / 2;
    const rMid = (rIn + rOut) / 2;
    const pos = polar(cx, cy, rMid, aMid);
    const arcLen = ((aEnd - aStart) * Math.PI * rMid) / 180;

    if (arcLen > 24 && (person || customLabel)) {
      const textStr =
        customLabel ||
        (person.status === 'bridge'
          ? person.firstName.replace('Grand-père ', 'GP ').replace('Grand-mère ', 'GM ')
          : `${person.firstName.split(' ')[0]} ${person.lastName.split(' ')[0]}`);

      const subStr = person
        ? person.birthYear
          ? `${person.birthYear}${person.deathDate && /\d{4}/.test(person.deathDate) ? '–' + person.deathDate.match(/\d{4}/)[0] : ''}`
          : ''
        : '';

      const radial = labelMode === 'radial' || arcLen < 72;
      let rot = radial ? aMid : aMid + 90;
      if (radial && (aMid < -90 || aMid > 90)) {
        rot = aMid + 180;
      }

      const txt = el('text', {
        x: pos.x,
        y: pos.y,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        transform: `rotate(${rot.toFixed(1)} ${pos.x.toFixed(1)} ${pos.y.toFixed(1)})`,
        fill: person?.status === 'bridge' ? '#6B474B' : '#25211D',
        'font-family': 'Plus Jakarta Sans, sans-serif',
        'font-size': radial ? '10.2' : '11.5',
        'font-weight': person?.generation <= 3 ? '600' : '500',
        'pointer-events': 'none'
      });

      const truncated = textStr.length > 18 ? textStr.slice(0, 17) + '…' : textStr;
      txt.textContent = truncated;
      gRoot.appendChild(txt);

      if (!radial && subStr && rOut - rIn > 42) {
        const subPos = polar(cx, cy, rMid - 14, aMid);
        const sub = el(
          'text',
          {
            x: subPos.x,
            y: subPos.y,
            'text-anchor': 'middle',
            'dominant-baseline': 'central',
            transform: `rotate(${(aMid + 90).toFixed(1)} ${subPos.x.toFixed(1)} ${subPos.y.toFixed(1)})`,
            fill: 'rgba(28, 25, 23, 0.56)',
            'font-family': 'JetBrains Mono, monospace',
            'font-size': '9.5',
            'pointer-events': 'none'
          },
          subStr
        );
        gRoot.appendChild(sub);
      }
    }
  }

  function showTooltip(ev, person) {
    const branch = BRANCH_META[person.branch] || BRANCH_META.crepy;
    const dates = [person.birthDate, person.deathDate].filter(Boolean).join(' – ');
    tooltip.innerHTML = `
      <div class="tt-name">${person.firstName} ${person.lastName}</div>
      <div class="tt-meta">${dates || 'Dates à compléter'}</div>
      <div class="tt-meta">${person.birthPlace || ''} · ${branch.shortLabel}</div>
    `;
    tooltip.classList.remove('hidden');
    moveTooltip(ev);
  }

  function moveTooltip(ev) {
    const rect = svg.parentElement.getBoundingClientRect();
    let left = ev.clientX - rect.left + 14;
    let top = ev.clientY - rect.top - 12;
    if (left + 250 > rect.width) left = ev.clientX - rect.left - 255;
    if (top < 8) top = 8;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  // === RING 2: PARENTS (2 wedges) ===
  if (visibleRings >= 2) {
    const father = byId.get('stephane-herpson');
    const mother = byId.get('sandrine-nicod');
    const mid = fanStart + fanSpan / 2;
    drawWedge({
      person: father,
      rIn: ringRadii[0],
      rOut: ringRadii[1],
      aStart: fanStart,
      aEnd: mid,
      fill: '#E7D8C9',
      labelMode: 'tangent'
    });
    drawWedge({
      person: mother,
      rIn: ringRadii[0],
      rOut: ringRadii[1],
      aStart: mid,
      aEnd: fanEnd,
      fill: '#E8D5D7',
      labelMode: 'tangent'
    });
  }

  // === RING 3: 4 GRANDPARENTS (bridge nodes) ===
  if (visibleRings >= 3) {
    const gps = [
      { id: 'gp-paternel-herpson', fill: '#DFCDBC', stroke: '#8B6B4F' },
      { id: 'gm-paternelle', fill: '#D9E5DC', stroke: '#4F745A' },
      { id: 'gp-maternel-nicod', fill: '#DCE6EE', stroke: '#4B6C85' },
      { id: 'gm-maternelle', fill: '#E8DCE8', stroke: '#7C6C8A' }
    ];
    const step = fanSpan / 4;
    gps.forEach((gp, idx) => {
      drawWedge({
        person: byId.get(gp.id),
        rIn: ringRadii[1],
        rOut: ringRadii[2],
        aStart: fanStart + idx * step,
        aEnd: fanStart + (idx + 1) * step,
        fill: gp.fill,
        stroke: gp.stroke,
        labelMode: 'tangent'
      });
    });
  }

  // === RINGS 4..10: VERIFIED ARCHIVAL CLUSTERS & ANCESTRAL DEPTH ===
  // Left half (paternal Herpson / Herpsont heritage from Aisne 1676–2022)
  // Right half (Alpine / Nord / Pas-de-Calais migrations + open maternal slots)
  const archivalRings = [
    // Gen 4 (XXe s. — 1896–1940)
    {
      ringIdx: 3,
      items: [
        { id: 'rene-raymond-herpson', start: -186, end: -160, fill: '#D8C7B6' },
        { id: 'eugenie-petit', start: -160, end: -140, fill: '#E3D5C7' },
        { id: 'marc-leon-herpson', start: -140, end: -122, fill: '#D5C3B1' },
        { id: 'etienne-emile-herpson', start: -122, end: -104, fill: '#DFCFC0' },
        { id: 'andree-paule-herpson', start: -104, end: -90, fill: '#D2C0AD' },
        { id: 'gerard-georges-herpson', start: -90, end: -66, fill: '#C7DBC9' },
        { id: 'marc-henri-herpson', start: -66, end: -45, fill: '#D4E4D6' },
        { id: 'emile-herpson-nord', start: -45, end: -20, fill: '#C6D9E6' },
        { id: 'marcel-robert-herpson', start: -20, end: 6, fill: '#D5E3EE' }
      ]
    },
    // Gen 5 (Fin XIXe s. — 1869–1896)
    {
      ringIdx: 4,
      items: [
        { id: 'leon-eloi-herpson', start: -186, end: -142, fill: '#CFC0B0' },
        { id: 'palmyre-cordevant', start: -142, end: -104, fill: '#DFD2C5' },
        { id: 'louis-victor-constantin-herpsont', start: -104, end: -62, fill: '#BBD4BF' },
        { id: 'francois-joseph-napoleon-herpsont', start: -62, end: -28, fill: '#CCE0CF' },
        { id: 'joseph-martin-herpson', start: -28, end: 6, fill: '#BDD3E2' }
      ]
    },
    // Gen 6 (Milieu XIXe s. — 1812–1867)
    {
      ringIdx: 5,
      items: [
        { id: 'ernest-alfred-herpson', start: -186, end: -145, fill: '#C7B5A2' },
        { id: 'marie-virginie-moreau', start: -145, end: -112, fill: '#D8C9BA' },
        { id: 'jean-louis-montain-herpsont', start: -112, end: -72, fill: '#B0CCA8' },
        { id: 'jean-francois-herpsont', start: -72, end: -36, fill: '#C2D8C4' },
        { id: 'marie-catherine-herpson', start: -36, end: 6, fill: '#B4CCD9' }
      ]
    },
    // Gen 7 (Premier Empire / Fin XVIIIe s.)
    {
      ringIdx: 6,
      items: [
        { id: 'francois-rene-herpson', start: -186, end: -146, fill: '#BFA993' },
        { id: 'marie-adelaide-baudier', start: -146, end: -115, fill: '#D3C1AF' },
        { id: 'jean-jacques-louis-herpsont', start: -115, end: -76, fill: '#A4C3AA' },
        { id: 'marie-jeanne-lefevre', start: -76, end: -46, fill: '#BCD5C0' }
      ]
    },
    // Gen 8 (Ancien Régime — 1740–1789)
    {
      ringIdx: 7,
      items: [
        { id: 'nicolas-louis-herpson', start: -186, end: -138, fill: '#B59E87' },
        { id: 'marie-magdeleine-robin', start: -138, end: -102, fill: '#CCB9A5' },
        { id: 'jacques-herbesson', start: -102, end: -68, fill: '#97B99D' },
        { id: 'marie-jeanne-plaquet', start: -68, end: -42, fill: '#B2CCB6' }
      ]
    },
    // Gen 9 (Début XVIIIe s. — v. 1712)
    {
      ringIdx: 8,
      items: [
        { id: 'nicolas-herpsont', start: -186, end: -136, fill: '#AB9279' },
        { id: 'marie-anne-decarriere', start: -136, end: -98, fill: '#C3AE98' }
      ]
    },
    // Gen 10 (Règne de Louis XIV — 1676–1721)
    {
      ringIdx: 9,
      items: [
        { id: 'jean-herpson-1676', start: -186, end: -136, fill: '#9E8369' },
        { id: 'jeanne-dufour', start: -136, end: -98, fill: '#B8A089' }
      ]
    }
  ];

  for (const ring of archivalRings) {
    if (ring.ringIdx >= visibleRings) continue;
    const rIn = ringRadii[ring.ringIdx - 1];
    const rOut = ringRadii[ring.ringIdx];
    for (const item of ring.items) {
      const person = byId.get(item.id);
      if (!person) continue;
      drawWedge({
        person,
        rIn,
        rOut,
        aStart: item.start,
        aEnd: item.end,
        fill: item.fill,
        labelMode: 'tangent'
      });
    }
  }

  // Subtle decorative outer aura spikes (echoing the archival depth of distant generations)
  if (visibleRings >= 8) {
    for (let deg = -184; deg <= -100; deg += 4.5) {
      const h = 10 + ((Math.abs(Math.sin(deg * 1.7)) * 22) | 0);
      const p1 = polar(cx, cy, ringRadii[visibleRings - 1] + 4, deg);
      const p2 = polar(cx, cy, ringRadii[visibleRings - 1] + 4 + h, deg);
      gRoot.appendChild(
        el('line', {
          x1: p1.x,
          y1: p1.y,
          x2: p2.x,
          y2: p2.y,
          stroke: 'rgba(139, 107, 79, 0.22)',
          'stroke-width': '2.2',
          'stroke-linecap': 'round'
        })
      );
    }
  }

  // === CENTER PORTRAIT MEDALLION (Sosa 1: Tom Herpson) ===
  const centerPerson = byId.get('tom-herpson');
  const centerGroup = el('g', { style: 'cursor:pointer' });
  centerGroup.addEventListener('click', (ev) => {
    ev.stopPropagation();
    onSelectPerson('tom-herpson');
  });

  centerGroup.appendChild(
    el('circle', {
      cx,
      cy,
      r: 72,
      fill: '#FFFFFF',
      stroke: 'rgba(28, 25, 23, 0.14)',
      'stroke-width': '1.5'
    })
  );

  // Soft monogram avatar inside center circle
  centerGroup.appendChild(
    el('circle', {
      cx,
      cy: cy - 15,
      r: 22,
      fill: '#F5EFE6',
      stroke: 'rgba(139, 107, 79, 0.35)',
      'stroke-width': '1.2'
    })
  );

  centerGroup.appendChild(
    el(
      'text',
      {
        x: cx,
        y: cy - 14,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#6E5239',
        'font-family': 'Newsreader, Georgia, serif',
        'font-size': '16',
        'font-weight': '600'
      },
      'TH'
    )
  );

  centerGroup.appendChild(
    el(
      'text',
      {
        x: cx,
        y: cy + 20,
        'text-anchor': 'middle',
        fill: '#1C1917',
        'font-family': 'Newsreader, Georgia, serif',
        'font-size': '15.5',
        'font-weight': '600'
      },
      `${centerPerson?.firstName || 'Tom'} ${centerPerson?.lastName || 'Herpson'}`
    )
  );

  centerGroup.appendChild(
    el(
      'text',
      {
        x: cx,
        y: cy + 36,
        'text-anchor': 'middle',
        fill: '#8C857B',
        'font-family': 'JetBrains Mono, monospace',
        'font-size': '9.5'
      },
      'Grenoble · Isère'
    )
  );

  gRoot.appendChild(centerGroup);
}
