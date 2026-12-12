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
        },
        'svc-rag-search': {
            viewBox: '0 0 84 56',
            body: `
                <polygon class="ofl-d-ink ofl-d-surface" points="23,12 39,20 39,38 23,46 7,38 7,20"></polygon>
                <line class="ofl-d-ink" x1="23" y1="12" x2="23" y2="29"></line>
                <line class="ofl-d-ink" x1="23" y1="29" x2="39" y2="20"></line>
                <line class="ofl-d-ink" x1="23" y1="29" x2="7" y2="20"></line>
                <g class="ofl-d-float">
                    <circle class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" cx="59" cy="27" r="15"></circle>
                    <circle class="ofl-d-pill-fill" cx="54" cy="24" r="2.2"></circle>
                    <circle class="ofl-d-pill-fill" cx="65" cy="23" r="2.2"></circle>
                    <circle class="ofl-d-pill-fill" cx="60" cy="33" r="2.5"></circle>
                    <line class="ofl-d-pill-ink" x1="54" y1="24" x2="65" y2="23"></line>
                    <line class="ofl-d-pill-ink" x1="65" y1="23" x2="60" y2="33"></line>
                    <line class="ofl-d-pill-ink" x1="54" y1="24" x2="60" y2="33"></line>
                </g>
                <g class="ofl-d-glide">
                    <line class="ofl-d-ink" x1="40" y1="29" x2="45" y2="29"></line>
                </g>
            `
        },
        'svc-mcp-bridge': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="6" y="16" width="24" height="24" rx="7"></rect>
                <circle class="ofl-d-pill-ink" cx="18" cy="28" r="4"></circle>
                <rect class="ofl-d-ink ofl-d-surface" x="54" y="16" width="24" height="24" rx="7"></rect>
                <line class="ofl-d-ink" x1="62" y1="24" x2="70" y2="24"></line>
                <line class="ofl-d-ink" x1="62" y1="32" x2="70" y2="32"></line>
                <g class="ofl-d-glide">
                    <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="34" y="21" width="16" height="14" rx="5"></rect>
                    <line class="ofl-d-ink" x1="30" y1="28" x2="34" y2="28"></line>
                    <line class="ofl-d-ink" x1="50" y1="28" x2="54" y2="28"></line>
                </g>
            `
        },
        'svc-async-bot': {
            viewBox: '0 0 84 56',
            body: `
                <path class="ofl-d-ink ofl-d-surface" d="M 8 13 Q 8 10 11 10 L 43 10 Q 46 10 46 13 L 46 31 Q 46 34 43 34 L 22 34 L 14 41 L 14 34 L 11 34 Q 8 34 8 31 Z"></path>
                <line class="ofl-d-ink" x1="16" y1="19" x2="36" y2="19"></line>
                <line class="ofl-d-ink" x1="16" y1="26" x2="29" y2="26"></line>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-rose ofl-d-ink-stroke" x="42" y="21" width="35" height="25" rx="9"></rect>
                    <g class="ofl-d-bolt">
                        <polyline class="ofl-d-pill-ink" points="61,25 56.5,33.5 62,33.5 57.5,41.5"></polyline>
                    </g>
                </g>
            `
        },
        'svc-pdf-ledger': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="10" width="28" height="36" rx="6"></rect>
                <line class="ofl-d-ink" x1="13" y1="19" x2="29" y2="19"></line>
                <line class="ofl-d-ink" x1="13" y1="26" x2="29" y2="26"></line>
                <line class="ofl-d-ink" x1="13" y1="33" x2="23" y2="33"></line>
                <g class="ofl-d-glide">
                    <path class="ofl-d-ink" d="M 37 28 L 44 28"></path>
                    <polyline class="ofl-d-ink" points="41,24.5 45,28 41,31.5"></polyline>
                </g>
                <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="47" y="13" width="31" height="30" rx="8"></rect>
                <line class="ofl-d-pill-ink" x1="54" y1="22" x2="71" y2="22"></line>
                <line class="ofl-d-pill-ink" x1="54" y1="28" x2="71" y2="28"></line>
                <line class="ofl-d-pill-ink" x1="54" y1="34" x2="64" y2="34"></line>
                <line class="ofl-d-pill-ink" x1="62" y1="18" x2="62" y2="38"></line>
            `
        },
        'svc-tally-erp': {
            viewBox: '0 0 84 56',
            body: `
                <g class="ofl-d-arc-lift">
                    <line class="ofl-d-ink" x1="20" y1="19" x2="64" y2="19"></line>
                    <line class="ofl-d-ink" x1="42" y1="12" x2="42" y2="44"></line>
                    <line class="ofl-d-ink" x1="33" y1="44" x2="51" y2="44"></line>
                </g>
                <rect class="ofl-d-pill ofl-d-sand ofl-d-ink-stroke" x="8" y="23" width="22" height="15" rx="6"></rect>
                <line class="ofl-d-pill-ink" x1="14" y1="30.5" x2="24" y2="30.5"></line>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="54" y="23" width="22" height="15" rx="6"></rect>
                <line class="ofl-d-pill-ink" x1="60" y1="28.5" x2="70" y2="28.5"></line>
                <line class="ofl-d-pill-ink" x1="60" y1="32.5" x2="70" y2="32.5"></line>
            `
        },
        'svc-contract-kyc': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="11" y="9" width="38" height="38" rx="7"></rect>
                <line class="ofl-d-ink" x1="19" y1="19" x2="38" y2="19"></line>
                <line class="ofl-d-ink" x1="19" y1="26" x2="41" y2="26"></line>
                <path class="ofl-d-ink" d="M 19 35 Q 25 32 30 35 T 40 35"></path>
                <g class="ofl-d-float">
                    <circle class="ofl-d-pill ofl-d-coral ofl-d-ink-stroke" cx="61" cy="31" r="14"></circle>
                    <g class="ofl-d-check">
                        <polyline class="ofl-d-pill-ink" points="54.5,31.5 59,36 68,26.5"></polyline>
                    </g>
                </g>
            `
        },
        'svc-rls-vault': {
            viewBox: '0 0 84 56',
            body: `
                <ellipse class="ofl-d-ink ofl-d-surface" cx="27" cy="17" rx="18" ry="6"></ellipse>
                <path class="ofl-d-ink ofl-d-surface" d="M 9 17 L 9 39 C 9 43 45 43 45 39 L 45 17"></path>
                <path class="ofl-d-ink" d="M 9 28 C 9 32 45 32 45 28"></path>
                <g class="ofl-d-tick">
                    <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="48" y="21" width="27" height="23" rx="7"></rect>
                    <path class="ofl-d-ink" d="M 55 21 L 55 17 C 55 12 68 12 68 17 L 68 21"></path>
                    <circle class="ofl-d-pill-fill" cx="61.5" cy="30" r="2.8"></circle>
                    <line class="ofl-d-pill-ink" x1="61.5" y1="33" x2="61.5" y2="38"></line>
                </g>
            `
        },
        'svc-wrapper-rescue': {
            viewBox: '0 0 84 56',
            body: `
                <path class="ofl-d-ink" stroke-dasharray="3.5 3.5" d="M 10 38 C 12 18 26 42 32 18"></path>
                <g class="ofl-d-glide">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="34" y="13" width="42" height="30" rx="15"></rect>
                    <polyline class="ofl-d-pill-ink" points="48,22 54.5,28 48,34"></polyline>
                    <polyline class="ofl-d-pill-ink" points="58,22 64.5,28 58,34"></polyline>
                </g>
                <g class="ofl-d-spark">
                    <path class="ofl-d-ink-fill" d="M 22 10 L 23.4 13 L 26.4 14.4 L 23.4 15.8 L 22 18.8 L 20.6 15.8 L 17.6 14.4 L 20.6 13 Z"></path>
                </g>
            `
        },
        'svc-arima-forecast': {
            viewBox: '0 0 84 56',
            body: `
                <polygon class="ofl-d-pill ofl-d-sand ofl-d-ink-stroke" points="42,27 76,12 76,42"></polygon>
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="12" width="38" height="32" rx="8"></rect>
                <path class="ofl-d-ink" d="M 14 34 Q 22 22 29 29 T 42 26"></path>
                <line class="ofl-d-pill-ink" x1="46" y1="27" x2="72" y2="22"></line>
                <circle class="ofl-d-pill-fill" cx="72" cy="22" r="2.4"></circle>
            `
        },
        'svc-powerbi-dax': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="11" width="30" height="34" rx="7"></rect>
                <line class="ofl-d-ink" x1="16" y1="36" x2="16" y2="27"></line>
                <line class="ofl-d-ink" x1="23" y1="36" x2="23" y2="20"></line>
                <line class="ofl-d-ink" x1="30" y1="36" x2="30" y2="24"></line>
                <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="44" y="11" width="32" height="16" rx="6"></rect>
                <polyline class="ofl-d-pill-ink" points="52,21 59,16 68,20"></polyline>
                <rect class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" x="44" y="31" width="32" height="14" rx="6"></rect>
                <line class="ofl-d-pill-ink" x1="52" y1="38" x2="67" y2="38"></line>
            `
        },
        'svc-yolo-edge': {
            viewBox: '0 0 84 56',
            body: `
                <path class="ofl-d-ink" d="M 9 18 L 9 10 L 17 10 M 67 10 L 75 10 L 75 18 M 9 38 L 9 46 L 17 46 M 67 46 L 75 46 L 75 38"></path>
                <polygon class="ofl-d-ink ofl-d-surface" points="26,22 42,14 58,22 58,37 42,45 26,37"></polygon>
                <polyline class="ofl-d-ink" points="26,22 42,30 58,22"></polyline>
                <line class="ofl-d-ink" x1="42" y1="30" x2="42" y2="45"></line>
                <g class="ofl-d-focus">
                    <circle class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" cx="56" cy="21" r="8"></circle>
                    <circle class="ofl-d-pill-fill" cx="56" cy="21" r="2.2"></circle>
                </g>
            `
        },
        'svc-native-desktop': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="12" width="48" height="33" rx="7"></rect>
                <line class="ofl-d-ink" x1="7" y1="21" x2="55" y2="21"></line>
                <circle class="ofl-d-ink-fill" cx="14" cy="16.5" r="1.5"></circle>
                <circle class="ofl-d-ink-fill" cx="20" cy="16.5" r="1.5"></circle>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="49" y="16" width="27" height="32" rx="7"></rect>
                    <polyline class="ofl-d-pill-ink" points="58,31 61.5,34.5 68,27.5"></polyline>
                    <line class="ofl-d-pill-ink" x1="59" y1="41" x2="66" y2="41"></line>
                </g>
            `
        },
        'sys-fintura': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="10" width="31" height="36" rx="6"></rect>
                <line class="ofl-d-ink" x1="13" y1="19" x2="32" y2="19"></line>
                <line class="ofl-d-ink" x1="13" y1="26" x2="32" y2="26"></line>
                <line class="ofl-d-ink" x1="13" y1="33" x2="26" y2="33"></line>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="43" y="14" width="34" height="28" rx="9"></rect>
                    <polyline class="ofl-d-pill-ink" points="54,22 50,28 54,34"></polyline>
                    <polyline class="ofl-d-pill-ink" points="66,22 70,28 66,34"></polyline>
                    <line class="ofl-d-pill-ink" x1="60" y1="22" x2="60" y2="34"></line>
                </g>
            `
        },
        'sys-gita-rag': {
            viewBox: '0 0 84 56',
            body: `
                <path class="ofl-d-ink ofl-d-surface" d="M 9 16 C 17 13 25 14 31 18 L 31 44 C 25 40 17 39 9 42 Z"></path>
                <path class="ofl-d-ink ofl-d-surface" d="M 53 16 C 45 13 37 14 31 18 L 31 44 C 37 40 45 39 53 42 Z"></path>
                <g class="ofl-d-lens">
                    <circle class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" cx="62" cy="24" r="13"></circle>
                    <circle class="ofl-d-pill-fill" cx="59" cy="21" r="2.2"></circle>
                    <circle class="ofl-d-pill-fill" cx="66" cy="24" r="2.2"></circle>
                    <circle class="ofl-d-pill-fill" cx="59" cy="28" r="2.2"></circle>
                    <line class="ofl-d-pill-ink" x1="59" y1="21" x2="66" y2="24"></line>
                    <line class="ofl-d-pill-ink" x1="66" y1="24" x2="59" y2="28"></line>
                </g>
            `
        },
        'sys-logistics-cv': {
            viewBox: '0 0 84 56',
            body: `
                <polygon class="ofl-d-ink ofl-d-surface" points="10,27 28,17 46,27 46,43 28,51 10,43"></polygon>
                <polyline class="ofl-d-ink" points="10,27 28,35 46,27"></polyline>
                <line class="ofl-d-ink" x1="28" y1="35" x2="28" y2="51"></line>
                <g class="ofl-d-focus">
                    <rect class="ofl-d-pill ofl-d-rose ofl-d-ink-stroke" x="45" y="10" width="31" height="25" rx="9"></rect>
                    <circle class="ofl-d-pill-ink" cx="60.5" cy="22.5" r="6"></circle>
                    <circle class="ofl-d-pill-fill" cx="60.5" cy="22.5" r="2.2"></circle>
                </g>
            `
        },
        'sys-vinayak-bi': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="7" y="13" width="46" height="33" rx="8"></rect>
                <path class="ofl-d-ink" d="M 14 36 C 21 20 31 35 46 21"></path>
                <circle class="ofl-d-ink-fill" cx="14" cy="36" r="2.2"></circle>
                <circle class="ofl-d-ink-fill" cx="46" cy="21" r="2.2"></circle>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-sand ofl-d-ink-stroke" x="49" y="10" width="28" height="30" rx="8"></rect>
                    <line class="ofl-d-pill-ink" x1="57" y1="32" x2="57" y2="25"></line>
                    <line class="ofl-d-pill-ink" x1="63" y1="32" x2="63" y2="18"></line>
                    <line class="ofl-d-pill-ink" x1="69" y1="32" x2="69" y2="22"></line>
                </g>
            `
        },
        'sys-flipbook-3d': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="14" y="11" width="38" height="36" rx="5"></rect>
                <line class="ofl-d-ink" x1="22" y1="21" x2="40" y2="21"></line>
                <line class="ofl-d-ink" x1="22" y1="28" x2="36" y2="28"></line>
                <line class="ofl-d-ink" x1="22" y1="35" x2="42" y2="35"></line>
                <g class="ofl-d-arc-lift">
                    <path class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" d="M 50 11 L 72 22 L 50 47 Z"></path>
                    <line class="ofl-d-pill-ink" x1="55" y1="23" x2="63" y2="25"></line>
                </g>
            `
        },
        'sys-mac-soc': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="13" width="44" height="32" rx="8"></rect>
                <polyline class="ofl-d-ink" points="14,29 21,29 25,21 30,36 35,28 45,28"></polyline>
                <g class="ofl-d-tick">
                    <path class="ofl-d-pill ofl-d-coral ofl-d-ink-stroke" d="M 49 16 L 63 11 L 77 16 L 77 29 C 77 38 69 44 63 46 C 57 44 49 38 49 29 Z"></path>
                    <circle class="ofl-d-pill-fill" cx="63" cy="27" r="3"></circle>
                    <line class="ofl-d-pill-ink" x1="63" y1="30" x2="63" y2="36"></line>
                </g>
            `
        },
        'sys-telegram-bot': {
            viewBox: '0 0 84 56',
            body: `
                <g class="ofl-d-glide">
                    <polygon class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" points="10,27 48,13 38,44 29,33"></polygon>
                    <line class="ofl-d-pill-ink" x1="29" y1="33" x2="48" y2="13"></line>
                </g>
                <g class="ofl-d-orbit">
                    <circle class="ofl-d-ink" cx="62" cy="28" r="14"></circle>
                    <circle class="ofl-d-ink-fill" cx="62" cy="14" r="2.8"></circle>
                    <circle class="ofl-d-ink-fill" cx="73" cy="36" r="2.8"></circle>
                </g>
            `
        },
        'res-coords': {
            viewBox: '0 0 84 56',
            body: `
                <line class="ofl-d-ink" x1="12" y1="12" x2="12" y2="45"></line>
                <line class="ofl-d-ink" x1="12" y1="45" x2="72" y2="45"></line>
                <rect class="ofl-d-pill ofl-d-sand ofl-d-ink-stroke" x="22" y="13" width="24" height="12" rx="4"></rect>
                <rect class="ofl-d-ink ofl-d-surface" x="50" y="13" width="21" height="12" rx="4"></rect>
                <rect class="ofl-d-ink ofl-d-surface" x="22" y="29" width="24" height="11" rx="4"></rect>
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="50" y="29" width="21" height="11" rx="4"></rect>
            `
        },
        'res-antiwrapper': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="16" width="20" height="24" rx="6"></rect>
                <path class="ofl-d-ink" stroke-dasharray="3 3" d="M 32 14 L 50 42"></path>
                <g class="ofl-d-glide">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="44" y="14" width="33" height="28" rx="9"></rect>
                    <g class="ofl-d-bolt">
                        <polyline class="ofl-d-pill-ink" points="62,19 57,28 63,28 58.5,37"></polyline>
                    </g>
                </g>
            `
        },
        'res-rls-policy': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="11" width="44" height="13" rx="4"></rect>
                <rect class="ofl-d-ink ofl-d-surface" x="8" y="31" width="44" height="13" rx="4"></rect>
                <line class="ofl-d-ink" stroke-dasharray="4 3" x1="8" y1="27.5" x2="48" y2="27.5"></line>
                <g class="ofl-d-float">
                    <circle class="ofl-d-pill ofl-d-lavender ofl-d-ink-stroke" cx="62" cy="28" r="14"></circle>
                    <rect class="ofl-d-pill-ink" x="56" y="27" width="12" height="9" rx="2.5"></rect>
                    <path class="ofl-d-pill-ink" d="M 58.5 27 L 58.5 23.5 C 58.5 20.5 65.5 20.5 65.5 23.5 L 65.5 27"></path>
                </g>
            `
        },
        'res-iou-nms': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-ink ofl-d-surface" x="12" y="12" width="36" height="28" rx="6"></rect>
                <rect class="ofl-d-pill ofl-d-coral ofl-d-ink-stroke" x="34" y="16" width="36" height="28" rx="6"></rect>
                <rect class="ofl-d-pill-ink" x="38" y="21" width="8" height="14" rx="2"></rect>
                <circle class="ofl-d-pill-fill" cx="58" cy="30" r="3"></circle>
            `
        },
        'res-leakage-guard': {
            viewBox: '0 0 84 56',
            body: `
                <line class="ofl-d-ink" x1="42" y1="9" x2="42" y2="47"></line>
                <path class="ofl-d-ink ofl-d-surface" d="M 10 38 Q 22 18 35 28"></path>
                <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="48" y="15" width="28" height="26" rx="8"></rect>
                <polyline class="ofl-d-pill-ink" points="56,28 60.5,32.5 69,23"></polyline>
            `
        },
        'res-syscall-trace': {
            viewBox: '0 0 84 56',
            body: `
                <rect class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" x="9" y="14" width="66" height="28" rx="10"></rect>
                <polyline class="ofl-d-pill-ink" points="16,28 26,28 31,19 37,37 43,23 48,31 53,28 68,28"></polyline>
                <circle class="ofl-d-pill-fill" cx="68" cy="28" r="2.5"></circle>
            `
        },
        'abt-direct-commit': {
            viewBox: '0 0 84 56',
            body: `
                <circle class="ofl-d-ink ofl-d-surface" cx="16" cy="28" r="6"></circle>
                <line class="ofl-d-ink" x1="22" y1="28" x2="44" y2="28"></line>
                <path class="ofl-d-ink" d="M 28 28 Q 34 15 44 15"></path>
                <circle class="ofl-d-ink-fill" cx="44" cy="15" r="3.5"></circle>
                <g class="ofl-d-float">
                    <rect class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" x="46" y="18" width="31" height="22" rx="8"></rect>
                    <polyline class="ofl-d-pill-ink" points="55,29 59.5,33.5 68,24.5"></polyline>
                </g>
            `
        },
        'abt-determinism': {
            viewBox: '0 0 84 56',
            body: `
                <circle class="ofl-d-ink ofl-d-surface" cx="19" cy="28" r="10"></circle>
                <line class="ofl-d-ink" x1="31" y1="28" x2="40" y2="28"></line>
                <rect class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" x="42" y="13" width="35" height="30" rx="9"></rect>
                <path class="ofl-d-pill-ink" d="M 54 21 Q 50 21 50 25 L 50 27 L 48 28 L 50 29 L 50 31 Q 50 35 54 35"></path>
                <path class="ofl-d-pill-ink" d="M 65 21 Q 69 21 69 25 L 69 27 L 71 28 L 69 29 L 69 31 Q 69 35 65 35"></path>
            `
        },
        'abt-overlap-globe': {
            viewBox: '0 0 84 56',
            body: `
                <circle class="ofl-d-ink ofl-d-surface" cx="42" cy="28" r="18"></circle>
                <ellipse class="ofl-d-ink" cx="42" cy="28" rx="9" ry="18"></ellipse>
                <line class="ofl-d-ink" x1="24" y1="28" x2="60" y2="28"></line>
                <g class="ofl-d-float">
                    <circle class="ofl-d-pill ofl-d-apricot ofl-d-ink-stroke" cx="25" cy="19" r="6"></circle>
                    <circle class="ofl-d-pill ofl-d-cyan ofl-d-ink-stroke" cx="59" cy="20" r="6"></circle>
                    <circle class="ofl-d-pill ofl-d-mint ofl-d-ink-stroke" cx="48" cy="40" r="6"></circle>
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
