/* ==========================================================================
   OPENFRONTIER LABS — EDITORIAL STUDIO CONTROLLER (ANTHROPIC × WISPR)
   Sets Editorial Serif + Italic typography, syncs [Cream | Obsidian] navbar pill
   with theme-preference storage, styles Shipped Systems matte pastel cards,
   and adds subtle scroll-linked glide animation.
   ========================================================================== */

(function () {
    const KEY = 'studio-theme-preference';
    const saved = localStorage.getItem(KEY) || 'light';
    if (saved === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }
})();

document.addEventListener('DOMContentLoaded', () => {
    const KEY = 'studio-theme-preference';

    // 1. Replace typing-text / identity block with Anthropic × Wispr Editorial Serif header
    const identityEl = document.getElementById('hero-identity') || document.getElementById('typing-text');
    if (identityEl) {
        const editorialHeader = document.createElement('div');
        editorialHeader.className = 'editorial-hero-header';
        editorialHeader.innerHTML = `
            <span class="editorial-eyebrow"><span class="editorial-eyebrow-dot" aria-hidden="true"></span> OPENFRONTIER LABS · AI &amp; DATA STUDIO</span>
            <h1 class="editorial-hero-title">
                Deterministic systems,<br><em>engineered to scale.</em>
            </h1>
        `;
        identityEl.parentNode.replaceChild(editorialHeader, identityEl);
    }

    // 2. Apply editorial serif + italic rhythm to section headings
    const sectionTitles = {
        '#benchmarks .section-title': 'Verified <em>Impact</em>',
        '#pillars .section-title': 'Core <em>Pillars</em>',
        '#projects .section-title': 'Shipped <em>Systems</em>',
        '#engagements .section-title': 'Engagement <em>Tiers</em>',
        '#skills .section-title': 'Core <em>Stack</em>',
        '#founder .section-title': 'Engineering <em>Lead</em>',
        '#contact .section-title': 'Book <em>Audit</em>'
    };
    Object.entries(sectionTitles).forEach(([sel, html]) => {
        const el = document.querySelector(sel);
        if (el) el.innerHTML = html;
    });

    // 3. Inject Wispr-style [Cream | Obsidian] navbar mode pill synced with #theme-toggle-btn
    const logoContainer = document.querySelector('.navbar .logo-container');
    if (logoContainer) {
        const switcher = document.createElement('div');
        switcher.className = 'studio-ed-switcher';
        switcher.setAttribute('role', 'group');
        switcher.setAttribute('aria-label', 'Color theme switcher');
        switcher.innerHTML = `
            <button type="button" class="studio-ed-tab" data-mode="light">Cream</button>
            <button type="button" class="studio-ed-tab" data-mode="dark">Obsidian</button>
        `;
        logoContainer.appendChild(switcher);

        const syncTabs = () => {
            const isLight = document.body.classList.contains('light-mode');
            switcher.querySelectorAll('.studio-ed-tab').forEach((btn) => {
                const match = (btn.dataset.mode === 'light' && isLight) || (btn.dataset.mode === 'dark' && !isLight);
                btn.classList.toggle('is-active', match);
            });
            localStorage.setItem(KEY, isLight ? 'light' : 'dark');
            if (window.updateGridTheme) window.updateGridTheme();
        };

        switcher.addEventListener('click', (e) => {
            const btn = e.target.closest('.studio-ed-tab');
            if (!btn) return;
            const wantLight = btn.dataset.mode === 'light';
            if (wantLight) {
                document.body.classList.add('light-mode');
            } else {
                document.body.classList.remove('light-mode');
            }
            syncTabs();
        });

        const obs = new MutationObserver(syncTabs);
        obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        syncTabs();
    }

    // 4. Pastel asymmetric cards + subtle horizontal glide on Wispr matte Shipped Systems band
    const PALETTE_CLASSES = [
        'wispr-apricot',
        'wispr-coral',
        'wispr-lavender',
        'wispr-mint',
        'wispr-sand',
        'wispr-sky'
    ];
    const cards = Array.from(document.querySelectorAll('#projects-container > div'));
    cards.forEach((card, i) => {
        card.classList.add(PALETTE_CLASSES[i % PALETTE_CLASSES.length]);
    });

    const projectGrid = document.getElementById('projects-container');
    const projectsBand = document.getElementById('projects');
    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (projectGrid && projectsBand && !reducedMotion) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (ticking || window.innerWidth < 900) return;
            ticking = true;
            requestAnimationFrame(() => {
                const rect = projectsBand.getBoundingClientRect();
                const vh = window.innerHeight || 900;
                if (rect.bottom > 0 && rect.top < vh) {
                    const progress = ((vh - rect.top) / (vh + rect.height)) - 0.5;
                    cards.forEach((card, idx) => {
                        const row = Math.floor(idx / 2);
                        const dir = row % 2 === 0 ? -1 : 1;
                        const shiftX = (progress * 26 * dir).toFixed(1);
                        card.style.setProperty('--ed-glide', `${shiftX}px`);
                        if (!card.matches(':hover')) {
                            card.style.transform = `translateX(${shiftX}px)`;
                        }
                    });
                }
                ticking = false;
            });
        }, { passive: true });
    }
});
