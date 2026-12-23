/* ==========================================================================
   OPENFRONTIER LABS · UNIFIED STUDIO ANALYTICS & TELEMETRY
   Plug-and-play loader for:
     1. Google Analytics 4 (GA4)       -> Visitors, countries, sources, clicks, retention
     2. Microsoft Clarity              -> Free heatmaps, scroll maps & session recordings
     3. Cloudflare Web Analytics       -> Cookie-free traffic & Core Web Vitals

   SETUP (1-minute activation):
   Paste your real IDs in OFL_ANALYTICS_CONFIG below, commit, and push.
   Leave any unused provider blank ('') — it stays completely dormant.
   Test locally anytime by adding ?debug_analytics=1 to the URL.
   ========================================================================== */

(function () {
    const OFL_ANALYTICS_CONFIG = {
        ga4Id: '',            // e.g. 'G-XXXXXXXXXX' (from analytics.google.com)
        clarityId: '',        // e.g. 'xxxxxxxxxx'   (from clarity.microsoft.com)
        cloudflareToken: ''   // e.g. '32-char-hex'  (from dash.cloudflare.com -> Web Analytics)
    };

    const PROTO = 'https:' + '//';
    const DEBUG = new URLSearchParams(window.location.search).get('debug_analytics') === '1'
        || localStorage.getItem('ofl_analytics_debug') === '1';

    function logDebug(name, params) {
        if (!DEBUG) return;
        console.log('[OFL Analytics]', name, params || {});
    }

    function injectScript(src, attrs) {
        const s = document.createElement('script');
        s.async = true;
        s.src = src;
        if (attrs) {
            Object.keys(attrs).forEach((k) => s.setAttribute(k, attrs[k]));
        }
        document.head.appendChild(s);
    }

    // 1. Load Google Analytics 4 (when ga4Id is configured)
    if (OFL_ANALYTICS_CONFIG.ga4Id) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', OFL_ANALYTICS_CONFIG.ga4Id, {
            anonymize_ip: true,
            send_page_view: true,
            transport_type: 'beacon'
        });
        injectScript(PROTO + 'www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(OFL_ANALYTICS_CONFIG.ga4Id));
    }

    // 2. Load Microsoft Clarity (free heatmaps + session recordings, when clarityId is configured)
    if (OFL_ANALYTICS_CONFIG.clarityId) {
        window.clarity = window.clarity || function () {
            (window.clarity.q = window.clarity.q || []).push(arguments);
        };
        injectScript(PROTO + 'www.clarity.ms/tag/' + encodeURIComponent(OFL_ANALYTICS_CONFIG.clarityId));
    }

    // 3. Load Cloudflare Web Analytics (cookie-free backup, when cloudflareToken is configured)
    if (OFL_ANALYTICS_CONFIG.cloudflareToken) {
        injectScript(PROTO + 'static.cloudflareinsights.com/beacon.min.js', {
            'data-cf-beacon': JSON.stringify({ token: OFL_ANALYTICS_CONFIG.cloudflareToken })
        });
    }

    // Unified event dispatcher -> GA4 + Clarity + optional debug console
    function track(eventName, params) {
        const payload = Object.assign({
            page_path: window.location.pathname || '/',
            theme: document.body && document.body.classList.contains('light-mode') ? 'light' : 'dark'
        }, params || {});

        logDebug(eventName, payload);

        if (OFL_ANALYTICS_CONFIG.ga4Id && typeof window.gtag === 'function') {
            window.gtag('event', eventName, payload);
        }
        if (OFL_ANALYTICS_CONFIG.clarityId && typeof window.clarity === 'function') {
            try {
                window.clarity('event', eventName);
            } catch (_) {}
        }
    }

    window.OFLTrack = track;

    function getViewportClass() {
        const w = window.innerWidth || 0;
        if (w < 640) return 'mobile';
        if (w < 1024) return 'tablet';
        return 'desktop';
    }

    function getReferrerHost() {
        if (!document.referrer) return 'direct';
        try {
            return new URL(document.referrer).hostname || 'direct';
        } catch (_) {
            return 'direct';
        }
    }

    function getNearestSectionId(el) {
        const sec = el && el.closest ? el.closest('section[id], header[id], footer') : null;
        if (!sec) return 'page';
        return sec.id || sec.tagName.toLowerCase();
    }

    function cleanLabel(el) {
        if (!el) return '';
        const text = (el.getAttribute('aria-label') || el.textContent || el.id || '').replace(/\s+/g, ' ').trim();
        return text.slice(0, 80);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const qs = new URLSearchParams(window.location.search);
        const entryMeta = {
            referrer_host: getReferrerHost(),
            viewport_class: getViewportClass(),
            utm_source: qs.get('utm_source') || '',
            utm_medium: qs.get('utm_medium') || '',
            utm_campaign: qs.get('utm_campaign') || ''
        };

        if (OFL_ANALYTICS_CONFIG.clarityId && typeof window.clarity === 'function') {
            try {
                window.clarity('set', 'viewport', entryMeta.viewport_class);
                window.clarity('set', 'referrer', entryMeta.referrer_host);
                window.clarity('set', 'theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
            } catch (_) {}
        }

        track('studio_page_enter', entryMeta);

        // --- A. Comprehensive Click & Interaction Tracking ---
        let clickCount = 0;

        document.addEventListener('click', (e) => {
            const target = e.target && e.target.closest
                ? e.target.closest('a, button, .ofl-system-card, .ofl-note-row, #ofl-pivot-btn')
                : null;
            if (!target) return;

            clickCount += 1;
            const id = target.id || '';
            const href = target.getAttribute('href') || '';
            const label = cleanLabel(target);
            const section = getNearestSectionId(target);

            // Lead / Contact conversion actions
            if (id === 'studio-send-email' || id === 'studio-copy-brief' || id === 'copy-studio-email' || id === 'ofl-copy-brief-btn' || id === 'ofl-copy-email-fallback') {
                track('lead_action', { action_id: id, label, section });
                return;
            }
            if (href.startsWith('mailto:') || target.hasAttribute('download')) {
                track('lead_action', { action_id: href.startsWith('mailto:') ? 'mailto' : 'ics_download', label, section });
                return;
            }
            if (id === 'theme-toggle-btn' || target.getAttribute('data-ofl-theme-toggle') === '1') {
                track('theme_toggle', { label, section });
                return;
            }
            if (id === 'ofl-pivot-btn') {
                track('dial_interact', { action: 'pulse_orb', section: 'home' });
                return;
            }
            if (target.classList.contains('ofl-bento-tab')) {
                track('workflow_tab', { step: target.dataset.step || label, section });
                return;
            }
            if (target.classList.contains('ofl-system-card') || target.classList.contains('ofl-note-row')) {
                const heading = target.querySelector('h3');
                track('card_inspect', {
                    card_type: target.classList.contains('ofl-system-card') ? 'system' : 'field_note',
                    label: heading ? cleanLabel(heading) : label,
                    section
                });
                return;
            }
            if (target.closest('.nav-links') || target.classList.contains('logo')) {
                track('nav_click', { label, href, section: 'navbar' });
                return;
            }
            if (target.tagName === 'A' && /^https?:\/\//i.test(href)) {
                let host = '';
                try { host = new URL(href).hostname; } catch (_) {}
                if (host && host !== window.location.hostname) {
                    track('outbound_click', { label, dest_host: host, section });
                    return;
                }
            }
            if (target.classList.contains('btn') || target.classList.contains('ofl-svc-btn') || target.classList.contains('ofl-ed-btn')) {
                track('cta_click', { label, href, section });
            }
        }, { passive: true });

        // Track WhatsApp form submit explicitly
        const briefForm = document.getElementById('whatsapp-form');
        if (briefForm) {
            briefForm.addEventListener('submit', () => {
                const trackVal = (document.getElementById('track')?.value || '').trim();
                track('lead_action', { action_id: 'whatsapp_submit', track: trackVal, section: 'contact' });
            });
        }

        // --- B. Scroll Depth Tracking (25%, 50%, 75%, 90%) ---
        const scrollMarks = [25, 50, 75, 90];
        const firedMarks = new Set();
        let maxScrollPct = 0;

        function checkScroll() {
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - window.innerHeight;
            if (scrollable <= 0) return;
            const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
            if (pct > maxScrollPct) maxScrollPct = pct;
            scrollMarks.forEach((m) => {
                if (pct >= m && !firedMarks.has(m)) {
                    firedMarks.add(m);
                    track('scroll_depth', { percent: m });
                }
            });
        }
        window.addEventListener('scroll', checkScroll, { passive: true });

        // --- C. Active Time-on-Page / Retention Tracking (pauses when tab is hidden) ---
        let activeMs = 0;
        let lastVisibleTs = document.hidden ? null : Date.now();
        const retentionMarks = [15, 30, 60, 120, 300];
        const firedRetention = new Set();

        function flushActiveMs() {
            if (lastVisibleTs !== null) {
                activeMs += Date.now() - lastVisibleTs;
                lastVisibleTs = Date.now();
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                flushActiveMs();
                lastVisibleTs = null;
            } else {
                lastVisibleTs = Date.now();
            }
        });

        const retentionTimer = setInterval(() => {
            if (document.hidden) return;
            flushActiveMs();
            const secs = Math.floor(activeMs / 1000);
            retentionMarks.forEach((mark) => {
                if (secs >= mark && !firedRetention.has(mark)) {
                    firedRetention.add(mark);
                    track('retention_milestone', { active_seconds: mark, max_scroll_pct: maxScrollPct });
                }
            });
            if (firedRetention.size === retentionMarks.length) {
                clearInterval(retentionTimer);
            }
        }, 5000);

        let exitSent = false;
        function sendExitSummary() {
            if (exitSent) return;
            exitSent = true;
            flushActiveMs();
            clearInterval(retentionTimer);
            track('page_exit_summary', {
                active_seconds: Math.round(activeMs / 1000),
                max_scroll_pct: maxScrollPct,
                click_count: clickCount
            });
        }

        window.addEventListener('pagehide', sendExitSummary);
    });
})();
