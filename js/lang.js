const translations = {
  ar: {
    browse: "تصفح الخدمات",
    jobsNav: "التوظيف",
    login: "دخول / حساب جديد",
    dashboard: "لوحة التحكم",
    logout: "خروج",
    heroTitle: "أنجز مشاريعك ووظائفك بسهولة في الجزائر",
    heroSub: "منصة تجمع المستقلين وأصحاب العمل في البرمجة، التصميم، والوظائف اليومية.",
    searchPlaceholder: "ابحث عن خدمة أو وظيفة (مثال: تصميم، بايثون، مبيعات)...",
    searchBtn: "بحث",
    categoriesTitle: "التصنيفات الشائعة",
    cat_programming: "برمجة وتطوير",
    cat_design: "تصميم وجرافيك",
    cat_translation: "ترجمة وكتابة",
    cat_marketing: "تسويق رقمي",
    featuredTitle: "خدمات مميزة",
    jobsTitle: "التوظيف",
    addJobTitle: "إضافة عرض وظيفة جديد",
    jobTitleLabel: "عنوان الوظيفة",
    jobImageLabel: "صورة الوظيفة (اختيار ملف أو رابط)",
    jobPayLabel: "الأجرة اليومية (د.ج)",
    jobHoursLabel: "ساعات العمل",
    jobLocationLabel: "المكان",
    jobSocialLabel: "حساب تيك توك / فيسبوك / إنستغرام",
    saveJobBtn: "نشر الوظيفة",
    perDay: "د.ج / اليوم",
    currency: "د.ج",
    viewAll: "عرض الكل",
    by: "بواسطة:",
    days: "أيام",
    day: "يوم",
    details: "التفاصيل والطلب"
  },
  en: {
    browse: "Browse Services",
    jobsNav: "Jobs",
    login: "Login / Register",
    dashboard: "Dashboard",
    logout: "Logout",
    heroTitle: "Get Projects & Jobs Done Easily Across Algeria",
    heroSub: "Connecting freelancers and employers in programming, design, and daily jobs.",
    searchPlaceholder: "Search for a service or job (e.g., design, Python, sales)...",
    searchBtn: "Search",
    categoriesTitle: "Popular Categories",
    cat_programming: "Programming & Tech",
    cat_design: "Graphics & Design",
    cat_translation: "Translation & Writing",
    cat_marketing: "Digital Marketing",
    featuredTitle: "Featured Services",
    jobsTitle: "Jobs",
    addJobTitle: "Post a New Job",
    jobTitleLabel: "Job Title",
    jobImageLabel: "Job Image (File or URL)",
    jobPayLabel: "Daily Pay (DZD)",
    jobHoursLabel: "Working Hours",
    jobLocationLabel: "Location",
    jobSocialLabel: "TikTok / Facebook / Instagram Handle",
    saveJobBtn: "Publish Job",
    perDay: "DZD / day",
    currency: "DZD",
    viewAll: "View All",
    by: "By:",
    days: "days",
    day: "day",
    details: "Details & Order"
  }
};

let currentLang = localStorage.getItem('skillhub_lang') || 'ar';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('skillhub_lang', lang);

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  const langBtn = document.getElementById('langToggle');
  if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';

  if (typeof renderFeaturedServices === 'function') renderFeaturedServices();
  if (typeof renderJobs === 'function') renderJobs();
}

function toggleLanguage() {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
}