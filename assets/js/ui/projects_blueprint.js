/* ==========================================================================
   OPENFRONTIER LABS — SHIPPED SYSTEMS (#projects) BLUEPRINT CROSSHAIR GRID
   Implements Option 4 (Blueprint Crosshair Grid) 1:1:
   1. Transform-immune architectural drafting grid SVG spanning #projects
      with hairline vertical/horizontal gutter lines and '+' crosshair marks
      locked dead-center to every real card-gutter intersection.
   2. 4-corner dark-ink hairline L-crop registration brackets inside all 7
      pastel cards, removing legacy masking tape, staples, and corner pin dots.
   3. Monospace '01 ·' through '07 ·' prefix on each card's top pill and a
      crisp hairline bottom divider aligning stack tags left & 'System Card ↗'
      right.
   ========================================================================== */
(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';

    function elSvg(tag, attrs) {
        const node = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
        }
        return node;
    }

    function getOffsetWithin(el, ancestor) {
        let x = 0;
        let y = 0;
        let curr = el;
        while (curr && curr !== ancestor) {
            x += curr.offsetLeft || 0;
            y += curr.offsetTop || 0;
            curr = curr.offsetParent;
        }
        return { x, y };
    }

    function enhanceProjectCards(grid) {
        const cards = Array.from(grid.querySelectorAll(':scope > .about-card'));
        cards.forEach((card, idx) => {
            card.classList.add('ofl-proj-blueprint-card');

            // 1. Add 4-corner crisp dark-ink hairline L-crop brackets once
            if (!card.querySelector(':scope > .ofl-proj-crops')) {
                const crops = document.createElement('div');
                crops.className = 'ofl-proj-crops';
                crops.setAttribute('aria-hidden', 'true');
                crops.innerHTML =
                    '<span class="ofl-proj-crop ofl-proj-crop--tl"></span>' +
                    '<span class="ofl-proj-crop ofl-proj-crop--tr"></span>' +
                    '<span class="ofl-proj-crop ofl-proj-crop--bl"></span>' +
                    '<span class="ofl-proj-crop ofl-proj-crop--br"></span>';
                card.insertBefore(crops, card.firstChild);
            }

            // 2. Prefix top category pill with '01 ·' .. '07 ·' once
            const pill = card.querySelector('.ofl-proj-kind-pill');
            if (pill && !pill.dataset.oflNumbered) {
                const num = String(idx + 1).padStart(2, '0');
                const rawText = (pill.textContent || '').trim();
                pill.dataset.oflNumbered = '1';
                pill.innerHTML = `<span class="ofl-proj-pill-idx">${num}</span> <span class="ofl-proj-pill-dot" aria-hidden="true">·</span> ${rawText}`;
            }
        });
    }

    function renderBlueprintGrid(section, grid) {
        let host = section.querySelector(':scope > .ofl-proj-blueprint-bg');
        if (!host) {
            host = document.createElement('div');
            host.className = 'ofl-proj-blueprint-bg';
            host.setAttribute('aria-hidden', 'true');
            section.insertBefore(host, section.firstChild);
        }

        const totalW = Math.max(320, Math.round(section.clientWidth));
        const totalH = Math.max(400, Math.round(section.scrollHeight));
        const cards = Array.from(grid.querySelectorAll(':scope > .about-card'));
        if (!cards.length) return;

        // Measure transform-immune card boxes relative to #projects
        const boxes = cards.map((card) => {
            const pos = getOffsetWithin(card, section);
            return {
                left: pos.x,
                top: pos.y,
                right: pos.x + card.offsetWidth,
                bottom: pos.y + card.offsetHeight
            };
        });

        const gridPos = getOffsetWithin(grid, section);
        const gridLeft = gridPos.x;
        const gridRight = gridPos.x + grid.offsetWidth;

        // Detect distinct visual rows (cluster by top coordinate within 16px)
        const rows = [];
        boxes.forEach((b) => {
            let row = rows.find((r) => Math.abs(r.top - b.top) < 16);
            if (!row) {
                row = { top: b.top, bottom: b.bottom, items: [b] };
                rows.push(row);
            } else {
                row.top = Math.min(row.top, b.top);
                row.bottom = Math.max(row.bottom, b.bottom);
                row.items.push(b);
            }
        });
        rows.sort((a, b) => a.top - b.top);

        // Compute exact horizontal gutter Y coordinates
        const ys = [];
        const padEdge = 11;
        ys.push(Math.max(18, rows[0].top - padEdge));
        for (let i = 0; i < rows.length - 1; i++) {
            ys.push((rows[i].bottom + rows[i + 1].top) / 2);
        }
        ys.push(Math.min(totalH - 18, rows[rows.length - 1].bottom + padEdge));

        // Compute exact vertical gutter X coordinates
        const xs = [];
        // Left outer margin line (aligned cleanly inside left padding of #projects)
        if (gridLeft > 90) {
            xs.push(Math.max(26, Math.round(gridLeft * 0.14)));
        }
        xs.push(Math.max(14, gridLeft - padEdge));

        // Center gutter between col 1 & col 2 when 2-column grid is active
        const twoColRow = rows.find((r) => r.items.length >= 2);
        if (twoColRow) {
            const sorted = twoColRow.items.slice().sort((a, b) => a.left - b.left);
            xs.push((sorted[0].right + sorted[1].left) / 2);
        }

        xs.push(Math.min(totalW - 14, gridRight + padEdge));

        const svg = elSvg('svg', {
            class: 'ofl-proj-blueprint-svg',
            viewBox: `0 0 ${totalW} ${totalH}`,
            width: totalW,
            height: totalH,
            'aria-hidden': 'true'
        });

        // Subtle architectural sub-grid lines halfway between major X/Y lines
        for (let i = 0; i < xs.length - 1; i++) {
            const midX = (xs[i] + xs[i + 1]) / 2;
            svg.appendChild(
                elSvg('line', {
                    x1: midX.toFixed(1),
                    y1: 0,
                    x2: midX.toFixed(1),
                    y2: totalH,
                    class: 'ofl-bp-subline'
                })
            );
        }
        for (let i = 0; i < ys.length - 1; i++) {
            const midY = (ys[i] + ys[i + 1]) / 2;
            svg.appendChild(
                elSvg('line', {
                    x1: 0,
                    y1: midY.toFixed(1),
                    x2: totalW,
                    y2: midY.toFixed(1),
                    class: 'ofl-bp-subline'
                })
            );
        }

        // Major vertical & horizontal drafting lines passing through every card gutter
        xs.forEach((x) => {
            svg.appendChild(
                elSvg('line', {
                    x1: x.toFixed(1),
                    y1: 0,
                    x2: x.toFixed(1),
                    y2: totalH,
                    class: 'ofl-bp-line'
                })
            );
        });
        ys.forEach((y) => {
            svg.appendChild(
                elSvg('line', {
                    x1: 0,
                    y1: y.toFixed(1),
                    x2: totalW,
                    y2: y.toFixed(1),
                    class: 'ofl-bp-line'
                })
            );
        });

        // Crisp '+' crosshair marks at every (x, y) gutter intersection
        const arm = 5.5;
        xs.forEach((x) => {
            ys.forEach((y) => {
                svg.appendChild(
                    elSvg('line', {
                        x1: (x - arm).toFixed(1),
                        y1: y.toFixed(1),
                        x2: (x + arm).toFixed(1),
                        y2: y.toFixed(1),
                        class: 'ofl-bp-cross'
                    })
                );
                svg.appendChild(
                    elSvg('line', {
                        x1: x.toFixed(1),
                        y1: (y - arm).toFixed(1),
                        x2: x.toFixed(1),
                        y2: (y + arm).toFixed(1),
                        class: 'ofl-bp-cross'
                    })
                );
            });
        });

        host.innerHTML = '';
        host.appendChild(svg);
    }

    function initProjectsBlueprint() {
        const section = document.getElementById('projects');
        const grid = document.getElementById('projects-container');
        if (!section || !grid) return;

        section.classList.add('ofl-projects-blueprint-ready');

        const sync = () => {
            enhanceProjectCards(grid);
            renderBlueprintGrid(section, grid);
        };

        sync();
        requestAnimationFrame(sync);
        window.addEventListener('load', sync, { once: true });

        if (typeof ResizeObserver !== 'undefined') {
            let rafId = 0;
            const ro = new ResizeObserver(() => {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(sync);
            });
            ro.observe(section);
            ro.observe(grid);
        } else {
            window.addEventListener('resize', sync, { passive: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(initProjectsBlueprint, 0);
        });
    } else {
        setTimeout(initProjectsBlueprint, 0);
    }
})();
