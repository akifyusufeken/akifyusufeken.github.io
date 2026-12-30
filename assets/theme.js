(function () {
    const THEME_KEY = 'siteTheme';
    const LANG_KEY = 'siteLang';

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

    function isRootOrBlackhole() {
        const path = window.location.pathname;
        return path === '/' ||
               (path.endsWith('/index.html') && path.split('/').length <= 2) ||
               path.endsWith('/blackhole/') ||
               path.endsWith('/blackhole/index.html');
    }

    function applyTheme(theme) {
        localStorage.setItem(THEME_KEY, theme);
        const isLight = theme === 'light';
        document.body.classList.toggle('light-theme', isLight);

        document.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-theme-switch') === theme);
        });

        const homeTarget = isLight ? `${basePrefix}blackhole/` : basePrefix;
        document.querySelectorAll('a[data-home-link], a[href="../"], a[href="../blackhole/"]').forEach(link => {
            link.setAttribute('href', homeTarget);
        });
    }

    function ensureThemeSwitcher() {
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

        const parent = langSwitcher.parentElement;
        if (parent && parent !== document.body && parent.classList.contains('top-controls')) {
            parent.insertBefore(bar, langSwitcher);
        } else {
            const wrapper = document.createElement('div');
            wrapper.className = 'top-controls-sync';
            const computed = getComputedStyle(langSwitcher);
            wrapper.style.position = 'fixed';
            wrapper.style.top = computed.top !== 'auto' ? computed.top : '20px';
            wrapper.style.right = computed.right !== 'auto' ? computed.right : '24px';
            wrapper.style.zIndex = '60';
            wrapper.style.display = 'flex';
            wrapper.style.alignItems = 'center';
            wrapper.style.gap = '8px';

            langSwitcher.style.position = 'static';
            langSwitcher.style.top = 'auto';
            langSwitcher.style.right = 'auto';

            document.body.appendChild(wrapper);
            wrapper.appendChild(bar);
            wrapper.appendChild(langSwitcher);
        }

        bar.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.addEventListener('click', () => {
                const chosen = btn.getAttribute('data-theme-switch');
                applyTheme(chosen);
                if (isRootOrBlackhole()) {
                    const onBlackhole = window.location.pathname.includes('/blackhole/');
                    if (chosen === 'light' && !onBlackhole) {
                        window.location.href = `${basePrefix}blackhole/`;
                    } else if (chosen === 'dark' && onBlackhole) {
                        window.location.href = basePrefix;
                    }
                }
            });
        });
    }

    function syncLabelsWithLang() {
        const lang = getLang();
        const sunBtn = document.querySelector('[data-theme-switch="dark"]');
        const bhBtn = document.querySelector('[data-theme-switch="light"]');
        if (sunBtn) sunBtn.textContent = lang === 'en' ? 'Sun' : 'Güneş';
        if (bhBtn) bhBtn.textContent = lang === 'en' ? 'Black Hole' : 'Kara Delik';
    }

    document.addEventListener('DOMContentLoaded', () => {
        ensureThemeSwitcher();
        applyTheme(getTheme());
        syncLabelsWithLang();

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            btn.addEventListener('click', () => setTimeout(syncLabelsWithLang, 0));
        });
    });

    window.addEventListener('storage', (e) => {
        if (e.key === THEME_KEY) applyTheme(getTheme());
        if (e.key === LANG_KEY) syncLabelsWithLang();
    });
})();
