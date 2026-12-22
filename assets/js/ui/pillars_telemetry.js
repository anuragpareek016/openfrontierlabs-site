/* ==========================================================================
   OPENFRONTIER LABS — CORE PILLARS PRECISION HARDWARE & MICRO-TELEMETRY
   Implements the exact 4-element hardware instrumentation layer on #pillars:
   1. Left 0–200 millimeter caliper scale aligned to #pillars .timeline rail
      with terracotta channel index markers aligned to each timeline node dot.
   2. 4-corner slotted antique-brass micro-screws on every Core Pillar card.
   3. Right-aligned etched micro-waveform + monospace telemetry caption
      directly beneath each card's metric badge.
   4. Far-right margin vertical specification ruler (01–11 + rotated spec labels).
   ========================================================================== */
(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';

    const CARD_TELEMETRY = [
        {
            id: 'CH01',
            label: '44.1 kHz · SIG_01',
            type: 'damped-sine'
        },
        {
            id: 'CH02',
            label: '240MS · TELEM_02',
            type: 'impulse-bars'
        },
        {
            id: 'CH03',
            label: '98.2% · SIG_03',
            type: 'forecast-curve'
        },
        {
            id: 'CH04',
            label: '0.012S · TELEM_04',
            type: 'scope-sine'
        }
    ];

    const SCREW_CORNERS = [
        { cls: 'tl', rot: -34 },
        { cls: 'tr', rot: 42 },
        { cls: 'bl', rot: 28 },
        { cls: 'br', rot: -48 }
    ];

    function elSvg(tag, attrs) {
        const node = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
        }
        return node;
    }

    function buildScrewHTML(idx, corner) {
        const gid = `ofl-brass-grad-${idx}-${corner.cls}`;
        return (
            `<span class="ofl-brass-screw ofl-brass-screw--${corner.cls}" aria-hidden="true">` +
            `<svg viewBox="0 0 12 12" width="10" height="10" focusable="false" aria-hidden="true">` +
            `<defs>` +
            `<radialGradient id="${gid}" cx="34%" cy="30%" r="70%">` +
            `<stop offset="0%" stop-color="#f7e8bf"></stop>` +
            `<stop offset="48%" stop-color="#c8a258"></stop>` +
            `<stop offset="86%" stop-color="#8c6829"></stop>` +
            `<stop offset="100%" stop-color="#5d4216"></stop>` +
            `</radialGradient>` +
            `</defs>` +
            `<circle cx="6" cy="6" r="5.1" class="ofl-screw-well"></circle>` +
            `<circle cx="6" cy="6" r="4.5" fill="url(#${gid})" class="ofl-screw-head"></circle>` +
            `<g transform="rotate(${corner.rot} 6 6)">` +
            `<line x1="2.2" y1="5.85" x2="9.8" y2="5.85" class="ofl-screw-slot-dark"></line>` +
            `<line x1="2.3" y1="6.45" x2="9.7" y2="6.45" class="ofl-screw-slot-light"></line>` +
            `</g>` +
            `</svg>` +
            `</span>`
        );
    }

    function buildWaveformSVG(type) {
        const W = 118;
        const H = 18;
        const mid = 9;

        if (type === 'damped-sine') {
            const pts = [];
            const steps = 76;
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const x = (t * W).toFixed(2);
                const env = Math.sin(Math.PI * t) * Math.exp(-Math.pow((t - 0.5) * 2.1, 2));
                const y = (mid - Math.sin(t * Math.PI * 11) * (5.6 * env + 0.55)).toFixed(2);
                pts.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
            }
            return (
                `<svg class="ofl-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">` +
                `<line x1="0" y1="${mid}" x2="${W}" y2="${mid}" class="ofl-telem-axis"></line>` +
                `<path d="${pts.join(' ')}" class="ofl-telem-wave"></path>` +
                `</svg>`
            );
        }

        if (type === 'impulse-bars') {
            const heights = [
                1.5, 2.2, 4.8, 3.0, 6.2, 2.5, 7.2, 4.2, 5.6, 2.8,
                6.8, 3.6, 5.2, 7.0, 2.6, 4.8, 6.1, 3.2, 4.4, 2.0,
                3.8, 2.2, 1.4, 2.6, 1.5, 1.2, 2.0, 1.4, 1.1, 1.6,
                1.2, 1.0, 1.5, 0.9, 1.1, 1.4, 0.9
            ];
            const step = W / (heights.length + 1);
            let bars = `<line x1="0" y1="${mid}" x2="${W}" y2="${mid}" class="ofl-telem-axis"></line>`;
            heights.forEach((h, i) => {
                const x = ((i + 1) * step).toFixed(2);
                const y1 = (mid - h).toFixed(2);
                const y2 = (mid + h * 0.88).toFixed(2);
                const cls = i === 6 || i === 13 ? 'ofl-telem-bar ofl-telem-bar--peak' : 'ofl-telem-bar';
                bars += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" class="${cls}"></line>`;
            });
            return `<svg class="ofl-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${bars}</svg>`;
        }

        if (type === 'forecast-curve') {
            const d =
                'M 2,12.5 C 8,6.5 14,6.5 20,11.5 C 26,15.5 32,5.0 39,7.0 ' +
                'C 46,9.0 50,14.5 57,10.0 C 64,5.5 69,4.5 76,9.8 ' +
                'C 83,14.5 89,6.2 96,7.4 C 103,8.6 109,13.5 116,9.2';
            const dots = [
                { cx: 38.5, cy: 6.9 },
                { cx: 71.5, cy: 6.5 },
                { cx: 95.5, cy: 7.3 }
            ];
            return (
                `<svg class="ofl-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">` +
                `<line x1="0" y1="13.5" x2="${W}" y2="13.5" class="ofl-telem-axis"></line>` +
                `<path d="${d}" class="ofl-telem-wave"></path>` +
                dots.map((p) => `<circle cx="${p.cx}" cy="${p.cy}" r="1.45" class="ofl-telem-dot"></circle>`).join('') +
                `</svg>`
            );
        }

        // Default: scope-sine (Card 4)
        const pts = [];
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = (t * W).toFixed(2);
            const y = (mid - Math.sin(t * Math.PI * 7.2) * 5.8).toFixed(2);
            pts.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
        }
        return (
            `<svg class="ofl-telem-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">` +
            `<line x1="0" y1="${mid}" x2="${W}" y2="${mid}" class="ofl-telem-axis ofl-telem-axis--dashed"></line>` +
            `<path d="${pts.join(' ')}" class="ofl-telem-wave"></path>` +
            `<circle cx="24.5" cy="3.2" r="1.25" class="ofl-telem-dot"></circle>` +
            `<circle cx="90.0" cy="3.2" r="1.25" class="ofl-telem-dot"></circle>` +
            `</svg>`
        );
    }

    function enhancePillarCards(timeline) {
        const items = timeline.querySelectorAll('.timeline-item');
        items.forEach((item, index) => {
            const card = item.querySelector('.timeline-content');
            if (!card) return;

            card.classList.add('ofl-pillar-chassis-card');

            // 1. Add 4-corner slotted antique-brass micro-screws once
            if (!card.querySelector('.ofl-brass-screw')) {
                const frag = document.createElement('div');
                frag.className = 'ofl-screw-layer';
                frag.setAttribute('aria-hidden', 'true');
                frag.innerHTML = SCREW_CORNERS.map((c) => buildScrewHTML(index, c)).join('');
                card.appendChild(frag);
            }

            // 2. Wrap .exec-year + attach etched micro-waveform directly beneath it
            const header = card.querySelector('.exec-card-header');
            const yearBadge = header ? header.querySelector('.exec-year') : null;
            if (header && yearBadge && !header.querySelector('.ofl-pillar-telem-col')) {
                const cfg = CARD_TELEMETRY[index % CARD_TELEMETRY.length];
                const col = document.createElement('div');
                col.className = 'ofl-pillar-telem-col';

                yearBadge.parentNode.insertBefore(col, yearBadge);
                col.appendChild(yearBadge);

                const waveWrap = document.createElement('div');
                waveWrap.className = 'ofl-pillar-waveform';
                waveWrap.setAttribute('aria-hidden', 'true');
                waveWrap.innerHTML =
                    buildWaveformSVG(cfg.type) +
                    `<span class="ofl-telem-caption">${cfg.label}</span>`;
                col.appendChild(waveWrap);
            }
        });
    }

    function getOffsetTopWithin(el, ancestor) {
        let y = 0;
        let curr = el;
        while (curr && curr !== ancestor) {
            y += curr.offsetTop || 0;
            curr = curr.offsetParent;
        }
        return y;
    }

    function renderLeftRuler(timeline) {
        let host = timeline.querySelector('.ofl-left-mm-ruler');
        if (!host) {
            host = document.createElement('div');
            host.className = 'ofl-left-mm-ruler';
            host.setAttribute('aria-hidden', 'true');
            timeline.insertBefore(host, timeline.firstChild);
        }

        const totalH = Math.max(400, Math.round(timeline.scrollHeight));

        // Compute transform-immune vertical centers for every .timeline-dot-connector
        // (avoids 30px shift from .scroll-reveal translateY before cards reveal)
        const dots = Array.from(timeline.querySelectorAll('.timeline-dot-connector'));
        const dotCenters = dots
            .map((dot) => getOffsetTopWithin(dot, timeline) + (dot.offsetHeight || 14) / 2)
            .filter((y) => Number.isFinite(y) && y >= 0 && y <= totalH);

        // Anchor 0 dead-center on Card 1's dot and 200 dead-center on .timeline::after bottom dot (16px tall at bottom:0 -> center at totalH - 8)
        const startY = dotCenters.length > 0 ? dotCenters[0] : 35;
        const endY = Math.max(startY + 200, totalH - 8);
        const usableH = endY - startY;

        const W = 62;
        const rulerSpineX = 43; // Dedicated hairline spine left of timeline rail (zero overlap with dots/ticks)

        const svg = elSvg('svg', {
            class: 'ofl-ruler-svg',
            viewBox: `0 0 ${W} ${totalH}`,
            width: W,
            height: totalH,
            'aria-hidden': 'true'
        });

        // Dedicated millimeter ruler hairline spine from 0 to 200
        svg.appendChild(
            elSvg('line', {
                x1: rulerSpineX.toFixed(1),
                y1: startY.toFixed(1),
                x2: rulerSpineX.toFixed(1),
                y2: endY.toFixed(1),
                class: 'ofl-mm-spine'
            })
        );

        // 0 to 200 millimeter scale ticks extending leftward from rulerSpineX
        const maxUnits = 200;
        for (let u = 0; u <= maxUnits; u++) {
            const y = startY + (u / maxUnits) * usableH;
            const isMajor = u % 10 === 0;
            const isMid = !isMajor && u % 5 === 0;
            const tickLen = isMajor ? 12.5 : isMid ? 8 : 4.2;
            const cls = isMajor
                ? 'ofl-mm-tick ofl-mm-tick--major'
                : isMid
                ? 'ofl-mm-tick ofl-mm-tick--mid'
                : 'ofl-mm-tick ofl-mm-tick--minor';

            svg.appendChild(
                elSvg('line', {
                    x1: (rulerSpineX - tickLen).toFixed(1),
                    y1: y.toFixed(1),
                    x2: rulerSpineX.toFixed(1),
                    y2: y.toFixed(1),
                    class: cls
                })
            );

            if (isMajor) {
                const label = elSvg('text', {
                    x: (rulerSpineX - 15.5).toFixed(1),
                    y: (y + 2.6).toFixed(1),
                    'text-anchor': 'end',
                    class: 'ofl-mm-num'
                });
                label.textContent = String(u);
                svg.appendChild(label);
            }
        }

        // Terracotta micro-caliper brackets & CH01-CH04 labels in dedicated right channel (x = 48..61)
        // Aligned dead-center with each .timeline-dot-connector's exact layout Y
        dotCenters.forEach((dotCenterY, idx) => {
            const textX = 50.5;
            const bracketX = 56.5;
            const halfH = 11;

            const code = elSvg('text', {
                x: textX.toFixed(1),
                y: dotCenterY.toFixed(1),
                'text-anchor': 'middle',
                'dominant-baseline': 'central',
                transform: `rotate(-90 ${textX.toFixed(1)} ${dotCenterY.toFixed(1)})`,
                class: 'ofl-mm-ch-tag'
            });
            code.textContent = CARD_TELEMETRY[idx % CARD_TELEMETRY.length].id;
            svg.appendChild(code);

            // Caliper bracket facing the timeline dot
            svg.appendChild(
                elSvg('path', {
                    d: `M ${(bracketX - 2.5).toFixed(1)} ${(dotCenterY - halfH).toFixed(1)} H ${bracketX.toFixed(1)} V ${(dotCenterY + halfH).toFixed(1)} H ${(bracketX - 2.5).toFixed(1)}`,
                    class: 'ofl-mm-caliper'
                })
            );
            // Center pointer tick aiming straight at the dot center
            svg.appendChild(
                elSvg('line', {
                    x1: bracketX.toFixed(1),
                    y1: dotCenterY.toFixed(1),
                    x2: (W - 1).toFixed(1),
                    y2: dotCenterY.toFixed(1),
                    class: 'ofl-mm-caliper'
                })
            );
        });

        host.innerHTML = '';
        host.appendChild(svg);
    }

    function renderRightSpecRuler(section) {
        let host = section.querySelector('.ofl-right-spec-ruler');
        if (!host) {
            host = document.createElement('div');
            host.className = 'ofl-right-spec-ruler';
            host.setAttribute('aria-hidden', 'true');
            section.appendChild(host);
        }

        const sectionH = Math.max(460, Math.round(section.scrollHeight - 130));
        const padTop = 18;
        const padBot = 18;
        const usableH = Math.max(240, sectionH - padTop - padBot);
        const W = 54;
        const spineX = 32;

        const svg = elSvg('svg', {
            class: 'ofl-right-ruler-svg',
            viewBox: `0 0 ${W} ${sectionH}`,
            width: W,
            height: sectionH,
            'aria-hidden': 'true'
        });

        // Vertical hairline spine
        svg.appendChild(
            elSvg('line', {
                x1: spineX,
                y1: padTop,
                x2: spineX,
                y2: padTop + usableH,
                class: 'ofl-spec-spine'
            })
        );

        // Stations 01 through 11 (10 intervals = 100 fine ticks)
        const totalStations = 11;
        const totalSubTicks = (totalStations - 1) * 10;
        for (let i = 0; i <= totalSubTicks; i++) {
            const y = padTop + (i / totalSubTicks) * usableH;
            const isMajor = i % 10 === 0;
            const isMid = !isMajor && i % 5 === 0;
            const len = isMajor ? 10 : isMid ? 6.5 : 3.5;
            const cls = isMajor
                ? 'ofl-mm-tick ofl-mm-tick--major'
                : isMid
                ? 'ofl-mm-tick ofl-mm-tick--mid'
                : 'ofl-mm-tick ofl-mm-tick--minor';

            svg.appendChild(
                elSvg('line', {
                    x1: (spineX - len).toFixed(1),
                    y1: y.toFixed(1),
                    x2: spineX.toFixed(1),
                    y2: y.toFixed(1),
                    class: cls
                })
            );

            if (isMajor) {
                const stationNum = String(i / 10 + 1).padStart(2, '0');
                const numEl = elSvg('text', {
                    x: (spineX - 14).toFixed(1),
                    y: (y + 2.8).toFixed(1),
                    'text-anchor': 'end',
                    class: 'ofl-mm-num'
                });
                numEl.textContent = stationNum;
                svg.appendChild(numEl);
            }
        }

        // Rotated vertical spec labels on the right of the spine (matching reference 1:1)
        const specLabels = [
            { text: 'SPEC // 4-CH CHASSIS', ratio: 0.085 },
            { text: 'SCALE 1:1', ratio: 0.315 },
            { text: '0.1MM INTERVAL', ratio: 0.505 },
            { text: 'REF_AXIS_R', ratio: 0.725 },
            { text: 'SYS_REV_04', ratio: 0.915 }
        ];

        specLabels.forEach((item) => {
            const y = padTop + item.ratio * usableH;
            const x = spineX + 10.5;
            const txt = elSvg('text', {
                x: x.toFixed(1),
                y: y.toFixed(1),
                'text-anchor': 'middle',
                transform: `rotate(90 ${x.toFixed(1)} ${y.toFixed(1)})`,
                class: 'ofl-spec-rot-label'
            });
            txt.textContent = item.text;
            svg.appendChild(txt);
        });

        host.innerHTML = '';
        host.appendChild(svg);
    }

    function initPillarsTelemetry() {
        const section = document.getElementById('pillars');
        const timeline = document.getElementById('experience-container');
        if (!section || !timeline) return;

        section.classList.add('ofl-pillars-telemetry-ready');

        const syncAll = () => {
            enhancePillarCards(timeline);
            renderLeftRuler(timeline);
            renderRightSpecRuler(section);
        };

        // Run after script.js populates #experience-container
        syncAll();
        requestAnimationFrame(syncAll);
        window.addEventListener('load', syncAll, { once: true });

        if (typeof ResizeObserver !== 'undefined') {
            let rafId = 0;
            const ro = new ResizeObserver(() => {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = requestAnimationFrame(syncAll);
            });
            ro.observe(timeline);
            ro.observe(section);
        } else {
            window.addEventListener('resize', syncAll, { passive: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            // Yield one microtask so script.js DOMContentLoaded handler populates cards first
            setTimeout(initPillarsTelemetry, 0);
        });
    } else {
        setTimeout(initPillarsTelemetry, 0);
    }
})();
