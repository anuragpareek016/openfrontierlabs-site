/* ==========================================================================
   OPENFRONTIER LABS — LAZY THREE.JS & 3D SCENES LOADER
   Defers 593 KB three.min.js + 3 WebGL scenes until user scrolls within
   500px of #principles, #notes, or #workflow (or lands on those hashes).
   ========================================================================== */
(function () {
    'use strict';

    var loaded = false;
    var SCENE_SCRIPTS = [
        'assets/js/ui/principles_astrolabe_3d.js?v=6',
        'assets/js/ui/notes_constellation_3d.js?v=5',
        'assets/js/ui/workflow_pipeline_3d.js?v=4'
    ];

    function loadScript(src, onload) {
        var s = document.createElement('script');
        s.src = src;
        s.async = false;
        if (onload) s.onload = onload;
        document.body.appendChild(s);
    }

    function triggerLoad() {
        if (loaded) return;
        loaded = true;
        if (typeof window.THREE !== 'undefined') {
            SCENE_SCRIPTS.forEach(function (src) { loadScript(src); });
            return;
        }
        loadScript('assets/js/vendor/three.min.js', function () {
            SCENE_SCRIPTS.forEach(function (src) { loadScript(src); });
        });
    }

    function observeTargets() {
        var hash = (window.location.hash || '').toLowerCase();
        if (hash === '#principles' || hash === '#notes' || hash === '#workflow') {
            triggerLoad();
            return;
        }

        var ids = ['principles', 'notes', 'workflow'];
        var targets = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);

        if (!targets.length) {
            // Wait briefly for studio_editorial.js to inject #principles / #notes / #workflow
            setTimeout(function () {
                var retry = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
                if (!retry.length || !('IntersectionObserver' in window)) {
                    triggerLoad();
                    return;
                }
                attachObserver(retry);
            }, 120);
            return;
        }

        if (!('IntersectionObserver' in window)) {
            triggerLoad();
            return;
        }
        attachObserver(targets);
    }

    function attachObserver(targets) {
        var io = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    io.disconnect();
                    triggerLoad();
                    return;
                }
            }
        }, { rootMargin: '500px 0px' });

        targets.forEach(function (el) { io.observe(el); });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { setTimeout(observeTargets, 40); });
    } else {
        setTimeout(observeTargets, 40);
    }
})();
