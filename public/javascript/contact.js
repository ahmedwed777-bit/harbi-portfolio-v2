(() => {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  const dict = {
    ar: { steps:["نوع الخدمة","تفاصيل المشروع","بياناتك","مراجعة الطلب"], services:{website:"موقع ويب",mobile:"تطبيق موبايل",design:"تصميم واجهات وتجربة",course:"دروس تعليمية أونلاين",other:"خدمة أخرى"}, features:{responsive:"متوافق مع الجوال",accounts:"حسابات مستخدمين",payments:"دفع إلكتروني",dashboard:"لوحة تحكم"}, budgets:{"":"مفتوحة للنقاش",low:"أقل من 1,000 دولار",mid:"1,000 – 5,000 دولار",high:"أكثر من 5,000 دولار"}, timelines:{flexible:"مرن",month:"خلال شهر",quarter:"خلال 1–3 أشهر",later:"لاحقاً"}, name:"الاسم", service:"الخدمة", project:"اسم المشروع", budget:"الميزانية", timeline:"المدة", features:"المزايا", description:"وصف الفكرة", location:"الموقع", email:"البريد", next:"التالي", missingService:"اختر نوع الخدمة للمتابعة.", missingDescription:"اكتب وصفاً قصيراً للمشروع (12 حرفاً على الأقل).", missingProfile:"أكمل الاسم والمدينة والبريد الإلكتروني الصحيح.", fallback:"غير محدد" },
    en: { steps:["Service","Project details","Your details","Review request"], services:{website:"Website",mobile:"Mobile app",design:"UI/UX design",course:"Online lessons",other:"Other service"}, features:{responsive:"Mobile responsive",accounts:"User accounts",payments:"Online payments",dashboard:"Admin dashboard"}, budgets:{"":"Open to discussion",low:"Under $1,000",mid:"$1,000 – $5,000",high:"Over $5,000"}, timelines:{flexible:"Flexible",month:"Within a month",quarter:"Within 1–3 months",later:"Later"}, name:"Name", service:"Service", project:"Project name", budget:"Budget", timeline:"Timeline", features:"Features", description:"Idea", location:"Location", email:"Email", next:"Next", missingService:"Choose a service to continue.", missingDescription:"Add a short project description (at least 12 characters).", missingProfile:"Complete your name, location, and a valid email.", fallback:"Not specified" }
  };
  const formData = new FormData(form), steps = [...form.querySelectorAll(".wizard-step")];
  const back = form.querySelector("[data-wizard-back]"), next = form.querySelector("[data-wizard-next]"), err = form.querySelector("[data-wizard-error]");
  let current = 1, lang = document.documentElement.lang === "en" ? "en" : "ar";
  const s = () => dict[lang];
  const serviceFromLink = new URLSearchParams(window.location.search).get("service");
  if (["website", "mobile", "design", "course", "other"].includes(serviceFromLink)) {
    const radio = form.querySelector(`[name="service"][value="${serviceFromLink}"]`);
    if (radio) radio.checked = true;
  }
  function updateProgress() {
    const label = document.querySelector("[data-wizard-step-label]");
    label.textContent = `${String(current).padStart(2,"0")} / 04`;
    document.querySelector("[data-wizard-step-title]").textContent = s().steps[current-1];
    document.querySelector("[data-wizard-progress]").style.width = `${current*25}%`;
    steps.forEach((step,i) => { step.hidden = i + 1 !== current; step.classList.toggle("is-active", i + 1 === current); });
    back.hidden = current === 1; next.hidden = current === 4;
    next.querySelector("[data-i18n]").textContent = current === 3 ? (lang === "ar" ? "مراجعة الطلب" : "Review request") : s().next;
  }
  function validCurrent() {
    err.hidden = true;
    if (current === 1 && !form.querySelector('[name="service"]:checked')) return s().missingService;
    if (current === 2 && form.elements.description.value.trim().length < 12) return s().missingDescription;
    if (current === 3 && (!form.elements.clientName.value.trim() || !form.elements.location.value.trim() || !form.elements.email.validity.valid || !form.elements.email.value.trim())) return s().missingProfile;
    return "";
  }
  function value(key, map) { return map[formData.get(key) || ""] || s().fallback; }
  function summary() {
    const data = new FormData(form), selected = [...form.querySelectorAll('[name="features"]:checked')].map(x => s().features[x.value]);
    const rows = [[s().name,data.get("clientName")],[s().service,s().services[data.get("service")]],[s().project,data.get("projectName") || s().fallback],[s().budget,s().budgets[data.get("budget")]],[s().timeline,s().timelines[data.get("timeline")]],[s().features,selected.join(lang === "ar" ? "، " : ", ") || s().fallback],[s().description,data.get("description")],[s().location,data.get("location")],[s().email,data.get("email")]];
    document.querySelector("[data-request-summary]").replaceChildren(...rows.map(([k,v]) => { const row=document.createElement("div"), label=document.createElement("span"), value=document.createElement("strong"); row.className="summary-row"; label.textContent=k; value.textContent=v || s().fallback; row.append(label,value); return row; }));
    const message = rows.map(([k,v]) => `${k}: ${v || s().fallback}`).join("\n");
    document.querySelector("[data-contact-whatsapp]").href = `https://wa.me/967771262174?text=${encodeURIComponent(message)}`;
    document.querySelector("[data-contact-email]").href = `mailto:harbimahdi65@gmail.com?subject=${encodeURIComponent(lang === "ar" ? "طلب مشروع جديد" : "New project inquiry")}&body=${encodeURIComponent(message)}`;
  }
  next.addEventListener("click", () => { const problem=validCurrent(); if (problem) {err.textContent=problem;err.hidden=false;return;} if (current < 4) {current++;if(current===4)summary();updateProgress();document.querySelector(".wizard-card").scrollIntoView({behavior:"smooth",block:"start"});} });
  back.addEventListener("click", () => { if(current>1){current--;updateProgress();} });
  form.addEventListener("change", () => { err.hidden=true; });
  const submit=document.createElement('button');submit.type='button';submit.className='btn btn-primary';submit.textContent=lang==='en'?'Send request':'إرسال الطلب';const note=document.createElement('p');note.setAttribute('role','status');document.querySelector('.contact-channels').prepend(submit);document.querySelector('.contact-channels').after(note);
  submit.onclick=async()=>{const d=new FormData(form),get=k=>String(d.get(k)||'');submit.disabled=true;try{const serviceId=new URLSearchParams(location.search).get('service_id');const r=await harbiApi('/api/inquiries/service','POST',{name:get('clientName'),email:get('email'),details:get('description'),service_id:serviceId||null,service_label:s().services[get('service')]||'',project_name:get('projectName'),location:get('location'),budget:get('budget'),timeline:get('timeline')||'flexible',features:d.getAll('features')});note.textContent=(lang==='en'?'Request received: ':'تم استلام الطلب: ')+r.id;}catch(e){note.textContent=harbiError(e);submit.disabled=false;}};
  window.addEventListener("portfolio-language-changed", event => {lang=event.detail.language;submit.textContent=lang==='en'?'Send request':'إرسال الطلب';updateProgress();if(current===4)summary();});
  updateProgress();
})();
