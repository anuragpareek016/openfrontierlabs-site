/* ==========================================================================
   OPENFRONTIER LABS — LIQUID CONCAVE NOTCH FLOATING NAVBAR CONTROLLER
   Mounts architectural icon+label navigation items, a true transparent
   cubic-Bezier SVG concave pocket backdrop, elevated floating active orb,
   spring hover tracking, and cross-page navigation continuity.
   ========================================================================== */

(function () {
    const NAV_ICONS = {
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.2 L12 4.2 L19.5 10.2 V18.5 C19.5 19.6 18.6 20.5 17.5 20.5 H6.5 C5.4 20.5 4.5 19.6 4.5 18.5 Z"></path><path d="M9.6 20.5 V14.6 C9.6 13.7 10.3 13 11.2 13 H12.8 C13.7 13 14.4 13.7 14.4 14.6 V20.5"></path></svg>',
        services: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 L14.1 9.4 L20 11.5 L14.1 13.6 L12 19.5 L9.9 13.6 L4 11.5 L9.9 9.4 Z"></path><path d="M18.5 4.2 V7.2 M17 5.7 H20"></path></svg>',
        systems: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.8 L19.5 7.8 L12 11.8 L4.5 7.8 Z"></path><path d="M4.5 12.2 L12 16.2 L19.5 12.2"></path><path d="M4.5 16.5 L12 20.5 L19.5 16.5"></path></svg>',
        sprints: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"></circle><path d="M12 9.5 V13.2 L14.6 14.8"></path><path d="M9.5 3.5 H14.5"></path></svg>',
        research: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"></circle><path d="M15.6 15.6 L20 20"></path></svg>',
        about: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8.2" r="3.6"></circle><path d="M5.2 19.6 C5.2 16 8.2 13.8 12 13.8 C15.8 13.8 18.8 16 18.8 19.6 Z"></path></svg>',
        audit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 4.2 L10.2 14.5"></path><path d="M20.5 4.2 L13.8 20.2 L10.2 14.5 L4.5 10.9 Z"></path></svg>'
    };

    function pickIconKey(anchor) {
        const href = (anchor.getAttribute('href') || '').toLowerCase();
        const txt = (anchor.textContent || '').trim().toLowerCase();
        if (href.includes('#contact') || txt.includes('audit') || txt.includes('call')) return 'audit';
        if (href.includes('services') || txt.includes('service')) return 'services';
        if (href.includes('systems') || txt.includes('system')) return 'systems';
        if (href.includes('process') || txt.includes('sprint')) return 'sprints';
        if (href.includes('research') || txt.includes('note')) return 'research';
        if (href.includes('about') || txt.includes('about')) return 'about';
        return 'home';
    }

    document.addEventListener('DOMContentLoaded', () => {
        const navbar = document.querySelector('.navbar');
        const navLinksEl = navbar?.querySelector('.nav-links');
        if (!navbar || !navLinksEl) return;

        // Add subtle OpenFrontier Labs wordmark beside navbar logo mark if missing
        const brandPill = navbar.querySelector('.logo.studio-brand-pill');
        if (brandPill && !brandPill.querySelector('.ofl-nav-wordmark')) {
            const wm = document.createElement('span');
            wm.className = 'ofl-nav-wordmark';
            wm.textContent = 'OpenFrontier Labs';
            brandPill.appendChild(wm);
        }

        const links = Array.from(navLinksEl.querySelectorAll('a'));
        if (!links.length) return;

        // Upgrade anchors with minimal outline icon + label structure
        const items = links.map((a, index) => {
            const labelText = (a.textContent || '').trim();
            const iconKey = pickIconKey(a);
            const iconSvg = NAV_ICONS[iconKey] || NAV_ICONS.home;
            a.classList.add('ofl-nav-item');
            a.dataset.navIdx = String(index);
            const normalizedLabel = (labelText === 'Book Audit' || labelText === 'Book Call')
                ? 'Book Call'
                : labelText === 'Research'
                    ? 'Notes'
                    : labelText;
            a.innerHTML = `
                <span class="ofl-nav-icon" aria-hidden="true">${iconSvg}</span>
                <span class="ofl-nav-label">${normalizedLabel}</span>
            `;
            return { el: a, iconKey, iconSvg, idx: index };
        });

        // Mobile drawer footer with Book Call CTA, Email & Theme toggle (eliminates blank space on mobile)
        if (!navLinksEl.querySelector('.ofl-mobile-nav-footer')) {
            const mobFooter = document.createElement('li');
            mobFooter.className = 'ofl-mobile-nav-footer';
            const isNotesPage = window.location.pathname.includes('/notes/');
            const navBasePrefix = document.body.dataset.oflAbs === '1' ? '/' : (isNotesPage ? '../' : '');
            const contactHref = (window.location.pathname.endsWith('index.html') || window.location.pathname === '/')
                ? '#contact'
                : `${navBasePrefix}index.html#contact`;
            mobFooter.innerHTML = `
                <a href="${contactHref}" class="ofl-mobile-cta">Book 20-Min Fit Call →</a>
                <div class="ofl-mobile-meta-row">
                    <a href="mailto:anuragpareek@openfrontierlabs.tech" class="ofl-mobile-mail">anuragpareek@openfrontierlabs.tech</a>
                    <button type="button" class="ofl-mobile-theme-btn" data-ofl-theme-toggle="1" aria-label="Toggle site theme">
                        <span class="ofl-theme-toggle-text">Switch Theme</span>
                    </button>
                </div>
            `;
            navLinksEl.appendChild(mobFooter);
            mobFooter.querySelector('.ofl-mobile-cta')?.addEventListener('click', () => {
                navLinksEl.classList.remove('active');
                navbar.querySelector('.hamburger')?.classList.remove('active');
            });
        }

        // Inject true-transparent concave cutout SVG backdrop + elevated floating circular orb
        const svgNS = 'http://www.w3.org/2000/svg';
        const notchSvg = document.createElementNS(svgNS, 'svg');
        notchSvg.setAttribute('class', 'ofl-nav-notch-svg');
        notchSvg.setAttribute('aria-hidden', 'true');
        notchSvg.setAttribute('overflow', 'visible');
        const notchPath = document.createElementNS(svgNS, 'path');
        notchPath.setAttribute('class', 'ofl-nav-notch-path');
        notchSvg.appendChild(notchPath);

        const orb = document.createElement('div');
        orb.className = 'ofl-nav-orb';
        orb.setAttribute('aria-hidden', 'true');

        navbar.insertBefore(notchSvg, navbar.firstChild);
        navbar.insertBefore(orb, navLinksEl);
        navbar.classList.add('ofl-notch-ready');

        const HOME_BAR_Y = 22;
        const BAR_H = 62;
        const BAR_R = 24;
        const CRADLE_W = 40;
        const CRADLE_D = 26;

        let activeItem = items.find((it) => it.el.classList.contains('is-current-page') || it.el.classList.contains('active')) || items[0];
        let hoveredItem = null;
        let currentCx = null;
        let targetCx = null;
        let springVel = 0;
        let lastIconKey = null;
        let rafId = null;
        let lastViewportW = window.innerWidth;

        function isDesktop() {
            return window.innerWidth > 850;
        }

        function measureItemCx(item) {
            if (!item) return null;
            const navRect = navbar.getBoundingClientRect();
            const itemRect = item.el.getBoundingClientRect();
            if (!navRect.width || !itemRect.width) return null;
            return (itemRect.left - navRect.left) + itemRect.width * 0.5;
        }

        function updateVisualFocus(focusItem) {
            items.forEach((it) => {
                it.el.classList.toggle('is-notched', it === focusItem);
            });
            if (focusItem && focusItem.iconKey !== lastIconKey) {
                lastIconKey = focusItem.iconKey;
                orb.innerHTML = focusItem.iconSvg;
            }
        }

        function renderNotchGeometry(cx) {
            const w = navbar.offsetWidth;
            const h = HOME_BAR_Y + BAR_H;
            if (!w || w < 120) return;

            notchSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
            const y0 = HOME_BAR_Y;
            const y1 = h;
            const r = Math.min(BAR_R, BAR_H * 0.48);

            // Clamp notch shoulders safely inside rounded corners
            const safeCx = Math.max(r + CRADLE_W + 6, Math.min(w - r - CRADLE_W - 6, cx));
            const lx = safeCx - CRADLE_W;
            const rx = safeCx + CRADLE_W;

            const d = [
                `M 0 ${y0 + r}`,
                `Q 0 ${y0} ${r} ${y0}`,
                `L ${lx.toFixed(2)} ${y0}`,
                `C ${(lx + 16).toFixed(2)} ${y0}, ${(safeCx - 23).toFixed(2)} ${y0 + CRADLE_D}, ${safeCx.toFixed(2)} ${y0 + CRADLE_D}`,
                `C ${(safeCx + 23).toFixed(2)} ${y0 + CRADLE_D}, ${(rx - 16).toFixed(2)} ${y0}, ${rx.toFixed(2)} ${y0}`,
                `L ${w - r} ${y0}`,
                `Q ${w} ${y0} ${w} ${y0 + r}`,
                `L ${w} ${y1 - r}`,
                `Q ${w} ${y1} ${w - r} ${y1}`,
                `L ${r} ${y1}`,
                `Q 0 ${y1} 0 ${y1 - r}`,
                `Z`
            ].join(' ');

            notchPath.setAttribute('d', d);
            orb.style.transform = `translate3d(${(safeCx - 21).toFixed(2)}px, 0, 0)`;
            orb.style.opacity = '1';
        }

        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let lastTime = performance.now();

        function animateLoop(now) {
            const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            if (!isDesktop()) {
                rafId = null;
                return;
            }
            if (targetCx == null || currentCx == null) {
                rafId = null;
                return;
            }

            if (reduced) {
                currentCx = targetCx;
                springVel = 0;
                renderNotchGeometry(currentCx);
                rafId = null;
                return;
            }

            // Critically-damped 2nd-order spring for continuous C1 silky hover sweeps across all items
            const stiffness = 280;
            const damping = 30;
            const disp = targetCx - currentCx;
            const acc = disp * stiffness - springVel * damping;
            springVel += acc * dt;
            currentCx += springVel * dt;
            renderNotchGeometry(currentCx);

            if (Math.abs(targetCx - currentCx) > 0.15 || Math.abs(springVel) > 1.0) {
                rafId = requestAnimationFrame(animateLoop);
            } else {
                currentCx = targetCx;
                springVel = 0;
                renderNotchGeometry(currentCx);
                rafId = null;
            }
        }

        function glideTo(item, instant = false) {
            if (!isDesktop()) return;
            const cx = measureItemCx(item);
            if (cx == null) return;
            updateVisualFocus(item);
            targetCx = cx;
            if (instant || reduced || currentCx == null) {
                currentCx = cx;
                springVel = 0;
                renderNotchGeometry(cx);
                return;
            }
            if (!rafId) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(animateLoop);
            }
        }

        // Handle smooth page-load continuation from previous clicked nav index
        let prevIdx = null;
        try {
            const stored = sessionStorage.getItem('ofl_nav_from_idx');
            if (stored !== null) {
                prevIdx = Number(stored);
                sessionStorage.removeItem('ofl_nav_from_idx');
            }
        } catch (_) {}

        function syncInitialPosition() {
            if (!isDesktop()) return;
            const prevItem = (prevIdx !== null && items[prevIdx] && items[prevIdx] !== activeItem) ? items[prevIdx] : null;
            if (prevItem) {
                const startCx = measureItemCx(prevItem);
                if (startCx != null) {
                    currentCx = startCx;
                    springVel = 0;
                    renderNotchGeometry(startCx);
                }
                prevIdx = null;
                requestAnimationFrame(() => glideTo(activeItem, false));
            } else {
                glideTo(hoveredItem || activeItem, true);
            }
        }

        // Hover glides notch smoothly across every tab; continuous pointer tracking prevents gap drops
        items.forEach((item) => {
            item.el.addEventListener('mouseenter', () => {
                if (hoveredItem !== item) {
                    hoveredItem = item;
                    glideTo(item, false);
                }
            });
            item.el.addEventListener('focus', () => {
                hoveredItem = item;
                glideTo(item, false);
            });
            item.el.addEventListener('click', () => {
                const href = item.el.getAttribute('href') || '';
                if (href.startsWith('#')) {
                    activeItem = item;
                    items.forEach((it) => {
                        const m = it === item;
                        it.el.classList.toggle('active', m);
                        it.el.classList.toggle('is-current-page', m);
                    });
                    glideTo(item, false);
                } else {
                    try {
                        sessionStorage.setItem('ofl_nav_from_idx', String(activeItem.idx));
                    } catch (_) {}
                }
            });
        });

        navLinksEl.addEventListener('mousemove', (e) => {
            if (!isDesktop()) return;
            let closest = null;
            let bestDist = Infinity;
            for (const it of items) {
                const r = it.el.getBoundingClientRect();
                const mid = r.left + r.width * 0.5;
                const d = Math.abs(e.clientX - mid);
                if (d < bestDist) {
                    bestDist = d;
                    closest = it;
                }
            }
            if (closest && closest !== hoveredItem) {
                hoveredItem = closest;
                glideTo(closest, false);
            }
        }, { passive: true });

        navbar.addEventListener('mouseleave', () => {
            hoveredItem = null;
            glideTo(activeItem, false);
        });

        // Update active highlight seamlessly when clicking #contact CTA buttons elsewhere on index.html
        if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
            const auditItem = items.find((i) => i.iconKey === 'audit');
            const homeItem = items.find((i) => i.iconKey === 'home');
            if (auditItem && homeItem) {
                window.addEventListener('scroll', () => {
                    if (hoveredItem) return;
                    const contactEl = document.getElementById('contact');
                    if (!contactEl) return;
                    const rect = contactEl.getBoundingClientRect();
                    const nearContact = rect.top <= window.innerHeight * 0.45 && rect.bottom >= 80;
                    const target = nearContact ? auditItem : homeItem;
                    if (target !== activeItem) {
                        activeItem = target;
                        items.forEach((it) => {
                            const m = it === target;
                            it.el.classList.toggle('active', m);
                            it.el.classList.toggle('is-current-page', m);
                        });
                        glideTo(target, false);
                    }
                }, { passive: true });
            }
        }

        // Re-measure cleanly only when viewport width changes or on non-gliding font load (never snap mid-glide!)
        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(() => {
                if (!isDesktop()) return;
                const snap = window.innerWidth !== lastViewportW || currentCx == null;
                lastViewportW = window.innerWidth;
                glideTo(hoveredItem || activeItem, snap && !rafId);
            });
            ro.observe(navbar);
        }
        window.addEventListener('resize', () => {
            lastViewportW = window.innerWidth;
            if (isDesktop()) glideTo(hoveredItem || activeItem, !rafId);
        }, { passive: true });

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                if (isDesktop()) glideTo(hoveredItem || activeItem, !rafId);
            });
        }

        syncInitialPosition();
    });
})();
