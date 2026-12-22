/**
 * Éventail généalogique strictement vérifié (Générations 1 à 4)
 * Respecte l'ordre Sosa exact :
 * - Centre (Gén. 1) : Tom Herpson
 * - Anneau 2 (Gén. 2) : Stéphane Herpson (gauche) & Sandrine Nicod (droite)
 * - Anneau 3 (Gén. 3) : Serge & Monique Herpson · Daniel & Bernadette Nicod
 * - Anneau 4 (Gén. 4) : 8 emplacements arrière-grands-parents clairement marqués « À identifier »
 *   (aucune filiation non prouvée n'est mélangée dans l'arbre personnel).
 */

import { BRANCH_META } from './data.js?v=8';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (text !== null) node.textContent = text;
  return node;
}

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

export function renderFanChart({
  svg,
  tooltip,
  people,
  maxGenerations = 4,
  transform,
  onSelectPerson
}) {
  svg.innerHTML = '';

  const width = 1040;
  const height = 580;
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const cx = width / 2;
  const cy = height - 86;

  const gRoot = el('g', {
    id: 'fan-root-group',
    transform: `translate(${transform.x}, ${transform.y}) scale(${transform.scale})`
  });
  svg.appendChild(gRoot);

  const byId = new Map(people.map((p) => [p.id, p]));
  const fanStart = -182;
  const fanEnd = 2;
  const fanSpan = fanEnd - fanStart; // 184°
  const showGen4 = maxGenerations >= 4;

  // Generous ring radii so every name is crisp and legible on mobile & desktop
  const ringRadii = showGen4 ? [88, 178, 286, 396] : [96, 212, 344];

  function showTooltip(ev, title, line1, line2) {
    tooltip.innerHTML = `
      <div class="tt-name">${title}</div>
      <div class="tt-meta">${line1}</div>
      ${line2 ? `<div class="tt-meta">${line2}</div>` : ''}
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

  function drawPersonWedge({ person, rIn, rOut, aStart, aEnd, fill, stroke, roleLabel, subOverride }) {
    const d = describeArcWedge(cx, cy, rIn, rOut, aStart, aEnd);
    const wedge = el('path', {
      d,
      fill,
      stroke: stroke || '#FAF8F4',
      'stroke-width': '2',
      class: 'fan-wedge'
    });

    if (person) {
      const branch = BRANCH_META[person.branch] || BRANCH_META.grenoble;
      const dates = [person.birthDate, person.deathDate].filter(Boolean).join(' – ');
      wedge.addEventListener('mouseenter', (ev) =>
        showTooltip(
          ev,
          `${person.firstName} ${person.lastName}`,
          dates || roleLabel || 'Confirmé',
          `${person.birthPlace || ''} · ${branch.shortLabel}`
        )
      );
      wedge.addEventListener('mousemove', moveTooltip);
      wedge.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
      wedge.addEventListener('click', (ev) => {
        ev.stopPropagation();
        tooltip.classList.add('hidden');
        onSelectPerson(person.id);
      });
    }

    gRoot.appendChild(wedge);

    const aMid = (aStart + aEnd) / 2;
    const rMid = (rIn + rOut) / 2;
    const rot = aMid + 90;
    const isGen4 = person?.generation === 4;

    // Primary line (First + Last name)
    const namePos = polar(cx, cy, rMid + (isGen4 ? 9 : 8), aMid);
    const cleanLast = person ? person.lastName.replace(/\s*\(ép\.[^)]*\)/i, '').trim() : '';
    const displayName = person
      ? [person.firstName, cleanLast].filter(Boolean).join(' ')
      : '';

    const fontSize =
      person?.generation === 2
        ? '15'
        : isGen4
          ? displayName.length > 15
            ? '11'
            : '12'
          : '13.5';

    const txt = el(
      'text',
      {
        x: namePos.x,
        y: namePos.y,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        transform: `rotate(${rot.toFixed(1)} ${namePos.x.toFixed(1)} ${namePos.y.toFixed(1)})`,
        fill: '#1C1917',
        'font-family': 'Plus Jakarta Sans, sans-serif',
        'font-size': fontSize,
        'font-weight': '700',
        'pointer-events': 'none'
      },
      displayName
    );
    gRoot.appendChild(txt);

    // Secondary line (birth year, death clue or role)
    const subStr =
      subOverride ||
      (person?.birthYear ? `Né${person.sex === 'F' ? 'e' : ''} en ${person.birthYear}` : roleLabel) ||
      '';
    if (subStr) {
      const subPos = polar(cx, cy, rMid - (isGen4 ? 11 : 12), aMid);
      const sub = el(
        'text',
        {
          x: subPos.x,
          y: subPos.y,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          transform: `rotate(${rot.toFixed(1)} ${subPos.x.toFixed(1)} ${subPos.y.toFixed(1)})`,
          fill: 'rgba(28, 25, 23, 0.64)',
          'font-family': 'JetBrains Mono, monospace',
          'font-size': isGen4 ? '9.5' : '10.5',
          'pointer-events': 'none'
        },
        subStr
      );
      gRoot.appendChild(sub);
    }
  }

  function drawUnknownWedge({ label, childId, childName, rIn, rOut, aStart, aEnd, fill, stroke }) {
    const d = describeArcWedge(cx, cy, rIn, rOut, aStart, aEnd);
    const wedge = el('path', {
      d,
      fill,
      stroke,
      'stroke-width': '1.4',
      'stroke-dasharray': '5 4',
      class: 'fan-wedge is-bridge'
    });

    wedge.addEventListener('mouseenter', (ev) =>
      showTooltip(
        ev,
        label,
        'Arrière-grand-parent non encore identifié',
        `Clique pour ouvrir la fiche de ${childName} et voir l’info manquante`
      )
    );
    wedge.addEventListener('mousemove', moveTooltip);
    wedge.addEventListener('mouseleave', () => tooltip.classList.add('hidden'));
    wedge.addEventListener('click', (ev) => {
      ev.stopPropagation();
      tooltip.classList.add('hidden');
      onSelectPerson(childId);
    });

    gRoot.appendChild(wedge);

    const aMid = (aStart + aEnd) / 2;
    const rMid = (rIn + rOut) / 2;
    const rot = aMid + 90;

    const p1 = polar(cx, cy, rMid + 8, aMid);
    gRoot.appendChild(
      el(
        'text',
        {
          x: p1.x,
          y: p1.y,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          transform: `rotate(${rot.toFixed(1)} ${p1.x.toFixed(1)} ${p1.y.toFixed(1)})`,
          fill: '#57534E',
          'font-family': 'Plus Jakarta Sans, sans-serif',
          'font-size': '11.5',
          'font-weight': '600',
          'pointer-events': 'none'
        },
        label
      )
    );

    const p2 = polar(cx, cy, rMid - 10, aMid);
    gRoot.appendChild(
      el(
        'text',
        {
          x: p2.x,
          y: p2.y,
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          transform: `rotate(${rot.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)})`,
          fill: '#8C857B',
          'font-family': 'JetBrains Mono, monospace',
          'font-size': '9.5',
          'pointer-events': 'none'
        },
        'À identifier'
      )
    );
  }

  // === RING 2: PARENTS (Confirmés) ===
  const mid = fanStart + fanSpan / 2;
  drawPersonWedge({
    person: byId.get('stephane-herpson'),
    rIn: ringRadii[0],
    rOut: ringRadii[1],
    aStart: fanStart,
    aEnd: mid,
    fill: '#EAE0D5',
    stroke: '#FAF8F4',
    roleLabel: 'Père'
  });
  drawPersonWedge({
    person: byId.get('sandrine-nicod'),
    rIn: ringRadii[0],
    rOut: ringRadii[1],
    aStart: mid,
    aEnd: fanEnd,
    fill: '#ECE2EE',
    stroke: '#FAF8F4',
    roleLabel: 'Mère'
  });

  // === RING 3: 4 GRANDPARENTS (Confirmés par Tom) ===
  const gpList = [
    { id: 'gp-paternel-herpson', fill: '#DFCEBC', role: 'Grand-père paternel' },
    { id: 'gm-paternelle', fill: '#F0DDD2', role: 'Grand-mère paternelle' },
    { id: 'gp-maternel-nicod', fill: '#DED3E8', role: 'Grand-père maternel' },
    { id: 'gm-maternelle', fill: '#EAE2F0', role: 'Grand-mère maternelle' }
  ];
  const gpStep = fanSpan / 4;
  gpList.forEach((gp, idx) => {
    drawPersonWedge({
      person: byId.get(gp.id),
      rIn: ringRadii[1],
      rOut: ringRadii[2],
      aStart: fanStart + idx * gpStep,
      aEnd: fanStart + (idx + 1) * gpStep,
      fill: gp.fill,
      stroke: '#FAF8F4',
      roleLabel: gp.role
    });
  });

  // === RING 4: 8 GREAT-GRANDPARENTS (3 confirmés + 5 « À identifier ») ===
  if (showGen4) {
    const serge = byId.get('gp-paternel-herpson');
    const monique = byId.get('gm-paternelle');
    const daniel = byId.get('gp-maternel-nicod');
    const bernadette = byId.get('gm-maternelle');

    const ggpSlots = [
      {
        personId: 'roger-herpson',
        fill: '#D6C0A8',
        subOverride: '1913? · La Fère',
        label: `Père de ${serge?.firstName || 'Serge'}`,
        childId: 'gp-paternel-herpson',
        childName: `${serge?.firstName || 'Serge'} Herpson`,
        paternal: true
      },
      {
        personId: 'paulette-herpson',
        fill: '#E2D2C0',
        subOverride: '† juil. 2009',
        label: `Mère de ${serge?.firstName || 'Serge'}`,
        childId: 'gp-paternel-herpson',
        childName: `${serge?.firstName || 'Serge'} Herpson`,
        paternal: true
      },
      {
        personId: 'espedito-silvestri',
        fill: '#EBD3C5',
        subOverride: 'Italie · Silvestri',
        label: `Père de ${monique?.firstName || 'Monique'}`,
        childId: 'gm-paternelle',
        childName: `${monique?.firstName || 'Monique'} Silvestri`,
        paternal: true
      },
      {
        personId: null,
        label: `Mère de ${monique?.firstName || 'Monique'}`,
        childId: 'gm-paternelle',
        childName: `${monique?.firstName || 'Monique'} Silvestri`,
        paternal: true,
        silvestri: true
      },
      {
        personId: null,
        label: `Père de ${daniel?.firstName || 'Daniel'}`,
        childId: 'gp-maternel-nicod',
        childName: `${daniel?.firstName || 'Daniel'} Nicod`,
        paternal: false
      },
      {
        personId: null,
        label: `Mère de ${daniel?.firstName || 'Daniel'}`,
        childId: 'gp-maternel-nicod',
        childName: `${daniel?.firstName || 'Daniel'} Nicod`,
        paternal: false
      },
      {
        personId: null,
        label: `Père de ${bernadette?.firstName || 'Bernadette'}`,
        childId: 'gm-maternelle',
        childName: `${bernadette?.firstName || 'Bernadette'} Nicod`,
        paternal: false
      },
      {
        personId: null,
        label: `Mère de ${bernadette?.firstName || 'Bernadette'}`,
        childId: 'gm-maternelle',
        childName: `${bernadette?.firstName || 'Bernadette'} Nicod`,
        paternal: false
      }
    ];

    const ggpStep = fanSpan / 8;
    ggpSlots.forEach((slot, idx) => {
      const aStart = fanStart + idx * ggpStep + 0.5;
      const aEnd = fanStart + (idx + 1) * ggpStep - 0.5;
      const person = slot.personId ? byId.get(slot.personId) : null;

      if (person) {
        drawPersonWedge({
          person,
          rIn: ringRadii[2] + 3,
          rOut: ringRadii[3],
          aStart,
          aEnd,
          fill: slot.fill,
          stroke: '#FAF8F4',
          roleLabel: 'Arrière-grand-parent',
          subOverride: slot.subOverride
        });
      } else {
        drawUnknownWedge({
          ...slot,
          rIn: ringRadii[2] + 6,
          rOut: ringRadii[3],
          aStart: aStart + 0.2,
          aEnd: aEnd - 0.2,
          fill: slot.silvestri ? '#FAF1EC' : slot.paternal ? '#F7F3EC' : '#F6F3F8',
          stroke: slot.silvestri
            ? 'rgba(178, 103, 62, 0.42)'
            : slot.paternal
              ? 'rgba(139, 107, 79, 0.42)'
              : 'rgba(124, 108, 138, 0.42)'
        });
      }
    });
  }

  // Subtle side headers (Côté paternel vs Côté maternel)
  const outerLabelR = ringRadii[ringRadii.length - 1] + 24;
  const leftPos = polar(cx, cy, outerLabelR, -135);
  const rightPos = polar(cx, cy, outerLabelR, -45);

  gRoot.appendChild(
    el(
      'text',
      {
        x: leftPos.x,
        y: leftPos.y,
        'text-anchor': 'middle',
        transform: `rotate(-45 ${leftPos.x.toFixed(1)} ${leftPos.y.toFixed(1)})`,
        fill: '#8B6B4F',
        'font-family': 'JetBrains Mono, monospace',
        'font-size': '11.5',
        'font-weight': '600',
        'letter-spacing': '0.06em'
      },
      'CÔTÉ PATERNEL · HERPSON · SILVESTRI'
    )
  );

  gRoot.appendChild(
    el(
      'text',
      {
        x: rightPos.x,
        y: rightPos.y,
        'text-anchor': 'middle',
        transform: `rotate(45 ${rightPos.x.toFixed(1)} ${rightPos.y.toFixed(1)})`,
        fill: '#7C6C8A',
        'font-family': 'JetBrains Mono, monospace',
        'font-size': '11.5',
        'font-weight': '600',
        'letter-spacing': '0.06em'
      },
      'CÔTÉ MATERNEL · NICOD'
    )
  );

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
      r: 78,
      fill: '#FFFFFF',
      stroke: 'rgba(28, 25, 23, 0.16)',
      'stroke-width': '1.6'
    })
  );

  centerGroup.appendChild(
    el('circle', {
      cx,
      cy: cy - 16,
      r: 23,
      fill: '#F5EFE6',
      stroke: 'rgba(139, 107, 79, 0.38)',
      'stroke-width': '1.3'
    })
  );

  centerGroup.appendChild(
    el(
      'text',
      {
        x: cx,
        y: cy - 15,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#6E5239',
        'font-family': 'Newsreader, Georgia, serif',
        'font-size': '16.5',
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
        y: cy + 21,
        'text-anchor': 'middle',
        fill: '#1C1917',
        'font-family': 'Newsreader, Georgia, serif',
        'font-size': '16',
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
        y: cy + 38,
        'text-anchor': 'middle',
        fill: '#8C857B',
        'font-family': 'JetBrains Mono, monospace',
        'font-size': '10'
      },
      'Grenoble · Isère'
    )
  );

  gRoot.appendChild(centerGroup);
}
