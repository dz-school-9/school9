// =========================================================
// === 1. HTML ШАБЛОН HEADER (ЄДИНЕ ДЖЕРЕЛО ПУНКТІВ МЕНЮ) ===
// =========================================================

const headerHTML = `
    <div class="container sh-header-wrapper">
        <!-- Лівий блок: логотип та девіз -->
        <a href="./index.html" class="sh-logo-card">
            <img loading="lazy" src="./images/logo-opacity.png" width="118" height="98" alt="Логотип закладу" class="sh-logo-img">
            <h2 class="sh-logo-motto">Допоможемо дітям<br>стати успішними<br>та щасливими</h2>
        </a>

        <!-- Правий блок: контакти + навігація -->
        <div class="sh-header-right">
            <!-- Верхня смужка з поштою та соцмережами (у стилі футера) -->
            <div class="sh-topbar">
                <a href="mailto:dz-school-9@ukr.net" class="sh-mail-link">
                    <svg class="sh-mail-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                    <span>dz-school-9@ukr.net</span>
                </a>

                <ul class="sh-social-list">
                    <li>
                        <a href="https://www.instagram.com/zzso_9official/?igsh=MWdwN3Y2dTh5OW1wMA%3D%3D" target="_blank" rel="noopener noreferrer" class="sh-social-link" aria-label="Instagram">
                            <svg class="sh-social-icon">
                                <use href="./images/icons.svg#icon-social-instagram"></use>
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.facebook.com/people/%D0%97%D0%B0%D0%BA%D0%BB%D0%B0%D0%B4-%D0%9E%D1%81%D0%B2%D1%96%D1%82%D0%B8/pfbid02yitYxZrChjCuytakzG78BrofXpn263k9XJHfXAuM9khVfcA9uLYND2zMD7jXkCLml/" target="_blank" rel="noopener noreferrer" class="sh-social-link" aria-label="Facebook">
                            <svg class="sh-social-icon">
                                <use href="./images/icons.svg#icon-social-facebook"></use>
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.youtube.com/@ЗЗСОІ-ІІІст.9" target="_blank" rel="noopener noreferrer" class="sh-social-link" aria-label="YouTube">
                            <svg class="sh-social-icon">
                                <use href="./images/icons.svg#icon-youtube"></use>
                            </svg>
                        </a>
                    </li>
                </ul>
            </div>

            <!-- Десктопне меню + панель виклику мобільного меню -->
            <div class="sh-navbar">
                <nav class="sh-desktop-nav" aria-label="Головна навігація">
                    <ul class="main-menu" id="desktop-main-menu">
                        <li><a href="./index.html">Головна</a></li>
                        <li><a href="./about-school.html">Про заклад</a></li>
                        <li><a href="./informationopenness.html">Прозорість та<br>інформаційна відкритість</a></li>
                        <li><a href="./orders.html">Накази</a></li>

                        <li class="menu-children">
                            <a href="./students.html">Учням</a>
                            <ul>
                                <li><a href="./mine-safety.html">Безпечне середовище</a></li>
                                <li><a href="./student-rules.html">Правила здобувачів освіти</a></li>
                                <li><a href="./smoking-prevention.html">Профілактика тютюнопаління</a></li>
                                <li><a href="./self-education.html">Самоосвіта</a></li>
                                <li><a href="./defense-of-ukraine.html">Осередок «Захист України»</a></li>
                            </ul>
                        </li>

                        <li class="menu-children">
                            <a href="#">Батькам</a>
                            <ul>
                                <li><a href="./parentsresource.html">Ресурси для батьків</a></li>
                                <li><a href="./parentsteachers.html">Поради педагогів батькам</a></li>
                                <li><a href="./parentsfirstclass.html">Поради для батьків першокласників</a></li>
                                <li><a href="./parents-cooperation.html">Робота з батьками</a></li>
                            </ul>
                        </li>

                        <li class="menu-children">
                            <a href="#">Інноваційна<br>діяльність</a>
                            <ul>
                                <li><a href="./mbox.html">M-box</a></li>
                                <li><a href="./talented-students.html">Робота з обдарованими учнями</a></li>
                            </ul>
                        </li>

                        <li><a href="./distancelaerning.html">Дистанційне<br>навчання</a></li>

                        <li class="menu-children">
                            <a href="#">Новини<br>закладу</a>
                            <ul>
                                <!-- Нові місяці додавайте сюди — вони автоматично з'являться і в мобільному меню -->
                                <li><a href="./2026-12-december.html">Грудень-2026</a></li>
                                <li><a href="./2026-11-november.html">Листопад-2026</a></li>
                                <li><a href="./2026-10-october.html">Жовтень-2026</a></li>
                                <li><a href="./2026-09-september.html">Вересень-2026</a></li>
                                <li class="menu-children">
                                    <a href="#">2026 рік</a>
                                    <ul>
                                        <li><a href="./2026-08-august.html">Серпень-2026</a></li>
                                        <li><a href="./2026-07-july.html">Липень-2026</a></li>
                                        <li><a href="./2026-06-june.html">Червень-2026</a></li>
                                        <li><a href="./2026-05-may.html">Травень-2026</a></li>
                                        <li><a href="./2026-04-april.html">Квітень-2026</a></li>
                                        <li><a href="./2026-03-march.html">Березень-2026</a></li>
                                        <li><a href="./2026-02-february.html">Лютий-2026</a></li>
                                        <li><a href="./2026-01-january.html">Січень-2026</a></li>
                                    </ul>
                                </li>
                                <li class="menu-children">
                                    <a href="#">2025 рік</a>
                                    <ul>
                                        <li><a href="./2025-12-december.html">Грудень-2025</a></li>
                                        <li><a href="./2025-11-november.html">Листопад-2025</a></li>
                                        <li><a href="./2025-10-october.html">Жовтень-2025</a></li>
                                        <li><a href="./2025-09-september.html">Вересень-2025</a></li>
                                        <li><a href="./2025-08-august.html">Серпень-2025</a></li>
                                        <li><a href="./2025-07-july.html">Липень-2025</a></li>
                                        <li><a href="./2025-06-june.html">Червень-2025</a></li>
                                        <li><a href="./2025-05-may.html">Травень-2025</a></li>
                                        <li><a href="./2025-04-april.html">Квітень-2025</a></li>
                                        <li><a href="./2025-03-march.html">Березень-2025</a></li>
                                        <li><a href="./2025-02-february.html">Лютий-2025</a></li>
                                        <li><a href="./2025-01-january.html">Січень-2025</a></li>
                                    </ul>
                                </li>
                                <li class="menu-children">
                                    <a href="#">2024 рік</a>
                                    <ul>
                                        <li><a href="./2024-12-december.html">Грудень-2024</a></li>
                                        <li><a href="./2024-11-november.html">Листопад-2024</a></li>
                                        <li><a href="./2024-10-october.html">Жовтень-2024</a></li>
                                        <li><a href="./2024-09-september.html">Вересень-2024</a></li>
                                    </ul>
                                </li>
                            </ul>
                        </li>

                        <li class="menu-children">
                            <a href="#">Екстернат</a>
                            <ul>
                                <li><a href="./acceptance-of-documents.html">Прийом документів</a></li>
                                <li><a href="./road-map.html">Дорожня карта</a></li>
                            </ul>
                        </li>

                        <li class="menu-children">
                            <a href="./psychology.html">Сторінка<br>психолога</a>
                            <ul>
                                <li><a href="./bulling.html">Протидія булінгу</a></li>
                                <li><a href="./ty-yak.html">«Ти як?»</a></li>
                                <li><a href="./mental-health.html">Студія ментального здоров'я</a></li>
                                <li><a href="./trust-box.html">Скринька довіри</a></li>
                                <li><a href="./regulatory-documents.html">Нормативно-правові документи</a></li>
                                <li><a href="./social-worker.html">Сторінка соціального педагога</a></li>
                            </ul>
                        </li>

                        <li class="menu-children">
                            <a href="./graduate.html">Випускнику -<br>2025-2026</a>
                            <ul>
                                <li><a href="./nmt-ready.html">Готуємось до НМТ</a></li>
                                <li><a href="./nmt-all-about.html">Все про НМТ</a></li>
                                <li><a href="./actually-information.html">Актуальна інформація</a></li>
                            </ul>
                        </li>
                    </ul>
                </nav>

                <!-- Кнопка відкриття мобільного меню -->
                <div class="sh-mobile-bar">
                    <button type="button" class="sh-burger-btn" id="mobile-menu-open" aria-expanded="false" aria-controls="mobile-drawer">
                        <span class="sh-burger-lines" aria-hidden="true">
                            <span></span>
                            <span></span>
                            <span></span>
                        </span>
                        <span class="sh-burger-text">Меню</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Затемнення фону та бокова панель мобільного меню -->
    <div class="sh-drawer-backdrop" id="mobile-drawer-backdrop"></div>
    <aside class="sh-drawer" id="mobile-drawer" aria-label="Мобільне меню">
        <div class="sh-drawer-header">
            <span class="sh-drawer-title">Меню закладу</span>
            <button type="button" class="sh-drawer-close" id="mobile-menu-close" aria-label="Закрити меню">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>

        <nav class="sh-drawer-body" id="mobile-menu-container" aria-label="Мобільна навігація"></nav>

        <div class="sh-drawer-footer">
            <a href="mailto:dz-school-9@ukr.net" class="sh-drawer-mail">
                <svg class="sh-drawer-mail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <span>dz-school-9@ukr.net</span>
            </a>
        </div>
    </aside>
`;

// =========================================================
// === 2. ПОБУДОВА МОБІЛЬНОГО МЕНЮ З АКОРДЕОНАМИ ===
// =========================================================

function buildMobileMenu() {
    const desktopMenu = document.getElementById('desktop-main-menu');
    const mobileContainer = document.getElementById('mobile-menu-container');
    if (!desktopMenu || !mobileContainer) return;

    function convertList(ulElement, level = 0) {
        const mobileUl = document.createElement('ul');
        mobileUl.className = level === 0 ? 'sh-mobile-list' : 'sh-mobile-sublist';

        Array.from(ulElement.children).forEach(li => {
            const link = li.querySelector(':scope > a');
            const childUl = li.querySelector(':scope > ul');
            if (!link) return;

            const mobileLi = document.createElement('li');
            mobileLi.className = 'sh-mobile-item';
            if (childUl) mobileLi.classList.add('has-submenu');

            const row = document.createElement('div');
            row.className = 'sh-mobile-row';

            const newLink = document.createElement('a');
            const href = link.getAttribute('href') || '#';
            newLink.setAttribute('href', href);
            newLink.className = 'sh-mobile-link';
            newLink.innerHTML = link.innerHTML.replace(/<br\s*\/?>/gi, ' ');
            row.appendChild(newLink);

            if (childUl) {
                const toggleBtn = document.createElement('button');
                toggleBtn.type = 'button';
                toggleBtn.className = 'sh-submenu-toggle';
                toggleBtn.setAttribute('aria-expanded', 'false');
                toggleBtn.setAttribute('aria-label', 'Розгорнути підменю');
                toggleBtn.innerHTML = `
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                `;
                row.appendChild(toggleBtn);

                const subWrap = document.createElement('div');
                subWrap.className = 'sh-submenu-collapse';
                const subInner = document.createElement('div');
                subInner.className = 'sh-submenu-inner';
                subInner.appendChild(convertList(childUl, level + 1));
                subWrap.appendChild(subInner);

                const toggleAccordion = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const isOpen = mobileLi.classList.toggle('is-open');
                    toggleBtn.setAttribute('aria-expanded', String(isOpen));
                };

                toggleBtn.addEventListener('click', toggleAccordion);

                if (href === '#' || href.trim() === '') {
                    newLink.addEventListener('click', toggleAccordion);
                }

                mobileLi.appendChild(row);
                mobileLi.appendChild(subWrap);
            } else {
                mobileLi.appendChild(row);
            }

            mobileUl.appendChild(mobileLi);
        });

        return mobileUl;
    }

    mobileContainer.innerHTML = '';
    mobileContainer.appendChild(convertList(desktopMenu, 0));
}

// =========================================================
// === 3. ПІДСВІЧУВАННЯ АКТИВНОЇ СТОРІНКИ ===
// =========================================================

function setActiveMenuItem() {
    const path = window.location.pathname;
    const currentUrl = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    document.querySelectorAll('.main-menu a').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href === '#') return;
        const menuUrl = href.substring(href.lastIndexOf('/') + 1);

        if (menuUrl === currentUrl) {
            const li = link.closest('li');
            if (li) li.classList.add('active');
            let parent = link.parentElement.closest('.menu-children');
            while (parent) {
                parent.classList.add('active');
                parent = parent.parentElement.closest('.menu-children');
            }
        }
    });

    document.querySelectorAll('.sh-mobile-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href === '#') return;
        const menuUrl = href.substring(href.lastIndexOf('/') + 1);

        if (menuUrl === currentUrl) {
            const item = link.closest('.sh-mobile-item');
            if (item) item.classList.add('active');

            let parentSub = item ? item.parentElement.closest('.sh-mobile-item.has-submenu') : null;
            while (parentSub) {
                parentSub.classList.add('active', 'is-open');
                const btn = parentSub.querySelector(':scope > .sh-mobile-row > .sh-submenu-toggle');
                if (btn) btn.setAttribute('aria-expanded', 'true');
                parentSub = parentSub.parentElement.closest('.sh-mobile-item.has-submenu');
            }
        }
    });
}

// =========================================================
// === 4. ВІДКРИТТЯ ТА ЗАКРИТТЯ МОБІЛЬНОГО МЕНЮ ===
// =========================================================

function initMobileDrawer() {
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');
    if (!openBtn || !closeBtn || !drawer || !backdrop) return;

    const openMenu = () => {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('sh-menu-lock');
    };

    const closeMenu = () => {
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        openBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('sh-menu-lock');
    };

    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    backdrop.addEventListener('click', closeMenu);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1200 && drawer.classList.contains('is-open')) {
            closeMenu();
        }
    });
}

// =========================================================
// === 5. ЗАПУСК HEADER ===
// =========================================================

const appHeader = document.getElementById('app-header');

if (appHeader) {
    appHeader.innerHTML = headerHTML;
    buildMobileMenu();
    setActiveMenuItem();
    initMobileDrawer();
}
