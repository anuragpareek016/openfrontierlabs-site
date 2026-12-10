/* ==========================================================================
   PREMIUM CYBER IDENTITY AUTHENTICATION — OPENFRONTIER LABS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const heroContent = document.querySelector('.hero-content');
    const oldTypingText = document.getElementById('typing-text');
    if (!oldTypingText || !heroContent) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'hero-identity-wrapper studio-identity';
    wrapper.id = 'hero-identity';

    wrapper.innerHTML = `
        <div class="id-coord-label id-coord-1">node:openfrontier</div>
        <div class="id-coord-label id-coord-2">ID:OFL-001</div>
        <div class="identity-name-container">
            <span class="id-bracket left">[</span>
            <div id="id-name-chars" style="display:flex; align-items:baseline; position:relative;">
                <div class="id-scan-line"></div>
            </div>
            <span class="id-bracket right">]</span>
        </div>
        <div class="id-auth-labels" id="id-auth-labels"></div>
        <div class="id-particles" id="id-particles"></div>
        <div class="id-status-module">
            <span class="id-status-dot"></span>
            <span class="id-status-text" id="id-status-text">STUDIO ONLINE</span>
        </div>
    `;

    heroContent.replaceChild(wrapper, oldTypingText);

    const nameStr = "OPENFRONTIER LABS";
    const keepIndices = new Set([0, 4, 13]); // O, F, L
    const charsContainer = document.getElementById('id-name-chars');
    const scanLine = wrapper.querySelector('.id-scan-line');
    const statusText = document.getElementById('id-status-text');
    const authLabelsContainer = document.getElementById('id-auth-labels');
    const particlesContainer = document.getElementById('id-particles');

    const charElements = [];
    const trimElements = [];
    const spaceElements = [];
    for (let i = 0; i < nameStr.length; i++) {
        const char = nameStr[i];
        if (char === ' ') {
            const space = document.createElement('span');
            space.className = 'id-space';
            space.style.width = '0.65rem';
            space.dataset.natW = '11';
            charsContainer.appendChild(space);
            spaceElements.push(space);
        } else {
            const span = document.createElement('span');
            const isMonogram = keepIndices.has(i);
            span.className = isMonogram ? 'id-char id-monogram' : 'id-char id-trim';
            span.textContent = char;
            charsContainer.appendChild(span);
            charElements.push(span);
            if (!isMonogram) trimElements.push(span);
        }
    }

    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'id-cursor';
    cursorSpan.textContent = '_';
    charsContainer.appendChild(cursorSpan);

    function captureNaturalWidths() {
        trimElements.forEach(el => {
            if (!wrapper.classList.contains('collapsed')) {
                const w = Math.ceil(el.getBoundingClientRect().width);
                if (w > 0) el.dataset.natW = String(w);
            }
        });
        spaceElements.forEach(sp => {
            if (!wrapper.classList.contains('collapsed')) {
                const w = Math.ceil(sp.getBoundingClientRect().width) || 11;
                sp.dataset.natW = String(w);
            }
        });
    }
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(captureNaturalWidths);
    }
    setTimeout(captureNaturalWidths, 200);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isDetecting = false;
    let isHovering = false;
    let authTimeout;
    let stageTimeout;
    let collapseTimeout;
    let expandCleanupTimeout;

    function runIdleScan() {
        if (prefersReducedMotion || isHovering) return;

        scanLine.style.transition = 'none';
        scanLine.style.transform = 'translateX(-20px)';
        scanLine.style.opacity = '1';

        void scanLine.offsetWidth;

        scanLine.style.transition = 'transform 600ms linear, opacity 200ms ease';
        const dist = (charsContainer.offsetWidth > 0 ? charsContainer.offsetWidth : 420) + 20;
        scanLine.style.transform = `translateX(${dist}px)`;

        const totalTime = 600;
        charElements.forEach((el, index) => {
            const delay = (index / charElements.length) * totalTime;
            setTimeout(() => {
                if (isHovering) return;
                el.style.color = '#fff';
                el.style.textShadow = '0 0 10px #00FF41, 0 0 20px #00FF41';

                setTimeout(() => {
                    if (isHovering) return;
                    el.style.color = '';
                    el.style.textShadow = '';
                }, 300);
            }, delay);
        });

        setTimeout(() => {
            scanLine.style.opacity = '0';
        }, 600);
    }

    if (!prefersReducedMotion) {
        setInterval(runIdleScan, 6000);
        setTimeout(runIdleScan, 1200);
    }

    const statuses = [
        "STUDIO ONLINE",
        "400X PDF ENGINE",
        "<300MS RAG API",
        "POSTGRES RLS",
        "US / UK / EU OVERLAP"
    ];
    let statusIndex = 0;

    function updateStatus(text) {
        statusText.style.opacity = '0';
        setTimeout(() => {
            statusText.textContent = text;
            statusText.style.opacity = '1';
        }, 300);
    }

    setInterval(() => {
        if (isHovering || isDetecting) return;
        statusIndex = (statusIndex + 1) % statuses.length;
        updateStatus(statuses[statusIndex]);
    }, 5500);

    document.addEventListener('mousemove', (e) => {
        if (prefersReducedMotion) return;

        const rect = wrapper.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distX = e.clientX - centerX;
        const distY = e.clientY - centerY;
        const dist = Math.sqrt(distX * distX + distY * distY);

        if (dist < 200 && !isHovering) {
            if (!isDetecting) {
                isDetecting = true;
                wrapper.classList.add('detecting');
                updateStatus("SCANNING STUDIO...");
            }
            const moveX = (distX / 200) * 4;
            const moveY = (distY / 200) * 4;
            const tiltX = -(distY / 200) * 2;
            const tiltY = (distX / 200) * 2;
            wrapper.style.transform = `translate(${moveX}px, ${moveY}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        } else {
            if (isDetecting && !isHovering) {
                isDetecting = false;
                wrapper.classList.remove('detecting');
                updateStatus(statuses[statusIndex]);
            }
            if (!isHovering) {
                wrapper.style.transform = 'translate(0, 0) rotateX(0) rotateY(0)';
            }
        }
    });

    wrapper.addEventListener('mouseenter', () => {
        if (prefersReducedMotion) return;
        clearTimeout(expandCleanupTimeout);
        isHovering = true;
        isDetecting = false;
        wrapper.classList.remove('detecting', 'collapsed', 'verified');
        cursorSpan.textContent = '_';
        charElements.forEach(el => { el.style.color = ''; el.style.textShadow = ''; });
        trimElements.forEach(el => { el.style.maxWidth = ''; });
        spaceElements.forEach(sp => { sp.style.width = '0.65rem'; sp.style.maxWidth = ''; });
        captureNaturalWidths();
        wrapper.style.minWidth = `${Math.ceil(wrapper.getBoundingClientRect().width)}px`;
        wrapper.classList.add('hovering');
        updateStatus("OPENFRONTIER DETECTED");

        authTimeout = setTimeout(() => {
            if (!isHovering) return;
            const labels = ['FASTAPI', 'POSTGRES RLS', 'RAG', 'YOLO EDGE', 'POWER BI', 'DOCKER'];
            authLabelsContainer.innerHTML = '';
            const subset = labels.sort(() => 0.5 - Math.random()).slice(0, 5);
            subset.forEach((txt, i) => {
                const label = document.createElement('div');
                label.className = 'id-auth-label';
                label.textContent = txt;
                const angle = (i / subset.length) * Math.PI * 2;
                const radius = 65 + Math.random() * 35;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                label.style.transform = `translate(${x}px, ${y}px) scale(0.9)`;
                authLabelsContainer.appendChild(label);
                setTimeout(() => {
                    label.style.opacity = '1';
                    label.style.color = '#00ff66';
                    label.style.transform = `translate(${x}px, ${y}px) scale(1)`;
                }, i * 50);
            });

            stageTimeout = setTimeout(() => {
                if (!isHovering) return;
                wrapper.classList.add('verified');
                updateStatus("SYSTEMS VERIFIED ✓");
                authLabelsContainer.innerHTML = '';

                collapseTimeout = setTimeout(() => {
                    if (!isHovering) return;
                    captureNaturalWidths();
                    trimElements.forEach(el => {
                        el.style.maxWidth = `${el.dataset.natW || Math.ceil(el.getBoundingClientRect().width)}px`;
                    });
                    spaceElements.forEach(sp => {
                        const nw = sp.dataset.natW || '11';
                        sp.style.width = `${nw}px`;
                        sp.style.maxWidth = `${nw}px`;
                    });
                    void charsContainer.offsetWidth;
                    wrapper.classList.add('collapsed');
                    cursorSpan.textContent = '.';
                    updateStatus("NODE: OFL.");
                }, 950);
            }, 350);
        }, 350);
    });

    wrapper.addEventListener('mouseleave', () => {
        if (prefersReducedMotion) return;
        isHovering = false;
        clearTimeout(authTimeout);
        clearTimeout(stageTimeout);
        clearTimeout(collapseTimeout);

        const wasCollapsed = wrapper.classList.contains('collapsed');
        if (wasCollapsed) {
            trimElements.forEach(el => { el.style.maxWidth = '0px'; });
            spaceElements.forEach(sp => { sp.style.width = '0px'; sp.style.maxWidth = '0px'; });
            void charsContainer.offsetWidth;
            wrapper.classList.remove('collapsed');
            requestAnimationFrame(() => {
                trimElements.forEach(el => { el.style.maxWidth = `${el.dataset.natW || 60}px`; });
                spaceElements.forEach(sp => {
                    const nw = sp.dataset.natW || '11';
                    sp.style.width = `${nw}px`;
                    sp.style.maxWidth = `${nw}px`;
                });
            });
            expandCleanupTimeout = setTimeout(() => {
                if (!isHovering) {
                    trimElements.forEach(el => { el.style.maxWidth = ''; });
                    spaceElements.forEach(sp => { sp.style.width = '0.65rem'; sp.style.maxWidth = ''; });
                    wrapper.style.minWidth = '';
                }
            }, 580);
        } else {
            trimElements.forEach(el => { el.style.maxWidth = ''; });
            spaceElements.forEach(sp => { sp.style.width = '0.65rem'; sp.style.maxWidth = ''; });
            wrapper.style.minWidth = '';
        }

        wrapper.classList.remove('hovering', 'verified');
        cursorSpan.textContent = '_';
        charElements.forEach(el => { el.style.color = ''; el.style.textShadow = ''; });
        authLabelsContainer.innerHTML = '';
        particlesContainer.innerHTML = '';
        wrapper.style.transform = 'translate(0, 0) rotateX(0) rotateY(0)';
        updateStatus("STUDIO ONLINE");
    });
});
