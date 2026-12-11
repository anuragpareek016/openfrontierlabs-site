/* ==========================================================================
   DROPDOWN QUAKE HACKER TERMINAL HUD — OPENFRONTIER LABS
   Triggered by pressing `~` (backtick) or clicking CLI button
   ========================================================================== */

function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function initQuakeTerm() {
    if (document.getElementById('quake-terminal')) return;

    const termHUD = document.createElement('div');
    termHUD.id = 'quake-terminal';
    termHUD.className = 'quake-terminal-hud';
    termHUD.innerHTML = `
        <div class="term-header">
            <div class="term-header-left">
                <div class="term-traffic-lights">
                    <span class="term-dot red" id="term-dot-close" style="cursor:pointer;" title="Close"></span>
                    <span class="term-dot yellow"></span>
                    <span class="term-dot green"></span>
                </div>
                <strong style="margin-left: 10px; color: #00d2ff; letter-spacing:1px;"><i class="fa-solid fa-terminal"></i> studio@openfrontier:~</strong>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size: 0.75rem;">Press <kbd style="background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px;">~</kbd> or <kbd style="background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px;">ESC</kbd> to close</span>
                <span id="term-text-close" style="cursor:pointer; color:#ff0055; font-weight:bold; font-size:1.1rem; padding: 0 5px;" title="Close Terminal">[ X ]</span>
            </div>
        </div>
        <div class="term-body" id="term-body">
            <div class="term-output">
                <div>Welcome to OpenFrontier Labs Studio CLI [v3.0-production]</div>
                <div style="color: #c8d6e5;">Type <span style="color: #00d2ff;">help</span>, <span style="color: #00ff66;">services</span>, or <span style="color: #00ff66;">founder</span> to inspect studio capabilities.</div>
            </div>
            <div class="term-input-row">
                <span class="term-prompt">studio@openfrontier:~$</span>
                <input type="text" id="term-input" class="term-input" autocomplete="off" spellcheck="false">
            </div>
        </div>
    `;

    const termOverlay = document.createElement('div');
    termOverlay.className = 'modal';
    termOverlay.id = 'quake-terminal-overlay';
    termOverlay.style.zIndex = '999999';
    termOverlay.style.cursor = 'pointer';

    document.body.appendChild(termOverlay);
    document.body.appendChild(termHUD);

    const input = document.getElementById('term-input');
    const body = document.getElementById('term-body');

    function toggleTerm() {
        termHUD.classList.toggle('open');
        if (termHUD.classList.contains('open')) {
            termOverlay.classList.add('show');
            termOverlay.style.display = 'flex';
            setTimeout(() => input.focus(), 100);
            if (window.CyberSound) window.CyberSound.playBlip();
        } else {
            termOverlay.classList.remove('show');
            setTimeout(() => { termOverlay.style.display = 'none'; }, 300);
            input.blur();
        }
    }

    termOverlay.addEventListener('click', toggleTerm);
    document.getElementById('term-dot-close')?.addEventListener('click', toggleTerm);
    document.getElementById('term-text-close')?.addEventListener('click', toggleTerm);

    const heroCliBtn = document.getElementById('hero-cli-trigger');
    if (heroCliBtn) {
        heroCliBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleTerm();
        });
    }

    document.addEventListener('keydown', (e) => {
        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
            if (e.key === 'Escape' && termHUD.classList.contains('open')) {
                toggleTerm();
            }
            return;
        }
        if (e.key === '`' || e.key === '~') {
            e.preventDefault();
            toggleTerm();
        } else if (e.key === 'Escape' && termHUD.classList.contains('open')) {
            toggleTerm();
        }
    });

    function printOut(html) {
        const div = document.createElement('div');
        div.className = 'term-output';
        div.innerHTML = html;
        body.insertBefore(div, input.parentNode);
        body.scrollTop = body.scrollHeight;
    }

    const cmdHistory = [];
    let historyIdx = -1;

    input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (cmdHistory.length > 0 && historyIdx < cmdHistory.length - 1) {
                historyIdx++;
                input.value = cmdHistory[cmdHistory.length - 1 - historyIdx];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIdx > 0) {
                historyIdx--;
                input.value = cmdHistory[cmdHistory.length - 1 - historyIdx];
            } else if (historyIdx === 0) {
                historyIdx = -1;
                input.value = '';
            }
        } else if (e.key === 'Enter') {
            const raw = input.value;
            const cmd = raw.trim().toLowerCase();
            input.value = '';
            historyIdx = -1;
            if (cmd !== '') cmdHistory.push(raw);

            printOut(`<span style="color: #6c5ce7;">studio@openfrontier:~$</span> ${escapeHTML(raw)}`);

            if (cmd === 'help') {
                printOut(`
                    <div style="color:#e1e1e6; margin-bottom:6px;"><strong>⚡ OPENFRONTIER LABS STUDIO CLI</strong></div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 6px; font-size: 0.8rem;">
                        <div><b style="color:#00d2ff;">services</b> : Open 12-Service Catalog (services.html)</div>
                        <div><b style="color:#00d2ff;">projects</b> : Inspect 7 Shipped Systems (systems.html)</div>
                        <div><b style="color:#00d2ff;">sprints</b> : Sprint Cadence &amp; SLA (process.html)</div>
                        <div><b style="color:#00d2ff;">research</b> : Field Dispatches (research.html)</div>
                        <div><b style="color:#00ff66;">about</b> : Studio Thesis &amp; Credentials (about.html)</div>
                        <div><b style="color:#00ff66;">legal / nda</b> : Privacy, Terms &amp; Security Docs</div>
                        <div><b style="color:#00ff66;">founder</b> : Open anurag.openfrontierlabs.tech</div>
                        <div><b style="color:#2ed573;">book audit</b> : Jump to studio brief builder</div>
                        <div><b style="color:#00d2ff;">ping</b> : Check studio availability &amp; overlap</div>
                        <div><b style="color:#00ff66;">neofetch</b> : Studio stack telemetry</div>
                        <div><b style="color:#ff5f56;">clear</b> : Clear terminal output</div>
                        <div><b style="color:#ff5f56;">exit</b> : Close CLI HUD</div>
                    </div>
                `);
            } else if (cmd === 'services' || cmd === 'pillars') {
                printOut(`
                    <div style="color: #e1e1e6; border-left: 2px solid #00ff66; padding-left: 10px;">
                        01. AI Automation, FastAPI &amp; RAG (&lt;300ms latency, 99.9% Cloud Run)<br>
                        02. Financial PDF Intelligence &amp; Postgres RLS (400x throughput, 45ms API)<br>
                        03. Data Analytics, Forecasting &amp; Power BI DAX (+25% accuracy on 50K+ rows)<br>
                        04. Offline Edge YOLO &amp; Desktop / ERP Tooling (-40% warehouse audit errors)
                    </div>
                `);
            } else if (cmd === 'projects' || cmd === 'systems') {
                printOut(`
                    <div style="color: #c8d6e5;">
                        • Fintura -> https://fintura-eight.vercel.app<br>
                        • Logistics Vision AI -> https://logistics-vision-ai.vercel.app<br>
                        • Gita AI API -> github.com/anuragpareek016/gita-ai-api<br>
                        • FlipBook Reader / Mac-SOC / Telegram AI Bot -> github.com/anuragpareek016
                    </div>
                `);
            } else if (cmd === 'sprints' || cmd === 'process') {
                printOut(`<strong style="color:#00d2ff;">Opening Sprint Workflow &amp; SLA -> process.html</strong>`);
                setTimeout(() => { window.location.href = 'process.html'; }, 300);
            } else if (cmd === 'research' || cmd === 'notes') {
                printOut(`<strong style="color:#00d2ff;">Opening Engineering Field Notes -> research.html</strong>`);
                setTimeout(() => { window.location.href = 'research.html'; }, 300);
            } else if (cmd === 'about') {
                printOut(`<strong style="color:#00ff66;">Opening Studio Profile &amp; Credentials -> about.html</strong>`);
                setTimeout(() => { window.location.href = 'about.html'; }, 300);
            } else if (cmd === 'privacy') {
                printOut(`<strong style="color:#00d2ff;">Opening Privacy Policy -> privacy.html</strong>`);
                setTimeout(() => { window.location.href = 'privacy.html'; }, 300);
            } else if (cmd === 'terms') {
                printOut(`<strong style="color:#00d2ff;">Opening Terms of Engagement -> terms.html</strong>`);
                setTimeout(() => { window.location.href = 'terms.html'; }, 300);
            } else if (cmd === 'security' || cmd === 'nda' || cmd === 'legal') {
                printOut(`<strong style="color:#00ff66;">Opening Security &amp; NDA Posture -> security.html</strong>`);
                setTimeout(() => { window.location.href = 'security.html'; }, 300);
            } else if (cmd === 'founder' || cmd === 'portfolio') {
                printOut(`<strong style="color:#00ff66;">Opening Founder Portfolio -> anurag.openfrontierlabs.tech</strong>`);
                setTimeout(() => { window.location.href = '//anurag.openfrontierlabs.tech'; }, 400);
            } else if (cmd === 'book audit' || cmd === 'sudo hire' || cmd === 'hire' || cmd === 'contact') {
                printOut(`<strong style="color: #2ed573;">✓ Jumping to Technical Audit scheduler (#contact)...</strong>`);
                if (window.CyberSound) window.CyberSound.playSuccess();
                toggleTerm();
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
                else window.location.href = 'index.html#contact';
            } else if (cmd.startsWith('ping')) {
                printOut(`PING openfrontierlabs.tech: 64 bytes icmp_seq=0 ttl=64 time=0.14 ms <strong style="color:#2ed573;">[4+ HRS US EST / UK / EU OVERLAP READY]</strong>`);
            } else if (cmd === 'neofetch') {
                printOut(`
                    <div style="color:#e1e1e6; font-size:0.8rem;">
                        <strong style="color:#00d2ff;">studio@openfrontierlabs.tech</strong><br>
                        ----------------------------<br>
                        <b style="color:#6c5ce7;">Founder</b>: Anurag Pareek<br>
                        <b style="color:#6c5ce7;">Stack</b>: Python · FastAPI · PostgreSQL RLS · Power BI · YOLO<br>
                        <b style="color:#6c5ce7;">Rate Anchor</b>: From $30/hr · Scoped Sprints<br>
                        <b style="color:#6c5ce7;">Email</b>: anuragpareek@openfrontierlabs.tech
                    </div>
                `);
            } else if (cmd === 'clear') {
                body.querySelectorAll('.term-output').forEach(el => el.remove());
            } else if (cmd === 'exit' || cmd === 'quit') {
                toggleTerm();
            } else if (cmd !== '') {
                printOut(`<span style="color: #ff5f56;">bash: command not found: ${escapeHTML(raw)}. Type <b style="color:#00d2ff;">help</b>.</span>`);
            }
        }
    });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initQuakeTerm); else initQuakeTerm();
