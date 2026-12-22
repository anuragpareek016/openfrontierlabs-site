/* ==========================================================================
   OPENFRONTIER LABS · SITE-WIDE ATELIER ORNAMENT ENGINE
   Unifies all 7 bespoke visual families (Swiss Horology Drafting, Editorial
   Color-Block Plates, Hardware Micro-Telemetry, Architectural Isometric
   Blueprints, Print Monograph Marginia, Cartographic Observatory Contours,
   and Archival Dossier Tabs) across every page & section without repetition.
   100% vector SVG + CSS, auto-adapting to Light (#f7f4ec) & Dark (#151412).
   ========================================================================== */

(function () {
    'use strict';

    /* ----------------------------------------------------------------------
       1. HIGH-CRAFT SVG MOTIF LIBRARY (22 DISTINCT PRECISION PLATES)
       ---------------------------------------------------------------------- */
    function buildVernierCaliperSVG() {
        let ticks = '';
        for (let i = 0; i <= 44; i++) {
            const y = 30 + i * 10;
            const isMajor = i % 5 === 0;
            const x2 = isMajor ? 52 : 44;
            ticks += `<line x1="36" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ofl-orn-ink)" stroke-width="${isMajor ? 0.9 : 0.5}" opacity="${isMajor ? 0.72 : 0.45}"/>`;
            if (isMajor && i > 0 && i < 44) {
                ticks += `<text x="56" y="${y + 3}" class="ofl-orn-mono" font-size="7.5">${i * 5}</text>`;
            }
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 110 500" fill="none" aria-hidden="true">
            <path d="M 10 34 L 74 34 L 74 44 L 46 58 L 36 58 L 36 476 L 16 476 L 16 58 L 10 52 Z" stroke="var(--ofl-orn-brass)" stroke-width="1" fill="var(--ofl-orn-fill-soft)"/>
            <path d="M 36 96 L 96 96 L 96 108 L 70 124 L 36 124 Z" stroke="var(--ofl-orn-ink)" stroke-width="0.95" fill="var(--ofl-orn-fill-card)"/>
            <path d="M 16 124 L 78 124 L 64 136 L 16 136 Z" stroke="var(--ofl-orn-brass)" stroke-width="0.8"/>
            <rect x="28" y="96" width="8" height="72" stroke="var(--ofl-orn-ink)" stroke-width="0.85" fill="var(--ofl-orn-fill-soft)"/>
            <line x1="22" y1="30" x2="22" y2="474" stroke="var(--ofl-orn-brass)" stroke-width="0.6" stroke-dasharray="2 4"/>
            <circle cx="88" cy="102" r="2.2" fill="var(--ofl-orn-terra)"/>
            <line x1="48" y1="142" x2="72" y2="142" stroke="var(--ofl-orn-terra)" stroke-width="0.9"/>
            <path d="M 60 142 L 60 162" stroke="var(--ofl-orn-terra)" stroke-width="0.85"/>
            <polygon points="60,141 57,147 63,147" fill="var(--ofl-orn-terra)"/>
            ${ticks}
            <text x="16" y="492" class="ofl-orn-mono" font-size="7" letter-spacing="1.4">0.02MM // CAL</text>
        </svg>`;
    }

    function buildChronometerGearSVG() {
        let teeth1 = '';
        const cx = 148, cy = 148;
        for (let i = 0; i < 36; i++) {
            const a = (i * 10 * Math.PI) / 180;
            const r1 = 84, r2 = 91;
            teeth1 += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="var(--ofl-orn-ink)" stroke-width="1.3"/>`;
        }
        let ticks = '';
        for (let i = 0; i < 60; i++) {
            const a = (i * 6 * Math.PI) / 180;
            const r1 = i % 5 === 0 ? 108 : 112;
            const r2 = 118;
            ticks += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}" stroke="var(--ofl-orn-brass)" stroke-width="${i % 5 === 0 ? 0.9 : 0.45}"/>`;
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 260 320" fill="none" aria-hidden="true">
            <line x1="148" y1="8" x2="148" y2="296" stroke="var(--ofl-orn-brass)" stroke-width="0.6" stroke-dasharray="3 4"/>
            <line x1="12" y1="148" x2="256" y2="148" stroke="var(--ofl-orn-brass)" stroke-width="0.6" stroke-dasharray="3 4"/>
            <circle cx="148" cy="148" r="118" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <circle cx="148" cy="148" r="98" stroke="var(--ofl-orn-ink)" stroke-width="0.55" stroke-dasharray="2 3"/>
            <circle cx="148" cy="148" r="84" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <circle cx="148" cy="148" r="62" stroke="var(--ofl-orn-ink)" stroke-width="0.7"/>
            <circle cx="148" cy="148" r="24" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <circle cx="148" cy="148" r="8" stroke="var(--ofl-orn-terra)" stroke-width="1"/>
            <circle cx="148" cy="148" r="2.5" fill="var(--ofl-orn-terra)"/>
            ${teeth1}
            ${ticks}
            <line x1="148" y1="86" x2="148" y2="124" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="148" y1="172" x2="148" y2="210" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="86" y1="148" x2="124" y2="148" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="172" y1="148" x2="210" y2="148" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="42" y1="62" x2="94" y2="104" stroke="var(--ofl-orn-terra)" stroke-width="0.75"/>
            <circle cx="94" cy="104" r="2.5" fill="var(--ofl-orn-terra)"/>
            <text x="16" y="56" class="ofl-orn-mono" font-size="8">Ø 14.50 MM</text>
            <line x1="22" y1="244" x2="88" y2="206" stroke="var(--ofl-orn-brass)" stroke-width="0.7"/>
            <text x="16" y="258" class="ofl-orn-mono" font-size="8">R 18.2 // CAL.01</text>
        </svg>`;
    }

    function buildTopographicContoursSVG(side) {
        const flip = side === 'right' ? 'transform="translate(180,0) scale(-1,1)"' : '';
        return `<svg class="ofl-orn-svg" viewBox="0 0 180 460" fill="none" aria-hidden="true">
            <g ${flip}>
                <path d="M -20 40 C 35 60, 72 98, 62 152 C 52 206, 98 242, 86 306 C 76 364, 24 398, -18 426" stroke="var(--ofl-orn-brass)" stroke-width="0.8"/>
                <path d="M -20 64 C 24 84, 54 114, 46 160 C 38 206, 76 240, 68 296 C 60 344, 18 374, -18 402" stroke="var(--ofl-orn-ink)" stroke-width="0.65"/>
                <path d="M -20 92 C 16 110, 38 134, 32 172 C 26 212, 56 242, 50 286 C 44 324, 12 350, -18 374" stroke="var(--ofl-orn-brass)" stroke-width="0.6"/>
                <path d="M -20 122 C 10 138, 24 158, 20 186 C 16 216, 38 244, 34 276 C 30 306, 6 326, -18 346" stroke="var(--ofl-orn-ink)" stroke-width="0.55"/>
                <path d="M -18 16 C 48 44, 96 86, 84 148 C 72 210, 124 248, 110 318 C 98 378, 42 418, -12 448" stroke="var(--ofl-orn-brass)" stroke-width="0.55" stroke-dasharray="3 4"/>
                <circle cx="86" cy="306" r="3" stroke="var(--ofl-orn-terra)" stroke-width="0.9"/>
                <line x1="81" y1="306" x2="91" y2="306" stroke="var(--ofl-orn-terra)" stroke-width="0.7"/>
                <line x1="86" y1="301" x2="86" y2="311" stroke="var(--ofl-orn-terra)" stroke-width="0.7"/>
                <text x="95" y="309" class="ofl-orn-mono" font-size="7.5">160M</text>
                <text x="72" y="148" class="ofl-orn-mono" font-size="7">120M</text>
            </g>
        </svg>`;
    }

    function buildCelestialProtractorSVG() {
        let rays = '';
        const cx = 148, cy = 148, r = 122;
        for (let deg = 0; deg <= 90; deg += 5) {
            const rad = ((180 - deg) * Math.PI) / 180;
            const isMajor = deg % 15 === 0;
            const rIn = isMajor ? r - 12 : r - 6;
            rays += `<line x1="${(cx + Math.cos(rad) * rIn).toFixed(1)}" y1="${(cy - Math.sin(rad) * rIn).toFixed(1)}" x2="${(cx + Math.cos(rad) * r).toFixed(1)}" y2="${(cy - Math.sin(rad) * r).toFixed(1)}" stroke="var(--ofl-orn-brass)" stroke-width="${isMajor ? 0.9 : 0.45}"/>`;
            if (deg % 30 === 0) {
                rays += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(rad) * (r - 14)).toFixed(1)}" y2="${(cy - Math.sin(rad) * (r - 14)).toFixed(1)}" stroke="var(--ofl-orn-brass)" stroke-width="0.45" stroke-dasharray="2 4"/>`;
                const lx = cx + Math.cos(rad) * (r + 14);
                const ly = cy - Math.sin(rad) * (r + 14) + 3;
                rays += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" class="ofl-orn-mono" font-size="7.5" text-anchor="middle">${90 - deg}°</text>`;
            }
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true">
            <path d="M 26 148 A 122 122 0 0 1 148 26" stroke="var(--ofl-orn-brass)" stroke-width="0.9"/>
            <path d="M 52 148 A 96 96 0 0 1 148 52" stroke="var(--ofl-orn-ink)" stroke-width="0.55" stroke-dasharray="2 3"/>
            <line x1="20" y1="148" x2="156" y2="148" stroke="var(--ofl-orn-brass)" stroke-width="0.7"/>
            <line x1="148" y1="20" x2="148" y2="156" stroke="var(--ofl-orn-brass)" stroke-width="0.7"/>
            ${rays}
            <circle cx="148" cy="148" r="3" fill="var(--ofl-orn-terra)"/>
        </svg>`;
    }

    function buildExplodedIsometricSVG() {
        const layers = [
            { y: 28, label: 'LVL 04 · VISION & APPS' },
            { y: 122, label: 'LVL 03 · FORECAST & BI' },
            { y: 216, label: 'LVL 02 · PDF PIPELINES' },
            { y: 310, label: 'LVL 01 · AI BACKENDS' }
        ];
        let body = '';
        layers.forEach((l, idx) => {
            const y = l.y;
            body += `
                <polygon points="102,${y} 174,${y + 36} 102,${y + 72} 30,${y + 36}" stroke="var(--ofl-orn-ink)" stroke-width="0.95" fill="var(--ofl-orn-fill-card)"/>
                <polygon points="30,${y + 36} 102,${y + 72} 102,${y + 80} 30,${y + 44}" stroke="var(--ofl-orn-ink)" stroke-width="0.75" fill="var(--ofl-orn-fill-soft)"/>
                <polygon points="174,${y + 36} 102,${y + 72} 102,${y + 80} 174,${y + 44}" stroke="var(--ofl-orn-ink)" stroke-width="0.75" fill="var(--ofl-orn-fill-soft)"/>
                <polygon points="102,${y + 18} 130,${y + 32} 102,${y + 46} 74,${y + 32}" stroke="var(--ofl-orn-terra)" stroke-width="0.85" fill="var(--ofl-orn-terra-soft)"/>
                <line x1="66" y1="${y + 18}" x2="138" y2="${y + 54}" stroke="var(--ofl-orn-brass)" stroke-width="0.5"/>
                <line x1="138" y1="${y + 18}" x2="66" y2="${y + 54}" stroke="var(--ofl-orn-brass)" stroke-width="0.5"/>
                <circle cx="102" cy="${y + 32}" r="2.2" fill="var(--ofl-orn-terra)"/>
                <line x1="176" y1="${y + 36}" x2="196" y2="${y + 36}" stroke="var(--ofl-orn-brass)" stroke-width="0.65"/>
                <text x="199" y="${y + 39}" class="ofl-orn-mono" font-size="6.8">${l.label}</text>
            `;
            if (idx < layers.length - 1) {
                body += `
                    <line x1="30" y1="${y + 44}" x2="30" y2="${y + 130}" stroke="var(--ofl-orn-brass)" stroke-width="0.55" stroke-dasharray="2 3"/>
                    <line x1="174" y1="${y + 44}" x2="174" y2="${y + 130}" stroke="var(--ofl-orn-brass)" stroke-width="0.55" stroke-dasharray="2 3"/>
                    <line x1="102" y1="${y + 48}" x2="102" y2="${y + 124}" stroke="var(--ofl-orn-terra)" stroke-width="0.6" stroke-dasharray="2 3"/>
                `;
            }
        });
        return `<svg class="ofl-orn-svg" viewBox="0 0 285 430" fill="none" aria-hidden="true">
            ${body}
            <text x="30" y="416" class="ofl-orn-mono" font-size="7.2" letter-spacing="1.2">EXPLODED 4-TIER AXONOMETRIC · 1:150</text>
        </svg>`;
    }

    function buildHourglassPlateSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 220 250" fill="none" aria-hidden="true">
            <path d="M 110 38 A 74 74 0 0 1 184 112 L 110 112 Z" fill="var(--ofl-orn-terra)" opacity="0.55"/>
            <path d="M 38 140 A 64 64 0 0 0 102 204 L 102 140 Z" fill="var(--ofl-orn-sage)" opacity="0.48"/>
            <rect x="64" y="34" width="92" height="8" rx="2" stroke="var(--ofl-orn-ink)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <rect x="64" y="200" width="92" height="8" rx="2" stroke="var(--ofl-orn-ink)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <line x1="74" y1="42" x2="74" y2="200" stroke="var(--ofl-orn-ink)" stroke-width="1.1"/>
            <line x1="146" y1="42" x2="146" y2="200" stroke="var(--ofl-orn-ink)" stroke-width="1.1"/>
            <path d="M 80 42 C 80 86, 105 104, 108 121 C 105 138, 80 156, 80 200" stroke="var(--ofl-orn-ink)" stroke-width="1.15" fill="none"/>
            <path d="M 140 42 C 140 86, 115 104, 112 121 C 115 138, 140 156, 140 200" stroke="var(--ofl-orn-ink)" stroke-width="1.15" fill="none"/>
            <path d="M 88 76 L 132 76 L 112 114 L 108 114 Z" fill="var(--ofl-orn-brass)" opacity="0.38"/>
            <path d="M 84 198 Q 110 166, 136 198 Z" fill="var(--ofl-orn-brass)" opacity="0.48"/>
            <line x1="110" y1="116" x2="110" y2="176" stroke="var(--ofl-orn-terra)" stroke-width="1" stroke-dasharray="2 2"/>
            <line x1="28" y1="121" x2="54" y2="121" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="166" y1="121" x2="192" y2="121" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <circle cx="110" cy="22" r="3" stroke="var(--ofl-orn-ink)" stroke-width="1"/>
            <text x="64" y="228" class="ofl-orn-mono" font-size="7.5" letter-spacing="1.4">PLATE · CALIBRATION</text>
        </svg>`;
    }

    function buildAnalyticalGearsPlateSVG() {
        const gear = (cx, cy, r, teeth) => {
            let t = '';
            for (let i = 0; i < teeth; i++) {
                const a = (i * 2 * Math.PI) / teeth;
                t += `<line x1="${(cx + Math.cos(a) * (r - 2)).toFixed(1)}" y1="${(cy + Math.sin(a) * (r - 2)).toFixed(1)}" x2="${(cx + Math.cos(a) * (r + 5)).toFixed(1)}" y2="${(cy + Math.sin(a) * (r + 5)).toFixed(1)}" stroke="var(--ofl-orn-ink)" stroke-width="1.6"/>`;
            }
            return `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="var(--ofl-orn-ink)" stroke-width="1.1" fill="var(--ofl-orn-fill-card)"/>
                <circle cx="${cx}" cy="${cy}" r="${(r * 0.68).toFixed(1)}" stroke="var(--ofl-orn-ink)" stroke-width="0.75"/>
                <circle cx="${cx}" cy="${cy}" r="${(r * 0.24).toFixed(1)}" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
                <line x1="${cx - r * 0.68}" y1="${cy}" x2="${cx + r * 0.68}" y2="${cy}" stroke="var(--ofl-orn-ink)" stroke-width="0.75"/>
                <line x1="${cx}" y1="${cy - r * 0.68}" x2="${cx}" y2="${cy + r * 0.68}" stroke="var(--ofl-orn-ink)" stroke-width="0.75"/>
                ${t}`;
        };
        return `<svg class="ofl-orn-svg" viewBox="0 0 220 280" fill="none" aria-hidden="true">
            <rect x="26" y="30" width="84" height="84" fill="var(--ofl-orn-terra)" opacity="0.52"/>
            <rect x="106" y="156" width="82" height="82" fill="var(--ofl-orn-brass)" opacity="0.42"/>
            ${gear(134, 86, 42, 24)}
            ${gear(82, 160, 34, 20)}
            ${gear(144, 210, 26, 16)}
            <path d="M 52 212 Q 70 236, 98 242" stroke="var(--ofl-orn-terra)" stroke-width="1" stroke-dasharray="3 3"/>
            <circle cx="134" cy="86" r="3" fill="var(--ofl-orn-terra)"/>
            <text x="26" y="266" class="ofl-orn-mono" font-size="7.5" letter-spacing="1.4">PLATE · ENGINE LOGIC</text>
        </svg>`;
    }

    function buildFountainLedgerPlateSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 220 250" fill="none" aria-hidden="true">
            <path d="M 34 36 A 110 110 0 0 1 144 146 L 34 146 Z" fill="var(--ofl-orn-terra)" opacity="0.5"/>
            <path d="M 28 176 L 106 146 L 190 176 L 112 210 Z" stroke="var(--ofl-orn-ink)" stroke-width="1.15" fill="var(--ofl-orn-fill-card)"/>
            <line x1="106" y1="146" x2="112" y2="210" stroke="var(--ofl-orn-ink)" stroke-width="1"/>
            <line x1="56" y1="176" x2="96" y2="161" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <line x1="68" y1="184" x2="100" y2="171" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <line x1="120" y1="164" x2="162" y2="179" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <line x1="122" y1="175" x2="156" y2="188" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <path d="M 142 36 L 154 46 L 86 138 L 68 150 L 74 128 Z" stroke="var(--ofl-orn-ink)" stroke-width="1.15" fill="var(--ofl-orn-fill-card)"/>
            <line x1="74" y1="128" x2="86" y2="138" stroke="var(--ofl-orn-ink)" stroke-width="1"/>
            <circle cx="77" cy="139" r="2" fill="var(--ofl-orn-terra)"/>
            <text x="28" y="232" class="ofl-orn-mono" font-size="7.5" letter-spacing="1.4">FIELD LEDGER · ARCHIVE</text>
        </svg>`;
    }

    function buildPCBBusTracesSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 150 380" fill="none" aria-hidden="true">
            <path d="M 24 20 L 24 120 L 58 154 L 58 260 L 32 286 L 32 356" stroke="var(--ofl-orn-ink)" stroke-width="1.1"/>
            <path d="M 40 20 L 40 112 L 74 146 L 74 268 L 48 294 L 48 356" stroke="var(--ofl-orn-terra)" stroke-width="1.15"/>
            <path d="M 56 20 L 56 104 L 90 138 L 90 276 L 64 302 L 64 356" stroke="var(--ofl-orn-ink)" stroke-width="0.95"/>
            <path d="M 72 20 L 72 96 L 106 130 L 106 284 L 80 310 L 80 356" stroke="var(--ofl-orn-brass)" stroke-width="0.9"/>
            <circle cx="24" cy="20" r="4" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="40" cy="20" r="4" stroke="var(--ofl-orn-terra)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="56" cy="20" r="4" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="72" cy="20" r="4" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="32" cy="356" r="4" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="48" cy="356" r="4" stroke="var(--ofl-orn-terra)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="64" cy="356" r="4" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="80" cy="356" r="4" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <text x="92" y="196" class="ofl-orn-mono" font-size="7">CH_00..03</text>
            <text x="92" y="208" class="ofl-orn-mono" font-size="6.8">PITCH 2.54MM</text>
        </svg>`;
    }

    function buildWheatstoneBridgeSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 210 260" fill="none" aria-hidden="true">
            <line x1="105" y1="22" x2="105" y2="54" stroke="var(--ofl-orn-ink)" stroke-width="1"/>
            <line x1="105" y1="186" x2="105" y2="218" stroke="var(--ofl-orn-ink)" stroke-width="1"/>
            <polygon points="105,54 171,120 105,186 39,120" stroke="var(--ofl-orn-ink)" stroke-width="1.1"/>
            <line x1="39" y1="120" x2="171" y2="120" stroke="var(--ofl-orn-terra)" stroke-width="0.95"/>
            <circle cx="105" cy="120" r="16" stroke="var(--ofl-orn-ink)" stroke-width="1" fill="var(--ofl-orn-fill-card)"/>
            <line x1="97" y1="128" x2="113" y2="112" stroke="var(--ofl-orn-terra)" stroke-width="1.1"/>
            <circle cx="105" cy="54" r="3.2" fill="var(--ofl-orn-ink)"/>
            <circle cx="105" cy="186" r="3.2" fill="var(--ofl-orn-ink)"/>
            <circle cx="39" cy="120" r="3.5" stroke="var(--ofl-orn-terra)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="171" cy="120" r="3.5" stroke="var(--ofl-orn-terra)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="105" cy="22" r="4.5" stroke="var(--ofl-orn-brass)" stroke-width="1"/>
            <circle cx="105" cy="218" r="4.5" stroke="var(--ofl-orn-brass)" stroke-width="1"/>
            <text x="54" y="80" class="ofl-orn-mono" font-size="8">R₁</text>
            <text x="148" y="80" class="ofl-orn-mono" font-size="8">R₃</text>
            <text x="54" y="168" class="ofl-orn-mono" font-size="8">R₂</text>
            <text x="148" y="168" class="ofl-orn-mono" font-size="8">Rₓ</text>
            <text x="42" y="242" class="ofl-orn-mono" font-size="7.2" letter-spacing="1">NULL BALANCED · ΣV = 0</text>
        </svg>`;
    }

    function buildOscilloscopeSVG() {
        let grid = '';
        for (let x = 20; x <= 200; x += 18) {
            grid += `<line x1="${x}" y1="20" x2="${x}" y2="200" stroke="var(--ofl-orn-brass)" stroke-width="0.45" opacity="0.5"/>`;
        }
        for (let y = 20; y <= 200; y += 18) {
            grid += `<line x1="20" y1="${y}" x2="200" y2="${y}" stroke="var(--ofl-orn-brass)" stroke-width="0.45" opacity="0.5"/>`;
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 220 230" fill="none" aria-hidden="true">
            <rect x="20" y="20" width="180" height="180" stroke="var(--ofl-orn-ink)" stroke-width="0.85"/>
            ${grid}
            <line x1="110" y1="20" x2="110" y2="200" stroke="var(--ofl-orn-ink)" stroke-width="0.7" opacity="0.65"/>
            <line x1="20" y1="110" x2="200" y2="110" stroke="var(--ofl-orn-ink)" stroke-width="0.7" opacity="0.65"/>
            <path d="M 20 158 L 62 158 C 74 158, 76 58, 90 58 C 100 58, 102 82, 114 78 C 124 74, 130 70, 146 72 L 200 72" stroke="var(--ofl-orn-terra)" stroke-width="1.6"/>
            <circle cx="20" cy="158" r="3" fill="var(--ofl-orn-terra)"/>
            <circle cx="200" cy="72" r="3" fill="var(--ofl-orn-terra)"/>
            <text x="20" y="218" class="ofl-orn-mono" font-size="7">CH1 500MV/DIV · 10µS · TRIG AUTO</text>
        </svg>`;
    }

    function buildFibonacciSpiralSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 210 290" fill="none" aria-hidden="true">
            <rect x="20" y="24" width="168" height="236" stroke="var(--ofl-orn-ink)" stroke-width="0.8"/>
            <line x1="20" y1="128" x2="188" y2="128" stroke="var(--ofl-orn-ink)" stroke-width="0.65"/>
            <line x1="124" y1="24" x2="124" y2="128" stroke="var(--ofl-orn-ink)" stroke-width="0.65"/>
            <line x1="124" y1="88" x2="188" y2="88" stroke="var(--ofl-orn-ink)" stroke-width="0.65"/>
            <line x1="148" y1="88" x2="148" y2="128" stroke="var(--ofl-orn-ink)" stroke-width="0.65"/>
            <rect x="86" y="162" width="102" height="98" fill="var(--ofl-orn-brass)" opacity="0.16"/>
            <line x1="20" y1="128" x2="188" y2="260" stroke="var(--ofl-orn-brass)" stroke-width="0.5" stroke-dasharray="2 3"/>
            <path d="M 20 260 A 168 168 0 0 0 188 92 A 104 104 0 0 0 84 24 A 64 64 0 0 0 148 88 A 40 40 0 0 0 108 128" stroke="var(--ofl-orn-terra)" stroke-width="1.5"/>
            <circle cx="124" cy="88" r="2.5" fill="var(--ofl-orn-terra)"/>
            <text x="116" y="278" class="ofl-orn-mono" font-size="7.5">Φ = 1.618033</text>
        </svg>`;
    }

    function buildBauhausArcsSVG() {
        let ticks = '';
        for (let i = 0; i <= 18; i++) {
            const rad = ((i * 5) * Math.PI) / 180;
            const r1 = i % 3 === 0 ? 74 : 78;
            const r2 = 84;
            ticks += `<line x1="${(24 + Math.cos(rad) * r1).toFixed(1)}" y1="${(118 - Math.sin(rad) * r1).toFixed(1)}" x2="${(24 + Math.cos(rad) * r2).toFixed(1)}" y2="${(118 - Math.sin(rad) * r2).toFixed(1)}" stroke="var(--ofl-orn-brass)" stroke-width="${i % 3 === 0 ? 0.85 : 0.45}"/>`;
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 160 280" fill="none" aria-hidden="true">
            <line x1="24" y1="16" x2="24" y2="264" stroke="var(--ofl-orn-brass)" stroke-width="0.7"/>
            <line x1="8" y1="118" x2="146" y2="118" stroke="var(--ofl-orn-brass)" stroke-width="0.7"/>
            <path d="M 24 34 A 84 84 0 0 1 108 118" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <path d="M 24 58 A 60 60 0 0 1 84 118" stroke="var(--ofl-orn-terra)" stroke-width="0.85" stroke-dasharray="3 3"/>
            ${ticks}
            <circle cx="82" cy="176" r="24" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <circle cx="82" cy="176" r="10" stroke="var(--ofl-orn-terra)" stroke-width="0.9"/>
            <path d="M 24 238 A 48 48 0 0 0 72 190" stroke="var(--ofl-orn-ink)" stroke-width="0.85"/>
            <text x="114" y="121" class="ofl-orn-mono" font-size="7">0°</text>
            <text x="86" y="48" class="ofl-orn-mono" font-size="7">45°</text>
            <text x="18" y="14" class="ofl-orn-mono" font-size="7">90°</text>
            <text x="88" y="218" class="ofl-orn-mono" font-size="7">ARC-04</text>
        </svg>`;
    }

    function buildTrussBridgeSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 220 190" fill="none" aria-hidden="true">
            <polygon points="22,126 198,126 174,78 46,78" stroke="var(--ofl-orn-ink)" stroke-width="1.1" fill="var(--ofl-orn-fill-soft)"/>
            <line x1="46" y1="78" x2="74" y2="126" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="74" y1="126" x2="110" y2="78" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="110" y1="78" x2="146" y2="126" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="146" y1="126" x2="174" y2="78" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <line x1="46" y1="42" x2="46" y2="72" stroke="var(--ofl-orn-terra)" stroke-width="1"/>
            <polygon points="46,74 43,68 49,68" fill="var(--ofl-orn-terra)"/>
            <line x1="110" y1="34" x2="110" y2="72" stroke="var(--ofl-orn-terra)" stroke-width="1"/>
            <polygon points="110,74 107,68 113,68" fill="var(--ofl-orn-terra)"/>
            <line x1="174" y1="42" x2="174" y2="72" stroke="var(--ofl-orn-terra)" stroke-width="1"/>
            <polygon points="174,74 171,68 177,68" fill="var(--ofl-orn-terra)"/>
            <rect x="14" y="126" width="22" height="16" stroke="var(--ofl-orn-brass)" stroke-width="0.9"/>
            <rect x="184" y="126" width="22" height="16" stroke="var(--ofl-orn-brass)" stroke-width="0.9"/>
            <text x="50" y="48" class="ofl-orn-mono" font-size="7.5">F₁</text>
            <text x="114" y="40" class="ofl-orn-mono" font-size="7.5">F₂</text>
            <text x="178" y="48" class="ofl-orn-mono" font-size="7.5">F₃</text>
            <text x="22" y="164" class="ofl-orn-mono" font-size="7.2" letter-spacing="1.2">LOAD TRUSS · EQUILIBRIUM</text>
        </svg>`;
    }

    function buildCompassRoseSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 210 210" fill="none" aria-hidden="true">
            <circle cx="105" cy="105" r="76" stroke="var(--ofl-orn-ink)" stroke-width="0.9"/>
            <circle cx="105" cy="105" r="66" stroke="var(--ofl-orn-brass)" stroke-width="0.7" stroke-dasharray="2 3"/>
            <polygon points="105,22 114,96 105,105 96,96" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-terra-soft)"/>
            <polygon points="105,188 114,114 105,105 96,114" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-fill-card)"/>
            <polygon points="22,105 96,96 105,105 96,114" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-fill-card)"/>
            <polygon points="188,105 114,96 105,105 114,114" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-fill-soft)"/>
            <circle cx="105" cy="105" r="9" stroke="var(--ofl-orn-ink)" stroke-width="1" fill="var(--ofl-orn-fill-card)"/>
            <circle cx="105" cy="105" r="3" fill="var(--ofl-orn-terra)"/>
            <line x1="105" y1="6" x2="105" y2="18" stroke="var(--ofl-orn-terra)" stroke-width="1"/>
            <line x1="105" y1="192" x2="105" y2="204" stroke="var(--ofl-orn-brass)" stroke-width="0.8"/>
            <line x1="6" y1="105" x2="18" y2="105" stroke="var(--ofl-orn-brass)" stroke-width="0.8"/>
            <line x1="192" y1="105" x2="204" y2="105" stroke="var(--ofl-orn-brass)" stroke-width="0.8"/>
        </svg>`;
    }

    function buildCalibrationStripSVG() {
        let pads = '';
        for (let i = 0; i < 6; i++) {
            const y = 38 + i * 32;
            pads += `<circle cx="34" cy="${y}" r="7" stroke="var(--ofl-orn-brass)" stroke-width="1.2" fill="var(--ofl-orn-fill-card)"/>
                <circle cx="34" cy="${y}" r="2.8" fill="${i === 1 || i === 4 ? 'var(--ofl-orn-terra)' : 'var(--ofl-orn-ink)'}"/>
                <text x="48" y="${y + 3}" class="ofl-orn-mono" font-size="7.2">TP${i + 1}</text>`;
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 110 260" fill="none" aria-hidden="true">
            <rect x="14" y="16" width="72" height="222" rx="4" stroke="var(--ofl-orn-ink)" stroke-width="0.75" fill="var(--ofl-orn-fill-soft)"/>
            ${pads}
            <line x1="22" y1="224" x2="78" y2="224" stroke="var(--ofl-orn-terra)" stroke-width="0.9"/>
            <text x="18" y="252" class="ofl-orn-mono" font-size="6.8" letter-spacing="1.2">SPEC. LAB-05</text>
        </svg>`;
    }

    function buildArchivalStampSVG(text) {
        const label = text || 'OPENFRONTIER // ARCHIVE';
        return `<svg class="ofl-orn-svg" viewBox="0 0 140 140" fill="none" aria-hidden="true">
            <circle cx="70" cy="70" r="52" stroke="var(--ofl-orn-terra)" stroke-width="1.2"/>
            <circle cx="70" cy="70" r="46" stroke="var(--ofl-orn-terra)" stroke-width="0.6" stroke-dasharray="2 2"/>
            <circle cx="70" cy="70" r="30" stroke="var(--ofl-orn-terra)" stroke-width="0.8"/>
            <line x1="46" y1="70" x2="94" y2="70" stroke="var(--ofl-orn-terra)" stroke-width="0.7"/>
            <text x="70" y="66" class="ofl-orn-mono" font-size="6.8" text-anchor="middle" fill="var(--ofl-orn-terra)">${label.slice(0, 12)}</text>
            <text x="70" y="79" class="ofl-orn-mono" font-size="6.5" text-anchor="middle" fill="var(--ofl-orn-terra)">VERIFIED</text>
        </svg>`;
    }

    function buildHarmonicWavesSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 210 220" fill="none" aria-hidden="true">
            <line x1="16" y1="110" x2="196" y2="110" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <line x1="24" y1="24" x2="24" y2="196" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <path d="M 24 110 C 46 36, 72 36, 94 110 C 116 184, 142 184, 164 110 C 176 70, 186 58, 196 70" stroke="var(--ofl-orn-ink)" stroke-width="1.15"/>
            <path d="M 24 110 C 46 60, 72 60, 94 110 C 116 160, 142 160, 164 110 C 176 82, 186 76, 196 86" stroke="var(--ofl-orn-terra)" stroke-width="1.25"/>
            <path d="M 24 110 C 46 78, 72 78, 94 110 C 116 142, 142 142, 164 110 C 176 92, 186 88, 196 94" stroke="var(--ofl-orn-brass)" stroke-width="0.85" stroke-dasharray="3 3"/>
            <text x="136" y="42" class="ofl-orn-mono" font-size="7.5">λ = 1.618</text>
            <text x="24" y="210" class="ofl-orn-mono" font-size="7" letter-spacing="1.2">HARMONIC PHASE</text>
        </svg>`;
    }

    function buildGeodesicMeshSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 190 280" fill="none" aria-hidden="true">
            <polygon points="118,26 42,102 156,144" stroke="var(--ofl-orn-ink)" stroke-width="0.8"/>
            <polygon points="42,102 26,192 156,144" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <polygon points="26,192 126,238 156,144" stroke="var(--ofl-orn-ink)" stroke-width="0.8"/>
            <line x1="118" y1="26" x2="126" y2="238" stroke="var(--ofl-orn-brass)" stroke-width="0.55" stroke-dasharray="3 3"/>
            <circle cx="118" cy="26" r="3.2" fill="var(--ofl-orn-terra)"/>
            <circle cx="42" cy="102" r="3.2" fill="var(--ofl-orn-terra)"/>
            <circle cx="156" cy="144" r="3.2" fill="var(--ofl-orn-terra)"/>
            <circle cx="26" cy="192" r="3.2" fill="var(--ofl-orn-terra)"/>
            <circle cx="126" cy="238" r="3.2" fill="var(--ofl-orn-terra)"/>
            <text x="58" y="64" class="ofl-orn-mono" font-size="7">N 42° 18' E</text>
            <text x="98" y="176" class="ofl-orn-mono" font-size="7">84° 30'</text>
        </svg>`;
    }

    function buildNorthScaleSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 170 210" fill="none" aria-hidden="true">
            <rect x="14" y="14" width="142" height="182" stroke="var(--ofl-orn-brass)" stroke-width="0.7" stroke-dasharray="3 4"/>
            <polygon points="50,36 60,72 50,64 40,72" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-terra-soft)"/>
            <text x="47" y="30" class="ofl-orn-mono" font-size="8">N</text>
            <rect x="76" y="54" width="22" height="4" fill="var(--ofl-orn-ink)"/>
            <rect x="98" y="54" width="22" height="4" stroke="var(--ofl-orn-ink)" stroke-width="0.7"/>
            <rect x="120" y="54" width="22" height="4" fill="var(--ofl-orn-ink)"/>
            <text x="76" y="69" class="ofl-orn-mono" font-size="6.8">0   2   5   10M</text>
            <circle cx="50" cy="140" r="14" stroke="var(--ofl-orn-ink)" stroke-width="0.85"/>
            <path d="M 50 126 A 14 14 0 0 1 64 140 L 50 140 Z" fill="var(--ofl-orn-terra)" opacity="0.75"/>
            <line x1="28" y1="140" x2="72" y2="140" stroke="var(--ofl-orn-ink)" stroke-width="0.7"/>
            <line x1="50" y1="118" x2="50" y2="162" stroke="var(--ofl-orn-ink)" stroke-width="0.7"/>
            <text x="26" y="182" class="ofl-orn-mono" font-size="7">SCALE 1:100 · REF</text>
        </svg>`;
    }

    function buildClockTimingSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 210 180" fill="none" aria-hidden="true">
            <rect x="24" y="24" width="54" height="24" rx="2" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-fill-card)"/>
            <text x="51" y="39" class="ofl-orn-mono" font-size="7.2" text-anchor="middle">STATE A</text>
            <rect x="126" y="24" width="54" height="24" rx="2" stroke="var(--ofl-orn-ink)" stroke-width="0.9" fill="var(--ofl-orn-fill-card)"/>
            <text x="153" y="39" class="ofl-orn-mono" font-size="7.2" text-anchor="middle">STATE B</text>
            <line x1="78" y1="36" x2="124" y2="36" stroke="var(--ofl-orn-terra)" stroke-width="1"/>
            <polygon points="126,36 120,33 120,39" fill="var(--ofl-orn-terra)"/>
            <path d="M 24 102 L 42 102 L 42 82 L 66 82 L 66 102 L 90 102 L 90 82 L 114 82 L 114 102 L 138 102 L 138 82 L 162 82 L 162 102 L 186 102" stroke="var(--ofl-orn-ink)" stroke-width="1.1"/>
            <path d="M 24 134 L 54 134 L 62 120 L 122 120 L 130 134 L 186 134" stroke="var(--ofl-orn-terra)" stroke-width="1.1"/>
            <line x1="42" y1="74" x2="42" y2="148" stroke="var(--ofl-orn-brass)" stroke-width="0.5" stroke-dasharray="2 3"/>
            <line x1="90" y1="74" x2="90" y2="148" stroke="var(--ofl-orn-brass)" stroke-width="0.5" stroke-dasharray="2 3"/>
            <line x1="138" y1="74" x2="138" y2="148" stroke="var(--ofl-orn-brass)" stroke-width="0.5" stroke-dasharray="2 3"/>
            <text x="24" y="164" class="ofl-orn-mono" font-size="7">CLK_0 · T0   T1   T2   T3</text>
        </svg>`;
    }

    function buildTargetRingsSVG() {
        return `<svg class="ofl-orn-svg" viewBox="0 0 190 190" fill="none" aria-hidden="true">
            <circle cx="95" cy="95" r="76" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            <circle cx="95" cy="95" r="56" stroke="var(--ofl-orn-ink)" stroke-width="0.8"/>
            <circle cx="95" cy="95" r="36" stroke="var(--ofl-orn-brass)" stroke-width="0.7"/>
            <circle cx="95" cy="95" r="16" stroke="var(--ofl-orn-ink)" stroke-width="0.85"/>
            <path d="M 95 29 A 66 66 0 0 1 161 95" stroke="var(--ofl-orn-terra)" stroke-width="4" stroke-linecap="round" opacity="0.82"/>
            <line x1="95" y1="10" x2="95" y2="180" stroke="var(--ofl-orn-brass)" stroke-width="0.55" stroke-dasharray="2 3"/>
            <line x1="10" y1="95" x2="180" y2="95" stroke="var(--ofl-orn-brass)" stroke-width="0.55" stroke-dasharray="2 3"/>
            <circle cx="95" cy="95" r="2.8" fill="var(--ofl-orn-terra)"/>
        </svg>`;
    }

    function buildSpecBarSVG(label) {
        let ticks = '';
        for (let i = 0; i <= 26; i++) {
            const y = 20 + i * 12;
            const maj = i % 5 === 0;
            ticks += `<line x1="${maj ? 18 : 26}" y1="${y}" x2="36" y2="${y}" stroke="var(--ofl-orn-brass)" stroke-width="${maj ? 0.9 : 0.45}"/>`;
            if (maj) {
                ticks += `<text x="6" y="${y + 3}" class="ofl-orn-mono" font-size="6.8">${String(i / 5).padStart(2, '0')}</text>`;
            }
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 56 360" fill="none" aria-hidden="true">
            <line x1="36" y1="16" x2="36" y2="338" stroke="var(--ofl-orn-brass)" stroke-width="0.75"/>
            ${ticks}
            <circle cx="36" cy="80" r="2.2" fill="var(--ofl-orn-terra)"/>
            <text x="48" y="180" class="ofl-orn-mono" font-size="6.8" transform="rotate(90 48 180)" text-anchor="middle">${label || 'SPEC // 1:1'}</text>
        </svg>`;
    }

    function buildDotMatrixSVG() {
        let dots = '';
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 6; c++) {
                dots += `<circle cx="${10 + c * 14}" cy="${10 + r * 14}" r="1.15" fill="var(--ofl-orn-brass)" opacity="0.55"/>`;
            }
        }
        return `<svg class="ofl-orn-svg" viewBox="0 0 92 120" fill="none" aria-hidden="true">${dots}</svg>`;
    }

    function buildMicroWaveformSVG(variant) {
        const paths = [
            'M 2 14 L 18 14 L 24 5 L 30 22 L 36 10 L 44 14 L 64 14 L 70 8 L 76 18 L 84 14 L 108 14',
            'M 2 16 Q 16 4, 28 14 T 54 14 T 80 12 T 108 14',
            'M 2 18 L 16 18 L 16 8 L 32 8 L 32 18 L 52 18 L 52 6 L 74 6 L 74 16 L 108 16',
            'M 2 14 C 14 14, 18 6, 28 6 C 38 6, 42 20, 54 16 C 66 12, 74 8, 86 12 L 108 12'
        ];
        const d = paths[variant % paths.length];
        return `<svg class="ofl-micro-wave-svg" viewBox="0 0 112 26" fill="none" aria-hidden="true">
            <line x1="0" y1="14" x2="112" y2="14" stroke="var(--ofl-orn-brass)" stroke-width="0.5" stroke-dasharray="2 2" opacity="0.55"/>
            <path d="${d}" stroke="var(--ofl-orn-ink)" stroke-width="0.95" opacity="0.58"/>
            <circle cx="108" cy="14" r="1.8" fill="var(--ofl-orn-terra)"/>
        </svg>`;
    }

    const MOTIFS = {
        vernier: buildVernierCaliperSVG,
        chronometer: buildChronometerGearSVG,
        topoLeft: () => buildTopographicContoursSVG('left'),
        topoRight: () => buildTopographicContoursSVG('right'),
        protractor: buildCelestialProtractorSVG,
        isometric: buildExplodedIsometricSVG,
        hourglass: buildHourglassPlateSVG,
        gearsPlate: buildAnalyticalGearsPlateSVG,
        ledgerPlate: buildFountainLedgerPlateSVG,
        pcb: buildPCBBusTracesSVG,
        wheatstone: buildWheatstoneBridgeSVG,
        oscilloscope: buildOscilloscopeSVG,
        fibonacci: buildFibonacciSpiralSVG,
        bauhausArcs: buildBauhausArcsSVG,
        truss: buildTrussBridgeSVG,
        compass: buildCompassRoseSVG,
        calibration: buildCalibrationStripSVG,
        stamp: buildArchivalStampSVG,
        harmonics: buildHarmonicWavesSVG,
        geodesic: buildGeodesicMeshSVG,
        northScale: buildNorthScaleSVG,
        clockTiming: buildClockTimingSVG,
        targetRings: buildTargetRingsSVG,
        specBar: buildSpecBarSVG,
        dotMatrix: buildDotMatrixSVG
    };

    /* ----------------------------------------------------------------------
       2. SECTION DECORATION HELPER
       ---------------------------------------------------------------------- */
    function decorateSection(el, cfg) {
        if (!el || el.dataset.oflAtelier === '1') return;
        el.dataset.oflAtelier = '1';
        el.classList.add('ofl-atelier-sec');

        if (cfg.grid) el.classList.add('ofl-atelier-grid-bg');
        if (cfg.cropMarks) {
            const crop = document.createElement('div');
            crop.className = 'ofl-atelier-crops';
            crop.setAttribute('aria-hidden', 'true');
            crop.innerHTML = '<i class="c-tl"></i><i class="c-tr"></i><i class="c-bl"></i><i class="c-br"></i>';
            el.prepend(crop);
        }
        if (cfg.topRule) {
            const rule = document.createElement('div');
            rule.className = 'ofl-atelier-top-rule';
            rule.setAttribute('aria-hidden', 'true');
            rule.innerHTML = '<span class="ofl-rule-diamond"></span><span class="ofl-rule-line"></span><span class="ofl-rule-plus">+</span><span class="ofl-rule-line"></span><span class="ofl-rule-diamond"></span>';
            el.prepend(rule);
        }
        if (cfg.leftMotif && MOTIFS[cfg.leftMotif]) {
            const wrap = document.createElement('div');
            wrap.className = `ofl-orn-slot ofl-orn-left ofl-orn-${cfg.leftMotif}`;
            wrap.setAttribute('aria-hidden', 'true');
            wrap.innerHTML = MOTIFS[cfg.leftMotif](cfg.leftArg);
            el.prepend(wrap);
        }
        if (cfg.rightMotif && MOTIFS[cfg.rightMotif]) {
            const wrap = document.createElement('div');
            wrap.className = `ofl-orn-slot ofl-orn-right ofl-orn-${cfg.rightMotif}`;
            wrap.setAttribute('aria-hidden', 'true');
            wrap.innerHTML = MOTIFS[cfg.rightMotif](cfg.rightArg);
            el.prepend(wrap);
        }
        if (cfg.marginLeft || cfg.marginRight) {
            const mWrap = document.createElement('div');
            mWrap.className = 'ofl-atelier-marginia';
            mWrap.setAttribute('aria-hidden', 'true');
            mWrap.innerHTML = `
                ${cfg.marginLeft ? `<span class="ofl-margin-tag ofl-margin-l"><i></i>${cfg.marginLeft}</span>` : ''}
                ${cfg.marginRight ? `<span class="ofl-margin-tag ofl-margin-r">${cfg.marginRight}<i></i></span>` : ''}
            `;
            el.prepend(mWrap);
        }

        // Section heading ghost numeral & technical caption
        const titleEl = el.querySelector('.section-title, .ofl-band-title, .ofl-fit-title, .ofl-section-heading, h2');
        if (titleEl && (cfg.ghostNum || cfg.caption)) {
            const parent = titleEl.parentElement;
            if (parent) {
                parent.classList.add('ofl-atelier-heading-host');
                if (cfg.ghostNum && !parent.querySelector('.ofl-ghost-num')) {
                    const g = document.createElement('span');
                    g.className = 'ofl-ghost-num';
                    g.setAttribute('aria-hidden', 'true');
                    g.textContent = cfg.ghostNum;
                    parent.prepend(g);
                }
                if (cfg.caption && !parent.querySelector('.ofl-atelier-caption')) {
                    const cap = document.createElement('span');
                    cap.className = 'ofl-atelier-caption';
                    cap.textContent = cfg.caption;
                    titleEl.insertAdjacentElement('afterend', cap);
                }
            }
        }

        // Card-level micro-details
        if (cfg.cardStyle) {
            const cards = el.querySelectorAll(
                '.benchmark-card, .pillar-card, .project-card, .engagement-card, .skill-category, .ofl-note-card, .ofl-service-card, .ofl-fit-card, .ofl-note-article-card, .about-card, .ofl-card, .ofl-faq-item'
            );
            cards.forEach((card, idx) => {
                if (card.dataset.oflCardDecor === '1') return;
                card.dataset.oflCardDecor = '1';
                card.classList.add('ofl-atelier-card');

                if (cfg.cardStyle === 'crosshair') {
                    card.classList.add('ofl-card-crosshair');
                    const ch = document.createElement('span');
                    ch.className = 'ofl-card-ch-wrap';
                    ch.setAttribute('aria-hidden', 'true');
                    ch.innerHTML = '<i class="ch-tl">+</i><i class="ch-tr">+</i><i class="ch-bl">+</i><i class="ch-br">+</i>';
                    card.prepend(ch);
                } else if (cfg.cardStyle === 'dossier-telemetry') {
                    card.classList.add('ofl-card-dossier');
                    const prefix = cfg.tabPrefix || 'DOC';
                    const tab = document.createElement('span');
                    tab.className = 'ofl-dossier-tab';
                    tab.setAttribute('aria-hidden', 'true');
                    tab.textContent = `${prefix}-${String(idx + 1).padStart(2, '0')}`;
                    card.prepend(tab);

                    const pins = document.createElement('span');
                    pins.className = 'ofl-card-pins';
                    pins.setAttribute('aria-hidden', 'true');
                    pins.innerHTML = '<i class="p-tl"></i><i class="p-tr"></i><i class="p-bl"></i><i class="p-br"></i>';
                    card.prepend(pins);

                    const wave = document.createElement('span');
                    wave.className = 'ofl-card-micro-wave';
                    wave.setAttribute('aria-hidden', 'true');
                    wave.innerHTML = buildMicroWaveformSVG(idx);
                    card.prepend(wave);
                } else if (cfg.cardStyle === 'dossier') {
                    card.classList.add('ofl-card-dossier');
                    const prefix = cfg.tabPrefix || 'REF';
                    const tab = document.createElement('span');
                    tab.className = 'ofl-dossier-tab';
                    tab.setAttribute('aria-hidden', 'true');
                    tab.textContent = `${prefix}-${String(idx + 1).padStart(2, '0')}`;
                    card.prepend(tab);
                } else if (cfg.cardStyle === 'brackets') {
                    card.classList.add('ofl-card-brackets');
                }
            });
        }
    }

    /* ----------------------------------------------------------------------
       3. PAGE-BY-PAGE SITE-WIDE MAPPING (ALL 16 PAGES, ZERO REPETITION)
       ---------------------------------------------------------------------- */
    function runAtelierOrnaments() {
        const path = (window.location.pathname || '/').toLowerCase();
        const file = path.endsWith('/') ? 'index.html' : path.split('/').pop();

        // HOME PAGE (index.html)
        if (file === 'index.html' || file === '' || document.getElementById('benchmarks')) {
            decorateSection(document.getElementById('benchmarks'), {
                leftMotif: 'vernier',
                rightMotif: 'chronometer',
                ghostNum: '01',
                caption: 'FIG. 01 // BENCHMARKS',
                marginLeft: 'VERIFIED · 2025–2026',
                marginRight: 'CAL. BENCHMARK',
                topRule: true,
                cardStyle: 'crosshair'
            });

            decorateSection(document.getElementById('principles'), {
                leftMotif: 'topoLeft',
                rightMotif: 'topoRight',
                ghostNum: '02',
                caption: 'OBSERVATORY // RULES',
                cropMarks: true
            });
            // Add celestial protractor tucked behind Our Principles heading
            const prinHead = document.querySelector('#principles .ofl-principles-left, #principles .section-header, #principles .ofl-ed-left');
            if (prinHead && !prinHead.querySelector('.ofl-orn-protractor-inline')) {
                const pr = document.createElement('div');
                pr.className = 'ofl-orn-protractor-inline';
                pr.setAttribute('aria-hidden', 'true');
                pr.innerHTML = buildCelestialProtractorSVG();
                prinHead.prepend(pr);
            }

            decorateSection(document.getElementById('pillars'), {
                rightMotif: 'isometric',
                ghostNum: '03',
                caption: 'EL. +01–04 // PILLARS',
                grid: true,
                cropMarks: true,
                cardStyle: 'dossier-telemetry',
                tabPrefix: 'DOC'
            });

            decorateSection(document.getElementById('workflow'), {
                leftMotif: 'dotMatrix',
                rightMotif: 'bauhausArcs',
                ghostNum: '04',
                caption: 'WORKFLOW // 03 STEPS',
                topRule: true
            });

            decorateSection(document.getElementById('projects'), {
                leftMotif: 'specBar',
                leftArg: 'SPEC // 07 SYSTEMS',
                rightMotif: 'gearsPlate',
                ghostNum: '05',
                caption: 'PLATE V · SYSTEMS',
                cardStyle: 'dossier',
                tabPrefix: 'SYS'
            });

            decorateSection(document.getElementById('engagements'), {
                leftMotif: 'fibonacci',
                rightMotif: 'harmonics',
                ghostNum: '06',
                caption: 'Φ RATIO // TIERS',
                marginLeft: 'FIXED-SCOPE',
                marginRight: 'DIRECT TEAM',
                topRule: true,
                cardStyle: 'crosshair'
            });

            decorateSection(document.getElementById('skills'), {
                leftMotif: 'pcb',
                rightMotif: 'wheatstone',
                ghostNum: '07',
                caption: 'LAB-07 // STACK',
                cardStyle: 'brackets'
            });

            decorateSection(document.getElementById('notes'), {
                leftMotif: 'stamp',
                leftArg: 'FIELD NOTES',
                rightMotif: 'ledgerPlate',
                ghostNum: '08',
                caption: 'ARCHIVE // NOTES',
                cardStyle: 'brackets'
            });

            decorateSection(document.getElementById('team'), {
                leftMotif: 'truss',
                rightMotif: 'northScale',
                ghostNum: '09',
                caption: 'STRUCTURAL // TEAM',
                topRule: true
            });

            decorateSection(document.getElementById('contact'), {
                leftMotif: 'calibration',
                rightMotif: 'compass',
                ghostNum: '10',
                caption: 'CALIBRATION // FIT CALL',
                topRule: true,
                cropMarks: true
            });
        }

        // SERVICES PAGE
        if (file === 'services.html') {
            const secs = document.querySelectorAll('main > section');
            decorateSection(secs[0], { leftMotif: 'vernier', rightMotif: 'bauhausArcs', ghostNum: '01', caption: 'SPEC // SERVICES', cropMarks: true });
            decorateSection(secs[1], { rightMotif: 'isometric', leftMotif: 'dotMatrix', cardStyle: 'dossier-telemetry', tabPrefix: 'SVC', grid: true });
            decorateSection(document.getElementById('fit-comparison') || secs[2], { leftMotif: 'oscilloscope', rightMotif: 'harmonics', ghostNum: '02', caption: 'FIT MATRIX', topRule: true });
            decorateSection(secs[3], { leftMotif: 'stamp', leftArg: 'SERVICES', rightMotif: 'compass', topRule: true });
        }

        // SYSTEMS PAGE
        if (file === 'systems.html') {
            const secs = document.querySelectorAll('main > section');
            decorateSection(secs[0], { leftMotif: 'pcb', rightMotif: 'geodesic', ghostNum: '01', caption: 'INDEX // 07 SYSTEMS', cropMarks: true });
            decorateSection(document.getElementById('featured-showcase') || secs[1], { rightMotif: 'chronometer', leftMotif: 'specBar', leftArg: 'BENCHMARKED', cardStyle: 'dossier-telemetry', tabPrefix: 'SYS' });
            decorateSection(document.getElementById('benchmark-ledger') || secs[2], { leftMotif: 'hourglass', rightMotif: 'oscilloscope', ghostNum: '02', caption: 'LEDGER // PROOF', topRule: true, cardStyle: 'crosshair' });
            decorateSection(secs[3], { leftMotif: 'calibration', rightMotif: 'northScale', topRule: true });
        }

        // PROCESS / SPRINTS PAGE
        if (file === 'process.html') {
            decorateSection(document.getElementById('engagement-tracks'), { leftMotif: 'chronometer', rightMotif: 'bauhausArcs', ghostNum: '01', caption: 'TRACKS // SPRINTS', cardStyle: 'dossier-telemetry', tabPrefix: 'TRK' });
            decorateSection(document.getElementById('best-fit-filter'), { leftMotif: 'fibonacci', rightMotif: 'targetRings', ghostNum: '02', caption: 'FIT // CALIBRATION', topRule: true });
            decorateSection(document.getElementById('sprint-cadence'), { leftMotif: 'clockTiming', rightMotif: 'specBar', leftArg: 'WEEKLY CADENCE', ghostNum: '03', caption: 'CLK_0 // CADENCE', grid: true });
            decorateSection(document.getElementById('delivery-sla'), { leftMotif: 'wheatstone', rightMotif: 'truss', ghostNum: '04', caption: 'SLA // GUARANTEES', topRule: true, cardStyle: 'crosshair' });
            decorateSection(document.getElementById('process-faq'), { leftMotif: 'topoLeft', rightMotif: 'protractor', ghostNum: '05', caption: 'FAQ // DIRECT', cardStyle: 'brackets' });
        }

        // RESEARCH / NOTES INDEX PAGE
        if (file === 'research.html') {
            const secs = document.querySelectorAll('main > section');
            decorateSection(secs[0], { leftMotif: 'topoLeft', rightMotif: 'protractor', ghostNum: '01', caption: 'FIELD NOTES', cropMarks: true });
            decorateSection(document.getElementById('featured-essays'), { leftMotif: 'stamp', leftArg: 'RESEARCH', rightMotif: 'ledgerPlate', cardStyle: 'dossier', tabPrefix: 'NOTE' });
            decorateSection(document.getElementById('tradeoff-matrix'), { leftMotif: 'oscilloscope', rightMotif: 'harmonics', ghostNum: '02', caption: 'TRADE-OFFS', topRule: true });
            decorateSection(document.getElementById('verification-harness'), { leftMotif: 'vernier', rightMotif: 'calibration', ghostNum: '03', caption: 'HARNESS // TESTS', grid: true });
        }

        // ABOUT PAGE
        if (file === 'about.html') {
            decorateSection(document.getElementById('studio-thesis'), { leftMotif: 'compass', rightMotif: 'fibonacci', ghostNum: '01', caption: 'THESIS // STUDIO', cropMarks: true });
            decorateSection(document.getElementById('career-timeline'), { leftMotif: 'specBar', leftArg: 'TIMELINE', rightMotif: 'truss', ghostNum: '02', caption: 'EL. // TRACK RECORD', topRule: true });
            decorateSection(document.getElementById('credentials'), { leftMotif: 'dotMatrix', rightMotif: 'hourglass', ghostNum: '03', caption: 'PLATE // CREDENTIALS', cardStyle: 'crosshair' });
            decorateSection(document.getElementById('collaboration-spec'), { leftMotif: 'clockTiming', rightMotif: 'northScale', ghostNum: '04', caption: 'OVERLAP // 4+ HRS EST', topRule: true });
        }

        // SECURITY / PRIVACY / TERMS / 404 PAGES
        if (file === 'security.html') {
            decorateSection(document.getElementById('security-controls'), { leftMotif: 'wheatstone', rightMotif: 'isometric', ghostNum: '01', caption: 'SECURITY // RLS', cropMarks: true, cardStyle: 'dossier', tabPrefix: 'SEC' });
        }
        if (file === 'privacy.html') {
            decorateSection(document.getElementById('privacy-clauses'), { leftMotif: 'stamp', leftArg: 'PRIVACY', rightMotif: 'northScale', ghostNum: '01', caption: 'PRIVACY // POLICY', topRule: true, cardStyle: 'crosshair' });
        }
        if (file === 'terms.html') {
            decorateSection(document.getElementById('terms-clauses'), { leftMotif: 'hourglass', rightMotif: 'bauhausArcs', ghostNum: '01', caption: 'TERMS // STUDIO', topRule: true, cardStyle: 'brackets' });
        }
        if (file === '404.html') {
            decorateSection(document.getElementById('main-content'), { leftMotif: 'geodesic', rightMotif: 'compass', cropMarks: true });
        }

        // ALL 6 INDIVIDUAL FIELD NOTES ARTICLES (notes/*.html)
        if (path.includes('/notes/')) {
            const noteMap = {
                'coordinate-pdf-parsing.html': { leftMotif: 'vernier', rightMotif: 'chronometer', caption: 'NOTE 01 // PDF PARSING' },
                'anti-wrapper-rag-latency.html': { leftMotif: 'oscilloscope', rightMotif: 'clockTiming', caption: 'NOTE 02 // <30MS RAG' },
                'postgres-engine-rls.html': { leftMotif: 'wheatstone', rightMotif: 'isometric', caption: 'NOTE 03 // ENGINE RLS' },
                'arima-chronological-forecasting.html': { leftMotif: 'harmonics', rightMotif: 'topoRight', caption: 'NOTE 04 // FORECASTING' },
                'yolov8-edge-calibration.html': { leftMotif: 'targetRings', rightMotif: 'protractor', caption: 'NOTE 05 // EDGE VISION' },
                'macos-endpoint-persistence.html': { leftMotif: 'pcb', rightMotif: 'calibration', caption: 'NOTE 06 // ENDPOINT' }
            };
            const cfg = noteMap[file] || { leftMotif: 'ledgerPlate', rightMotif: 'compass', caption: 'FIELD NOTE' };
            const band = document.querySelector('main > section');
            decorateSection(band, {
                leftMotif: cfg.leftMotif,
                rightMotif: cfg.rightMotif,
                caption: cfg.caption,
                cropMarks: true,
                topRule: true,
                cardStyle: 'crosshair'
            });
        }

        // FALLBACK: Any remaining undecorated <section> on any page gets subtle editorial framing
        document.querySelectorAll('main > section:not([data-ofl-atelier])').forEach((sec, idx) => {
            if (sec.id === 'hero' || sec.classList.contains('hero')) return;
            decorateSection(sec, {
                topRule: idx % 2 === 0,
                leftMotif: idx % 2 === 0 ? 'dotMatrix' : 'specBar',
                rightMotif: idx % 2 === 0 ? 'bauhausArcs' : 'northScale'
            });
        });

        // GLOBAL FOOTER CALIBRATION TICKS (subtle outer-edge balance on every page)
        const footer = document.querySelector('footer');
        if (footer && footer.dataset.oflAtelier !== '1') {
            footer.dataset.oflAtelier = '1';
            footer.classList.add('ofl-atelier-footer');
        }
    }

    function boot() {
        // Defer one frame after DOMContentLoaded so studio_editorial.js finishes injecting #principles, #workflow, #notes
        requestAnimationFrame(() => {
            setTimeout(runAtelierOrnaments, 60);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
