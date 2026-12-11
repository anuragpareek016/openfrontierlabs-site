/* ==========================================================================
   "STUDIO CONCIERGE" FLOATING CYBERPUNK WIDGET — OPENFRONTIER LABS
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

function initAITwin() {
    if (document.getElementById('ai-twin-sidecar')) return;

    const sidecar = document.createElement('div');
    sidecar.id = 'ai-twin-sidecar';
    sidecar.className = 'ai-twin-sidecar';
    sidecar.innerHTML = `
        <div class="ai-twin-window" id="ai-twin-win">
            <div class="ai-win-header">
                <span><i class="fa-solid fa-robot"></i> OpenFrontier Studio Bot</span>
                <i class="fa-solid fa-xmark" style="cursor:pointer;" id="ai-close-btn"></i>
            </div>
            <div class="ai-win-body" id="ai-twin-body">
                <div class="ai-msg bot">Hi! I'm the OpenFrontier Labs studio assistant. Ask about FastAPI RAG pipelines, Fintura PDF extraction, Power BI/SQL optimization, pricing sprints, or Anurag's portfolio!</div>
            </div>
            <div class="ai-win-input">
                <input type="text" id="ai-input" class="ai-input-field" placeholder="Ask about services, sprints, Fintura..." autocomplete="off">
                <button id="ai-send-btn" style="background:none;border:none;color:#00d2ff;cursor:pointer;" aria-label="Send message"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
        </div>
        <div class="ai-twin-fab" id="ai-twin-fab" title="Chat with OpenFrontier Labs">
            💬
        </div>
    `;
    document.body.appendChild(sidecar);

    const fab = document.getElementById('ai-twin-fab');
    const win = document.getElementById('ai-twin-win');
    const close = document.getElementById('ai-close-btn');
    const input = document.getElementById('ai-input');
    const send = document.getElementById('ai-send-btn');
    const body = document.getElementById('ai-twin-body');

    function toggleChat() {
        win.classList.toggle('open');
        if (win.classList.contains('open')) {
            setTimeout(() => input.focus(), 100);
            if (window.CyberSound) window.CyberSound.playBlip();
        }
    }

    fab.onclick = toggleChat;
    close.onclick = toggleChat;

    function addMsg(txt, type = 'bot') {
        const d = document.createElement('div');
        d.className = `ai-msg ${type}`;
        d.innerHTML = txt;
        body.appendChild(d);
        body.scrollTop = body.scrollHeight;
        if (window.CyberSound && type === 'bot') window.CyberSound.playHover();
    }

    const kb = [
        { q: ["price", "cost", "rate", "tier", "sprint", "audit"], a: "Engagements start with a <b>48-Hr System Audit</b> or scoped sprints (anchored from <b>$30/hr</b>), up to Full Production Builds with Docker &amp; Pytest suites." },
        { q: ["pdf", "fintura", "rls", "bank", "invoice", "qbo"], a: "We build vectorized Pandas financial PDF pipelines into QBO/CSV/JSON - like <b>Fintura</b> (400x speedup, 45ms API, PostgreSQL Row-Level Security)." },
        { q: ["ai", "rag", "fastapi", "bot", "telegram", "llm"], a: "We ship containerized FastAPI &amp; RAG semantic search APIs (&lt;300ms query latency on GCP Cloud Run) and async Telegram/WhatsApp agents." },
        { q: ["sql", "power bi", "tableau", "analytics", "forecast", "data"], a: "We optimize PostgreSQL/MySQL queries with CTEs/Windows and deliver Power BI DAX &amp; Tableau LOD dashboards (modeled 50K+ records at +25% accuracy)." },
        { q: ["founder", "anurag", "portfolio", "resume"], a: "OpenFrontier Labs is led by <b>Anurag Pareek</b>. View his full resume, certificates, and interactive CLI at <a href='https://anurag.openfrontierlabs.tech' style='color:#00ff66;'>anurag.openfrontierlabs.tech</a>." },
        { q: ["hire", "contact", "email", "whatsapp", "book"], a: "Email <b>anuragpareek@openfrontierlabs.tech</b> or use the brief builder right under <b>Book Audit</b> to send via Email or WhatsApp!" }
    ];

    function handleSend() {
        const val = input.value.trim();
        if (!val) return;
        input.value = '';
        addMsg(escapeHTML(val), 'user');

        setTimeout(() => {
            const lower = val.toLowerCase();
            let matched = "OpenFrontier Labs builds AI automations, PDF extraction pipelines, Power BI/SQL systems, and Edge CV. Ask about Fintura, pricing sprints, or jump to #contact!";
            for (const item of kb) {
                if (item.q.some(k => lower.includes(k))) {
                    matched = item.a;
                    break;
                }
            }
            addMsg(matched, 'bot');
        }, 350);
    }

    send.onclick = handleSend;
    input.onkeydown = (e) => { if (e.key === 'Enter') handleSend(); };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAITwin); else initAITwin();
