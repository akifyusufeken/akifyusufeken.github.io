(function () {
    const THEME_KEY = 'siteTheme';
    const LANG_KEY = 'siteLang';
    const BASE_STAGE_SIZE = 960;
    const MIN_DESKTOP_SCALE = 0.9;

    const currentScript = document.currentScript;
    const basePrefix = currentScript
        ? (currentScript.getAttribute('src') || './assets/theme.js').replace(/assets\/theme\.js(?:\?.*)?$/, '')
        : './';

    function getTheme() {
        return localStorage.getItem(THEME_KEY) || 'dark';
    }

    function getLang() {
        return localStorage.getItem(LANG_KEY) || 'tr';
    }

    function isHomeOrBlackhole() {
        return document.body.classList.contains('home-sun') || document.body.classList.contains('home-bh');
    }

    function syncHomeBrand(theme, lang) {
        const homeLink = document.querySelector('a[data-home-link]');
        if (!homeLink) return;

        const isLight = theme === 'light';
        const labelSpan = homeLink.querySelector('span[data-tr]') || homeLink.lastElementChild;
        if (labelSpan) {
            labelSpan.textContent = isLight
                ? (lang === 'en' ? 'Black Hole · Home' : 'Kara Delik · Ana Sayfa')
                : (lang === 'en' ? 'Sun · Home' : 'Güneş · Ana Sayfa');
        }

        const miniSun = homeLink.querySelector('.mini-sun');
        if (miniSun) {
            if (isLight) {
                miniSun.style.background = 'radial-gradient(circle at 50% 50%, #05070c 62%, #d97706 78%, #1c1917 100%)';
                miniSun.style.boxShadow = '0 0 10px rgba(28, 25, 23, 0.45)';
            } else {
                miniSun.style.background = '';
                miniSun.style.boxShadow = '';
            }
        }
    }

    function applyTheme(theme) {
        const normalized = theme === 'light' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, normalized);

        const isLight = normalized === 'light';
        const lang = getLang();

        if (!isHomeOrBlackhole()) {
            document.body.classList.toggle('light-theme', isLight);
        } else {
            document.body.classList.remove('light-theme');
        }

        document.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-theme-switch') === normalized);
        });

        const homeTarget = isLight ? `${basePrefix}blackhole/` : basePrefix;
        document.querySelectorAll('a[data-home-link]').forEach(link => {
            link.setAttribute('href', homeTarget);
        });

        syncHomeBrand(normalized, lang);
    }

    function ensureThemeSwitcher() {
        if (isHomeOrBlackhole()) return;
        const langSwitcher = document.querySelector('.lang-switcher');
        if (!langSwitcher || document.querySelector('.theme-switcher-bar')) return;

        const lang = getLang();
        const bar = document.createElement('div');
        bar.className = 'theme-switcher-bar';
        bar.setAttribute('aria-label', 'Theme Switcher');
        bar.innerHTML = `
            <button type="button" class="theme-switch-btn" data-theme-switch="dark">${lang === 'en' ? 'Sun' : 'Güneş'}</button>
            <button type="button" class="theme-switch-btn" data-theme-switch="light">${lang === 'en' ? 'Black Hole' : 'Kara Delik'}</button>
        `;

        const navRight = langSwitcher.closest('.nav-right') || langSwitcher.parentElement;
        if (navRight) {
            navRight.insertBefore(bar, langSwitcher);
        }

        bar.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.addEventListener('click', () => {
                applyTheme(btn.getAttribute('data-theme-switch'));
            });
        });
    }

    function bindHomeSceneLinks() {
        if (!isHomeOrBlackhole()) return;
        document.querySelectorAll('.pill-link').forEach(link => {
            link.addEventListener('click', () => {
                const href = link.getAttribute('href') || '';
                localStorage.setItem(THEME_KEY, href.includes('blackhole') ? 'light' : 'dark');
            });
        });
    }

    function syncLabelsWithLang() {
        const lang = getLang();
        const theme = getTheme();
        const sunBtn = document.querySelector('[data-theme-switch="dark"]');
        const bhBtn = document.querySelector('[data-theme-switch="light"]');
        if (sunBtn) sunBtn.textContent = lang === 'en' ? 'Sun' : 'Güneş';
        if (bhBtn) bhBtn.textContent = lang === 'en' ? 'Black Hole' : 'Kara Delik';
        syncHomeBrand(theme, lang);
    }

    function updateStageScale() {
        const stage = document.querySelector('body.home-sun .cosmos-stage, body.home-bh .blackhole-stage');
        if (!stage) return;

        const vv = window.visualViewport;
        const viewW = vv ? vv.width : window.innerWidth;
        const viewH = vv ? vv.height : window.innerHeight;
        const isMobile = viewW <= 720;

        const reserveW = isMobile ? 24 : 48;
        const reserveH = isMobile ? 132 : 48;
        const availW = Math.max(viewW - reserveW, 240);
        const availH = Math.max(viewH - reserveH, 240);

        const rawScale = Math.min(1, availW / BASE_STAGE_SIZE, availH / BASE_STAGE_SIZE);
        const scale = isMobile ? Math.max(0.34, rawScale) : Math.max(MIN_DESKTOP_SCALE, rawScale);
        const offsetY = isMobile ? 24 : 0;

        stage.style.transform = `translateY(${offsetY}px) scale(${scale.toFixed(4)})`;
    }

    let rafId = null;
    function scheduleStageScale() {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
            rafId = null;
            updateStageScale();
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        ensureThemeSwitcher();
        bindHomeSceneLinks();

        if (document.body.classList.contains('home-bh')) {
            localStorage.setItem(THEME_KEY, 'light');
        } else if (document.body.classList.contains('home-sun')) {
            localStorage.setItem(THEME_KEY, 'dark');
        }

        applyTheme(getTheme());
        syncLabelsWithLang();
        updateStageScale();

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            btn.addEventListener('click', () => setTimeout(syncLabelsWithLang, 0));
        });
    });

    window.addEventListener('resize', scheduleStageScale, { passive: true });
    window.addEventListener('orientationchange', () => setTimeout(scheduleStageScale, 120), { passive: true });

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', scheduleStageScale, { passive: true });
    }

    window.addEventListener('storage', (e) => {
        if (e.key === THEME_KEY || e.key === LANG_KEY) {
            applyTheme(getTheme());
            syncLabelsWithLang();
        }
    });
})();
