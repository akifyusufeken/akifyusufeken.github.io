(function () {
    const THEME_KEY = 'siteTheme';
    const LANG_KEY = 'siteLang';

    const SUN_FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='22' fill='%23ffb703'/%3E%3C/svg%3E";
    const BH_FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='24' fill='%23d97706'/%3E%3Ccircle cx='32' cy='32' r='19' fill='%23050608'/%3E%3C/svg%3E";

    const CONTACT_LINKS = [
        { key: 'linkedin', tr: 'LinkedIn', en: 'LinkedIn', href: 'https://www.linkedin.com/in/akifyusufeken' },
        { key: 'scholar', tr: 'Google Akademik', en: 'Google Scholar', href: 'https://scholar.google.com/citations?hl=tr&user=RyiXcz8AAAAJ&scilu=&scisig=ANhW0C4AAAAAaxaseseiEpm-59HOZdzDlTQWIP4&gmla=AD5itAp-p2shWwZQOJF9-NlzniT_MeJe2MFau5izil3jOxt2n69-8ZBOA-6UvNxdLbTFw1GOmYB6c5DrW6hXdNqSAmBwGMyxNAO8Hw80C9Qe2TZY&sciund=10193418837243230998&gmla=AD5itAoX0NGKSMFuLaXpLtxNiPtNSLC6w9nBPKklIV5qEbKVzzZ2fzJlrhn0jSIpT1eHUMINKTOw4hEiURg_KoZ0Yvixfua47pYfxl0&sciund=18086853702179923791' },
        { key: 'orcid', tr: 'ORCID', en: 'ORCID', href: 'https://orcid.org/' },
        { key: 'github', tr: 'GitHub', en: 'GitHub', href: 'https://github.com/akifyusufeken' },
        { key: 'moep', tr: 'MoEP OS', en: 'MoEP OS', href: 'https://moep.com.tr/' },
        { key: 'inspire', tr: 'INSPIRE-HEP', en: 'INSPIRE-HEP', href: 'https://inspirehep.net/' },
        { key: 'science_explorer', tr: 'Science Explorer (ADS)', en: 'Science Explorer (ADS)', href: 'https://ui.adsabs.harvard.edu/' },
        { key: 'arxiv', tr: 'arXiv', en: 'arXiv', href: 'https://arxiv.org/' },
        { key: 'semantic_scholar', tr: 'Semantic Scholar', en: 'Semantic Scholar', href: 'https://www.semanticscholar.org/' },
        { key: 'scopus', tr: 'Scopus', en: 'Scopus', href: 'https://www.scopus.com/' },
        { key: 'researchgate', tr: 'ResearchGate', en: 'ResearchGate', href: 'https://www.researchgate.net/' },
        { key: 'arbis', tr: 'ARBİS', en: 'ARBİS', href: 'https://arbis.tubitak.gov.tr/' },
        { key: 'email', tr: 'E-posta', en: 'Email', href: 'akifyusufeken@ogr.iu.edu.tr' }
    ];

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
                iconEl.style.setProperty('background', 'radial-gradient(circle at 50% 50%, #020305 62%, #d97706 78%, #050608 100%)', 'important');
                iconEl.style.setProperty('box-shadow', '0 0 10px rgba(2, 3, 5, 0.75)', 'important');
                iconEl.style.setProperty('border-color', '#1c1917', 'important');
            } else {
                iconEl.style.removeProperty('background');
                iconEl.style.removeProperty('box-shadow');
                iconEl.style.removeProperty('border-color');
            }
        }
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

            const icon = document.createElement('span');
            icon.className = 'contact-item-icon';

            if (item.href.startsWith('mailto:')) {
                icon.textContent = '✉';
            } else {
                const img = document.createElement('img');
                try {
                    const domain = new URL(item.href).hostname;
                    img.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=32`;
                } catch {
                    img.src = '';
                }
                img.alt = '';
                img.loading = 'lazy';
                img.onerror = () => { icon.textContent = '↗'; };
                icon.appendChild(img);
            }

            const text = document.createElement('span');
            text.className = 'contact-item-label';
            text.textContent = lang === 'en' ? item.en : item.tr;

            a.appendChild(icon);
            a.appendChild(text);

            if (!item.href.startsWith('mailto:')) {
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
            }
            menu.appendChild(a);
        });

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

        const topControls = document.querySelector('.top-controls');
        if (topControls) {
            topControls.appendChild(dropdown);
            return;
        }

        const navRight = document.querySelector('.nav-right');
        if (navRight) {
            navRight.appendChild(dropdown);
            return;
        }

        const spaceNav = document.querySelector('.space-nav');
        if (spaceNav) {
            spaceNav.appendChild(dropdown);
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
        syncContactLabels(lang);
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

    document.addEventListener('DOMContentLoaded', () => {
        ensureThemeSwitcher();
        ensureContactMenu();
        bindHomeSceneLinks();

        if (document.body.classList.contains('home-bh')) {
            localStorage.setItem(THEME_KEY, 'light');
        } else if (document.body.classList.contains('home-sun')) {
            localStorage.setItem(THEME_KEY, 'dark');
        }

        applyTheme(getTheme());
        syncLabelsWithLang();

        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            btn.addEventListener('click', () => setTimeout(syncLabelsWithLang, 0));
        });
    });

    window.addEventListener('storage', (e) => {
        if (e.key === THEME_KEY || e.key === LANG_KEY) {
            applyTheme(getTheme());
            syncLabelsWithLang();
        }
    });
})();
