/* ==========================================================================
   ORIGAMI TWO-TONE CHEVRON CURSOR (OPTION 14)
   Folded geometric pointer split matte ink/cream + champagne gold + terracotta apex.
   Zero-lag 1:1 tracking with crisp Light/Dark mode adaptation and I-beam text caret.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);
    if (isTouchDevice) return;

    const isSnake = window.location.pathname.includes('snake');

    // Hide native cursor cleanly across interactive surfaces
    const style = document.createElement('style');
    style.innerHTML = `
        .custom-cursor-enabled, .custom-cursor-enabled * {
            cursor: none !important;
        }
    `;
    document.head.appendChild(style);
    document.body.classList.add('custom-cursor-enabled');

    // Mount Origami Two-Tone Chevron cursor container
    const wrapper = document.createElement('div');
    wrapper.id = 'radar-cursor-container';
    wrapper.className = isSnake ? 'ofl-origami-cursor cursor-snake-mode' : 'ofl-origami-cursor';
    wrapper.style.opacity = '0';
    wrapper.innerHTML = `
        <div class="liquid-cursor-core ofl-origami-core" id="liquid-cursor-core">
            <svg class="ofl-origami-svg" width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <!-- Left primary wing (Matte Ink in Light Mode / Alabaster Cream in Dark Mode) -->
                <path class="ofl-origami-wing-primary" d="M2 2L9.5 25L13.2 16.2L2 2Z" />
                <!-- Right folded wing (Brushed Champagne Gold) -->
                <path class="ofl-origami-wing-gold" d="M2 2L23.5 13.5L13.2 16.2L2 2Z" />
                <!-- Terracotta folded apex tip (left + right micro-facets) -->
                <path class="ofl-origami-tip-left" d="M2 2L4.25 8.9L5.81 6.83L2 2Z" />
                <path class="ofl-origami-tip-right" d="M2 2L8.45 5.45L5.81 6.83L2 2Z" />
                <!-- Subtle central origami fold crease & perimeter hairline -->
                <path class="ofl-origami-crease" d="M2 2L13.2 16.2" />
                <path class="ofl-origami-outline" d="M2 2L9.5 25L13.2 16.2L23.5 13.5L2 2Z" />
            </svg>
            <div class="ofl-origami-caret" aria-hidden="true"></div>
        </div>
    `;
    document.body.appendChild(wrapper);

    const coreEl = document.getElementById('liquid-cursor-core');

    let isVisible = false;

    const actionSelectors = 'a, button, [role="button"], [onclick], .btn, .preset-btn, .ide-tab, .project-corner-repo, .hero-brand-link, .category-list li, .theme-toggle-btn, .hud-audio-pill, .nav-links a, .social-link, .ofl-bento-tab, .ofl-note-row, .ofl-system-card, .ofl-track-trigger, .ofl-track-option, #hero-profile-container.ofl-astrolabe-stage';
    const cardSelectors = '.card, .about-card, .project-card, .certificate-card, .cert-card, .game-card, .article-card, .timeline-content, .exec-card, .ide-hero-card';
    const textInputSelectors = 'input:not([type="button"]):not([type="submit"]):not([type="range"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable]';

    function setStateClasses(target) {
        if (!target || target === document || target === document.documentElement) {
            coreEl.classList.remove('is-action', 'is-card', 'is-text', 'is-disabled');
            return;
        }

        const textEl = target.closest(textInputSelectors);
        const actionEl = target.closest(actionSelectors);
        const cardEl = target.closest(cardSelectors);

        const isTextHover = Boolean(textEl);
        const isHoverAction = !isTextHover && Boolean(actionEl);
        const isHoverCard = !isTextHover && !isHoverAction && Boolean(cardEl);

        coreEl.classList.toggle('is-text', isTextHover);
        coreEl.classList.toggle('is-action', isHoverAction);
        coreEl.classList.toggle('is-card', isHoverCard);

        const isDisabled = Boolean(
            target.disabled ||
            (actionEl && (actionEl.disabled || actionEl.classList.contains('disabled'))) ||
            target.closest('[disabled]')
        );
        coreEl.classList.toggle('is-disabled', isDisabled);
    }

    function moveCursor(x, y) {
        coreEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        if (!isVisible) {
            isVisible = true;
            wrapper.style.opacity = '1';
        }
    }

    document.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        moveCursor(e.clientX, e.clientY);
        setStateClasses(e.target);
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
        setStateClasses(e.target);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        isVisible = false;
        wrapper.style.opacity = '0';
    });

    document.addEventListener('mouseenter', (e) => {
        moveCursor(e.clientX, e.clientY);
    });

    document.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        moveCursor(e.clientX, e.clientY);
        coreEl.classList.add('is-pressed');
    }, { passive: true });

    document.addEventListener('pointerup', () => {
        coreEl.classList.remove('is-pressed');
    }, { passive: true });

    window.addEventListener('blur', () => {
        coreEl.classList.remove('is-pressed');
    });
});
