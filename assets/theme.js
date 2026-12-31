(function () {
    const THEME_KEY = 'siteTheme';
    const LANG_KEY = 'siteLang';

    const SUN_FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='22' fill='%23ffb703'/%3E%3C/svg%3E";
    const BH_FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='26' fill='none' stroke='%23c084fc' stroke-width='5'/%3E%3Ccircle cx='32' cy='32' r='20' fill='%2305020a'/%3E%3C/svg%3E";

    const SVG_GLOBE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18'/%3E%3C/svg%3E";

    const CONTACT_LINKS = [
        {
            key: 'moep',
            tr: 'MoEP OS',
            en: 'MoEP OS',
            href: 'https://os.marsonearthproject.org/',
            icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%230f172a'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23f59e0b'/%3E%3C/svg%3E"
        },
        {
            key: 'inspire',
            tr: 'INSPIRE-HEP',
            en: 'INSPIRE-HEP',
            href: 'https://inspirehep.net/',
            icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230f2942'/%3E%3Ctext x='16' y='22' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='16' font-weight='700'%3Ei%3C/text%3E%3C/svg%3E"
        },
        { key: 'arxiv', tr: 'arXiv', en: 'arXiv', href: 'https://arxiv.org/' },
        { key: 'semantic_scholar', tr: 'Semantic Scholar', en: 'Semantic Scholar', href: 'https://www.semanticscholar.org/' },
        {
            key: 'scopus',
            tr: 'Scopus',
            en: 'Scopus',
            href: 'https://www.scopus.com/',
            icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23e9711c'/%3E%3Ctext x='16' y='21' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='12' font-weight='700'%3ESC%3C/text%3E%3C/svg%3E"
        },
        { key: 'researchgate', tr: 'ResearchGate', en: 'ResearchGate', href: 'https://www.researchgate.net/' },
        { key: 'orcid', tr: 'ORCID', en: 'ORCID', href: 'https://orcid.org/0009-0007-8023-1739' },
        { key: 'scholar', tr: 'Google Akademik', en: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=tr&user=RyiXcz8AAAAJ' },
        {
            key: 'linkedin',
            tr: 'LinkedIn',
            en: 'LinkedIn',
            href: 'https://www.linkedin.com/in/akifyusufeken/',
            icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230a66c2'/%3E%3Ctext x='16' y='22' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='14' font-weight='700'%3Ein%3C/text%3E%3C/svg%3E"
        },
        {
            key: 'github',
            tr: 'GitHub',
            en: 'GitHub',
            href: 'https://github.com/akifyusufeken',
            icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='14' fill='%23181717'/%3E%3Ccircle cx='16' cy='16' r='5' fill='%23ffffff'/%3E%3C/svg%3E"
        },
        { key: 'email', tr: 'E-posta', en: 'Email', href: 'mailto:akifyusufeken@ogr.iu.edu.tr' }
    ];

    function getBasePrefix() {
        const script = document.currentScript || document.querySelector('script[src*="assets/theme.js"]');
        if (script) {
            const src = script.getAttribute('src') || '';
            const cleaned = src.replace(/assets\/theme\.js(?:\?.*)?$/, '');
            if (cleaned) return cleaned;
        }
        const path = window.location.pathname || '/';
        if (path.includes('/blackhole/')) return '../';
        const parts = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
        return parts.length > 1 ? '../' : './';
    }

    const basePrefix = getBasePrefix();

    function getTheme() {
        try {
            return localStorage.getItem(THEME_KEY) || 'dark';
        } catch (err) {
            return 'dark';
        }
    }

    function setThemeStorage(theme) {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (err) {
            // Depolama erişimi kısıtlıysa sessiz geç
        }
    }

    function getLang() {
        try {
            return localStorage.getItem(LANG_KEY) || 'tr';
        } catch (err) {
            return 'tr';
        }
    }

    function isHomeOrBlackhole() {
        return document.body.classList.contains('home-sun') || document.body.classList.contains('home-bh');
    }

    function syncFavicon(isLight) {
        let link = document.querySelector('link[rel="icon"]');
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            link.type = 'image/svg+xml';
            document.head.appendChild(link);
        }
        link.href = isLight ? BH_FAVICON : SUN_FAVICON;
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

        const iconEl = homeLink.querySelector('.mini-sun, .brand-icon, .home-icon') || homeLink.firstElementChild;
        if (iconEl && iconEl !== labelSpan) {
            iconEl.classList.toggle('is-blackhole', isLight);
            if (isLight) {
                iconEl.style.setProperty('background', 'radial-gradient(circle at 50% 50%, #05020a 56%, #7e22ce 78%, #3b0764 100%)', 'important');
                iconEl.style.setProperty('box-shadow', '0 0 12px rgba(76, 29, 149, 0.65)', 'important');
                iconEl.style.setProperty('border-color', '#4c1d95', 'important');
            } else {
                iconEl.style.removeProperty('background');
                iconEl.style.removeProperty('box-shadow');
                iconEl.style.removeProperty('border-color');
            }
        }
    }

    function ensureStageFitWrap(stage) {
        if (!stage) return null;
        let wrap = stage.parentElement;
        if (!wrap || !wrap.classList.contains('stage-fit-wrap')) {
            wrap = document.createElement('div');
            wrap.className = 'stage-fit-wrap';
            stage.parentNode.insertBefore(wrap, stage);
            wrap.appendChild(stage);
        }
        return wrap;
    }

    function updateStageScale() {
        const stage = document.querySelector('.cosmos-stage, .blackhole-stage');
        if (!stage) return;

        ensureStageFitWrap(stage);
        const vv = window.visualViewport;
        const vw = vv ? vv.width : window.innerWidth;
        const vh = vv ? vv.height : window.innerHeight;

        const isMobile = vw <= 720;
        const topReserve = isMobile ? 120 : 88;
        const sidePadding = isMobile ? 16 : 32;

        const availW = Math.max(240, vw - sidePadding);
        const availH = Math.max(240, vh - topReserve);

        const baseSize = 960;
        const scale = Math.min(availW / baseSize, availH / baseSize, 1.15);

        stage.style.setProperty('--stage-scale', String(Number(scale.toFixed(4))));
    }

    function createContactIcon(item) {
        const icon = document.createElement('span');
        icon.className = 'contact-item-icon';

        const href = item.href || '';
        if (!href || href.startsWith('mailto:')) {
            icon.textContent = '✉';
            return icon;
        }

        const img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';

        let googleUrl = '';
        try {
            const hostname = new URL(href).hostname;
            googleUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=32`;
        } catch (err) {
            googleUrl = '';
        }

        const fallbackChain = [item.icon, googleUrl].filter(Boolean);
        let stage = 0;

        function tryNext() {
            if (stage >= fallbackChain.length) {
                if (img.parentNode) img.remove();
                icon.textContent = '↗';
                return;
            }
            const nextSrc = fallbackChain[stage++];
            if (nextSrc === SVG_GLOBE) {
                if (img.parentNode) img.remove();
                icon.textContent = '↗';
                return;
            }
            img.src = nextSrc;
        }

        img.addEventListener('load', () => {
            if (img.naturalWidth <= 16 && img.src.includes('google.com/s2/favicons') && item.icon) {
                img.src = item.icon;
            }
        });
        img.addEventListener('error', tryNext);

        icon.appendChild(img);
        tryNext();
        return icon;
    }

    function buildContactDropdown(lang) {
        const wrapper = document.createElement('div');
        wrapper.className = 'contact-menu-wrap';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'contact-toggle-btn';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-haspopup', 'menu');
        btn.textContent = lang === 'en' ? 'Contact' : 'İletişim';

        const menu = document.createElement('div');
        menu.className = 'contact-dropdown';
        menu.setAttribute('role', 'menu');

        CONTACT_LINKS.forEach(item => {
            const a = document.createElement('a');
            a.className = 'contact-item';
            a.setAttribute('role', 'menuitem');
            a.href = item.href;
            a.dataset.contactKey = item.key;

            const text = document.createElement('span');
            text.className = 'contact-item-label';
            text.textContent = lang === 'en' ? item.en : item.tr;

            a.appendChild(createContactIcon(item));
            a.appendChild(text);

            if (item.href.startsWith('mailto:')) {
                a.removeAttribute('target');
                a.removeAttribute('rel');
            } else {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }

            menu.appendChild(a);
        });

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = menu.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
        });

        wrapper.appendChild(btn);
        wrapper.appendChild(menu);
        return wrapper;
    }

    function ensureContactMenu() {
        if (document.querySelector('.contact-menu-wrap')) return;
        const lang = getLang();
        const dropdown = buildContactDropdown(lang);

        const target =
            document.querySelector('.top-controls') ||
            document.querySelector('.nav-right') ||
            document.querySelector('.space-nav');

        if (target) {
            target.appendChild(dropdown);
        }
    }

    function syncContactLabels(lang) {
        const btn = document.querySelector('.contact-toggle-btn');
        if (btn) btn.textContent = lang === 'en' ? 'Contact' : 'İletişim';

        document.querySelectorAll('.contact-dropdown .contact-item').forEach(a => {
            const found = CONTACT_LINKS.find(x => x.key === a.dataset.contactKey);
            const label = a.querySelector('.contact-item-label');
            if (found && label) label.textContent = lang === 'en' ? found.en : found.tr;
        });
    }

    function syncMobileDrawerControls() {
        const drawer = document.querySelector('.mobile-nav-drawer');
        if (!drawer) return;

        const lang = getLang();
        const theme = getTheme();

        const titleEl = drawer.querySelector('.mobile-drawer-title');
        if (titleEl) {
            titleEl.textContent = lang === 'en' ? 'Navigation' : 'Menü';
        }

        const sourceThemeBtns = document.querySelectorAll('.nav-right .theme-switch-btn');
        const drawerThemeBtns = drawer.querySelectorAll('.theme-switch-btn');
        drawerThemeBtns.forEach((btn, i) => {
            const mode = btn.getAttribute('data-theme-switch');
            btn.textContent = mode === 'light'
                ? (lang === 'en' ? 'Black Hole' : 'Kara Delik')
                : (lang === 'en' ? 'Sun' : 'Güneş');
            btn.classList.toggle('active', mode === theme);
            if (!btn.dataset.bound) {
                btn.dataset.bound = '1';
                btn.addEventListener('click', () => {
                    const src = sourceThemeBtns[i];
                    if (src) src.click();
                    else applyTheme(mode, true);
                });
            }
        });

        const sourceLangBtns = document.querySelectorAll('.nav-right .lang-btn');
        const drawerLangBtns = drawer.querySelectorAll('.lang-btn');
        drawerLangBtns.forEach((btn, i) => {
            const src = sourceLangBtns[i];
            if (src) {
                btn.textContent = src.textContent;
                btn.classList.toggle('active', src.classList.contains('active'));
            }
            if (!btn.dataset.bound) {
                btn.dataset.bound = '1';
                btn.addEventListener('click', () => {
                    if (src) src.click();
                    setTimeout(syncLabelsWithLang, 0);
                });
            }
        });
    }

    function ensureMobileDrawer() {
        if (isHomeOrBlackhole()) return;
        const nav = document.querySelector('.space-nav');
        const navLinks = nav?.querySelector('.nav-links');
        const navRight = nav?.querySelector('.nav-right');
        if (!nav || !navLinks || !navRight) return;
        if (document.querySelector('.mobile-drawer-toggle')) {
            syncMobileDrawerControls();
            return;
        }

        const homeLink = nav.querySelector('.sun-home-link');
        const leftGroup = document.createElement('div');
        leftGroup.className = 'nav-left-group';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'mobile-drawer-toggle';
        toggleBtn.setAttribute('aria-label', 'Menu');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.innerHTML = '<span class="mobile-drawer-lines"><span></span><span></span><span></span></span>';

        leftGroup.appendChild(toggleBtn);
        if (homeLink) leftGroup.appendChild(homeLink);
        nav.insertBefore(leftGroup, navLinks);

        const drawer = document.createElement('aside');
        drawer.className = 'mobile-nav-drawer';
        drawer.setAttribute('aria-hidden', 'true');

        const linksHtml = Array.from(navLinks.querySelectorAll('a'))
            .map(a => {
                const href = a.getAttribute('href') || '#';
                const active = a.classList.contains('active') ? ' active' : '';
                const label = a.textContent.trim();
                return `<a href="${href}" class="${active.trim()}"><span>${label}</span><span>→</span></a>`;
            })
            .join('');

        drawer.innerHTML = `
            <div>
                <div class="mobile-drawer-top">
                    <span class="mobile-drawer-title">Menü</span>
                    <button type="button" class="mobile-drawer-close" aria-label="Close">×</button>
                </div>
                <nav class="mobile-drawer-links">${linksHtml}</nav>
            </div>
            <div class="mobile-drawer-footer">
                <div class="mobile-drawer-row" id="drawerThemeSlot"></div>
                <div class="mobile-drawer-row" id="drawerLangSlot"></div>
            </div>
        `;
        document.body.appendChild(drawer);

        const themeBar = navRight.querySelector('.theme-switcher-bar');
        const langBar = navRight.querySelector('.lang-switcher');
        const themeSlot = drawer.querySelector('#drawerThemeSlot');
        const langSlot = drawer.querySelector('#drawerLangSlot');

        if (themeBar && themeSlot) {
            themeSlot.appendChild(themeBar.cloneNode(true));
        }
        if (langBar && langSlot) {
            langSlot.appendChild(langBar.cloneNode(true));
        }

        const setOpen = (open) => {
            drawer.classList.toggle('open', open);
            drawer.setAttribute('aria-hidden', String(!open));
            toggleBtn.setAttribute('aria-expanded', String(open));
            document.documentElement.style.overflow = open ? 'hidden' : '';
            document.body.style.overflow = open ? 'hidden' : '';
        };

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = !drawer.classList.contains('open');
            setOpen(willOpen);
            if (willOpen) syncMobileDrawerControls();
        });

        drawer.querySelector('.mobile-drawer-close')?.addEventListener('click', () => setOpen(false));
        drawer.querySelectorAll('.mobile-drawer-links a').forEach(a => a.addEventListener('click', () => setOpen(false)));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
        });

        syncMobileDrawerControls();
    }

    function applyTheme(theme, persist) {
        const normalized = theme === 'light' ? 'light' : 'dark';
        if (persist !== false) {
            setThemeStorage(normalized);
        }

        const isLight = normalized === 'light';
        const lang = getLang();

        if (!isHomeOrBlackhole()) {
            document.body.classList.toggle('light-theme', isLight);
        } else {
            document.body.classList.remove('light-theme');
        }

        document.body.classList.toggle('theme-blackhole', isLight);

        document.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-theme-switch') === normalized);
        });

        const homeTarget = isLight ? `${basePrefix}blackhole/` : basePrefix;
        document.querySelectorAll('a[data-home-link]').forEach(link => {
            link.setAttribute('href', homeTarget);
        });

        syncHomeBrand(normalized, lang);
        syncFavicon(isLight);
        syncMobileDrawerControls();
    }

    function ensureThemeSwitcher() {
        if (isHomeOrBlackhole()) return;
        if (document.querySelector('.theme-switcher-bar')) return;

        const lang = getLang();
        const bar = document.createElement('div');
        bar.className = 'theme-switcher-bar';
        bar.setAttribute('aria-label', 'Theme Switcher');
        bar.innerHTML = `
            <button type="button" class="theme-switch-btn" data-theme-switch="dark">${lang === 'en' ? 'Sun' : 'Güneş'}</button>
            <button type="button" class="theme-switch-btn" data-theme-switch="light">${lang === 'en' ? 'Black Hole' : 'Kara Delik'}</button>
        `;

        const langSwitcher = document.querySelector('.lang-switcher');
        const navRight = (langSwitcher && langSwitcher.closest('.nav-right')) || document.querySelector('.nav-right');
        if (navRight && langSwitcher) {
            navRight.insertBefore(bar, langSwitcher);
        } else if (navRight) {
            navRight.prepend(bar);
        } else {
            const spaceNav = document.querySelector('.space-nav');
            if (spaceNav) spaceNav.appendChild(bar);
        }

        bar.querySelectorAll('[data-theme-switch]').forEach(btn => {
            btn.addEventListener('click', () => {
                applyTheme(btn.getAttribute('data-theme-switch'), true);
            });
        });
    }

    function bindHomeSceneLinks() {
        if (!isHomeOrBlackhole()) return;
        document.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                const href = link.getAttribute('href') || '';
                if (href.includes('blackhole')) {
                    setThemeStorage('light');
                } else if (document.body.classList.contains('home-bh') && (href === '../' || href === '/' || href.endsWith('/index.html'))) {
                    setThemeStorage('dark');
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
        syncContactLabels(lang);
        syncMobileDrawerControls();
    }

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.contact-menu-wrap')) {
            document.querySelectorAll('.contact-dropdown.open').forEach(menu => {
                menu.classList.remove('open');
                const btn = menu.previousElementSibling;
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
        }
    });

    function init() {
        if (document.body.classList.contains('home-bh')) {
            setThemeStorage('light');
        } else if (document.body.classList.contains('home-sun')) {
            setThemeStorage('dark');
        }

        ensureThemeSwitcher();
        ensureContactMenu();
        ensureMobileDrawer();
        bindHomeSceneLinks();

        applyTheme(getTheme(), false);
        syncLabelsWithLang();

        updateStageScale();
        requestAnimationFrame(updateStageScale);
        window.addEventListener('resize', updateStageScale, { passive: true });
        window.addEventListener('orientationchange', () => setTimeout(updateStageScale, 120));
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', updateStageScale, { passive: true });
        }

        const stage = document.querySelector('.cosmos-stage, .blackhole-stage');
        if (stage && typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(() => {
                requestAnimationFrame(updateStageScale);
            });
            ro.observe(document.documentElement);
        }

        document.querySelectorAll('[data-set-lang], .lang-btn').forEach(btn => {
            if (btn.dataset.themeLangBound) return;
            btn.dataset.themeLangBound = '1';
            btn.addEventListener('click', () => setTimeout(syncLabelsWithLang, 0));
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.addEventListener('storage', (e) => {
        if (e.key === THEME_KEY || e.key === LANG_KEY) {
            applyTheme(getTheme(), false);
            syncLabelsWithLang();
        }
    });
})();
