/* ==========================================================================
   OPENFRONTIER LABS — 100K LUXURY HOROLOGY & ARCHITECTURAL STUDIO AMBIENT ENGINE
   Replaces legacy neon/purple mesh & diagonal wave streaks with a calm,
   matte warm-obsidian plaster studio canvas (#0e0d0c), slow-breathing
   champagne-gold architectural light pools, subtle suspended studio dust
   motes, and cursor-reactive warm studio wall illumination across all pages.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Matte Warm-Obsidian Studio Wall + Subtle Champagne Overhead Glow Pools
    const backdrop = document.createElement('div');
    backdrop.className = 'fluid-mesh-backdrop ofl-studio-wall-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
        <div class="ofl-wall-pool ofl-wall-pool--overhead"></div>
        <div class="ofl-wall-pool ofl-wall-pool--ambient-right"></div>
        <div class="ofl-wall-pool ofl-wall-pool--floor"></div>
    `;
    document.body.insertBefore(backdrop, document.body.firstChild);

    // 2. Ultra-Fine Architectural Matte Plaster Grain Overlay
    const grainEl = document.createElement('div');
    grainEl.className = 'fluid-grain-overlay ofl-studio-plaster-grain';
    grainEl.setAttribute('aria-hidden', 'true');
    try {
        const gTile = document.createElement('canvas');
        gTile.width = 180;
        gTile.height = 180;
        const gCtx = gTile.getContext('2d');
        const gImg = gCtx.createImageData(180, 180);
        for (let i = 0; i < gImg.data.length; i += 4) {
            const n = Math.floor(((Math.random() + Math.random()) * 0.5) * 255);
            gImg.data[i] = n;
            gImg.data[i + 1] = Math.max(0, n - 2);
            gImg.data[i + 2] = Math.max(0, n - 6);
            gImg.data[i + 3] = 255;
        }
        gCtx.putImageData(gImg, 0, 0);
        grainEl.style.backgroundImage = `url(${gTile.toDataURL('image/png')})`;
    } catch (_) {}
    document.body.insertBefore(grainEl, backdrop.nextSibling);

    // 3. Smooth 60fps Studio Light & Suspended Golden Dust Motes Canvas
    const canvas = document.createElement('canvas');
    canvas.id = 'reactive-grid-canvas';
    Object.assign(canvas.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        zIndex: '-2',
        pointerEvents: 'none'
    });
    document.body.insertBefore(canvas, grainEl);

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth || 1;
    let height = window.innerHeight || 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let isLight = document.body.classList.contains('light-mode');

    let targetMX = width * 0.66;
    let targetMY = height * 0.34;
    let curMX = targetMX;
    let curMY = targetMY;
    let pointerActive = 0;
    let scrollNorm = 0;

    // Seed 44 subtle architectural studio dust motes
    const MOTE_COUNT = 44;
    const motes = [];
    for (let i = 0; i < MOTE_COUNT; i++) {
        motes.push({
            x: Math.random(),
            y: Math.random(),
            r: 0.65 + Math.random() * 1.45,
            vx: (Math.random() - 0.5) * 0.008,
            vy: -0.004 - Math.random() * 0.011,
            phase: Math.random() * Math.PI * 2,
            depth: 0.35 + Math.random() * 0.65,
            warmth: Math.random()
        });
    }

    function resize() {
        width = window.innerWidth || 1;
        height = window.innerHeight || 1;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.updateGridTheme = function () {
        isLight = document.body.classList.contains('light-mode');
    };

    const bodyObserver = new MutationObserver(() => {
        isLight = document.body.classList.contains('light-mode');
    });
    bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    document.addEventListener('pointermove', (e) => {
        targetMX = e.clientX;
        targetMY = e.clientY;
        pointerActive = 1.0;
    }, { passive: true });

    window.addEventListener('scroll', () => {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        scrollNorm = Math.min(1, Math.max(0, window.scrollY / docH));
    }, { passive: true });

    window.addEventListener('resize', resize, { passive: true });
    resize();

    let rafId = null;
    let lastTs = performance.now();
    const startTs = lastTs;

    function render(now) {
        const dt = Math.min(0.06, Math.max(0.001, (now - lastTs) * 0.001));
        lastTs = now;
        const elapsed = prefersReducedMotion ? 0 : (now - startTs) * 0.001;

        const lerpK = 1 - Math.exp(-dt * 6.5);
        curMX += (targetMX - curMX) * lerpK;
        curMY += (targetMY - curMY) * lerpK;
        pointerActive *= Math.exp(-dt * 0.25);

        ctx.clearRect(0, 0, width, height);

        // Slow atmospheric breathing for overhead champagne light pool
        const breath = 0.92 + 0.08 * Math.sin(elapsed * 0.55);
        const topPoolX = width * (0.64 - scrollNorm * 0.14);
        const topPoolY = height * 0.04;
        const topPoolR = Math.max(width, height) * 0.58;

        if (!isLight) {
            // Overhead warm studio light falloff
            const gTop = ctx.createRadialGradient(topPoolX, topPoolY, 0, topPoolX, topPoolY, topPoolR);
            gTop.addColorStop(0, `rgba(232, 192, 126, ${(0.095 * breath).toFixed(4)})`);
            gTop.addColorStop(0.38, `rgba(196, 150, 88, ${(0.042 * breath).toFixed(4)})`);
            gTop.addColorStop(0.75, 'rgba(130, 94, 52, 0.012)');
            gTop.addColorStop(1, 'rgba(14, 13, 12, 0)');
            ctx.fillStyle = gTop;
            ctx.fillRect(0, 0, width, height);

            // Subtle cursor-reactive warm champagne wall bloom
            const bloomR = Math.min(width, height) * 0.42;
            const bloomA = 0.028 + pointerActive * 0.036;
            const gCur = ctx.createRadialGradient(curMX, curMY, 0, curMX, curMY, bloomR);
            gCur.addColorStop(0, `rgba(242, 204, 140, ${bloomA.toFixed(4)})`);
            gCur.addColorStop(0.45, `rgba(217, 152, 92, ${(bloomA * 0.36).toFixed(4)})`);
            gCur.addColorStop(1, 'rgba(14, 13, 12, 0)');
            ctx.fillStyle = gCur;
            ctx.fillRect(0, 0, width, height);
        } else {
            // Light mode: warm gallery sunlit wash
            const gLight = ctx.createRadialGradient(topPoolX, topPoolY, 0, topPoolX, topPoolY, topPoolR);
            gLight.addColorStop(0, `rgba(217, 156, 98, ${(0.08 * breath).toFixed(4)})`);
            gLight.addColorStop(0.55, 'rgba(217, 156, 98, 0.018)');
            gLight.addColorStop(1, 'rgba(247, 244, 236, 0)');
            ctx.fillStyle = gLight;
            ctx.fillRect(0, 0, width, height);
        }

        // Render suspended warm studio dust motes
        const pOffX = ((curMX / width) - 0.5) * 18;
        const pOffY = ((curMY / height) - 0.5) * 14;

        for (let i = 0; i < MOTE_COUNT; i++) {
            const m = motes[i];
            if (!prefersReducedMotion) {
                m.x += m.vx * dt;
                m.y += m.vy * dt;
                if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
                if (m.x < -0.04) m.x = 1.04;
                if (m.x > 1.04) m.x = -0.04;
            }

            const mx = m.x * width + pOffX * m.depth;
            const my = m.y * height + pOffY * m.depth;

            // Brighten motes slightly near overhead light pool or cursor
            const dTop = Math.hypot(mx - topPoolX, my - height * 0.22) / (height * 0.72);
            const dCur = Math.hypot(mx - curMX, my - curMY) / (height * 0.36);
            const lit = Math.max(0.18, Math.exp(-dTop * dTop * 1.4) * 0.85 + Math.exp(-dCur * dCur * 2.0) * 0.55);
            const twinkle = 0.68 + 0.32 * Math.sin(elapsed * (0.9 + m.depth * 0.7) + m.phase);
            const alpha = (isLight ? 0.14 : 0.34) * lit * twinkle;

            ctx.beginPath();
            ctx.arc(mx, my, m.r, 0, Math.PI * 2);
            if (!isLight) {
                ctx.fillStyle = m.warmth > 0.35
                    ? `rgba(244, 212, 154, ${alpha.toFixed(3)})`
                    : `rgba(224, 152, 102, ${(alpha * 0.85).toFixed(3)})`;
            } else {
                ctx.fillStyle = `rgba(176, 118, 66, ${alpha.toFixed(3)})`;
            }
            ctx.fill();
        }

        if (!prefersReducedMotion && !document.hidden) {
            rafId = requestAnimationFrame(render);
        } else {
            rafId = null;
        }
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !rafId && !prefersReducedMotion) {
            lastTs = performance.now();
            rafId = requestAnimationFrame(render);
        }
    });

    rafId = requestAnimationFrame(render);
});
