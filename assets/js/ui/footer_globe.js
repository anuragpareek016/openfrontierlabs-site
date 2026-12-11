/* ==========================================================================
   OPENFRONTIER LABS — LIVE SEMI-GLOBE FOOTER HORIZON ENGINE
   Real-time 3D orthographic dot-matrix semi-globe with rotating continents,
   live IST/EST/GMT/CET studio overlap arcs, mouse drag/hover tilt, and live clock.
   ========================================================================== */

(function () {
    // Coarse landmasses rendered cleanly as dot-matrix latitude/longitude grid on 3D sphere
    const LAND_BOXES = [
        // North America
        [15, 70, -165, -55], [25, 58, -135, -75], [48, 72, -135, -60],
        // Central & South America
        [-54, 12, -82, -35], [-25, 8, -76, -38],
        // Europe & UK
        [36, 70, -10, 42], [50, 60, -8, 4],
        // Africa
        [-34, 35, -17, 50], [5, 34, -14, 35],
        // Asia & India
        [8, 74, 42, 146], [8, 34, 68, 92], [20, 52, 95, 138],
        // SE Asia / Maritime / Australia
        [-10, 20, 96, 128], [-42, -11, 113, 154]
    ];

    function inLand(lat, lon) {
        if (lat > 72 || lat < -58) return false;
        // Sculpt Atlantic / Mediterranean gaps cleanly
        if (lat > 14 && lat < 30 && lon > -88 && lon < -62) return false;
        if (lat > 28 && lat < 42 && lon > -5 && lon < 32 && ((lat < 36 && lon > 2) || lat < 32)) return false;
        if (lat > 5 && lat < 23 && lon > 48 && lon < 66) return false;
        for (let i = 0; i < LAND_BOXES.length; i++) {
            const b = LAND_BOXES[i];
            if (lat >= b[0] && lat <= b[1] && lon >= b[2] && lon <= b[3]) {
                // Organic coastal wobble
                const wobble = Math.sin(lat * 0.42 + lon * 0.19) * 0.5 + Math.cos(lon * 0.31 - lat * 0.25) * 0.5;
                if (wobble > -0.62) return true;
            }
        }
        return false;
    }

    const LAND_POINTS = [];
    for (let lat = -54; lat <= 70; lat += 4.2) {
        const stepLon = 4.6 / Math.max(0.28, Math.cos((lat * Math.PI) / 180));
        for (let lon = -180; lon < 180; lon += stepLon) {
            if (inLand(lat, lon)) {
                const phi = (lat * Math.PI) / 180;
                const lam = (lon * Math.PI) / 180;
                LAND_POINTS.push([
                    Math.cos(phi) * Math.sin(lam),
                    Math.sin(phi),
                    Math.cos(phi) * Math.cos(lam)
                ]);
            }
        }
    }

    const HUBS = [
        { id: 'IN', label: 'India Studio HQ', lat: 26.9, lon: 75.8, accent: true },
        { id: 'US', label: 'US EST Overlap', lat: 40.7, lon: -74.0, accent: false },
        { id: 'UK', label: 'UK GMT Window', lat: 51.5, lon: -0.1, accent: false },
        { id: 'EU', label: 'EU CET Window', lat: 52.5, lon: 13.4, accent: false }
    ].map((h) => {
        const phi = (h.lat * Math.PI) / 180;
        const lam = (h.lon * Math.PI) / 180;
        return {
            ...h,
            vec: [Math.cos(phi) * Math.sin(lam), Math.sin(phi), Math.cos(phi) * Math.cos(lam)]
        };
    });

    function mountFooterGlobe(canvas, clockContainer) {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let rotY = -0.78;
        let targetTiltX = 0.24;
        let tiltX = 0.24;
        let spinBoost = 0;
        let isVisible = true;
        let width = 520;
        let height = 225;
        let dpr = 1;
        let lastTime = performance.now();

        function resize() {
            const rect = canvas.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function project(v, ry, tx, cx, cy, r) {
            const cosY = Math.cos(ry);
            const sinY = Math.sin(ry);
            const x1 = v[0] * cosY + v[2] * sinY;
            const z1 = -v[0] * sinY + v[2] * cosY;
            const y1 = v[1];

            const cosX = Math.cos(tx);
            const sinX = Math.sin(tx);
            const y2 = y1 * cosX - z1 * sinX;
            const z2 = y1 * sinX + z1 * cosX;

            return {
                x: cx + x1 * r,
                y: cy - y2 * r,
                z: z2
            };
        }

        function drawArc(p0, p1, v0, v1, cx, cy, r, phase, dotCol, accCol, ry, tx) {
            const steps = 26;
            const pts = [];
            for (let i = 0; i <= steps; i++) {
                const t = i / steps;
                const mx = v0[0] * (1 - t) + v1[0] * t;
                const my = v0[1] * (1 - t) + v1[1] * t;
                const mz = v0[2] * (1 - t) + v1[2] * t;
                const len = Math.hypot(mx, my, mz) || 1;
                const lift = 1 + Math.sin(t * Math.PI) * 0.22;
                const p = project([(mx / len) * lift, (my / len) * lift, (mz / len) * lift], ry, tx, cx, cy, r);
                pts.push(p);
            }

            ctx.save();
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            let started = false;
            for (let i = 0; i < pts.length; i++) {
                if (pts[i].z < -0.12) {
                    started = false;
                    continue;
                }
                if (!started) {
                    ctx.moveTo(pts[i].x, pts[i].y);
                    started = true;
                } else {
                    ctx.lineTo(pts[i].x, pts[i].y);
                }
            }
            ctx.strokeStyle = dotCol.replace('ALPHA', '0.32');
            ctx.stroke();

            // Traveling live telemetry pulse along arc
            const idx = Math.floor(((phase % 1 + 1) % 1) * (pts.length - 1));
            const pulsePt = pts[idx];
            if (pulsePt && pulsePt.z > -0.05 && pulsePt.y <= height - 4) {
                ctx.fillStyle = accCol;
                ctx.beginPath();
                ctx.arc(pulsePt.x, pulsePt.y, 2.5, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        function render(now) {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
            lastTime = now;

            if (!prefersReduced) {
                rotY += dt * (0.22 + spinBoost);
                spinBoost *= Math.exp(-dt * 3.0);
                tiltX += (targetTiltX - tiltX) * (1 - Math.exp(-dt * 6.0));
            }

            ctx.clearRect(0, 0, width, height);

            const isLight = document.body.classList.contains('light-mode');
            const inkRgba = isLight ? 'rgba(20, 20, 19, ALPHA)' : 'rgba(245, 242, 235, ALPHA)';
            const terracotta = isLight ? '#c25937' : '#d97757';
            const r = Math.min(width * 0.41, height * 1.12);
            const cx = width * 0.5;
            const cy = height + r * 0.16;

            // Clip softly above horizon baseline
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, width, height);
            ctx.clip();

            // Outer horizon ambient halo
            const grad = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, r * 1.24);
            if (isLight) {
                grad.addColorStop(0, 'rgba(217, 119, 87, 0.08)');
                grad.addColorStop(0.7, 'rgba(20, 20, 19, 0.03)');
                grad.addColorStop(1, 'rgba(247, 244, 236, 0)');
            } else {
                grad.addColorStop(0, 'rgba(217, 119, 87, 0.16)');
                grad.addColorStop(0.7, 'rgba(245, 242, 235, 0.04)');
                grad.addColorStop(1, 'rgba(21, 20, 18, 0)');
            }
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 1.22, Math.PI, Math.PI * 2);
            ctx.fill();

            // Sphere base outline ring
            ctx.strokeStyle = inkRgba.replace('ALPHA', isLight ? '0.18' : '0.2');
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(cx, cy, r, Math.PI * 0.94, Math.PI * 2.06);
            ctx.stroke();

            // Meridian wireframe ellipses
            ctx.lineWidth = 0.75;
            for (let m = 0; m < 6; m++) {
                const lon = rotY + (m * Math.PI) / 6;
                ctx.beginPath();
                let open = false;
                for (let s = 0; s <= 40; s++) {
                    const lat = (-0.5 + s / 40) * Math.PI;
                    const p = project(
                        [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)],
                        0, tiltX, cx, cy, r
                    );
                    if (p.z < 0 || p.y > height + 4) {
                        open = false;
                        continue;
                    }
                    if (!open) {
                        ctx.moveTo(p.x, p.y);
                        open = true;
                    } else {
                        ctx.lineTo(p.x, p.y);
                    }
                }
                ctx.strokeStyle = inkRgba.replace('ALPHA', '0.075');
                ctx.stroke();
            }

            // Parallels (latitude rings)
            [-30, 0, 30, 60].forEach((deg) => {
                const phi = (deg * Math.PI) / 180;
                const cp = Math.cos(phi);
                const sp = Math.sin(phi);
                ctx.beginPath();
                let open = false;
                for (let s = 0; s <= 48; s++) {
                    const lam = (s / 48) * Math.PI * 2;
                    const p = project([cp * Math.sin(lam), sp, cp * Math.cos(lam)], rotY, tiltX, cx, cy, r);
                    if (p.z < 0 || p.y > height + 4) {
                        open = false;
                        continue;
                    }
                    if (!open) {
                        ctx.moveTo(p.x, p.y);
                        open = true;
                    } else {
                        ctx.lineTo(p.x, p.y);
                    }
                }
                ctx.strokeStyle = deg === 0 ? inkRgba.replace('ALPHA', '0.16') : inkRgba.replace('ALPHA', '0.08');
                ctx.stroke();
            });

            // Dot-matrix continents
            for (let i = 0; i < LAND_POINTS.length; i++) {
                const p = project(LAND_POINTS[i], rotY, tiltX, cx, cy, r);
                if (p.y > height + 2) continue;
                if (p.z < -0.25) continue;
                const depthAlpha = p.z > 0 ? (0.28 + p.z * 0.56) : (0.14 + (p.z + 0.25) * 0.45);
                const rad = p.z > 0 ? (1.15 + p.z * 0.65) : 0.95;
                ctx.fillStyle = inkRgba.replace('ALPHA', depthAlpha.toFixed(2));
                ctx.beginPath();
                ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
                ctx.fill();
            }

            // Live Great-Circle Signal Arcs from Studio HQ (IN) to US EST / UK / EU
            const hq = HUBS[0];
            const hqProj = project(hq.vec, rotY, tiltX, cx, cy, r);
            for (let j = 1; j < HUBS.length; j++) {
                const dst = HUBS[j];
                const dstProj = project(dst.vec, rotY, tiltX, cx, cy, r);
                drawArc(hqProj, dstProj, hq.vec, dst.vec, cx, cy, r, now * 0.00045 + j * 0.31, inkRgba, terracotta, rotY, tiltX);
            }

            // Live Beacons
            const pulseT = (now * 0.0014) % 1;
            HUBS.forEach((hub) => {
                const p = project(hub.vec, rotY, tiltX, cx, cy, r);
                if (p.z < -0.05 || p.y > height - 2) return;
                // Ping ripple
                ctx.strokeStyle = hub.accent ? terracotta : inkRgba.replace('ALPHA', '0.55');
                ctx.globalAlpha = (1 - pulseT) * 0.65;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 4 + pulseT * (hub.accent ? 14 : 10), 0, Math.PI * 2);
                ctx.stroke();
                ctx.globalAlpha = 1;

                // Core beacon dot
                ctx.fillStyle = hub.accent ? terracotta : (isLight ? '#141413' : '#f5f2eb');
                ctx.beginPath();
                ctx.arc(p.x, p.y, hub.accent ? 3.8 : 2.8, 0, Math.PI * 2);
                ctx.fill();

                if (p.z > 0.18) {
                    ctx.font = '600 9.5px "JetBrains Mono", monospace';
                    ctx.fillStyle = hub.accent ? terracotta : inkRgba.replace('ALPHA', '0.78');
                    ctx.fillText(hub.id, p.x + 7, p.y + 3);
                }
            });

            ctx.restore();

            if (!prefersReduced && isVisible) {
                requestAnimationFrame(render);
            }
        }

        // Interactive hover / pointer drag tilt
        canvas.addEventListener('pointermove', (e) => {
            const rect = canvas.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) - 0.5;
            const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) - 0.5;
            targetTiltX = 0.24 - ny * 0.32;
            spinBoost = Math.max(-0.9, Math.min(0.9, nx * 1.1));
        }, { passive: true });

        canvas.addEventListener('pointerleave', () => {
            targetTiltX = 0.24;
        }, { passive: true });

        // Hub quick-focus pill buttons
        const hubBar = canvas.parentElement?.querySelector('.ofl-globe-hub-pills');
        if (hubBar) {
            hubBar.addEventListener('click', (e) => {
                const btn = e.target.closest('[data-hub-lon]');
                if (!btn) return;
                const lonDeg = Number(btn.dataset.hubLon || 0);
                rotY = -(lonDeg * Math.PI) / 180;
                spinBoost = 0.35;
                hubBar.querySelectorAll('.ofl-globe-hub-pill').forEach((el) => {
                    el.classList.toggle('is-active', el === btn);
                });
            });
        }

        // Live Studio Multi-Timezone Clock Readout
        function updateClocks() {
            if (!clockContainer) return;
            const now = new Date();
            try {
                const ist = now.toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
                const est = now.toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: false });
                const gmt = now.toLocaleTimeString('en-US', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hour12: false });
                clockContainer.innerHTML = `
                    <span><strong>IST</strong> ${ist}</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>EST</strong> ${est}</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>UTC/UK</strong> ${gmt}</span>
                `;
            } catch (_) {
                clockContainer.textContent = now.toUTCString().slice(17, 25) + ' UTC';
            }
        }
        updateClocks();
        setInterval(updateClocks, 1000);

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                isVisible = Boolean(entries[0]?.isIntersecting);
                if (isVisible) {
                    lastTime = performance.now();
                    requestAnimationFrame(render);
                }
            }, { threshold: 0.02 });
            io.observe(canvas);
        }

        window.addEventListener('resize', resize, { passive: true });
        resize();
        requestAnimationFrame(render);
    }

    window.OFLMountFooterGlobe = mountFooterGlobe;
})();
