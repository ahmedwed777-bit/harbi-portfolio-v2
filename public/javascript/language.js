
// ========================================
// PORTFOLIO LANGUAGE SYSTEM
// ========================================

// 1. Translation dictionary

const translations = {

    ar: {

        home: "الرئيسية",
        about: "من أنا",
        skills: "مهاراتي",
        services: "خدماتنا",
        projects: "مشاريعي",
        certificates: "شهاداتي",
        blog: "المدونة",
        contact: "تواصل معي",
        resume: "السيرة الذاتية",
        clientAccount: "حساب العميل",
        accountLogin: "دخول العملاء",
        accountCreate: "إنشاء حساب",
        accountTitle: "مساحة العميل | حربي",
        accountHeading: "مساحة عملك تبدأ هنا",
        accountIntro: "سجّل دخولك لمتابعة طلباتك وتحديثاتها من حسابك.",
        accountLoginTab: "تسجيل الدخول",
        accountCreateTab: "إنشاء حساب",
        accountName: "الاسم الكامل",
        accountEmail: "البريد الإلكتروني",
        accountPassword: "كلمة المرور",
        accountConfirmPassword: "تأكيد كلمة المرور",
        accountForgotPassword: "نسيت كلمة المرور؟",
        accountSubmitLogin: "تسجيل الدخول",
        accountSubmitCreate: "إنشاء حساب العميل",
        accountSubmitReset: "إرسال رابط الاستعادة",
        accountBackLogin: "العودة إلى تسجيل الدخول",
        accountBenefitsTitle: "من مساحة العميل",
        accountBenefitOne: "متابعة حالة طلبات المشاريع",
        accountBenefitTwo: "الرجوع إلى تفاصيل التواصل",
        accountBenefitThree: "إدارة معلومات حسابك",
        accountPreviewNotice: "تتم المصادقة عبر خدمة الحسابات الآمنة عند إعدادها. لا تحفظ كلمة المرور في المتصفح.",
        accountPreviewResponse: "تعذر إكمال العملية.",
        accountResetResponse: "تحقق من بريدك إذا كان الحساب مؤهلًا للاستعادة.",
        accountPasswordMismatch: "كلمتا المرور غير متطابقتين.",
        accountTogglePassword: "إظهار كلمة المرور",
        accountHidePassword: "إخفاء كلمة المرور",
        accountExisting: "لديك حساب بالفعل؟",
        accountNew: "جديد في الموقع؟",
        accountDemo: "حساب العميل · مصادقة آمنة",
        accountAuthType: "نوع تسجيل الدخول",
        servicesKicker: "03 — خدماتنا",
        servicesTitle: "حلول رقمية تناسب احتياجك",
        servicesDescription: "أساعدك على تحويل فكرتك إلى تجربة عملية، من تطوير المواقع والتطبيقات إلى التعلم التقني عبر الإنترنت.",
        serviceDeliveryNote: "تصميم · تطوير · تعليم",
        servicesDragHint: "اسحب البطاقات أو استخدم الأسهم لاستعراض الخدمات.",
        servicesViewAll: "عرض كل الخدمات",
        serviceRequest: "ناقش هذه الخدمة",
        servicesEmpty: "لا توجد خدمات معروضة الآن.",
        servicesPageTitle: "خدماتنا | حربي",
        serviceCtaTitle: "هل لديك فكرة لنبدأ بها؟",
        serviceCtaDescription: "اختر الخدمة المناسبة وأرسل تفاصيل مشروعك لنناقش الخطوة التالية.",
        aiAssistant: "مساعدي الذكي",
        assistantKicker: "مساعد حربي الذكي",
        assistantTitle: "اسألني عن مشاريعي أو فكرتك القادمة.",
        assistantDescription: "مساعد تفاعلي يعرّفك على أعمالي ومهاراتي ويساعدك على صياغة فكرة مشروعك. سجّل الدخول بحساب Puter لبدء المحادثة.",
        assistantFeatureOne: "إجابات بالعربية والإنجليزية",
        assistantFeatureTwo: "معلومات عن المشاريع والخدمات",
        assistantFeatureThree: "محادثة مباشرة وآمنة عبر Puter",
        assistantOnline: "جاهز للمحادثة",
        assistantSignIn: "تسجيل الدخول عبر Puter",
        assistantSignInRequired: "يتطلب استخدام المساعد تسجيل الدخول إلى Puter.",
        assistantWelcome: "مرحباً! اسألني عن مشاريع حربي أو مهاراته أو أخبرني عن فكرة تعمل عليها.",
        assistantPlaceholder: "اكتب سؤالك هنا...",
        assistantSend: "إرسال الرسالة",
        assistantPromptProjects: "أخبرني عن المشاريع",
        assistantPromptServices: "ما الخدمات التي تقدمها؟",
        assistantPromptIdea: "أريد مناقشة فكرة",
        assistantSigningIn: "جارٍ فتح تسجيل الدخول إلى Puter...",
        assistantSignedIn: "تم تسجيل الدخول · يمكنك بدء المحادثة",
        assistantThinking: "أفكر في إجابة مناسبة...",
        assistantError: "تعذّر الحصول على رد الآن. تحقّق من الاتصال وحاول مرة أخرى.",
        assistantAuthError: "لم يكتمل تسجيل الدخول إلى Puter. حاول مرة أخرى من الزر أدناه.",
        assistantLoadError: "تعذّر تحميل مكتبة Puter. أعد تحميل الصفحة وحاول مرة أخرى.",
        assistantFooterNote: "تُدار المحادثة بواسطة Puter. يتطلب بدء الدردشة حساب Puter.",

        talk: "لنتحدث",

        heroSubtitle: "مهندس برمجيات| مطور ويب",

        heroTitle: "أحوّل الأفكار إلى واقع.",

        heroDescription:
            "شغوف بالبرمجة وبناء حلول رقمية مفيدة، وأسعى دائماً إلى تطوير مهاراتي وصناعة تجارب رقمية مميزة.",

        exploreProjects: "استكشف مشاريعي",

        downloadCV: "تحميل السيرة الذاتية",

        scrollDown: "اكتشف المزيد",
         
heroStatus: "متاح للتعلم والفرص الجديدة",

heroSubtitle: "مهندس برمجيات | مطور ويب طموح",

heroTitle: "أحوّل الأفكار إلى واقع رقمي.",

heroDescription:
    "شغوف بالبرمجة وتطوير الويب، أتعلم باستمرار وأعمل على بناء حلول رقمية تجمع بين الإبداع والتقنية وتجربة المستخدم.",

exploreProjects: "استكشف مشاريعي",
downloadCV: "عرض السيرة الذاتية",

metaField: "IT",
metaFieldLabel: "مجال الدراسة",

metaFocus: "Web",
metaFocusLabel: "مجال التركيز",

visualLabel: "ملف المطور",
imageCaption: "نبني المستقبل",
imageSubCaption: "سطر برمجي في كل مرة",

scrollDown: "اكتشف المزيد",

techHeading: "التقنيات التي أعمل بها",
techSubHeading: "تعلّم · بناء · تطوير",

aboutKicker: "02 — من أنا",

aboutTitle:
    "التقنية ليست مجرد أكواد، بل طريقة لتحويل الأفكار إلى حلول.",

aboutParagraph1:
    "أنا طالب تقنية معلومات مهتم بعالم البرمجة وتطوير تطبيقات الويب. أستمتع بفهم كيفية عمل الأنظمة وتحويل الأفكار إلى تطبيقات عملية تخدم المستخدم.",

aboutParagraph2:
    "أعمل على تطوير مهاراتي في Frontend وBackend وقواعد البيانات، وأسعى إلى بناء أساس تقني قوي يساعدني على تنفيذ مشاريع حقيقية وتقديم حلول مفيدة.",

readMore: "اكتشف المزيد عني",

projectsKicker: "04 — أعمال مختارة",

projectsTitle: "أفكار تتحول إلى مشاريع.",

projectsNote: "رحلتي في التطوير",

projectComingTitle: "مشاريع قيد الإعداد",

projectComingDescription:
    "أعمل على تطوير مشاريع تقنية، وستجد تفاصيلها هنا قريباً.",

viewAllProjects: "استكشف جميع المشاريع",

projectsPageKicker: "أعمال مختارة",
projectsPageTitle: "مشاريعي",
projectsPageDescription: "مجموعة من الأعمال والتجارب البرمجية التي أطورها ضمن رحلتي التقنية.",
mainNavigation: "التنقل الرئيسي",
projectFiltersLabel: "تصفية المشاريع",
socialLinksLabel: "روابط التواصل الاجتماعي",
languageToggleLabel: "تغيير اللغة",
projectsSearchLabel: "ابحث في المشاريع",
projectsSearchPlaceholder: "اكتب اسم المشروع أو التقنية...",
projectsFilterAll: "كل المشاريع",
projectsFilterWeb: "تطوير الويب",
projectsFilterPractice: "تطبيقات تعليمية",
projectsEmpty: "لا توجد مشاريع تطابق بحثك.",
previousProject: "المشروع السابق",
nextProject: "المشروع التالي",
localInteractionsNote: "سجّل الدخول للتفاعل مع المشاريع. تُراجع التعليقات قبل نشرها.",
projectContactTitle: "هل تريد مناقشة فكرة مشابهة؟",
projectContactDescription: "أرسل لي تفاصيل فكرتك وسأكون سعيدًا بالتواصل معك.",
contactPageTitle: "لنبدأ بمشروعك القادم",
contactPageDescription: "اختر نوع الخدمة وأخبرني بما تحتاجه، ثم اختر وسيلة التواصل المناسبة.",
reviewsKicker: "05 — آراء الزوار",
reviewsTitle: "ماذا يقول الناس عن أعمالي؟",
reviewsAverageLabel: "متوسط التقييم",
reviewFormTitle: "شارك رأيك",
reviewNameLabel: "الاسم",
reviewNamePlaceholder: "اسمك",
reviewRatingLabel: "تقييمك",
reviewCommentLabel: "تعليقك",
reviewCommentPlaceholder: "اكتب رأيك عن تجربة الموقع أو الأعمال...",
reviewSubmit: "إرسال التقييم",
reviewLocalNote: "سجّل الدخول لإرسال تقييمك للمراجعة.",
serviceStepTitle: "ما الخدمة التي تبحث عنها؟",
serviceStepHint: "اختر الأقرب إلى احتياجك.",
serviceWebsite: "موقع ويب", serviceWebsiteHint: "موقع تعريفي أو متجر أو منصة",
serviceMobile: "تطبيق موبايل", serviceMobileHint: "تطبيق iOS أو Android",
serviceDesign: "تصميم واجهات وتجربة", serviceDesignHint: "تصميم UI/UX وتجهيز الشاشات",
serviceCourse: "دروس تعليمية أونلاين", serviceCourseHint: "دروس عملية في البرمجة وتطوير الويب",
serviceOther: "خدمة أخرى", serviceOtherHint: "لديك فكرة مختلفة؟ أخبرني عنها",
detailsStepTitle: "تفاصيل المشروع", detailsStepHint: "هذه التفاصيل تساعدني على فهم نطاق العمل.",
projectNameLabel: "اسم مبدئي للمشروع", projectNamePlaceholder: "مثال: متجر إلكتروني",
budgetLabel: "الميزانية المتوقعة", budgetFlexible: "مفتوحة للنقاش", budgetLow: "أقل من 1,000 دولار", budgetMid: "1,000 – 5,000 دولار", budgetHigh: "أكثر من 5,000 دولار",
timelineLabel: "الإطار الزمني", timelineFlexible: "مرن", timelineMonth: "خلال شهر", timelineQuarter: "خلال 1–3 أشهر", timelineLater: "لاحقاً",
featuresLabel: "مزايا مطلوبة (اختياري)", featureResponsive: "متوافق مع الجوال", featureAccounts: "حسابات مستخدمين", featurePayments: "دفع إلكتروني", featureDashboard: "لوحة تحكم",
projectDescriptionLabel: "صف فكرتك ومتطلباتها", projectDescriptionPlaceholder: "ما المشكلة التي يحلها المشروع؟ ومن سيستخدمه؟",
profileStepTitle: "بياناتك للتواصل", profileStepHint: "أدخل بيانات التواصل الخاصة بك.",
clientNameLabel: "الاسم الكامل", clientNamePlaceholder: "الاسم الذي تفضل أن أناديك به", clientLocationLabel: "المدينة / الدولة", clientLocationPlaceholder: "مثال: الرياض، السعودية", clientEmailLabel: "البريد الإلكتروني", clientEmailPlaceholder: "name@example.com",
frontendPrivacyNote: "تُستخدم بياناتك لمعالجة طلبك والتواصل معك.",
reviewStepTitle: "راجع طلبك واختر طريقة التواصل", reviewStepHint: "سيفتح الخيار المحدد رسالة جاهزة لتكمل النقاش معي بشكل خاص.",
        contactWhatsApp: "المتابعة عبر واتساب", contactEmail: "المتابعة عبر البريد", contactPreviewSubmitNote: "أرسل الطلب إلى الموقع، أو تواصل مباشرة عبر البريد أو واتساب.", contactPlaceholderNote: "",
wizardBack: "السابق", wizardNext: "التالي", contactLocalNote: "يُحفظ الطلب فقط عند نجاح الإرسال إلى الخادم.",
backHome: "العودة إلى الرئيسية",
projectStatusInProgress: "قيد التطوير",
projectStatusLearning: "تطبيق تعليمي",

contactKicker: "06 — تواصل معي",

contactTitle: "لديك فكرة أو مشروع؟ دعنا نتحدث.",

contactButton: "تواصل معي",

footerText: "صُنع بشغف بالبرمجة والتقنية.",

footerCopyright: "جميع الحقوق محفوظة"



    },

    en: {

        home: "Home",
        about: "About",
        skills: "Skills",
        services: "Services",
        projects: "Projects",
        certificates: "Certificates",
        blog: "Blog",
        contact: "Contact",
        resume: "Resume",
        clientAccount: "Client account",
        accountLogin: "Client sign in",
        accountCreate: "Create account",
        accountTitle: "Client Space | Harbi",
        accountHeading: "Your project space starts here",
        accountIntro: "Sign in to manage your account.",
        accountLoginTab: "Sign in",
        accountCreateTab: "Create account",
        accountName: "Full name",
        accountEmail: "Email address",
        accountPassword: "Password",
        accountConfirmPassword: "Confirm password",
        accountForgotPassword: "Forgot password?",
        accountSubmitLogin: "Sign in",
        accountSubmitCreate: "Create client account",
        accountSubmitReset: "Send reset link",
        accountBackLogin: "Back to sign in",
        accountBenefitsTitle: "Your client space",
        accountBenefitOne: "Track project request status",
        accountBenefitTwo: "Review your contact details",
        accountBenefitThree: "Manage your account information",
        accountPreviewNotice: "Authentication uses the configured account service. Passwords are not stored in the browser by the application.",
        accountPreviewResponse: "The request could not be completed.",
        accountResetResponse: "Check your email if the account is eligible for recovery.",
        accountPasswordMismatch: "The passwords do not match.",
        accountTogglePassword: "Show password",
        accountHidePassword: "Hide password",
        accountExisting: "Already have an account?",
        accountNew: "New here?",
        accountDemo: "Client account · Secure authentication",
        accountAuthType: "Account access type",
        servicesKicker: "03 — SERVICES",
        servicesTitle: "Digital solutions shaped around your needs",
        servicesDescription: "I help turn ideas into useful digital experiences, from websites and mobile apps to online technology lessons.",
        serviceDeliveryNote: "DESIGN · DEVELOPMENT · LEARNING",
        servicesDragHint: "Drag the cards or use the arrows to explore the services.",
        servicesViewAll: "Explore all services",
        serviceRequest: "Discuss this service",
        servicesEmpty: "No services are available right now.",
        servicesPageTitle: "Services | Harbi",
        serviceCtaTitle: "Have an idea we can start with?",
        serviceCtaDescription: "Choose a service and share your project details so we can discuss the next step.",
        aiAssistant: "AI Assistant",
        assistantKicker: "HARBI AI ASSISTANT",
        assistantTitle: "Ask about my work or your next idea.",
        assistantDescription: "Meet my interactive portfolio assistant. Ask about my projects and skills, or get help shaping a project idea. Sign in with Puter to start chatting.",
        assistantFeatureOne: "Replies in Arabic and English",
        assistantFeatureTwo: "Portfolio projects and services",
        assistantFeatureThree: "A live conversation powered by Puter",
        assistantOnline: "Ready to chat",
        assistantSignIn: "Sign in with Puter",
        assistantSignInRequired: "Sign in to your Puter account to use the assistant.",
        assistantWelcome: "Hi! Ask me about Harbi’s projects or skills, or tell me about an idea you’re working on.",
        assistantPlaceholder: "Type your question...",
        assistantSend: "Send message",
        assistantPromptProjects: "Tell me about the projects",
        assistantPromptServices: "What services do you offer?",
        assistantPromptIdea: "I have a project idea",
        assistantSigningIn: "Opening Puter sign-in...",
        assistantSignedIn: "Signed in · Ready to chat",
        assistantThinking: "Preparing a helpful reply...",
        assistantError: "I couldn’t get a reply just now. Check your connection and try again.",
        assistantAuthError: "Puter sign-in did not finish. Try again using the button below.",
        assistantLoadError: "Puter could not load. Refresh the page and try again.",
        assistantFooterNote: "Conversations run through Puter. A Puter account is required to chat.",

        talk: "Let's Talk",

        heroSubtitle: "SoftWare Engineer | Web Developer",

        heroTitle: "Turning Ideas Into Reality.",

        heroDescription:
            "Passionate about coding and building useful digital solutions, always seeking to improve my skills and create meaningful experiences.",

        exploreProjects: "Explore My Projects",

        downloadCV: "Download CV",

        scrollDown: "Scroll to Explore",

        heroStatus: "OPEN TO LEARNING & OPPORTUNITIES",

        heroSubtitle: "SoftWare Engineer | Aspiring Web Developer",

        heroTitle: "Turning Ideas Into Digital Reality.",

        heroDescription:
        "Passionate about programming and web development. I continuously learn and build digital solutions that combine creativity, technology, and user experience.",

        exploreProjects: "Explore My Projects",
        downloadCV: "View My CV",

        metaField: "IT",

        metaFieldLabel: "Field of Study",

        metaFocus: "Web",

        metaFocusLabel: "Current Focus",

        visualLabel: "DEVELOPER PROFILE",
        imageCaption: "Building the Future",
        imageSubCaption: "One Line of Code at a Time",

scrollDown: "Scroll to Explore",

techHeading: "TECHNOLOGIES I WORK WITH",
techSubHeading: "LEARN · BUILD · IMPROVE",

aboutKicker: "02 — ABOUT ME",

aboutTitle:
    "Technology is more than code. It is a way to turn ideas into solutions.",

aboutParagraph1:
    "I am an Information Technology student interested in programming and web development. I enjoy understanding how systems work and turning ideas into practical applications that serve users.",

aboutParagraph2:
    "I am developing my skills in frontend, backend, and databases, while building a strong technical foundation to create real-world projects and useful solutions.",

readMore: "More About Me",

projectsKicker: "04 — SELECTED WORK",

projectsTitle: "Ideas Into Projects.",

projectsNote: "MY DEVELOPMENT JOURNEY",

projectComingTitle: "Projects Coming Soon",

projectComingDescription:
    "I am currently working on technology projects. Details will be available here soon.",

viewAllProjects: "View All Projects",

projectsPageKicker: "SELECTED WORK",
projectsPageTitle: "My Projects",
projectsPageDescription: "A collection of projects and coding practice from my learning journey.",
mainNavigation: "Main navigation",
projectFiltersLabel: "Filter projects",
socialLinksLabel: "Social links",
languageToggleLabel: "Switch language",
projectsSearchLabel: "Search projects",
projectsSearchPlaceholder: "Search by project name or technology...",
projectsFilterAll: "All projects",
projectsFilterWeb: "Web development",
projectsFilterPractice: "Learning projects",
projectsEmpty: "No projects match your search.",
previousProject: "Previous project",
nextProject: "Next project",
localInteractionsNote: "Sign in to interact. Comments are moderated before publication.",
projectContactTitle: "Want to discuss a similar idea?",
projectContactDescription: "Share a little about your idea and I will be glad to connect.",
contactPageTitle: "Let's start your next project",
contactPageDescription: "Choose a service, tell me what you need, then select how you would like to connect.",
reviewsKicker: "05 — VISITOR FEEDBACK",
reviewsTitle: "What people say about my work",
reviewsAverageLabel: "Average rating",
reviewFormTitle: "Share your feedback", reviewNameLabel: "Name", reviewNamePlaceholder: "Your name", reviewRatingLabel: "Your rating", reviewCommentLabel: "Your comment", reviewCommentPlaceholder: "Share your thoughts about the site or work...", reviewSubmit: "Submit review", reviewLocalNote: "Sign in to submit your review for moderation.",
serviceStepTitle: "What service are you looking for?", serviceStepHint: "Choose the closest match.",
serviceWebsite: "Website", serviceWebsiteHint: "Portfolio, store, or web platform", serviceMobile: "Mobile app", serviceMobileHint: "iOS or Android application", serviceDesign: "UI/UX design", serviceDesignHint: "Interface and experience design", serviceCourse: "Online lessons", serviceCourseHint: "Practical programming and web development lessons", serviceOther: "Other service", serviceOtherHint: "Have a different idea? Tell me about it",
detailsStepTitle: "Project details", detailsStepHint: "These details help define the scope.", projectNameLabel: "Working project name", projectNamePlaceholder: "Example: Online store", budgetLabel: "Estimated budget", budgetFlexible: "Open to discussion", budgetLow: "Under $1,000", budgetMid: "$1,000 – $5,000", budgetHigh: "Over $5,000", timelineLabel: "Timeline", timelineFlexible: "Flexible", timelineMonth: "Within a month", timelineQuarter: "Within 1–3 months", timelineLater: "Later", featuresLabel: "Requested features (optional)", featureResponsive: "Mobile responsive", featureAccounts: "User accounts", featurePayments: "Online payments", featureDashboard: "Admin dashboard", projectDescriptionLabel: "Describe your idea and requirements", projectDescriptionPlaceholder: "What problem does it solve? Who will use it?",
profileStepTitle: "Your contact details", profileStepHint: "Enter your contact details.", clientNameLabel: "Full name", clientNamePlaceholder: "How should I address you?", clientLocationLabel: "City / country", clientLocationPlaceholder: "Example: Riyadh, Saudi Arabia", clientEmailLabel: "Email address", clientEmailPlaceholder: "name@example.com", frontendPrivacyNote: "Your details are used to process your request and contact you.", reviewStepTitle: "Review and choose how to connect", reviewStepHint: "Your selected option opens a prepared message so we can discuss privately.", contactWhatsApp: "Continue with WhatsApp", contactEmail: "Continue with email", contactPreviewSubmitNote: "Submit your request to the website or contact directly by email or WhatsApp.", contactPlaceholderNote: "", wizardBack: "Back", wizardNext: "Next", contactLocalNote: "Your request is saved only after successful submission.",
backHome: "Back to Home",
projectStatusInProgress: "In progress",
projectStatusLearning: "Learning project",

contactKicker: "06 — GET IN TOUCH",

contactTitle: "Have an Idea or Project? Let's Talk.",

contactButton: "Contact Me",

footerText: "Built with passion for code and technology.",

footerCopyright: "All Rights Reserved"

    }

};


// 2. Get saved language

let currentLanguage =
    localStorage.getItem("portfolio-language") || "ar";


// 3. Apply language to the website

function applyLanguage(language) {

    // Validate language
    if (!translations[language]) {
        language = "ar";
    }

    currentLanguage = language;

    // Update page direction
    document.documentElement.lang = language;

    document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";


    // Translate all elements
    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            if (translations[language][key]) {

                element.textContent =
                    translations[language][key];

            }

        });

    document.querySelectorAll("[data-i18n-placeholder]")
        .forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            if (translations[language][key]) {
                element.setAttribute("placeholder", translations[language][key]);
            }
        });

    document.querySelectorAll("[data-i18n-aria-label]")
        .forEach(element => {
            const key = element.dataset.i18nAriaLabel;
            if (translations[language][key]) {
                element.setAttribute("aria-label", translations[language][key]);
            }
        });


    // Update language button
    const languageLabel =
        document.getElementById("languageLabel");

    if (languageLabel) {

        languageLabel.textContent =
            language === "ar" ? "English" : "العربية";

    }

    document.getElementById("languageToggle")?.setAttribute(
        "aria-label",
        translations[language].languageToggleLabel
    );


    // Update document title
    const pageTitleKey = document.body.dataset.pageTitle;
    const pageTitles = {
        ar: { projects: "مشاريعي | حربي", services: "خدماتنا | حربي", contact: "التواصل | حربي", account: "مساحة العميل | حربي" },
        en: { projects: "My Projects | Harbi", services: "Services | Harbi", contact: "Contact | Harbi", account: "Client Space | Harbi" }
    };
    document.title = pageTitles[language][pageTitleKey] ||
        (language === "ar" ? "حربي | مطور ويب" : "Harbi | Web Developer");


    // Save selected language
    localStorage.setItem(
        "portfolio-language",
        language
    );

    window.dispatchEvent(new CustomEvent("portfolio-language-changed", {
        detail: { language }
    }));

}


// 4. Language toggle

const languageToggle =
    document.getElementById("languageToggle");

if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        const newLanguage =
            currentLanguage === "ar" ? "en" : "ar";

        applyLanguage(newLanguage);

    });

}


// 5. Initialize language

applyLanguage(currentLanguage);
            
