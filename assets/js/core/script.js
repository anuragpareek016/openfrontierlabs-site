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
                            <div class="exec-icon"><i class="${exp.icon || 'fa-solid fa-terminal'}"></i></div>
                            <div>
                                <span class="exec-badge">${escapeHTML(exp.role)}</span>
                                <h3 class="exec-company">${escapeHTML(exp.company)}</h3>
                            </div>
                        </div>
                        <span class="exec-year"><i class="fa-solid fa-bolt"></i> ${escapeHTML(exp.year)}</span>
                    </div>
                    <p class="exec-desc">${escapeHTML(exp.desc)}</p>
                    <div class="exec-tags">
                        ${(exp.tags || []).map(t => `<span class="exec-tag">#${escapeHTML(t)}</span>`).join('')}
                    </div>
                </div>
            `;
            experienceContainer.appendChild(item);
        });
    }

    // Render Verified Systems Grid
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer && typeof projectsData !== 'undefined') {
        projectsContainer.innerHTML = '';
        projectsData.forEach((project, index) => {
            const card = document.createElement('div');
            card.className = `about-card glass scroll-reveal delay-${(index % 3) * 100}`;
            const cornerRepoHTML = project.repo
                ? `<a href="${escapeHTML(project.repo)}" target="_blank" rel="noopener noreferrer" class="project-corner-repo" aria-label="${escapeHTML(project.title)} GitHub repository" title="View on GitHub"><i class="fa-brands fa-github"></i></a>`
                : '';
            const stackTags = (project.stack || [])
                .map(tag => `<span class="exec-tag">#${escapeHTML(tag)}</span>`)
                .join('');
            const demoHTML = project.demo
                ? `<a href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer" class="btn secondary project-demo-btn"><i class="fa-solid fa-bolt"></i> ${project.title.includes('FlipBook') ? 'Windows Repo' : 'Live Demo'}</a>`
                : '';

            card.innerHTML = `
                ${cornerRepoHTML}
                <div class="project-card-top">
                    <h3>${escapeHTML(project.title)}</h3>
                    <p>${escapeHTML(project.desc)}</p>
                </div>
                <div class="project-card-bottom">
                    ${stackTags ? `<div class="exec-tags">${stackTags}</div>` : ''}
                    ${demoHTML ? `<div class="project-actions">${demoHTML}</div>` : ''}
                </div>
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
    if (heroSection && profileContainer) {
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

    // Secure Email Unlock + Copy
    document.querySelectorAll('.secure-contact').forEach(link => {
        const unlock = () => {
            if (link.getAttribute('href') === '#') {
                const decoded = atob(link.getAttribute('data-contact'));
                link.setAttribute('href', 'mailto:' + decoded);
                return decoded;
            }
            return null;
        };
        link.addEventListener('mouseenter', unlock);
        link.addEventListener('click', function (e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                const decoded = unlock();
                if (decoded) window.location.href = 'mailto:' + decoded;
            }
        });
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

    // Studio Dual Intake (WhatsApp + Email)
    const briefForm = document.getElementById('whatsapp-form');
    const sendEmailBtn = document.getElementById('studio-send-email');
    if (briefForm) {
        briefForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = (document.getElementById('name')?.value || '').trim();
            const email = (document.getElementById('email')?.value || '').trim();
            const track = (document.getElementById('track')?.value || 'AI Automation').trim();
            const message = (document.getElementById('message')?.value || '').trim();
            const text = encodeURIComponent(
                `Hello OpenFrontier Labs, I would like to discuss a project.\n\n` +
                `*Name:* ${name}\n*Email:* ${email}\n*Track:* ${track}\n*Message:* ${message}`
            );
            window.open(`https://wa.me/916900438634?text=${text}`, '_blank', 'noopener,noreferrer');
        });
    }
    if (sendEmailBtn && briefForm) {
        sendEmailBtn.addEventListener('click', () => {
            if (!briefForm.reportValidity()) return;
            const name = (document.getElementById('name')?.value || '').trim();
            const email = (document.getElementById('email')?.value || '').trim();
            const track = (document.getElementById('track')?.value || 'AI Automation').trim();
            const message = (document.getElementById('message')?.value || '').trim();
            const studioEmail = atob('YW51cmFncGFyZWVrQG9wZW5mcm9udGllcmxhYnMudGVjaA==');
            const subject = encodeURIComponent(`[OpenFrontier Labs] ${track} — ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTrack: ${track}\n\nBottleneck / Scope:\n${message}\n`);
            window.location.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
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

// Theme Eclipse Toggle (Matching Portfolio Exact Behavior)
(function () {
    const savedTheme = localStorage.getItem('theme-preference') || 'dark';
    if (savedTheme === 'light') document.body.classList.add('light-mode');
    else document.body.classList.remove('light-mode');
})();

document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.createElement('button');
    themeBtn.id = 'theme-toggle-btn';
    themeBtn.className = 'theme-toggle-btn';
    themeBtn.setAttribute('aria-label', 'Toggle light/dark theme');
    themeBtn.innerHTML = `
        <svg class="theme-toggle-svg" viewBox="-6 -6 36 36" width="38" height="38">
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
        themeBtn.classList.add('animating');
        const rect = themeBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        document.documentElement.style.setProperty('--click-x', `${x}px`);
        document.documentElement.style.setProperty('--click-y', `${y}px`);
        document.documentElement.style.setProperty('--click-radius', `${endRadius}px`);

        setTimeout(() => {
            const performSwap = () => {
                const isLight = document.body.classList.toggle('light-mode');
                localStorage.setItem('theme-preference', isLight ? 'light' : 'dark');
                if (window.updateGridTheme) window.updateGridTheme();
            };
            if (document.startViewTransition) document.startViewTransition(performSwap);
            else performSwap();
            setTimeout(() => themeBtn.classList.remove('animating'), 100);
        }, 150);
    });
});
