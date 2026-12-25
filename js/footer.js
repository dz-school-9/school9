// =========================================================
// === 1. ЛОГІКА ГОДИННИКА ТА АВТОМАТИЧНОГО РОКУ ===
// =========================================================

let schoolClockInterval = null;

function padZero(num) {
    return String(num).padStart(2, '0');
}

function updateClock() {
    const now = new Date();
    const sec = padZero(now.getSeconds());
    const min = padZero(now.getMinutes());
    const hou = padZero(now.getHours());
    const day = now.getDate();
    const year = now.getFullYear();

    const monthsGenitive = [
        "січня", "лютого", "березня", "квітня", "травня", "червня",
        "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"
    ];
    const daysOfWeek = [
        "Неділя", "Понеділок", "Вівторок", "Середа",
        "Четвер", "П’ятниця", "Субота"
    ];

    const map = {
        dow: daysOfWeek[now.getDay()],
        d: day,
        mon: monthsGenitive[now.getMonth()],
        y: year,
        h: hou,
        m: min,
        s: sec,
        "footer-year": year
    };

    Object.keys(map).forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.textContent = map[id];
        }
    });
}

function initClock() {
    updateClock();
    if (schoolClockInterval) {
        clearInterval(schoolClockInterval);
    }
    schoolClockInterval = window.setInterval(updateClock, 1000);
}

// =========================================================
// === 2. HTML-ШАБЛОН ФУТЕРА ===
// =========================================================

const currentYear = new Date().getFullYear();

const footerHTML = `
    <div class="container sh-footer-container">
        <div class="sh-footer-grid">
            <!-- Ліва колонка: назва та контакти -->
            <div class="sh-footer-col sh-footer-contacts">
                <p class="sh-footer-heading">Контакти закладу</p>
                <address class="sh-footer-address">
                    <ul class="sh-footer-contact-list">
                        <li>
                            <a href="https://maps.app.goo.gl/gST5fDPq2s1Da5to8" target="_blank" rel="noopener noreferrer" class="sh-footer-contact-link">
                                <svg class="sh-footer-contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                <span>Україна, Донецька обл., м. Торецьк,<br>вул. Центральна, 61</span>
                            </a>
                        </li>
                        <li>
                            <a href="mailto:dz-school-9@ukr.net" class="sh-footer-contact-link sh-footer-mail">
                                <svg class="sh-footer-contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                                </svg>
                                <span>dz-school-9@ukr.net</span>
                            </a>
                        </li>
                    </ul>
                </address>
            </div>

            <!-- Центральна колонка: соцмережі -->
            <div class="sh-footer-col sh-footer-social-col">
                <h2 class="sh-footer-heading">Наші сторінки в соціальних мережах</h2>
                <ul class="sh-footer-social-list">
                    <li>
                        <a href="https://www.instagram.com/zzso_9official/?igsh=MWdwN3Y2dTh5OW1wMA%3D%3D" target="_blank" rel="noopener noreferrer" class="sh-footer-social-btn" aria-label="Instagram">
                            <svg class="sh-footer-social-svg">
                                <use href="./images/icons.svg#icon-social-instagram"></use>
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.facebook.com/people/%D0%97%D0%B0%D0%BA%D0%BB%D0%B0%D0%B4-%D0%9E%D1%81%D0%B2%D1%96%D1%82%D0%B8/pfbid02yitYxZrChjCuytakzG78BrofXpn263k9XJHfXAuM9khVfcA9uLYND2zMD7jXkCLml/" target="_blank" rel="noopener noreferrer" class="sh-footer-social-btn" aria-label="Facebook">
                            <svg class="sh-footer-social-svg">
                                <use href="./images/icons.svg#icon-social-facebook"></use>
                            </svg>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.youtube.com/@ЗЗСОІ-ІІІст.9" target="_blank" rel="noopener noreferrer" class="sh-footer-social-btn" aria-label="YouTube">
                            <svg class="sh-footer-social-svg">
                                <use href="./images/icons.svg#icon-youtube"></use>
                            </svg>
                        </a>
                    </li>
                </ul>
            </div>

            <!-- Права колонка: стильний віджет годинника та дати -->
            <div class="sh-footer-col sh-footer-clock-col">
                <div class="sh-clock-card" aria-label="Поточна дата і час">
                    <div class="sh-clock-date-row">
                        <svg class="sh-clock-cal-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span class="sh-clock-dow" id="dow"></span>
                        <span class="sh-clock-dot">•</span>
                        <span class="sh-clock-date-text">
                            <span id="d"></span> <span id="mon"></span> <span id="y"></span>
                        </span>
                    </div>

                    <div class="sh-clock-time-row">
                        <span class="sh-clock-unit" id="h">00</span>
                        <span class="sh-clock-sep">:</span>
                        <span class="sh-clock-unit" id="m">00</span>
                        <span class="sh-clock-sep">:</span>
                        <span class="sh-clock-unit sh-clock-sec" id="s">00</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="sh-footer-bottom">
            <p class="sh-footer-copy">
                © <span id="footer-year">${currentYear}</span> Заклад загальної середньої освіти І-ІІІ ступенів № 9<br>
                Торецької міської військово-цивільної адміністрації<br>
                Бахмутського району Донецької області
            </p>
        </div>
    </div>
`;

// =========================================================
// === 3. ВСТАВКА В DOM ТА ЗАПУСК ===
// =========================================================

const appFooter = document.getElementById('app-footer');

if (appFooter) {
    appFooter.innerHTML = footerHTML;
    initClock();
}
