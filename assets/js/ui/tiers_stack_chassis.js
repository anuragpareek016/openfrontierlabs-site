/**
 * OpenFrontier Labs — Engagement Tiers & Core Stack Chassis (Option 1)
 * 1:1 implementation of Calibrated Pricing Chassis & Spec Matrix:
 *   Part A (#engagements):
 *     - Horizontal step connector rail (01 ──●── 02 ──●── 03) aligned above the 3 tier cards
 *     - 4-corner crisp hairline L-crop registration brackets inside each tier card
 *     - Top monospace strips (TIER_01 · DISCOVERY, TIER_02 · POPULAR ●, TIER_03 · FULL BUILD)
 *     - Highlighted Tier 02 primary CTA button with subtle terracotta outer ring
 *   Part B (#skills):
 *     - 4-corner crisp hairline L-crop registration brackets on .ofl-spec-matrix
 *     - Slim top monospace header bar (STACK MATRIX // 04 LAYERS | PRODUCTION VERIFIED)
 *     - Hairline '+' registration marks at left & right ends of every row divider
 */
(function () {
    'use strict';

    const TIER_META = [
        { code: 'TIER_01', label: 'DISCOVERY', popular: false },
        { code: 'TIER_02', label: 'POPULAR', popular: true },
        { code: 'TIER_03', label: 'FULL BUILD', popular: false }
    ];

    function buildCornerCrops(layerClass, cropClass) {
        const layer = document.createElement('div');
        layer.className = layerClass;
        layer.setAttribute('aria-hidden', 'true');
        ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
            const c = document.createElement('span');
            c.className = `${cropClass} ${cropClass}--${pos}`;
            layer.appendChild(c);
        });
        return layer;
    }

    function enhanceEngagements() {
        const section = document.getElementById('engagements');
        if (!section) return;

        const grid = section.querySelector('.about-grid');
        if (!grid) return;

        section.classList.add('ofl-tiers-chassis-ready');

        // 1. Horizontal step connector rail (01 ──●── 02 ──●── 03) directly above .about-grid
        if (!section.querySelector('.ofl-tier-step-rail')) {
            const rail = document.createElement('div');
            rail.className = 'ofl-tier-step-rail';
            rail.setAttribute('aria-hidden', 'true');
            rail.innerHTML = [
                '<div class="ofl-tier-step ofl-tier-step--1">',
                '  <span class="ofl-tier-step-node">',
                '    <span class="ofl-tier-step-num">01</span>',
                '    <span class="ofl-tier-step-dot"></span>',
                '  </span>',
                '</div>',
                '<div class="ofl-tier-step ofl-tier-step--2">',
                '  <span class="ofl-tier-step-node">',
                '    <span class="ofl-tier-step-num">02</span>',
                '    <span class="ofl-tier-step-dot"></span>',
                '  </span>',
                '</div>',
                '<div class="ofl-tier-step ofl-tier-step--3">',
                '  <span class="ofl-tier-step-node">',
                '    <span class="ofl-tier-step-num">03</span>',
                '  </span>',
                '</div>'
            ].join('');
            grid.parentNode.insertBefore(rail, grid);
        }

        // 2. Enhance each tier card with 4-corner L-crops & top monospace strip
        const cards = Array.from(grid.querySelectorAll('.about-card'));
        cards.forEach((card, idx) => {
            card.classList.add('ofl-tier-chassis-card');
            if (idx === 1) {
                card.classList.add('ofl-tier-chassis-card--popular');
            }

            if (!card.querySelector('.ofl-tier-crops')) {
                card.appendChild(buildCornerCrops('ofl-tier-crops', 'ofl-tier-crop'));
            }

            const meta = TIER_META[idx];
            if (meta && !card.querySelector('.ofl-tier-strip')) {
                const strip = document.createElement('div');
                strip.className = 'ofl-tier-strip';
                strip.setAttribute('aria-hidden', 'true');
                strip.innerHTML =
                    `<span class="ofl-tier-strip-code">${meta.code}</span>` +
                    `<span class="ofl-tier-strip-sep">&middot;</span>` +
                    `<span class="ofl-tier-strip-lbl">${meta.label}</span>` +
                    (meta.popular ? '<span class="ofl-tier-strip-dot"></span>' : '');

                const innerBody = card.firstElementChild;
                if (innerBody && innerBody.tagName === 'DIV' && !innerBody.classList.contains('ofl-tier-crops')) {
                    innerBody.insertBefore(strip, innerBody.firstChild);
                } else {
                    card.insertBefore(strip, card.firstChild);
                }
            }
        });
    }

    function enhanceCoreStack() {
        const section = document.getElementById('skills');
        if (!section) return;

        const matrix = section.querySelector('.ofl-spec-matrix');
        if (!matrix) return false;

        section.classList.add('ofl-stack-chassis-ready');
        matrix.classList.add('ofl-stack-chassis-panel');

        // 1. 4-corner L-crop registration brackets on .ofl-spec-matrix
        if (!matrix.querySelector('.ofl-stack-crops')) {
            matrix.appendChild(buildCornerCrops('ofl-stack-crops', 'ofl-stack-crop'));
        }

        // 2. Slim top monospace header bar above Row 1
        if (!matrix.querySelector('.ofl-stack-header-bar')) {
            const rows = matrix.querySelectorAll('.ofl-spec-row');
            const layerCount = String(rows.length || 4).padStart(2, '0');
            const bar = document.createElement('div');
            bar.className = 'ofl-stack-header-bar';
            bar.setAttribute('aria-hidden', 'true');
            bar.innerHTML =
                `<span class="ofl-stack-header-left">STACK MATRIX // ${layerCount} LAYERS</span>` +
                `<span class="ofl-stack-header-right">PRODUCTION VERIFIED</span>`;
            matrix.insertBefore(bar, matrix.firstChild);
        }

        // 3. Hairline '+' registration marks at both ends of every row divider
        const specRows = Array.from(matrix.querySelectorAll('.ofl-spec-row'));
        specRows.forEach((row, idx) => {
            if (idx === specRows.length - 1) return;
            if (!row.querySelector('.ofl-stack-cross--bl')) {
                const bl = document.createElement('span');
                bl.className = 'ofl-stack-cross ofl-stack-cross--bl';
                bl.setAttribute('aria-hidden', 'true');
                row.appendChild(bl);
            }
            if (!row.querySelector('.ofl-stack-cross--br')) {
                const br = document.createElement('span');
                br.className = 'ofl-stack-cross ofl-stack-cross--br';
                br.setAttribute('aria-hidden', 'true');
                row.appendChild(br);
            }
        });

        return true;
    }

    function init() {
        enhanceEngagements();
        if (!enhanceCoreStack()) {
            const skillsContainer = document.getElementById('skills-container');
            if (skillsContainer && typeof MutationObserver !== 'undefined') {
                const obs = new MutationObserver(() => {
                    if (enhanceCoreStack()) {
                        obs.disconnect();
                    }
                });
                obs.observe(skillsContainer, { childList: true, attributes: true, attributeFilter: ['class'] });
            } else {
                setTimeout(enhanceCoreStack, 200);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
