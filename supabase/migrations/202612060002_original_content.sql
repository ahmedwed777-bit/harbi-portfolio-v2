-- Original bundled content, not customer data or simulated activity.
begin;
insert into public.projects (id,title,title_en,category,category_ar,category_en,summary,summary_en,status,status_en,image,image_alt_ar,image_alt_en,tags,featured,year,published,sort_order) values ('harbi-portfolio','موقع HARBI الشخصي','HARBI Personal Portfolio','web','تطوير الويب','Web development','موقع شخصي ثنائي اللغة لعرض نبذتي ومهاراتي وأعمالي، مع دعم اتجاهي RTL وLTR والثيمين الفاتح والداكن.','A bilingual personal website for presenting my profile, skills, and work, with RTL/LTR and light/dark theme support.','قيد التطوير','In progress','/assets/images/project-harbi.jfif','تصميم تجريبي لواجهة موقع HARBI الشخصي','HARBI personal portfolio interface preview',ARRAY['HTML5','CSS3','JavaScript']::text[],true,'2026',true,0) on conflict (id) do nothing;
INSERT INTO public.projects (
    id,
    title,
    title_en,
    category,
    category_ar,
    category_en,
    summary,
    summary_en,
    status,
    status_en,
    image,
    image_alt_ar,
    image_alt_en,
    tags,
    featured,
    year,
    published,
    sort_order
)
VALUES (
    'coding-practice',
    'منصة #ONE_CODE',
    'OneCode Platform',
    'web',
    'تطوير المنصات الإلكترونية',
    'Web Platform Development',
    'منصة برمجية متخصصة في تعلم البرمجة وتطوير المهارات التقنية من خلال التطبيقات العملية والأدوات البرمجية ضمن بيئة تعليمية متكاملة.',
    'A coding platform designed to enhance programming and technical skills through practical applications and development tools within an integrated learning environment.',
    'قيد التطوير',
    'In Progress',
    '/assets/images/project-onecode.jfif',
    'واجهة منصة OneCode البرمجية',
    'OneCode Programming Platform Interface',
    ARRAY['JavaScript', 'Python', 'C++']::text[],
    true,
    '2026',
    true,
    1
)
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    title_en = EXCLUDED.title_en,
    category = EXCLUDED.category,
    category_ar = EXCLUDED.category_ar,
    category_en = EXCLUDED.category_en,
    summary = EXCLUDED.summary,
    summary_en = EXCLUDED.summary_en,
    status = EXCLUDED.status,
    status_en = EXCLUDED.status_en,
    image = EXCLUDED.image,
    image_alt_ar = EXCLUDED.image_alt_ar,
    image_alt_en = EXCLUDED.image_alt_en,
    tags = EXCLUDED.tags,
    updated_at = NOW();
--insert into public.projects (id,title,title_en,category,category_ar,category_en,summary,summary_en,status,status_en,image,image_alt_ar,image_alt_en,tags,featured,year,published,sort_order) values ('coding-practice','	منصة OneCode','OneCode Platform','web','تطبيقات تعليمية','Learning projects','تطبيق المفاهيم الأساسية في JavaScript وPython وC++ من خلال تمارين ومشاريع تعليمية صغيرة.','Applying core JavaScript, Python, and C++ concepts through exercises and small learning projects.','تطبيق تعليمي','Learning project','/assets/images/project-onecode.jfif','رسم توضيحي لملف تمارين برمجية','Illustration of a programming practice workspace',ARRAY['JavaScript','Python','C++']::text[],true,'2026',true,1) on conflict (id) do nothing;
insert into public.services (id,name,name_en,description,description_en,image,contact_service,published,sort_order) values ('web-development','تطوير مواقع الويب','Web Development','تصميم وتطوير مواقع سريعة ومتجاوبة، من المواقع التعريفية إلى المتاجر والمنصات الرقمية.','Design and development of fast, responsive websites, from portfolios to stores and digital platforms.','/assets/images/service-web-development.svg','website',true,0) on conflict (id) do nothing;
insert into public.services (id,name,name_en,description,description_en,image,contact_service,published,sort_order) values ('mobile-apps','تطبيقات الموبايل','Mobile App Development','بناء تجارب موبايل عملية وسهلة الاستخدام لأنظمة Android وiOS، من الفكرة إلى واجهات قابلة للتوسع.','Practical, easy-to-use Android and iOS experiences, from the first product idea to scalable interfaces.','/assets/images/service-mobile-apps.svg','mobile',true,1) on conflict (id) do nothing;
insert into public.services (id,name,name_en,description,description_en,image,contact_service,published,sort_order) values ('online-lessons','دروس تعليمية أونلاين','Online Learning','دروس مباشرة وعملية في البرمجة وتطوير الويب، مصممة لتناسب مستواك وتساعدك على بناء مشاريع حقيقية.','Live, hands-on programming and web development lessons tailored to your level and focused on real projects.','/assets/images/service-online-learning.svg','course',true,2) on conflict (id) do nothing;
insert into public.credentials (id,type,title,title_en,description,description_en,published) values ('level-9-networking','certificate','Level 9 — Networking Fundamentals','Level 9 — Networking Fundamentals','دورة تناولت البروتوكولات وعناوين IP وكيفية انتقال البيانات، وآلية الطلب والاستجابة بين المتصفح والخادم.','Coursework covering network protocols, IP addressing, data transmission, and browser-to-server request and response processes.',true) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-0','HTML5','HTML5',true,0) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-1','CSS3','CSS3',true,1) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-2','JavaScript','JavaScript',true,2) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-3','PHP','PHP',true,3) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-4','Python','Python',true,4) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-5','C++','C++',true,5) on conflict (id) do nothing;
insert into public.skills (id,name,name_en,published,sort_order) values ('skill-6','MySQL','MySQL',true,6) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('cv-summary','طالب تقنية معلومات مهتم بتطوير الويب والبرمجة، أعمل على بناء أساس تقني متين وتحويل ما أتعلمه إلى تطبيقات عملية وتجارب رقمية واضحة وسهلة الاستخدام.','An Information Technology student interested in web development and programming, building a strong technical foundation and turning learning into practical applications and clear, user-friendly digital experiences.',true,0) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('cv-profileText','أدرس تقنية المعلومات، وأهتم بفهم طريقة عمل الأنظمة وبناء واجهات ويب عملية. أتعلم باستمرار وأطوّر مهاراتي في الواجهات الأمامية والخلفية وقواعد البيانات.','I study Information Technology and enjoy understanding how systems work and building practical web interfaces. I continuously learn and develop my skills in frontend, backend, and databases.',true,1) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('cv-educationName','تقنية المعلومات (IT)','Information Technology (IT)',true,2) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('cv-educationDescription','دراسة أكاديمية في مجال تقنية المعلومات مع اهتمام بالبرمجة وتطوير الويب وقواعد البيانات.','Academic studies in Information Technology, with an interest in programming, web development, and databases.',true,3) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('cv-achievementTitle','الإنجاز الأكاديمي','Academic Achievement',true,4) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('cv-achievementText','تحقيق مراتب متقدمة على مستوى الدفعة الدراسية.','Achieved high academic rankings within the class.',true,5) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-heroStatus','متاح للتعلم والفرص الجديدة','OPEN TO LEARNING & OPPORTUNITIES',true,10) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-heroSubtitle','مهندس برمجيات | مطور ويب طموح','SoftWare Engineer | Aspiring Web Developer',true,11) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-heroTitle','أحوّل الأفكار إلى واقع رقمي.','Turning Ideas Into Digital Reality.',true,12) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-heroDescription','شغوف بالبرمجة وتطوير الويب، أتعلم باستمرار وأعمل على بناء حلول رقمية تجمع بين الإبداع والتقنية وتجربة المستخدم.','Passionate about programming and web development. I continuously learn and build digital solutions that combine creativity, technology, and user experience.',true,13) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-metaField','IT','IT',true,14) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-metaFieldLabel','مجال الدراسة','Field of Study',true,15) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-metaFocus','Web','Web',true,16) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-metaFocusLabel','مجال التركيز','Current Focus',true,17) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-visualLabel','ملف المطور','DEVELOPER PROFILE',true,18) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-imageCaption','نبني المستقبل','Building the Future',true,19) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-imageSubCaption','سطر برمجي في كل مرة','One Line of Code at a Time',true,20) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-techHeading','التقنيات التي أعمل بها','TECHNOLOGIES I WORK WITH',true,21) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-techSubHeading','تعلّم · بناء · تطوير','LEARN · BUILD · IMPROVE',true,22) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-aboutTitle','التقنية ليست مجرد أكواد، بل طريقة لتحويل الأفكار إلى حلول.','Technology is more than code. It is a way to turn ideas into solutions.',true,23) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-aboutParagraph1','أنا طالب تقنية معلومات مهتم بعالم البرمجة وتطوير تطبيقات الويب. أستمتع بفهم كيفية عمل الأنظمة وتحويل الأفكار إلى تطبيقات عملية تخدم المستخدم.','I am an Information Technology student interested in programming and web development. I enjoy understanding how systems work and turning ideas into practical applications that serve users.',true,24) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-aboutParagraph2','أعمل على تطوير مهاراتي في Frontend وBackend وقواعد البيانات، وأسعى إلى بناء أساس تقني قوي يساعدني على تنفيذ مشاريع حقيقية وتقديم حلول مفيدة.','I am developing my skills in frontend, backend, and databases, while building a strong technical foundation to create real-world projects and useful solutions.',true,25) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-servicesTitle','حلول رقمية تناسب احتياجك','Digital solutions shaped around your needs',true,26) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-servicesDescription','أساعدك على تحويل فكرتك إلى تجربة عملية، من تطوير المواقع والتطبيقات إلى التعلم التقني عبر الإنترنت.','I help turn ideas into useful digital experiences, from websites and mobile apps to online technology lessons.',true,27) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-serviceCtaTitle','هل لديك فكرة لنبدأ بها؟','Have an idea we can start with?',true,28) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-serviceCtaDescription','اختر الخدمة المناسبة وأرسل تفاصيل مشروعك لنناقش الخطوة التالية.','Choose a service and share your project details so we can discuss the next step.',true,29) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-projectsTitle','أفكار تتحول إلى مشاريع.','Ideas Into Projects.',true,30) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-projectsPageDescription','مجموعة من الأعمال والتجارب البرمجية التي أطورها ضمن رحلتي التقنية.','A collection of projects and coding practice from my learning journey.',true,31) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-projectContactTitle','هل تريد مناقشة فكرة مشابهة؟','Want to discuss a similar idea?',true,32) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-projectContactDescription','أرسل لي تفاصيل فكرتك وسأكون سعيدًا بالتواصل معك.','Share a little about your idea and I will be glad to connect.',true,33) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-contactPageTitle','لنبدأ بمشروعك القادم','Let''s start your next project',true,34) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-contactPageDescription','اختر نوع الخدمة وأخبرني بما تحتاجه، ثم اختر وسيلة التواصل المناسبة.','Choose a service, tell me what you need, then select how you would like to connect.',true,35) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-reviewsTitle','ماذا يقول الناس عن أعمالي؟','What people say about my work',true,36) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-assistantTitle','اسألني عن مشاريعي أو فكرتك القادمة.','Ask about my work or your next idea.',true,37) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-assistantDescription','مساعد تفاعلي يعرّفك على أعمالي ومهاراتي ويساعدك على صياغة فكرة مشروعك. سجّل الدخول بحساب Puter لبدء المحادثة.','Meet my interactive portfolio assistant. Ask about my projects and skills, or get help shaping a project idea. Sign in with Puter to start chatting.',true,38) on conflict (id) do nothing;
insert into public.site_content (id,content_ar,content_en,published,sort_order) values ('site-footerText','صُنع بشغف بالبرمجة والتقنية.','Built with passion for code and technology.',true,39) on conflict (id) do nothing;
commit;
