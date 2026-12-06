/* HARBI CV translations and print actions. Theme/language persistence is shared with the homepage. */
const cvTranslations = {
  ar: {
    title: "السيرة الذاتية | HARBI", home: "الرئيسية", profile: "النبذة", skills: "المهارات", services: "خدماتنا", projects: "المشاريع", education: "التعليم", clientAccount: "حساب العميل", backHome: "الصفحة الرئيسية",
    eyebrow: "ملف مهني | سيرة ذاتية", kicker: "السيرة الذاتية · 2026", surname: "MAHDI", role: "مهندس برمجيات | مطور ويب طموح",
    summary: "طالب تقنية معلومات مهتم بتطوير الويب والبرمجة، أعمل على بناء أساس تقني متين وتحويل ما أتعلمه إلى تطبيقات عملية وتجارب رقمية واضحة وسهلة الاستخدام.",
    savePdf: "حفظ السيرة PDF", print: "طباعة", printNote: "يمكنك اختيار «Save as PDF» من نافذة الطباعة لحفظ نسخة PDF.", identityLabel: "ملف المطور", identityRole: "طالب تقنية معلومات · تطوير الويب",
    profileIndex: "نبذة", profileTitle: "نبذة عني", profileText: "أدرس تقنية المعلومات، وأهتم بفهم طريقة عمل الأنظمة وبناء واجهات ويب عملية. أتعلم باستمرار وأطوّر مهاراتي في الواجهات الأمامية والخلفية وقواعد البيانات.",
    contactIndex: "التواصل", contactTitle: "التواصل", contactHint: "أضف بيانات التواصل الحقيقية قبل نشر السيرة.", emailPlaceholder: "أضف بريدك الإلكتروني", phonePlaceholder: "أضف رقم هاتفك", linksPlaceholder: "GitHub / LinkedIn",
    languagesIndex: "اللغات", languagesTitle: "اللغات", arabic: "العربية", arabicLevel: "اللغة الأساسية", english: "الإنجليزية", englishLevel: "قيد التطوير",
    skillsTitle: "المهارات التقنية", skillsLead: "مجموعة التقنيات التي أتعلمها وأستخدمها في رحلتي لبناء تطبيقات الويب.", webSkills: "تطوير الويب", programmingSkills: "لغات البرمجة", databaseSkills: "قواعد البيانات", sqlConcepts: "أساسيات قواعد البيانات", coreSkills: "مفاهيم أساسية",
    projectsTitle: "المشاريع والتطبيق العملي", portfolioProject: "HARBI — الموقع الشخصي", ongoing: "قيد التطوير", portfolioDescription: "بناء موقع Portfolio شخصي متجاوب ثنائي اللغة، مع دعم اتجاه RTL/LTR والوضعين الفاتح والداكن وتفاعلات واجهة المستخدم باستخدام HTML وCSS وJavaScript.",
    practiceProject: "تطبيقات وتمارين برمجية", learning: "تعلم عملي", practiceDescription: "تطبيق المفاهيم الأساسية في JavaScript وPython وC++ من خلال تمارين ومشاريع تعليمية صغيرة.",
    educationTitle: "التعليم والشهادات", educationName: "تقنية المعلومات (IT)", studentStatus: "طالب جامعي", educationDescription: "دراسة أكاديمية في مجال تقنية المعلومات مع اهتمام بالبرمجة وتطوير الويب وقواعد البيانات.",
    certificateName: "Level 9 — Networking Fundamentals", completed: "مكتمل", certificateDescription: "دورة تناولت البروتوكولات وعناوين IP وكيفية انتقال البيانات، وآلية الطلب والاستجابة بين المتصفح والخادم.",
    achievementTitle: "الإنجاز الأكاديمي", achievementText: "تحقيق مراتب متقدمة على مستوى الدفعة الدراسية.", bottomTitle: "لنبنِ شيئاً ذا قيمة.", bottomText: "أرحب بفرص التعلم والتعاون والمشاريع التقنية.", contactMe: "تواصل معي", footerText: "صُنع بشغف بالبرمجة والتقنية.", rights: "جميع الحقوق محفوظة"
  },
  en: {
    title: "HARBI | Curriculum Vitae", home: "Home", profile: "Profile", skills: "Skills", services: "Services", projects: "Projects", education: "Education", clientAccount: "Client account", backHome: "Back to Home",
    eyebrow: "PROFESSIONAL PROFILE | CURRICULUM VITAE", kicker: "CURRICULUM VITAE · 2026", surname: "MAHDI", role: "IT Student | Aspiring Web Developer",
    summary: "An Information Technology student interested in web development and programming, building a strong technical foundation and turning learning into practical applications and clear, user-friendly digital experiences.",
    savePdf: "Save as PDF", print: "Print", printNote: "Choose “Save as PDF” in the print dialog to save a PDF copy.", identityLabel: "DEVELOPER PROFILE", identityRole: "IT STUDENT · WEB DEVELOPMENT",
    profileIndex: "PROFILE", profileTitle: "About Me", profileText: "I study Information Technology and enjoy understanding how systems work and building practical web interfaces. I continuously learn and develop my skills in frontend, backend, and databases.",
    contactIndex: "CONTACT", contactTitle: "Contact", contactHint: "Add your real contact details before publishing this CV.", emailPlaceholder: "Add your email address", phonePlaceholder: "Add your phone number", linksPlaceholder: "GitHub / LinkedIn",
    languagesIndex: "LANGUAGES", languagesTitle: "Languages", arabic: "Arabic", arabicLevel: "Primary language", english: "English", englishLevel: "Developing",
    skillsTitle: "Technical Skills", skillsLead: "Technologies I am learning and applying as I build my web development skills.", webSkills: "Web Development", programmingSkills: "Programming Languages", databaseSkills: "Databases", sqlConcepts: "Database Fundamentals", coreSkills: "Core Concepts",
    projectsTitle: "Projects & Practical Work", portfolioProject: "HARBI — Personal Portfolio", ongoing: "In Progress", portfolioDescription: "Building a responsive bilingual personal portfolio with RTL/LTR support, light and dark themes, and interactive UI features using HTML, CSS, and JavaScript.",
    practiceProject: "Programming Exercises", learning: "Hands-on Learning", practiceDescription: "Applying core concepts in JavaScript, Python, and C++ through exercises and small learning projects.",
    educationTitle: "Education & Certifications", educationName: "Information Technology (IT)", studentStatus: "Undergraduate Student", educationDescription: "Academic studies in Information Technology, with an interest in programming, web development, and databases.",
    certificateName: "Level 9 — Networking Fundamentals", completed: "Completed", certificateDescription: "Coursework covering network protocols, IP addressing, data transmission, and browser-to-server request and response processes.",
    achievementTitle: "Academic Achievement", achievementText: "Achieved high academic rankings within the class.", bottomTitle: "Let's build something meaningful.", bottomText: "Open to learning, collaboration, and technology projects.", contactMe: "Get in Touch", footerText: "Built with passion for code and technology.", rights: "All rights reserved"
  }
};

function renderCVLanguage(language) {
  const selected = cvTranslations[language] ? language : "ar";
  document.documentElement.lang = selected;
  document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
  document.title = cvTranslations[selected].title;
  document.querySelectorAll("[data-cv]").forEach((element) => {
    const key = element.dataset.cv;
    if (cvTranslations[selected][key]) element.textContent = cvTranslations[selected][key];
  });
  const label = document.getElementById("languageLabel");
  if (label) label.textContent = selected === "ar" ? "English" : "العربية";
}

renderCVLanguage(localStorage.getItem("portfolio-language") || "ar");
document.getElementById("languageToggle")?.addEventListener("click", () => {
  // language.js runs first and updates the shared preference.
  requestAnimationFrame(() => renderCVLanguage(localStorage.getItem("portfolio-language") || "ar"));
});

document.getElementById("savePdfButton")?.addEventListener("click", () => window.print());
document.getElementById("printButton")?.addEventListener("click", () => window.print());
