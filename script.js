/* ============================================
   多語言翻譯數據
   ============================================ */

const translations = {
    'zh-TW': {
        // 控制欄
        lang: 'EN',
        theme: '🌙',

        // 基本信息
        name: '吳劭',
        title: '學生',
        tagline: '認真對待生活 · 勇敢逐夢',

        // 關於我
        aboutTitle: '關於我',
        aboutText: '我是一個十分全能的學生，籃球、羽球、排球都略懂略懂；我也很喜歡樂器，期許參加熱音社。在高中時期，我以繁星推薦的方式成功入學，並因表現優異被選為優良學生。我曾擔任班長一職，這段經驗讓我學會領導和責任。我相信認真對待每一件事，勇敢為自己的夢想而努力。',

        // 成就與榮譽
        achievementsTitle: '成就與榮譽',
        achievement1: '繁星推薦入學',
        achievement1Desc: '以優異成績通過繁星推薦計畫進入臺北醫學大學',
        achievement2: '優良學生',
        achievement2Desc: '因品行與學業表現優異而獲得優良學生認可',
        achievement3: '班長',
        achievement3Desc: '曾擔任班長，帶領班級參與各項活動與建設',
        achievement4: '臺北醫學大學',
        achievement4Desc: '現為臺北醫學大學學生，致力於醫學專業學習',

        // 核心品質
        qualitiesTitle: '核心品質',
        quality1: '認真',
        quality1Desc: '認真對待每一項挑戰和機會',
        quality2: '勇敢',
        quality2Desc: '勇敢追求夢想，不畏困難',
        quality3: '責任',
        quality3Desc: '擔負承諾，做到最好',
        quality4: '進步',
        quality4Desc: '持續學習與自我提升',

        // 聯絡方式
        contactTitle: '聯絡方式',
        emailText: 'your.email@example.com',
        phoneText: '+886 900 000 000',

        // 底部
        footerText: '© 2024 版權所有 · 感謝您的瀏覽'
    },
    'en': {
        // Controls
        lang: '中文',
        theme: '☀️',

        // Basic Info
        name: 'Wu Shao',
        title: 'Student',
        tagline: 'Serious about Life · Brave to Dream',

        // About Me
        aboutTitle: 'About Me',
        aboutText: 'I am a versatile and well-rounded student with some knowledge of basketball, badminton, and volleyball. I also have a passion for musical instruments and aspire to join the school band. During high school, I successfully entered university through the Stars Recommendation Program and was recognized as an excellent student due to my outstanding academic performance. I served as a class president, an experience that taught me leadership and responsibility. I believe in approaching everything seriously and bravely pursuing my dreams.',

        // Achievements & Honors
        achievementsTitle: 'Achievements & Honors',
        achievement1: 'Stars Recommendation Program',
        achievement1Desc: 'Successfully admitted to Taipei Medical University through the Stars Recommendation Program with excellent grades',
        achievement2: 'Excellent Student',
        achievement2Desc: 'Recognized as an excellent student for outstanding conduct and academic performance',
        achievement3: 'Class President',
        achievement3Desc: 'Served as class president, leading the class in various activities and initiatives',
        achievement4: 'Taipei Medical University',
        achievement4Desc: 'Currently a student at Taipei Medical University, dedicated to medical professional learning',

        // Core Qualities
        qualitiesTitle: 'Core Qualities',
        quality1: 'Serious',
        quality1Desc: 'Approaching every challenge and opportunity with seriousness',
        quality2: 'Brave',
        quality2Desc: 'Bravely pursuing dreams, unafraid of difficulties',
        quality3: 'Responsible',
        quality3Desc: 'Keeping promises and doing my best',
        quality4: 'Progressive',
        quality4Desc: 'Continuous learning and self-improvement',

        // Contact
        contactTitle: 'Contact',
        emailText: 'your.email@example.com',
        phoneText: '+886 900 000 000',

        // Footer
        footerText: '© 2024 All Rights Reserved · Thank You for Visiting'
    }
};

/* ============================================
   應用程序狀態
   ============================================ */

let currentLanguage = localStorage.getItem('language') || 'zh-TW';
let currentTheme = localStorage.getItem('theme') || 'light';

/* ============================================
   初始化
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeLanguage();
    setupEventListeners();
});

/* ============================================
   主題初始化與切換
   ============================================ */

function initializeTheme() {
    // 檢查用戶系統偏好
    if (currentTheme === 'light' && !localStorage.getItem('theme')) {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        currentTheme = prefersDark ? 'dark' : 'light';
    }

    applyTheme(currentTheme);
}

function applyTheme(theme) {
    const htmlElement = document.documentElement;
    const themeBtn = document.getElementById('themeBtn');

    if (theme === 'dark') {
        htmlElement.setAttribute('data-theme', 'dark');
        themeBtn.textContent = '☀️';
        currentTheme = 'dark';
    } else {
        htmlElement.removeAttribute('data-theme');
        themeBtn.textContent = '🌙';
        currentTheme = 'light';
    }

    localStorage.setItem('theme', currentTheme);
    updateMetaThemeColor();
}

function updateMetaThemeColor() {
    const metaTheme = document.querySelector('meta[name="theme-color"]') || 
                      document.createElement('meta');
    metaTheme.name = 'theme-color';
    metaTheme.content = currentTheme === 'dark' ? '#1a1a1a' : '#ffffff';
    if (!document.querySelector('meta[name="theme-color"]')) {
        document.head.appendChild(metaTheme);
    }
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);

    // 添加切換動畫
    const themeBtn = document.getElementById('themeBtn');
    themeBtn.style.animation = 'spin 0.6s ease-out';
    setTimeout(() => {
        themeBtn.style.animation = '';
    }, 600);
}

/* ============================================
   語言初始化與切換
   ============================================ */

function initializeLanguage() {
    applyLanguage(currentLanguage);
}

function applyLanguage(lang) {
    const data = translations[lang];
    if (!data) return;

    currentLanguage = lang;

    // 更新 HTML 語言屬性
    document.documentElement.lang = lang === 'zh-TW' ? 'zh-TW' : 'en';

    // 更新所有帶有 id 的元素
    Object.keys(data).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            element.textContent = data[key];
        }
    });

    // 更新語言按鈕顯示
    const langBtn = document.getElementById('langBtn');
    langBtn.textContent = data.lang;

    localStorage.setItem('language', lang);
}

function toggleLanguage() {
    const newLanguage = currentLanguage === 'zh-TW' ? 'en' : 'zh-TW';
    applyLanguage(newLanguage);

    // 添加切換動畫
    const langBtn = document.getElementById('langBtn');
    langBtn.style.animation = 'spin 0.6s ease-out';
    setTimeout(() => {
        langBtn.style.animation = '';
    }, 600);
}

/* ============================================
   事件監聽器設置
   ============================================ */

function setupEventListeners() {
    const langBtn = document.getElementById('langBtn');
    const themeBtn = document.getElementById('themeBtn');

    langBtn.addEventListener('click', toggleLanguage);
    themeBtn.addEventListener('click', toggleTheme);

    // 監聽系統主題偏好變化
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    // 添加平滑滾動支持
    setupSmoothScroll();
}

/* ============================================
   平滑滾動
   ============================================ */

function setupSmoothScroll() {
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'A' && e.target.hash) {
            e.preventDefault();
            const target = document.querySelector(e.target.hash);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

/* ============================================
   複製功能（可選）
   ============================================ */

function setupCopyToClipboard() {
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.closest('span:last-child')) {
                const text = e.target.closest('span:last-child').textContent;
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(text).then(() => {
                        showCopyNotification(item);
                    });
                } else {
                    // 備用方法
                    const input = document.createElement('input');
                    input.value = text;
                    document.body.appendChild(input);
                    input.select();
                    document.execCommand('copy');
                    document.body.removeChild(input);
                    showCopyNotification(item);
                }
            }
        });
    });
}

function showCopyNotification(element) {
    const originalText = element.textContent;
    const notification = currentLanguage === 'zh-TW' ? '已複製！' : 'Copied!';
    element.textContent = notification;
    element.style.opacity = '0.7';

    setTimeout(() => {
        element.textContent = originalText;
        element.style.opacity = '1';
    }, 2000);
}

// 初始化複製功能
document.addEventListener('DOMContentLoaded', setupCopyToClipboard);

/* ============================================
   性能優化
   ============================================ */

// 使用 Intersection Observer 來延遲加載動畫
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 觀察所有帶動畫的元素
    document.addEventListener('DOMContentLoaded', () => {
        const animatedElements = document.querySelectorAll(
            '.achievement-item, .quality-item, .section'
        );
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    });
}

/* ============================================
   鍵盤快捷鍵支持
   ============================================ */

document.addEventListener('keydown', (e) => {
    // Alt + L 切換語言
    if (e.altKey && e.key === 'l') {
        e.preventDefault();
        document.getElementById('langBtn').click();
    }
    // Alt + T 切換主題
    if (e.altKey && e.key === 't') {
        e.preventDefault();
        document.getElementById('themeBtn').click();
    }
});

console.log('✅ 個人電子名片網站已加載');
console.log('⌨️ 快捷鍵: Alt+L 切換語言, Alt+T 切換主題');
