(function () {
    const THEME_KEY = 'siteTheme';
    const LANG_KEY = 'siteLang';
    const MIN_STAGE_SCALE = 0.9;

    const currentScript = document.currentScript;
    const basePrefix = currentScript
        ? currentScript.getAttribute('src').replace(/assets\/theme\.js(?:\?.*)?$/, '')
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
            if (isLight) {
                labelSpan.textContent = lang === 'en' ? 'Black Hole · Home' : 'Kara Delik · Ana Sayfa';
            } else {
                labelSpan.textContent = lang === 'en' ? 'Sun · Home' : 'Güneş · Ana Sayfa';
            }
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
        localStorage.setItem(THEME_KEY, theme);
        const isLight = theme === 'light';
        const lang = getLang();

        if (!isHomeOrBlackhole()) {
            document.body.classList.toggle('light-theme', isLight);
        } else {
            document.body.classList.remove('light-theme');
        }

        document.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-theme-switch') === theme);
        });

        const homeTarget = isLight ? `${basePrefix}blackhole/` : basePrefix;
        document.querySelectorAll('a[data-home-link]').forEach(link => {
            link.setAttribute('href', homeTarget);
        });

        syncHomeBrand(theme, lang);
        updateStageScale();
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
                const chosen = btn.getAttribute('data-theme-switch');
                applyTheme(chosen);
            });
        });
    }

    function bindHomeSceneLinks() {
        if (!isHomeOrBlackhole()) return;
        document.querySelectorAll('.pill-link').forEach(link => {
            link.addEventListener('click', () => {
                const href = link.getAttribute('href') || '';
                if (href.includes('blackhole')) {
                    localStorage.setItem(THEME_KEY, 'light');
                } else {
                    localStorage.setItem(THEME_KEY, 'dark');
                }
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
        const sunStage = document.querySelector('body.home-sun .cosmos-stage');
        const bhStage = document.querySelector('body.home-bh .blackhole-stage');
        const stage = sunStage || bhStage;
        if (!stage) return;

        const baseSize = 960;
        const vv = window.visualViewport;
        const viewW = vv ? vv.width : window.innerWidth;
        const viewH = vv ? vv.height : window.innerHeight;
        const isMobile = viewW <= 720;

        if (bhStage) {
            // Kara delik sahnesinde zoom bölünmesi yapma; sabit 0.90 tabanında tut
            const bhScale = isMobile ? MIN_STAGE_SCALE : Math.max(MIN_STAGE_SCALE, Math.min(1, viewW / baseSize, viewH / baseSize));
            bhStage.style.transform = `translateY(${isMobile ? 20 : 0}px) scale(${bhScale.toFixed(4)})`;
            return;
        }

        const topReserve = isMobile ? 116 : 36;
        const sideReserve = isMobile ? 16 : 36;
        const availW = Math.max(viewW - sideReserve, 240);
        const availH = Math.max(viewH - topReserve, 240);

        const fitScale = Math.min(1, availW / baseSize, availH / baseSize);
        const clampedScale = Math.max(MIN_STAGE_SCALE, fitScale);
        const yOffset = isMobile ? 24 : 0;

        sunStage.style.transform = `translateY(${yOffset}px) scale(${clampedScale.toFixed(4)})`;
    }

    function guardMaxZoom() {
        let lastTouchEnd = 0;

        window.addEventListener('wheel', (e) => {
            const vpScale = window.visualViewport ? window.visualViewport.scale : 1;
            if (e.ctrlKey && e.deltaY < 0 && (window.devicePixelRatio >= 2 || vpScale >= 2)) {
                e.preventDefault();
            }
        }, { passive: false });

        window.addEventListener('keydown', (e) => {
            const vpScale = window.visualViewport ? window.visualViewport.scale : 1;
            if (e.ctrlKey && (e.key === '+' || e.key === '=')) {
                if (window.devicePixelRatio >= 2 || vpScale >= 2) {
                    e.preventDefault();
                }
            }
        });

        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 280 && e.touches.length === 0) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, { passive: false });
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
        guardMaxZoom();

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            btn.addEventListener('click', () => setTimeout(syncLabelsWithLang, 0));
        });
    });

    window.addEventListener('resize', updateStageScale);
    window.addEventListener('orientationchange', () => setTimeout(updateStageScale, 120));
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', updateStageScale);
    }

    window.addEventListener('storage', (e) => {
        if (e.key === THEME_KEY || e.key === LANG_KEY) {
            applyTheme(getTheme());
            syncLabelsWithLang();
        }
    });
})();
