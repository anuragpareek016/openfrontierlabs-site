function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    document.querySelectorAll('a[href^="#"]:not([download]):not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;
    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 0) {
                navbar.classList.add('hidden');
            } else {
                navbar.classList.remove('hidden');
            }
            lastScrollY = currentScrollY;
        }, { passive: true });
    }

    document.querySelectorAll('.idea-bubble').forEach((bubble, index) => {
        const playSound = (e) => {
            e.stopPropagation();
            if (window.CyberSound) window.CyberSound.playSymbolSound(index);
            const icon = bubble.querySelector('i');
            if (icon) {
                const currentTransform = icon.style.transform;
                icon.style.transition = 'transform 0.1s';
                icon.style.transform = 'scale(0.8)';
                setTimeout(() => { icon.style.transform = currentTransform || ''; }, 100);
            }
        };
        bubble.addEventListener('mousedown', playSound);
        bubble.addEventListener('touchstart', (e) => {
            if (e.cancelable) e.preventDefault();
            playSound(e);
        }, { passive: false });
    });

    // Render Skills
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer && typeof skillsData !== 'undefined') {
        skillsContainer.innerHTML = '';
        skillsData.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = skill.name;
            span.setAttribute('data-desc', skill.desc);
            skillsContainer.appendChild(span);
        });
    }

    // Render Core Engineering Pillars on glowing timeline
    const formatSplitBadge = (rawRole) => {
        const text = String(rawRole || '').trim();
        const match = text.match(/^(.+?)\s*(?:·|\/\/)\s*(.+)$/);
        if (match) {
            const idx = match[1].trim();
            const lbl = match[2].trim();
            return `<span class="exec-badge ofl-split-tag"><span class="ofl-split-idx">${escapeHTML(idx)}</span><span class="ofl-split-lbl">${escapeHTML(lbl)}</span></span>`;
        }
        return `<span class="exec-badge">${escapeHTML(text)}</span>`;
    };

    const experienceContainer = document.getElementById('experience-container');
    if (experienceContainer && typeof experienceData !== 'undefined') {
        experienceContainer.innerHTML = '';
        experienceData.forEach((exp, index) => {
            const item = document.createElement('div');
            item.className = `timeline-item scroll-reveal delay-${index * 100}`;
            item.innerHTML = `
                <div class="timeline-dot-connector"></div>
                <div class="timeline-content exec-card glass">
                    <div class="neon-trace"></div>
                    <div class="exec-card-header">
                        <div class="exec-role-group">
                            <div class="exec-icon">${(window.OFLBadges && exp.badge) ? window.OFLBadges.getHTML(exp.badge, 'ofl-duotone-badge--pillar') : `<i class="${exp.icon || 'fa-solid fa-terminal'}"></i>`}</div>
                            <div>
                                ${formatSplitBadge(exp.role)}
                                <h3 class="exec-company">${escapeHTML(exp.company)}</h3>
                            </div>
                        </div>
                        <span class="exec-year"><i class="fa-solid fa-bolt"></i> ${escapeHTML(exp.year)}</span>
                    </div>
                    <p class="exec-desc">${escapeHTML(exp.desc)}</p>
                    <div class="exec-tags">
                        ${(exp.tags || []).map(t => `<span class="exec-tag">${escapeHTML(t)}</span>`).join('')}
                    </div>
                </div>
            `;
            experienceContainer.appendChild(item);
        });
    }

    // Render Systems Grid (supports explicit typeLabel & dossier link)
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer && typeof projectsData !== 'undefined') {
        projectsContainer.innerHTML = '';
        projectsData.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = `about-card glass scroll-reveal delay-${(index % 3) * 100}`;
            if (projectsData.length % 2 === 1 && index === projectsData.length - 1) {
                card.classList.add('ofl-system-card--wide');
            }
            const cornerRepoHTML = project.repo
                ? `<a href="${escapeHTML(project.repo)}" target="_blank" rel="noopener noreferrer" class="project-corner-repo" aria-label="${escapeHTML(project.title)} GitHub repository" title="View source on GitHub"><i class="fa-brands fa-github"></i></a>`
                : '';
            const typePillHTML = project.typeLabel
                ? `<span class="ofl-proj-kind-pill">${escapeHTML(project.typeLabel)}</span>`
                : '';
            const stackTags = (project.stack || [])
                .map(tag => `<span class="exec-tag">${escapeHTML(tag)}</span>`)
                .join('');

            card.innerHTML = `
                ${cornerRepoHTML}
                <div class="project-card-top">
                    ${typePillHTML}
                    <h3>${escapeHTML(project.title)}</h3>
                    <p>${escapeHTML(project.desc)}</p>
                </div>
                ${stackTags ? `<div class="project-card-bottom"><div class="exec-tags">${stackTags}</div></div>` : ''}
            `;
            projectsContainer.appendChild(card);
        });
    }

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    // Mobile hamburger drawer
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(open));
        });
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Hero 3D tilt
    const heroSection = document.querySelector('.hero');
    const profileContainer = document.querySelector('.profile-image-container');
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (heroSection && profileContainer && !prefersReducedMotion) {
        heroSection.addEventListener('mousemove', (e) => {
            const { offsetWidth: width, offsetHeight: height } = heroSection;
            const xPos = (e.clientX - width / 2) / width;
            const yPos = (e.clientY - height / 2) / height;
            profileContainer.style.transform = `rotateX(${yPos * 25}deg) rotateY(${xPos * -25}deg)`;
        });
        heroSection.addEventListener('mouseleave', () => {
            profileContainer.style.transform = `rotateX(0deg) rotateY(0deg)`;
        });
    }

    // Ensure static mailto links remain clean while supporting one-click copy
    document.querySelectorAll('.secure-contact').forEach(link => {
        const encoded = link.getAttribute('data-contact');
        const decoded = encoded ? atob(encoded) : 'anuragpareek@openfrontierlabs.tech';
        if (decoded && link.getAttribute('href') !== `mailto:${decoded}`) {
            link.setAttribute('href', `mailto:${decoded}`);
        }
    });

    const copyBtn = document.getElementById('copy-studio-email');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = atob('YW51cmFncGFyZWVrQG9wZW5mcm9udGllcmxhYnMudGVjaA==');
            try {
                await navigator.clipboard.writeText(email);
            } catch (_) {}
            const prev = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            setTimeout(() => { copyBtn.textContent = prev; }, 1600);
        });
    }

    let activeIcsUrl = null;
    function nextBusinessDayUtc(daysAhead) {
        const d = new Date();
        let added = 0;
        while (added < daysAhead) {
            d.setUTCDate(d.getUTCDate() + 1);
            const day = d.getUTCDay();
            if (day !== 0 && day !== 6) added++;
        }
        d.setUTCHours(14, 30, 0, 0); // 10:30 AM EDT / 9:30 AM EST (~8:00 PM IST overlap window)
        return d;
    }

    // Studio Fit Call Intake: Generates Reference ID, Copyable Brief, Weekday .ics Invite & Honest Routing Confirmation
    function renderIntakeConfirmation({ channel, name, email, track, message }) {
        const statusEl = document.getElementById('ofl-intake-confirmation');
        if (!statusEl) return;
        const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const code = `OFL-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
        const summaryText = `Ref: ${code}\nChannel: ${channel}\nName: ${name}\nEmail: ${email}\nTrack: ${track}\nBrief:\n${message}`;

        // Build downloadable .ics next-business-day Eastern Time fit call slot (skips Sat/Sun)
        const nextDay = nextBusinessDayUtc(2);
        const endTime = new Date(nextDay.getTime() + 20 * 60000);
        const fmtIcs = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        const icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//OpenFrontier Labs//Fit Call//EN',
            'BEGIN:VEVENT',
            `UID:${code}@openfrontierlabs.tech`,
            `DTSTAMP:${fmtIcs(new Date())}`,
            `DTSTART:${fmtIcs(nextDay)}`,
            `DTEND:${fmtIcs(endTime)}`,
            `SUMMARY:OpenFrontier Labs — 20-Min Technical Fit Call (${track})`,
            `DESCRIPTION:Ref ${code}\\nWith: OpenFrontier Labs Engineering Team (anuragpareek@openfrontierlabs.tech)\\nTrack: ${track}`,
            'LOCATION:Google Meet / Video Call (Link confirmed via email reply)',
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\r\n');
        if (activeIcsUrl) URL.revokeObjectURL(activeIcsUrl);
        const icsBlob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        activeIcsUrl = URL.createObjectURL(icsBlob);

        statusEl.hidden = false;
        statusEl.innerHTML = `
            <div class="ofl-confirm-head">
                <span class="ofl-confirm-badge"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Brief Ready · Ref <strong>${escapeHTML(code)}</strong></span>
                <span class="ofl-confirm-channel">${escapeHTML(channel)}</span>
            </div>
            <p class="ofl-confirm-copy">
                Your ${escapeHTML(track)} draft opened in ${escapeHTML(channel)} for <strong>anuragpareek@openfrontierlabs.tech</strong>. If your browser didn't open a mail app, copy the brief or email directly below. Reply within 24h · written sprint plan in 48h.
            </p>
            <div class="ofl-confirm-actions">
                <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost" id="ofl-copy-brief-btn">Copy Brief Summary</button>
                <button type="button" class="ofl-svc-btn ofl-svc-btn--ghost" id="ofl-copy-email-fallback">Copy Studio Email</button>
                <a href="${activeIcsUrl}" download="OpenFrontier-FitCall-${code}.ics" class="ofl-svc-btn ofl-svc-btn--ghost">Download .ics Slot (Weekday)</a>
            </div>
        `;
        const cp = document.getElementById('ofl-copy-brief-btn');
        if (cp) {
            cp.addEventListener('click', async () => {
                try { await navigator.clipboard.writeText(summaryText); } catch (_) {}
                cp.textContent = 'Brief Copied';
                setTimeout(() => { cp.textContent = 'Copy Brief Summary'; }, 1600);
            });
        }
        const cpEmail = document.getElementById('ofl-copy-email-fallback');
        if (cpEmail) {
            cpEmail.addEventListener('click', async () => {
                try { await navigator.clipboard.writeText('anuragpareek@openfrontierlabs.tech'); } catch (_) {}
                cpEmail.textContent = 'Email Copied';
                setTimeout(() => { cpEmail.textContent = 'Copy Studio Email'; }, 1600);
            });
        }
    }

    const briefForm = document.getElementById('whatsapp-form');
    const sendEmailBtn = document.getElementById('studio-send-email');
    if (briefForm) {
        briefForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = (document.getElementById('name')?.value || '').trim();
            const email = (document.getElementById('email')?.value || '').trim();
            const track = (document.getElementById('track')?.value || '20-Min Fit Call').trim();
            const message = (document.getElementById('message')?.value || '').trim();
            const text = encodeURIComponent(
                `Hello OpenFrontier Labs, I'd like to book a 20-min fit call.\n\n` +
                `*Name:* ${name}\n*Email:* ${email}\n*Track:* ${track}\n*Message:* ${message}`
            );
            renderIntakeConfirmation({ channel: 'WhatsApp Draft', name, email, track, message });
            window.open(`https://wa.me/916900438634?text=${text}`, '_blank', 'noopener,noreferrer');
        });
    }
    if (sendEmailBtn && briefForm) {
        sendEmailBtn.addEventListener('click', () => {
            if (!briefForm.reportValidity()) return;
            const name = (document.getElementById('name')?.value || '').trim();
            const email = (document.getElementById('email')?.value || '').trim();
            const track = (document.getElementById('track')?.value || '20-Min Fit Call').trim();
            const message = (document.getElementById('message')?.value || '').trim();
            const studioEmail = 'anuragpareek@openfrontierlabs.tech';
            const subject = encodeURIComponent(`[OpenFrontier Labs] ${track} - ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTrack: ${track}\n\nBottleneck / Scope:\n${message}\n`);
            renderIntakeConfirmation({ channel: 'Email Client', name, email, track, message });
            const a = document.createElement('a');
            a.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            a.remove();
        });
    }
});

// Progress Bar
window.addEventListener('scroll', () => {
    const progressBar = document.getElementById("myBar");
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && height > 0) {
        progressBar.style.width = ((winScroll / height) * 100) + "%";
    }
}, { passive: true });

// Theme Eclipse Switcher (top-right floating button on desktop, mobile drawer button on <=850px)
(function () {
    const savedTheme = localStorage.getItem('studio-theme-preference') || 'light';
    if (savedTheme === 'light') document.body.classList.add('light-mode');
    else document.body.classList.remove('light-mode');

    function syncThemeLabels() {
        const isLight = document.body.classList.contains('light-mode');
        const nextLabel = isLight ? 'Switch to Obsidian Dark' : 'Switch to Daylight Cream';
        document.querySelectorAll('[data-ofl-theme-toggle="1"]').forEach((btn) => {
            btn.setAttribute('aria-pressed', String(!isLight));
            const labelEl = btn.querySelector('.ofl-theme-toggle-text');
            if (labelEl) labelEl.textContent = nextLabel;
        });
        const floatingBtn = document.getElementById('theme-toggle-btn');
        if (floatingBtn) {
            floatingBtn.setAttribute('aria-pressed', String(!isLight));
            floatingBtn.setAttribute('title', nextLabel);
        }
    }

    window.OFLToggleTheme = function (anchorEl) {
        const performSwap = () => {
            const isLight = document.body.classList.toggle('light-mode');
            localStorage.setItem('studio-theme-preference', isLight ? 'light' : 'dark');
            if (window.updateGridTheme) window.updateGridTheme();
            syncThemeLabels();
        };

        if (anchorEl && anchorEl.getBoundingClientRect) {
            const rect = anchorEl.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
            document.documentElement.style.setProperty('--click-x', `${x}px`);
            document.documentElement.style.setProperty('--click-y', `${y}px`);
            document.documentElement.style.setProperty('--click-radius', `${endRadius}px`);
        }

        if (document.startViewTransition && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            document.startViewTransition(performSwap);
        } else {
            performSwap();
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        if (!document.getElementById('theme-toggle-btn')) {
            const themeBtn = document.createElement('button');
            themeBtn.type = 'button';
            themeBtn.id = 'theme-toggle-btn';
            themeBtn.className = 'theme-toggle-btn';
            themeBtn.setAttribute('aria-label', 'Toggle light/dark theme');
            themeBtn.innerHTML = `
                <svg class="theme-toggle-svg" viewBox="-6 -6 36 36" width="38" height="38" aria-hidden="true">
                    <circle class="sun-corona" cx="12" cy="12" r="5" />
                    <mask id="moon-mask-icon">
                        <rect x="0" y="0" width="24" height="24" fill="white" />
                        <circle class="moon-cutter" cx="17" cy="7" r="6" fill="black" />
                    </mask>
                    <g class="sun-rays">
                        <line x1="12" y1="1" x2="12" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="23" />
                        <line x1="1" y1="12" x2="3" y2="12" />
                        <line x1="21" y1="12" x2="23" y2="12" />
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                    </g>
                    <circle class="sun-body" cx="12" cy="12" r="6" mask="url(#moon-mask-icon)" />
                </svg>
            `;
            document.body.appendChild(themeBtn);

            themeBtn.addEventListener('click', () => {
                if (themeBtn.classList.contains('animating')) return;
                themeBtn.classList.add('animating');
                setTimeout(() => {
                    window.OFLToggleTheme(themeBtn);
                    setTimeout(() => themeBtn.classList.remove('animating'), 100);
                }, 150);
            });
        }

        syncThemeLabels();
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-ofl-theme-toggle="1"]');
            if (btn) window.OFLToggleTheme(btn);
        });
    });
})();
