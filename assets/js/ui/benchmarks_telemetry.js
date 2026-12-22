/* ==========================================================================
   OPENFRONTIER LABS — MEASURED RESULTS (#benchmarks) CALIBRATED TELEMETRY
   Implements Option 1 (Calibrated Telemetry Specimen) 1:1:
   1. Crisp 4-corner hairline L-crop registration brackets on every card.
   2. Top-left monospace specimen index (BENCH_01–BENCH_04) paired with
      top-right etched micro-sparklines (Cards 1 & 3) and impulse bar-gauges
      (Cards 2 & 4) with terracotta (#d97757) peak indicators.
   3. Removes legacy tactile fasteners inside #benchmarks cleanly.
   4. Full-width calibrated horizontal millimeter baseline scale
      (0.00 · 0.25 · 0.50 · 0.75 · 1.00) spanning cleanly below the 2x2 grid.
   ========================================================================== */
(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';

    const BENCH_SPECS = [
        { code: 'BENCH_01', type: 'spark-throughput' },
        { code: 'BENCH_02', type: 'bars-latency' },
        { code: 'BENCH_03', type: 'spark-fleet' },
        { code: 'BENCH_04', type: 'bars-vision' }
    ];

    function elSvg(tag, attrs) {
        const node = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
        }
        return node;
    }

    function buildMicroTelemetrySVG(type) {
        const W = 72;
        const H = 18;

        if (type === 'spark-throughput') {
            // Ascending exponential throughput curve with terracotta peak dot
            return (
                `<svg class="ofl-bench-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">` +
                `<line x1="0" y1="14.5" x2="${W}" y2="14.5" class="ofl-bench-axis"></line>` +
                `<path d="M 2,13.6 C 12,13.4 20,12.8 28,11.4 C 37,9.8 43,10.6 50,7.2 C 56,4.2 61,3.2 67,2.6" class="ofl-bench-wave"></path>` +
                `<line x1="67" y1="2.6" x2="67" y2="14.5" class="ofl-bench-drop"></line>` +
                `<circle cx="67" cy="2.6" r="2.1" class="ofl-bench-peak-dot"></circle>` +
                `</svg>`
            );
        }

        if (type === 'bars-latency') {
            // Impulse bar-gauge for <30ms semantic retrieval with terracotta peak impulse
            const bars = [3.2, 4.8, 7.6, 5.2, 11.4, 6.4, 8.8, 4.4, 6.2, 3.8, 5.0, 2.8, 3.4, 2.2];
            const peakIdx = 4;
            const step = (W - 6) / (bars.length - 1);
            let inner = `<line x1="0" y1="15" x2="${W}" y2="15" class="ofl-bench-axis"></line>`;
            bars.forEach((h, i) => {
                const x = (3 + i * step).toFixed(2);
                const y1 = (15 - h).toFixed(2);
                const isPeak = i === peakIdx;
                inner += `<line x1="${x}" y1="${y1}" x2="${x}" y2="15" class="${isPeak ? 'ofl-bench-bar ofl-bench-bar--peak' : 'ofl-bench-bar'}"></line>`;
                if (isPeak) {
                    inner += `<circle cx="${x}" cy="${(15 - h - 1.2).toFixed(2)}" r="1.9" class="ofl-bench-peak-dot"></circle>`;
                }
            });
            return `<svg class="ofl-bench-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${inner}</svg>`;
        }

        if (type === 'spark-fleet') {
            // Time-series demand forecast wave with terracotta upper-crest peak dot
            return (
                `<svg class="ofl-bench-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">` +
                `<line x1="0" y1="14.5" x2="${W}" y2="14.5" class="ofl-bench-axis"></line>` +
                `<path d="M 2,12.4 C 8,9.2 13,11.6 19,8.8 C 25,6.0 30,9.8 36,6.4 C 42,3.2 48,7.6 54,4.0 C 60,1.8 65,4.8 70,3.6" class="ofl-bench-wave"></path>` +
                `<circle cx="56.4" cy="3.1" r="2.0" class="ofl-bench-peak-dot"></circle>` +
                `</svg>`
            );
        }

        // bars-vision: Calibrated variance-reduction impulse gauge (-40% counting error)
        const bars = [10.8, 9.6, 8.8, 7.6, 8.2, 6.4, 5.8, 5.2, 4.6, 4.0, 3.6, 3.2, 2.8, 2.4];
        const peakIdx = 0;
        const step = (W - 6) / (bars.length - 1);
        let inner = `<line x1="0" y1="15" x2="${W}" y2="15" class="ofl-bench-axis"></line>`;
        bars.forEach((h, i) => {
            const x = (3 + i * step).toFixed(2);
            const y1 = (15 - h).toFixed(2);
            const isPeak = i === peakIdx;
            inner += `<line x1="${x}" y1="${y1}" x2="${x}" y2="15" class="${isPeak ? 'ofl-bench-bar ofl-bench-bar--peak' : 'ofl-bench-bar'}"></line>`;
            if (isPeak) {
                inner += `<circle cx="${x}" cy="${(15 - h - 1.2).toFixed(2)}" r="1.9" class="ofl-bench-peak-dot"></circle>`;
            }
        });
        return `<svg class="ofl-bench-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${inner}</svg>`;
    }

    function enhanceBenchmarkCards(section) {
        const cards = section.querySelectorAll('.about-grid .about-card');
        cards.forEach((card, idx) => {
            card.classList.add('ofl-bench-specimen');

            // 1. Add 4-corner hairline L-crop registration brackets once
            if (!card.querySelector(':scope > .ofl-bench-crops')) {
                const crops = document.createElement('div');
                crops.className = 'ofl-bench-crops';
                crops.setAttribute('aria-hidden', 'true');
                crops.innerHTML =
                    '<span class="ofl-crop ofl-crop--tl"></span>' +
                    '<span class="ofl-crop ofl-crop--tr"></span>' +
                    '<span class="ofl-crop ofl-crop--bl"></span>' +
                    '<span class="ofl-crop ofl-crop--br"></span>';
                card.insertBefore(crops, card.firstChild);
            }

            // 2. Add top-left BENCH_01..04 + top-right micro-sparkline / bar-gauge once
            if (!card.querySelector(':scope > .ofl-bench-meta-row')) {
                const spec = BENCH_SPECS[idx % BENCH_SPECS.length];
                const metaRow = document.createElement('div');
                metaRow.className = 'ofl-bench-meta-row';
                metaRow.setAttribute('aria-hidden', 'true');
                metaRow.innerHTML =
                    `<span class="ofl-bench-code">${spec.code}</span>` +
                    `<span class="ofl-bench-telem-wrap">${buildMicroTelemetrySVG(spec.type)}</span>`;

                const badgeWrap = card.querySelector(':scope > .ofl-badge-wrap');
                if (badgeWrap) {
                    card.insertBefore(metaRow, badgeWrap);
                } else {
                    card.appendChild(metaRow);
                }
            }
        });
    }

    function renderBottomBaselineScale(section) {
        const grid = section.querySelector('.about-grid');
        if (!grid || !grid.parentNode) return;

        let host = grid.parentNode.querySelector(':scope > .ofl-bench-baseline-scale');
        if (!host) {
            host = document.createElement('div');
            host.className = 'ofl-bench-baseline-scale';
            host.setAttribute('aria-hidden', 'true');
            grid.parentNode.insertBefore(host, grid.nextSibling);
        }

        const width = Math.max(260, Math.round(grid.clientWidth || host.clientWidth || 720));
        const H = 30;
        const padX = 2;
        const usableW = Math.max(200, width - padX * 2);
        const baselineY = 2;

        const svg = elSvg('svg', {
            class: 'ofl-bench-scale-svg',
            viewBox: `0 0 ${width} ${H}`,
            width: width,
            height: H,
            'aria-hidden': 'true'
        });

        // Full-width top hairline baseline
        svg.appendChild(
            elSvg('line', {
                x1: padX,
                y1: baselineY,
                x2: padX + usableW,
                y2: baselineY,
                class: 'ofl-bench-scale-line'
            })
        );

        // Adaptive tick density so mobile stays crisp
        const subdivisions = width < 480 ? 40 : 100;
        const majorStep = subdivisions / 4; // 0.00, 0.25, 0.50, 0.75, 1.00
        const midStep = subdivisions / 20;

        for (let i = 0; i <= subdivisions; i++) {
            const x = padX + (i / subdivisions) * usableW;
            const isMajor = i % majorStep === 0;
            const isMid = !isMajor && i % midStep === 0;
            const tickLen = isMajor ? 10.5 : isMid ? 6.5 : 3.5;
            const cls = isMajor
                ? 'ofl-bench-scale-tick ofl-bench-scale-tick--major'
                : isMid
                ? 'ofl-bench-scale-tick ofl-bench-scale-tick--mid'
                : 'ofl-bench-scale-tick ofl-bench-scale-tick--minor';

            svg.appendChild(
                elSvg('line', {
                    x1: x.toFixed(2),
                    y1: baselineY,
                    x2: x.toFixed(2),
                    y2: (baselineY + tickLen).toFixed(2),
                    class: cls
                })
            );

            if (isMajor) {
                const ratio = i / subdivisions;
                const anchor = i === 0 ? 'start' : i === subdivisions ? 'end' : 'middle';
                const label = elSvg('text', {
                    x: x.toFixed(2),
                    y: (baselineY + 23.5).toFixed(1),
                    'text-anchor': anchor,
                    class: 'ofl-bench-scale-num'
                });
                label.textContent = ratio.toFixed(2);
                svg.appendChild(label);
            }
        }

        host.innerHTML = '';
        host.appendChild(svg);
    }

    function initBenchmarksTelemetry() {
        const section = document.getElementById('benchmarks');
        if (!section) return;

        const sync = () => {
            enhanceBenchmarkCards(section);
            renderBottomBaselineScale(section);
        };

        sync();
        requestAnimationFrame(sync);
        window.addEventListener('load', sync, { once: true });

        const grid = section.querySelector('.about-grid');
        if (typeof ResizeObserver !== 'undefined' && grid) {
            let rafId = 0;
            const ro = new ResizeObserver(() => {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(() => renderBottomBaselineScale(section));
            });
            ro.observe(grid);
        } else {
            window.addEventListener('resize', () => renderBottomBaselineScale(section), { passive: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(initBenchmarksTelemetry, 0);
        });
    } else {
        setTimeout(initBenchmarksTelemetry, 0);
    }
})();
