(() => {
  const certificateHost = document.querySelector("[data-managed-certificates]");
  if (!certificateHost) return;
  const key = "harbi-admin-credentials-v1";
  const fallback = language => language === "en" ? "Added through the admin preview." : "تمت الإضافة من لوحة الإدارة.";
  let entries=null;
  async function load(){try{const response=await fetch('/api/content/credentials?limit=100',{cache:'no-store'});if(!response.ok)throw new Error();const {data}=await response.json();entries=data.map(c=>({type:c.type,title:c.title,titleEn:c.title_en,organization:c.organization,date:c.date_label,description:c.description,descriptionEn:c.description_en}));render();}catch{console.warn('HARBI: credentials database unavailable; retaining bundled CV.');}}
  function render() {
    if (!Array.isArray(entries)) return;
    const lang = document.documentElement.lang === "en" ? "en" : "ar";
    const certificates = entries.filter(item => item.type === "certificate");
    const experiences = entries.filter(item => item.type === "experience");
    document.getElementById("default-certificate-entry")?.toggleAttribute("hidden", true);
    certificateHost.hidden = certificates.length === 0;
    certificateHost.replaceChildren(...certificates.map(item => makeEntry(item, lang)));
    const experienceSection = document.querySelector("[data-managed-experience-section]");
    const experienceHost = document.querySelector("[data-managed-experiences]");
    if (experienceSection && experienceHost) {
      experienceSection.hidden = experiences.length === 0;
      const title = experienceSection.querySelector("[data-managed-experience-title]");
      if (title) title.textContent = lang === "en" ? "Professional Experience" : "الخبرات العملية";
      experienceHost.replaceChildren(...experiences.map(item => makeEntry(item, lang)));
    }
  }
  function makeEntry(item, lang) {
    const article = document.createElement("article"); article.className = "cv-entry";
    const top = document.createElement("div"); top.className = "cv-entry-top";
    const heading = document.createElement("h3"); heading.textContent = (lang === "en" ? item.titleEn : item.title) || item.title || "";
    const badge = document.createElement("span"); badge.className = "cv-entry-type"; badge.textContent = lang === "en" ? (item.type === "experience" ? "Experience" : "Certificate") : (item.type === "experience" ? "خبرة" : "شهادة");
    top.append(heading,badge); article.append(top);
    const org = document.createElement("div"); org.className="cv-entry-meta"; org.textContent=[item.organization,item.date].filter(Boolean).join(" · "); article.append(org);
    const description = document.createElement("p"); description.textContent=(lang === "en" ? item.descriptionEn : item.description) || fallback(lang); article.append(description);
    return article;
  }
  load();
  window.addEventListener("storage",event=>{if(event.key===key)load();});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
