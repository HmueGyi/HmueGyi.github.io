/* ============================================================
   main.js — boot sequence
   ============================================================ */

(() => {
    const m = window.Portfolio.modules;

    m.initTheme();
    m.initMenu();
    m.initLoader();
    m.initReveal();
    m.initTypewriter();
    m.initScrollProgress();
    m.initNav();
    m.initBackground();
    m.initCursorFX();
    m.initHeroParallax();
    m.initAboutParallax();
    m.initCardTilt();
    m.initMagneticSkills();
    m.initMagneticButtons();
    m.initStorytelling?.();
    m.initContactForm();
    m.initFooterYear();

    // Re-apply incoming hash navigation after Lenis has initialized. This
    // keeps links such as index.html#projects at their intended section.
    if (window.location.hash) {
        window.addEventListener('load', () => {
            requestAnimationFrame(() => requestAnimationFrame(() => {
                let target;
                try {
                    target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
                } catch { /* ignore an invalid hash */ }
                if (!target) return;

                if (window.Portfolio.lenis) {
                    window.Portfolio.lenis.scrollTo(target, { immediate: true, force: true });
                    return;
                }

                const html = document.documentElement;
                const previousBehavior = html.style.scrollBehavior;
                html.style.scrollBehavior = 'auto';
                target.scrollIntoView({ behavior: 'auto', block: 'start' });
                requestAnimationFrame(() => { html.style.scrollBehavior = previousBehavior; });
            }));
        }, { once: true });
    }
})();
