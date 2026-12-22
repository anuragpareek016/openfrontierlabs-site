/* ==========================================================================
   OPENFRONTIER LABS · GALLERY-GRADE TRANSPARENT ATELIER ARTWORK PLATES
   Mounts real high-res transparent Light & Dark .webp illustration plates
   into the open margins of key Home sections + crisp CSS archival details.
   ========================================================================== */

(function () {
    'use strict';

    const BASE = 'assets/images/editorial/atelier/';

    function createPlate(name, side, extraClass) {
        const fig = document.createElement('figure');
        fig.className = `ofl-atelier-plate ofl-atelier-plate--${side} ${extraClass || ''}`.trim();
        fig.setAttribute('aria-hidden', 'true');
        fig.innerHTML = `
            <img class="ofl-art-img--light ofl-atelier-img" src="${BASE}${name}-light.webp" alt="" loading="lazy" decoding="async">
            <img class="ofl-art-img--dark ofl-atelier-img" src="${BASE}${name}-dark.webp" alt="" loading="lazy" decoding="async">
        `;
        return fig;
    }

    function addCaption(section, text) {
        if (!section || !text) return;
        const title = section.querySelector('.section-title');
        if (!title || !title.parentElement) return;
        if (title.parentElement.querySelector('.ofl-atelier-subtag')) return;
        const span = document.createElement('span');
        span.className = 'ofl-atelier-subtag';
        span.textContent = text;
        title.insertAdjacentElement('afterend', span);
    }

    function addTopRule(section) {
        if (!section || section.querySelector('.ofl-atelier-rule')) return;
        const rule = document.createElement('div');
        rule.className = 'ofl-atelier-rule';
        rule.setAttribute('aria-hidden', 'true');
        rule.innerHTML = '<span class="r-dia"></span><span class="r-bar"></span><span class="r-plus">+</span><span class="r-bar"></span><span class="r-dia"></span>';
        section.prepend(rule);
    }

    function addCropMarks(section) {
        if (!section || section.querySelector('.ofl-atelier-crop-frame')) return;
        const frame = document.createElement('div');
        frame.className = 'ofl-atelier-crop-frame';
        frame.setAttribute('aria-hidden', 'true');
        frame.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i>';
        section.prepend(frame);
    }

    function mountHomeAtelierPlates() {
        const benchmarks = document.getElementById('benchmarks');
        if (benchmarks && benchmarks.dataset.oflPlates !== '1') {
            benchmarks.dataset.oflPlates = '1';
            benchmarks.classList.add('ofl-atelier-host');
            benchmarks.prepend(createPlate('atelier-caliper', 'left', 'ofl-plate-caliper'));
            benchmarks.prepend(createPlate('atelier-hourglass', 'right', 'ofl-plate-hourglass'));
            addTopRule(benchmarks);
            addCaption(benchmarks, 'FIG. 01 // BENCHMARKS');

            benchmarks.querySelectorAll('.about-card, .benchmark-card').forEach((card) => {
                if (card.querySelector('.ofl-ch-corners')) return;
                card.classList.add('ofl-has-ch');
                const ch = document.createElement('span');
                ch.className = 'ofl-ch-corners';
                ch.setAttribute('aria-hidden', 'true');
                ch.innerHTML = '<i class="tl">+</i><i class="tr">+</i><i class="bl">+</i><i class="br">+</i>';
                card.prepend(ch);
            });
        }

        const pillars = document.getElementById('pillars');
        if (pillars && pillars.dataset.oflPlates !== '1') {
            pillars.dataset.oflPlates = '1';
            pillars.classList.add('ofl-atelier-host');
            pillars.prepend(createPlate('atelier-isometric', 'right', 'ofl-plate-isometric'));
            addCropMarks(pillars);
            addCaption(pillars, 'EL. +01–04 // PILLARS');

            pillars.querySelectorAll('.timeline-content, .exec-card').forEach((card, idx) => {
                if (card.querySelector('.ofl-doc-tab')) return;
                card.classList.add('ofl-has-doc-tab');
                const tab = document.createElement('span');
                tab.className = 'ofl-doc-tab';
                tab.setAttribute('aria-hidden', 'true');
                tab.textContent = `DOC-${String(idx + 1).padStart(2, '0')}`;
                card.prepend(tab);
            });
        }

        const skills = document.getElementById('skills');
        if (skills && skills.dataset.oflPlates !== '1') {
            skills.dataset.oflPlates = '1';
            skills.classList.add('ofl-atelier-host');
            skills.prepend(createPlate('atelier-oscilloscope', 'right', 'ofl-plate-oscilloscope'));
            addTopRule(skills);
            addCaption(skills, 'LAB-07 // STACK');
        }

        const contact = document.getElementById('contact');
        if (contact && contact.dataset.oflPlates !== '1') {
            contact.dataset.oflPlates = '1';
            contact.classList.add('ofl-atelier-host');
            contact.prepend(createPlate('atelier-compass', 'right', 'ofl-plate-compass'));
            addTopRule(contact);
            addCaption(contact, 'CALIBRATION // FIT CALL');
        }
    }

    function boot() {
        requestAnimationFrame(() => {
            setTimeout(mountHomeAtelierPlates, 50);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
