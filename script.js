function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const navHeight = document.querySelector('.nav-bar')?.offsetHeight || 0;
    const top = el.getBoundingClientRect().top + window.pageYOffset - navHeight - 6;
    window.scrollTo({ top, behavior: 'smooth' });
}

(function () {
    const ready = (fn) => (document.readyState !== 'loading') ? fn() : document.addEventListener('DOMContentLoaded', fn);

    ready(() => {
        // Mobile navigation toggle
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                const isOpen = navMenu.style.display === 'flex';
                navMenu.style.display = isOpen ? 'none' : 'flex';
            });
            // Close menu on link click (mobile)
            navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
                if (window.innerWidth <= 1000) navMenu.style.display = 'none';
            }));
        }

        // Pillars switcher
        const pillarButtons = document.querySelectorAll('.pillar-btn');
        const pillarPanels = {
            traces: document.getElementById('traces-content'),
            metrics: document.getElementById('metrics-content'),
            logs: document.getElementById('logs-content')
        };
        pillarButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                pillarButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const key = btn.getAttribute('data-pillar');
                Object.values(pillarPanels).forEach(p => p?.classList.remove('active'));
                pillarPanels[key]?.classList.add('active');
            });
        });

        // Instrumentation tabs
        const tabButtons = document.querySelectorAll('.tab-btn');
        const panels = {
            auto: document.getElementById('auto-content'),
            manual: document.getElementById('manual-content'),
            hybrid: document.getElementById('hybrid-content')
        };
        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                tabButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const tab = btn.getAttribute('data-tab');
                Object.values(panels).forEach(p => p?.classList.remove('active'));
                panels[tab]?.classList.add('active');
            });
        });

        // Active nav link on scroll
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const navLinks = Array.from(document.querySelectorAll('.nav-link'));
        const idToLink = new Map(navLinks.map(l => [l.getAttribute('href')?.slice(1), l]));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(l => l.classList.remove('active'));
                    idToLink.get(id)?.classList.add('active');
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });

        sections.forEach(s => observer.observe(s));

        // Smooth anchor clicks
        document.querySelectorAll('a.nav-link[href^="#"]').forEach(a => {
            a.addEventListener('click', (e) => {
                const targetId = a.getAttribute('href').slice(1);
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    e.preventDefault();
                    scrollToSection(targetId);
                }
            });
        });

        // Minimal reveal animation
        const reveal = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transition = 'opacity .5s ease, transform .5s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    reveal.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        document.querySelectorAll('.intro-card, .spec-card, .pattern-card, .practice-card, .arch-component, .step-card, .strategy-option, .vendor-card, .stack-layer, .stat').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(10px)';
            reveal.observe(el);
        });
    });
})();


