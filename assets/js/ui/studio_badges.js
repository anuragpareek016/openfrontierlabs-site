/* ==========================================================================
   OPENFRONTIER LABS — EDITORIAL DUOTONE VECTOR BADGE SYSTEM
   11 custom Wispr-inspired ink + multi-pastel emblems across Verified Impact,
   Core Pillars, and Engagement Tiers with adaptive Dark/Light ink contrast,
   clean SVG paint order, and synchronized card-hover micro-animations.
   ========================================================================== */

(function () {
    const BADGES = {
        'pdf-throughput': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="12" width="27" height="34" rx="6"></rect>
                <line class="ofl-d-ink" x1="14" y1="22" x2="27" y2="22"></line>
                <line class="ofl-d-ink" x1="14" y1="29" x2="25" y2="29"></line>
                <line class="ofl-d-ink" x1="14" y1="36" x2="21" y2="36"></line>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="42" y="19" width="35" height="27" rx="8"></rect>
                <g class="ofl-d-bolt">
                    <polyline class="ofl-d-pill-ink" points="56.5,24.5 52,32.5 58,32.5 53.5,40.5"></polyline>
                </g>
                <line class="ofl-d-pill-ink" x1="63" y1="28" x2="71" y2="28"></line>
                <line class="ofl-d-pill-ink" x1="63" y1="33.5" x2="71" y2="33.5"></line>
                <line class="ofl-d-pill-ink" x1="63" y1="39" x2="68" y2="39"></line>
                <g class="ofl-d-arc-lift">
                    <path class="ofl-d-ink" d="M 28 11 Q 43 2 57 12.5"></path>
                    <polyline class="ofl-d-ink" points="55.4,7.1 57,12.5 51.4,12.5"></polyline>
                </g>
            `
        },
        'rag-latency': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="5" y="13" width="30" height="30" rx="9"></rect>
                <g class="ofl-d-bars">
                    <line class="ofl-d-pill-ink ofl-bar-1" x1="12.5" y1="23" x2="12.5" y2="33"></line>
                    <line class="ofl-d-pill-ink ofl-bar-2" x1="17.5" y1="19" x2="17.5" y2="37"></line>
                    <line class="ofl-d-pill-ink ofl-bar-3" x1="22.5" y1="21" x2="22.5" y2="35"></line>
                    <line class="ofl-d-pill-ink ofl-bar-4" x1="27.5" y1="24" x2="27.5" y2="32"></line>
                </g>
                <rect class="ofl-d-ink ofl-d-surface" x="49" y="13" width="30" height="30" rx="9"></rect>
                <g class="ofl-d-glide">
                    <line class="ofl-d-ink" x1="37" y1="28" x2="44.2" y2="28"></line>
                    <polyline class="ofl-d-ink" points="41.2,24.5 45,28 41.2,31.5"></polyline>
                </g>
                <g class="ofl-d-lens">
                    <circle class="ofl-d-ink" cx="61.5" cy="27.5" r="5.8"></circle>
                    <line class="ofl-d-ink" x1="66" y1="32" x2="70.5" y2="36.5"></line>
                </g>
                <g class="ofl-d-spark">
                    <path class="ofl-d-ink-fill" d="M 71.5 18.5 L 72.7 21.3 L 75.5 22.5 L 72.7 23.7 L 71.5 26.5 L 70.3 23.7 L 67.5 22.5 L 70.3 21.3 Z"></path>
                </g>
            `
        },
        'fleet-forecast': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="13" width="49" height="34" rx="8"></rect>
                <polyline class="ofl-d-ink" points="14,38 25,29 34,34 48,21"></polyline>
                <circle class="ofl-d-ink-fill" cx="14" cy="38" r="2.2"></circle>
                <circle class="ofl-d-ink-fill" cx="25" cy="29" r="2.2"></circle>
                <circle class="ofl-d-ink-fill" cx="34" cy="34" r="2.2"></circle>
                <circle class="ofl-d-ink-fill" cx="48" cy="21" r="2.4"></circle>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="50" y="7" width="27" height="27" rx="13.5"></rect>
                    <line class="ofl-d-pill-ink" x1="59" y1="20.5" x2="68" y2="20.5"></line>
                    <line class="ofl-d-pill-ink" x1="63.5" y1="16" x2="63.5" y2="25"></line>
                </g>
            `
        },
        'edge-vision': {
            viewBox: '0 0 84 56',
            body: `
                <path class="ofl-d-ink" d="M 10 20 L 10 11 L 19 11"></path>
                <path class="ofl-d-ink" d="M 65 11 L 74 11 L 74 20"></path>
                <path class="ofl-d-ink" d="M 10 36 L 10 45 L 19 45"></path>
                <path class="ofl-d-ink" d="M 65 45 L 74 45 L 74 36"></path>
                <rect class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" x="20" y="15" width="44" height="26" rx="9"></rect>
                <g class="ofl-d-focus">
                    <path class="ofl-d-pill-ink" d="M 28 28 Q 42 18 56 28 Q 42 38 28 28 Z"></path>
                    <circle class="ofl-d-pill-fill ofl-d-pupil" cx="42" cy="28" r="3.4"></circle>
                </g>
            `
        },
        'pillar-ai': {
            viewBox: '0 0 84 56',
            body: `
                <g class="ofl-d-orbit">
                    <path class="ofl-d-ink" d="M 57.9 12.1 A 22.5 22.5 0 1 1 29.1 9.6"></path>
                    <polyline class="ofl-d-ink" points="23.4,9.3 29.1,9.6 27.4,15.1"></polyline>
                </g>
                <rect class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" x="25" y="18" width="34" height="20" rx="10"></rect>
                <g class="ofl-d-bars">
                    <line class="ofl-d-pill-ink ofl-bar-1" x1="34" y1="24" x2="34" y2="32"></line>
                    <line class="ofl-d-pill-ink ofl-bar-2" x1="39.5" y1="22" x2="39.5" y2="34"></line>
                    <line class="ofl-d-pill-ink ofl-bar-3" x1="45" y1="22" x2="45" y2="34"></line>
                    <line class="ofl-d-pill-ink ofl-bar-4" x1="50.5" y1="24" x2="50.5" y2="32"></line>
                </g>
            `
        },
        'pillar-pdf': {
            viewBox: '0 0 84 56',
            body: `
                <path class="ofl-d-ink ofl-d-surface" d="M 11 10 L 39 10 L 47 18 L 47 45 Q 47 47 45 47 L 13 47 Q 11 47 11 45 Z"></path>
                <polyline class="ofl-d-ink" points="39,10 39,18 47,18"></polyline>
                <line class="ofl-d-ink" x1="18" y1="23" x2="35" y2="23"></line>
                <line class="ofl-d-ink" x1="18" y1="30" x2="39" y2="30"></line>
                <line class="ofl-d-ink" x1="18" y1="37" x2="31" y2="37"></line>
                <g class="ofl-d-tick">
                    <path class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" d="M 46 20 L 60 15 L 74 20 L 74 32 C 74 40 66 45 60 47 C 54 45 46 40 46 32 Z"></path>
                    <circle class="ofl-d-pill-fill" cx="60" cy="29" r="3"></circle>
                    <line class="ofl-d-pill-ink" x1="60" y1="32" x2="60" y2="37"></line>
                </g>
            `
        },
        'pillar-bi': {
            viewBox: '0 0 84 56',
            body: `
                <g class="ofl-d-arc-lift">
                    <path class="ofl-d-ink" d="M 18 15 Q 30 5 42 15 Q 54 5 66 15"></path>
                    <polyline class="ofl-d-ink" points="64.7,9.5 66,15 60.4,14.7"></polyline>
                </g>
                <g class="ofl-d-hop ofl-hop-1">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="8" y="24" width="20" height="21" rx="6"></rect>
                    <line class="ofl-d-pill-ink" x1="13" y1="31" x2="23" y2="31"></line>
                    <line class="ofl-d-pill-ink" x1="13" y1="35.5" x2="21" y2="35.5"></line>
                    <line class="ofl-d-pill-ink" x1="13" y1="40" x2="18" y2="40"></line>
                </g>
                <g class="ofl-d-hop ofl-hop-2">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="32" y="24" width="20" height="21" rx="6"></rect>
                    <line class="ofl-d-pill-ink" x1="38" y1="39.5" x2="38" y2="34.5"></line>
                    <line class="ofl-d-pill-ink" x1="42" y1="39.5" x2="42" y2="30"></line>
                    <line class="ofl-d-pill-ink" x1="46" y1="39.5" x2="46" y2="33"></line>
                </g>
                <g class="ofl-d-hop ofl-hop-3">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="56" y="24" width="20" height="21" rx="6"></rect>
                    <circle class="ofl-d-pill-ink" cx="66" cy="34.5" r="4.8"></circle>
                    <line class="ofl-d-pill-ink" x1="66" y1="34.5" x2="69" y2="31.5"></line>
                </g>
            `
        },
        'pillar-edge': {
            viewBox: '0 0 84 56',
            body: `
                <line class="ofl-d-ink" x1="33" y1="8" x2="33" y2="14"></line>
                <line class="ofl-d-ink" x1="42" y1="8" x2="42" y2="14"></line>
                <line class="ofl-d-ink" x1="51" y1="8" x2="51" y2="14"></line>
                <line class="ofl-d-ink" x1="33" y1="42" x2="33" y2="48"></line>
                <line class="ofl-d-ink" x1="42" y1="42" x2="42" y2="48"></line>
                <line class="ofl-d-ink" x1="51" y1="42" x2="51" y2="48"></line>
                <line class="ofl-d-ink" x1="17" y1="22" x2="23" y2="22"></line>
                <line class="ofl-d-ink" x1="17" y1="34" x2="23" y2="34"></line>
                <line class="ofl-d-ink" x1="61" y1="22" x2="67" y2="22"></line>
                <line class="ofl-d-ink" x1="61" y1="34" x2="67" y2="34"></line>
                <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="23" y="14" width="38" height="28" rx="9"></rect>
                <g class="ofl-d-check">
                    <polyline class="ofl-d-pill-ink" points="34,29 40,34 51,22"></polyline>
                </g>
            `
        },
        'tier-audit': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="9" y="10" width="38" height="36" rx="7"></rect>
                <line class="ofl-d-ink" x1="17" y1="20" x2="36" y2="20"></line>
                <line class="ofl-d-ink" x1="17" y1="28" x2="32" y2="28"></line>
                <line class="ofl-d-ink" x1="17" y1="36" x2="28" y2="36"></line>
                <g class="ofl-d-tick">
                    <line class="ofl-d-ink" x1="58" y1="11" x2="58" y2="15"></line>
                    <line class="ofl-d-ink" x1="53" y1="11" x2="63" y2="11"></line>
                    <circle class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" cx="58" cy="30" r="15"></circle>
                    <polyline class="ofl-d-pill-ink" points="58,22 58,30 64.5,33"></polyline>
                </g>
            `
        },
        'tier-sprint': {
            viewBox: '0 0 84 56',
            body: `
                <g class="ofl-d-glide">
                    <line class="ofl-d-ink" x1="8" y1="21" x2="20" y2="21"></line>
                    <line class="ofl-d-ink" x1="11" y1="28" x2="20" y2="28"></line>
                    <line class="ofl-d-ink" x1="8" y1="35" x2="20" y2="35"></line>
                </g>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="24" y="15" width="46" height="26" rx="13"></rect>
                <g class="ofl-d-glide">
                    <polyline class="ofl-d-pill-ink" points="39,22 45.5,28 39,34"></polyline>
                    <polyline class="ofl-d-pill-ink" points="48.5,22 55,28 48.5,34"></polyline>
                </g>
                <g class="ofl-d-spark">
                    <path class="ofl-d-ink-fill" d="M 74 8 L 75.4 11.2 L 78.6 12.6 L 75.4 14 L 74 17.2 L 72.6 14 L 69.4 12.6 L 72.6 11.2 Z"></path>
                </g>
            `
        },
        'tier-build': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="10" y="25" width="38" height="21" rx="7"></rect>
                <circle class="ofl-d-ink-fill" cx="19" cy="35.5" r="2.2"></circle>
                <line class="ofl-d-ink" x1="25" y1="35.5" x2="36" y2="35.5"></line>
                <g class="ofl-d-hop ofl-hop-1">
                    <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="34" y="10" width="40" height="23" rx="8"></rect>
                    <polyline class="ofl-d-pill-ink" points="44,22 50,26 60,16"></polyline>
                    <circle class="ofl-d-pill-fill" cx="65" cy="24" r="2"></circle>
                </g>
                <g class="ofl-d-spark">
                    <path class="ofl-d-ink-fill" d="M 21 10 L 22.4 13 L 25.4 14.4 L 22.4 15.8 L 21 18.8 L 19.6 15.8 L 16.6 14.4 L 19.6 13 Z"></path>
                </g>
            `
        },
        'service-mcp': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="16" width="24" height="24" rx="8"></rect>
                <circle class="ofl-d-ink" cx="19" cy="28" r="4.5"></circle>
                <g class="ofl-d-glide">
                    <line class="ofl-d-ink" x1="33.5" y1="28" x2="44.2" y2="28"></line>
                    <polyline class="ofl-d-ink" points="41.2,24.5 45,28 41.2,31.5"></polyline>
                </g>
                <rect class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" x="48" y="13" width="29" height="30" rx="9"></rect>
                <polyline class="ofl-d-pill-ink" points="56,23.5 62.5,23.5 62.5,32.5 69,32.5"></polyline>
                <circle class="ofl-d-pill-fill" cx="56" cy="23.5" r="2.2"></circle>
                <circle class="ofl-d-pill-fill" cx="69" cy="32.5" r="2.2"></circle>
            `
        },
        'service-rescue': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="15" width="44" height="29" rx="8"></rect>
                <polyline class="ofl-d-ink" points="14,29.5 21,29.5 24.5,22.5 29.5,35.5 33.5,28 41,28"></polyline>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="47" y="10" width="29" height="26" rx="8"></rect>
                <g class="ofl-d-bolt">
                    <polyline class="ofl-d-pill-ink" points="62,15.5 58,22.5 63.5,22.5 59.5,29.5"></polyline>
                </g>
            `
        },
        'service-android': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="14" y="9" width="32" height="38" rx="7"></rect>
                <line class="ofl-d-ink" x1="26" y1="14" x2="34" y2="14"></line>
                <line class="ofl-d-ink" x1="21" y1="22" x2="32" y2="22"></line>
                <line class="ofl-d-ink" x1="21" y1="29" x2="30" y2="29"></line>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="38" y="17" width="34" height="24" rx="8"></rect>
                    <polyline class="ofl-d-pill-ink" points="49,25 45,29 49,33"></polyline>
                    <polyline class="ofl-d-pill-ink" points="61,25 65,29 61,33"></polyline>
                    <line class="ofl-d-pill-ink" x1="56.5" y1="24" x2="53.5" y2="34"></line>
                </g>
            `
        }
    };

    function createBadgeHTML(name, extraClass = '') {
        const def = BADGES[name];
        if (!def) return '';
        const cls = extraClass ? `ofl-duotone-badge ${extraClass}` : 'ofl-duotone-badge';
        return `<svg class="${cls}" data-badge="${name}" viewBox="${def.viewBox}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${def.body}</svg>`;
    }

    function hydrateAll() {
        document.querySelectorAll('[data-ofl-badge]').forEach((slot) => {
            const key = slot.getAttribute('data-ofl-badge');
            const html = createBadgeHTML(key);
            if (html) slot.innerHTML = html;
        });
    }

    window.OFLBadges = {
        getHTML: createBadgeHTML,
        hydrate: hydrateAll
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hydrateAll);
    } else {
        hydrateAll();
    }
})();
