// ==========================================
// Language Switcher System
// ==========================================

// Get current language from localStorage or default to Arabic
let currentLang = localStorage.getItem('language') || 'ar';

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    setLanguage(currentLang);
});

// Toggle between Arabic and English
function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    setLanguage(currentLang);
    localStorage.setItem('language', currentLang);
}

// Set language for the entire page
function setLanguage(lang) {
    const html = document.documentElement;
    const body = document.body;

    // Update HTML lang and dir attributes
    html.setAttribute('lang', lang);
    html.setAttribute('data-lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update Bootstrap CSS
    updateBootstrapCSS(lang);

    // Update body font family
    if (lang === 'ar') {
        body.style.fontFamily = "'Cairo', sans-serif";
    } else {
        body.style.fontFamily = "'Roboto', sans-serif";
    }

    // Translate all elements
    translateElements(lang);

    // Update document title
    updateTitle(lang);

    // Update placeholder attributes
    updatePlaceholders(lang);
}

// Update Bootstrap CSS based on language
function updateBootstrapCSS(lang) {
    const bootstrapLink = document.getElementById('bootstrap-css');
    if (bootstrapLink) {
        if (lang === 'ar') {
            bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.rtl.min.css';
        } else {
            bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css';
        }
    }
}

// Translate all elements with translatable class
function translateElements(lang) {
    const elements = document.querySelectorAll('.translatable');

    elements.forEach(element => {
        const translation = element.getAttribute(`data-${lang}`);
        if (translation) {
            // Check if element is an input or textarea
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
}

// Update document title
function updateTitle(lang) {
    const titleElement = document.querySelector('title.translatable');
    if (titleElement) {
        const translation = titleElement.getAttribute(`data-${lang}`);
        if (translation) {
            document.title = translation;
        }
    }
}

// Update form placeholders
function updatePlaceholders(lang) {
    const placeholderElements = document.querySelectorAll('[data-placeholder-ar], [data-placeholder-en]');

    placeholderElements.forEach(element => {
        const placeholder = element.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
            element.placeholder = placeholder;
        }
    });
}

// Get translation for a specific key
function getTranslation(key, lang = currentLang) {
    const translations = {
        ar: {
            // Navigation
            home: 'الرئيسية',
            about: 'من نحن',
            vision_mission: 'الرؤية والرسالة',
            sectors: 'القطاعات الاستثمارية',
            news_events: 'الأخبار والفعاليات',
            gallery: 'المعرض',
            contact: 'اتصل بنا',
            investors_portal: 'بوابة المستثمرين',

            // Common
            read_more: 'اقرأ المزيد',
            view_all: 'عرض الكل',
            learn_more: 'المزيد',
            contact_us: 'تواصل معنا',
            send: 'إرسال',

            // Form
            name: 'الاسم الكامل',
            email: 'البريد الإلكتروني',
            phone: 'رقم الهاتف',
            subject: 'الموضوع',
            message: 'رسالتك',

            // Footer
            all_rights_reserved: 'جميع الحقوق محفوظة',
            follow_us: 'تابعنا',
            quick_links: 'روابط سريعة',
            our_services: 'خدماتنا',

            // Notifications
            success: 'تم بنجاح',
            error: 'حدث خطأ',
            loading: 'جاري التحميل...',
        },
        en: {
            // Navigation
            home: 'Home',
            about: 'About Us',
            vision_mission: 'Vision & Mission',
            sectors: 'Investment Sectors',
            news_events: 'News & Events',
            gallery: 'Gallery',
            contact: 'Contact Us',
            investors_portal: 'Investors Portal',

            // Common
            read_more: 'Read More',
            view_all: 'View All',
            learn_more: 'Learn More',
            contact_us: 'Contact Us',
            send: 'Send',

            // Form
            name: 'Full Name',
            email: 'Email Address',
            phone: 'Phone Number',
            subject: 'Subject',
            message: 'Your Message',

            // Footer
            all_rights_reserved: 'All Rights Reserved',
            follow_us: 'Follow Us',
            quick_links: 'Quick Links',
            our_services: 'Our Services',

            // Notifications
            success: 'Success',
            error: 'Error',
            loading: 'Loading...',
        }
    };

    return translations[lang][key] || key;
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleLanguage,
        setLanguage,
        getTranslation,
        currentLang
    };
}

// Update arrows direction based on language
function updateArrows() {
    const arrows = document.querySelectorAll('.fa-arrow-left, .fa-arrow-right');
    arrows.forEach(arrow => {
        if (currentLang === 'ar') {
            arrow.classList.remove('fa-arrow-right');
            arrow.classList.add('fa-arrow-left');
        } else {
            arrow.classList.remove('fa-arrow-left');
            arrow.classList.add('fa-arrow-right');
        }
    });
}

// Call updateArrows when language changes
document.addEventListener('DOMContentLoaded', updateArrows);

// Console log for debugging
console.log('%c تم تحميل نظام اللغات بنجاح / Language System Loaded Successfully ',
    'background: #1a5490; color: #fff; font-size: 14px; padding: 10px; border-radius: 5px;');
console.log(`%c Current Language: ${currentLang === 'ar' ? 'العربية (Arabic)' : 'English (الإنجليزية)'}`,
    'color: #e67e22; font-size: 12px;');
