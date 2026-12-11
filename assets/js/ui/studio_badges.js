/* ==========================================================================
   OPENFRONTIER LABS — EDITORIAL DUOTONE VECTOR BADGE SYSTEM
   11 custom Wispr-inspired ink + multi-pastel emblems across Verified Impact,
   Core Pillars, and Engagement Tiers with adaptive Dark/Light ink contrast
   and bespoke card-hover micro-animations.
   ========================================================================== */

(function () {
    const BADGES = {
        'pdf-throughput': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="10" width="28" height="36" rx="6"></rect>
                <line class="ofl-d-ink" x1="14" y1="20" x2="28" y2="20"></line>
                <line class="ofl-d-ink" x1="14" y1="27" x2="26" y2="27"></line>
                <line class="ofl-d-ink" x1="14" y1="34" x2="22" y2="34"></line>
                <g class="ofl-d-glide">
                    <path class="ofl-d-ink" d="M 31 14 Q 42 7 49 14"></path>
                    <polyline class="ofl-d-ink" points="45,10 50,14 45,18"></polyline>
                </g>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="42" y="18" width="35" height="27" rx="8"></rect>
                <polyline class="ofl-d-pill-ink ofl-d-spark" points="56,24 52,32 58,32 54,40"></polyline>
                <line class="ofl-d-pill-ink" x1="63" y1="27" x2="71" y2="27"></line>
                <line class="ofl-d-pill-ink" x1="63" y1="33" x2="71" y2="33"></line>
                <line class="ofl-d-pill-ink" x1="63" y1="39" x2="68" y2="39"></line>
            `
        },
        'rag-latency': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="6" y="13" width="32" height="30" rx="10"></rect>
                <g class="ofl-d-bars">
                    <line class="ofl-d-pill-ink ofl-bar-1" x1="14" y1="23" x2="14" y2="33"></line>
                    <line class="ofl-d-pill-ink ofl-bar-2" x1="19.5" y1="19" x2="19.5" y2="37"></line>
                    <line class="ofl-d-pill-ink ofl-bar-3" x1="25" y1="21" x2="25" y2="35"></line>
                    <line class="ofl-d-pill-ink ofl-bar-4" x1="30.5" y1="24" x2="30.5" y2="32"></line>
                </g>
                <path class="ofl-d-ink" d="M 39 28 L 47 28"></path>
                <polyline class="ofl-d-ink" points="44,24.5 47.5,28 44,31.5"></polyline>
                <rect class="ofl-d-ink ofl-d-surface" x="49" y="13" width="29" height="30" rx="10"></rect>
                <g class="ofl-d-lens">
                    <circle class="ofl-d-ink" cx="61" cy="27" r="6"></circle>
                    <line class="ofl-d-ink" x1="65.5" y1="31.5" x2="70" y2="36"></line>
                </g>
                <path class="ofl-d-ink-fill ofl-d-spark" d="M 71 19 L 72.2 21.8 L 75 23 L 72.2 24.2 L 71 27 L 69.8 24.2 L 67 23 L 69.8 21.8 Z"></path>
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
                <g class="ofl-d-glide">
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
                <g class="ofl-d-lens">
                    <path class="ofl-d-pill-ink" d="M 28 28 Q 42 18 56 28 Q 42 38 28 28 Z"></path>
                    <circle class="ofl-d-pill-fill" cx="42" cy="28" r="3.4"></circle>
                </g>
                <circle class="ofl-d-ink-fill ofl-d-spark" cx="62" cy="11" r="2.2"></circle>
            `
        },
        'pillar-ai': {
            viewBox: '0 0 84 56',
            body: `
                <g class="ofl-d-orbit">
                    <path class="ofl-d-ink" d="M 22 15 A 22 22 0 1 1 21 40"></path>
                    <polyline class="ofl-d-ink" points="16,13 23,14.5 21,21"></polyline>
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
                <path class="ofl-d-ink ofl-d-glide" d="M 20 17 Q 31 6 42 16 Q 53 6 64 16"></path>
                <polyline class="ofl-d-ink ofl-d-glide" points="60,13 65,16.5 60,19.5"></polyline>
                <g class="ofl-d-hop ofl-hop-1">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="8" y="23" width="20" height="22" rx="6"></rect>
                    <line class="ofl-d-pill-ink" x1="13" y1="30" x2="23" y2="30"></line>
                    <line class="ofl-d-pill-ink" x1="13" y1="35" x2="21" y2="35"></line>
                    <line class="ofl-d-pill-ink" x1="13" y1="40" x2="18" y2="40"></line>
                </g>
                <g class="ofl-d-hop ofl-hop-2">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="32" y="23" width="20" height="22" rx="6"></rect>
                    <line class="ofl-d-pill-ink" x1="38" y1="39" x2="38" y2="34"></line>
                    <line class="ofl-d-pill-ink" x1="42" y1="39" x2="42" y2="29"></line>
                    <line class="ofl-d-pill-ink" x1="46" y1="39" x2="46" y2="32"></line>
                </g>
                <g class="ofl-d-hop ofl-hop-3">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="56" y="23" width="20" height="22" rx="6"></rect>
                    <circle class="ofl-d-pill-ink" cx="66" cy="34" r="5"></circle>
                    <line class="ofl-d-pill-ink" x1="66" y1="34" x2="69" y2="31"></line>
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
                <polyline class="ofl-d-pill-ink ofl-d-spark" points="34,29 40,34 51,22"></polyline>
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
                    <line class="ofl-d-ink" x1="8" y1="21" x2="21" y2="21"></line>
                    <line class="ofl-d-ink" x1="12" y1="28" x2="21" y2="28"></line>
                    <line class="ofl-d-ink" x1="8" y1="35" x2="21" y2="35"></line>
                </g>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="25" y="15" width="46" height="26" rx="13"></rect>
                <polyline class="ofl-d-pill-ink ofl-d-glide" points="39,22 46,28 39,34"></polyline>
                <polyline class="ofl-d-pill-ink ofl-d-glide" points="49,22 56,28 49,34"></polyline>
                <path class="ofl-d-ink-fill ofl-d-spark" d="M 73 9 L 74.5 12.5 L 78 14 L 74.5 15.5 L 73 19 L 71.5 15.5 L 68 14 L 71.5 12.5 Z"></path>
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
                <path class="ofl-d-ink-fill ofl-d-spark" d="M 22 10 L 23.4 13 L 26.4 14.4 L 23.4 15.8 L 22 18.8 L 20.6 15.8 L 17.6 14.4 L 20.6 13 Z"></path>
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
