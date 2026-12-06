(() => {
  const KEY = "harbi-admin-services-v1";
  const defaults = [
    { id: "web-development", name: "تطوير مواقع الويب", nameEn: "Web Development", description: "تصميم وتطوير مواقع سريعة ومتجاوبة، من المواقع التعريفية إلى المتاجر والمنصات الرقمية.", descriptionEn: "Design and development of fast, responsive websites, from portfolios to stores and digital platforms.", image: "/assets/images/service-web-development.svg", contactService: "website" },
    { id: "mobile-apps", name: "تطبيقات الموبايل", nameEn: "Mobile App Development", description: "بناء تجارب موبايل عملية وسهلة الاستخدام لأنظمة Android وiOS، من الفكرة إلى واجهات قابلة للتوسع.", descriptionEn: "Practical, easy-to-use Android and iOS experiences, from the first product idea to scalable interfaces.", image: "/assets/images/service-mobile-apps.svg", contactService: "mobile" },
    { id: "online-lessons", name: "دروس تعليمية أونلاين", nameEn: "Online Learning", description: "دروس مباشرة وعملية في البرمجة وتطوير الويب، مصممة لتناسب مستواك وتساعدك على بناء مشاريع حقيقية.", descriptionEn: "Live, hands-on programming and web development lessons tailored to your level and focused on real projects.", image: "/assets/images/service-online-learning.svg", contactService: "course" }
  ];
  const copy = {
    ar: { request: "ناقش هذه الخدمة", empty: "لا توجد خدمات معروضة الآن.", label: "خدمة", all: "كل الخدمات", prev: "الخدمة السابقة", next: "الخدمة التالية" },
    en: { request: "Discuss this service", empty: "No services are available right now.", label: "SERVICE", all: "All services", prev: "Previous service", next: "Next service" }
  };
  const lang = () => document.documentElement.lang === "en" ? "en" : "ar";
  let services = defaults;
  let activeIndex = 0;

  async function loadServices() {
    try { const r=await fetch('/api/content/services?limit=100',{cache:'no-store'});if(!r.ok)throw new Error();const {data}=await r.json();services=data.map(s=>({id:s.id,name:s.name,nameEn:s.name_en,description:s.description,descriptionEn:s.description_en,image:s.image,contactService:s.contact_service})); }
    catch { console.warn('HARBI: services database unavailable; showing bundled content.'); services=defaults; }
    activeIndex=0;render();
  }

  function createCard(service, index, fullPage = false) {
    const title = lang() === "en" ? service.nameEn || service.name : service.name || service.nameEn;
    const description = lang() === "en" ? service.descriptionEn || service.description : service.description || service.descriptionEn;
    const image = service.image || defaults[index % defaults.length].image;
    const card = document.createElement("article");
    card.className = "service-card";
    card.dataset.serviceId = service.id || String(index);
    card.dir = lang() === "ar" ? "rtl" : "ltr";

    const imageWrap = document.createElement("div");
    imageWrap.className = "service-card-visual";
    const img = document.createElement("img");
    img.src = String(image);
    img.alt = title;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => { img.src = defaults[index % defaults.length].image; }, { once: true });
    imageWrap.append(img);

    const body = document.createElement("div");
    body.className = "service-card-body";
    const meta = document.createElement("span");
    meta.className = "service-card-meta";
    meta.textContent = `${copy[lang()].label} / ${String(index + 1).padStart(2, "0")}`;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const summary = document.createElement("p");
    summary.textContent = description;
    const action = document.createElement("a");
    action.className = "service-card-link";
    action.href = `contact.html?service=${encodeURIComponent(service.contactService || "other")}&service_id=${encodeURIComponent(service.id)}`;
    action.innerHTML = `<span>${copy[lang()].request}</span><span aria-hidden="true">↗</span>`;
    body.append(meta, heading, summary, action);
    card.append(imageWrap, body);
    if (fullPage) card.classList.add("service-card-expanded");
    return card;
  }

  function render() {
    const track = document.querySelector("[data-services-track]");
    const grid = document.querySelector("[data-services-grid]");
    const emptyMessage = copy[lang()].empty;
    if (track) {
      track.replaceChildren(...services.map((service, index) => createCard(service, index)));
      track.classList.toggle("is-empty", services.length === 0);
      if (!services.length) {
        const empty = document.createElement("p");
        empty.className = "services-empty-state";
        empty.textContent = emptyMessage;
        track.append(empty);
      }
      const current = Math.min(activeIndex, Math.max(services.length - 1, 0));
      activeIndex = current;
      track.dir = "ltr";
      track.style.flexDirection = lang() === "ar" ? "row-reverse" : "row";
      requestAnimationFrame(() => {
        if (lang() === "ar") track.scrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
        setStatus();
      });
      track.querySelectorAll(".service-card").forEach((card, index) => {
        card.addEventListener("dragstart", event => event.preventDefault());
        if (index === activeIndex) card.classList.add("is-current");
      });
    }
    if (grid) {
      grid.replaceChildren(...services.map((service, index) => createCard(service, index, true)));
      grid.classList.toggle("is-empty", services.length === 0);
      if (!services.length) {
        const empty = document.createElement("p");
        empty.className = "services-empty-state";
        empty.textContent = emptyMessage;
        grid.append(empty);
      }
    }
    document.querySelectorAll("[data-services-prev]").forEach(button => button.setAttribute("aria-label", copy[lang()].prev));
    document.querySelectorAll("[data-services-next]").forEach(button => button.setAttribute("aria-label", copy[lang()].next));
    document.querySelectorAll("[data-services-all-label]").forEach(node => node.textContent = copy[lang()].all);
    setStatus();
  }

  function setStatus() {
    const status = document.querySelector("[data-services-status]");
    if (status) status.textContent = `${String(services.length ? activeIndex + 1 : 0).padStart(2, "0")} / ${String(services.length).padStart(2, "0")}`;
  }

  function goTo(index) {
    if (!services.length) return;
    activeIndex = Math.max(0, Math.min(index, services.length - 1));
    const track = document.querySelector("[data-services-track]");
    const card = track?.querySelectorAll(".service-card")[activeIndex];
    if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    track?.querySelectorAll(".service-card").forEach((item, i) => item.classList.toggle("is-current", i === activeIndex));
    setStatus();
  }

  function bindCarousel() {
    const track = document.querySelector("[data-services-track]");
    if (!track || track.dataset.dragBound) return;
    track.dataset.dragBound = "true";
    document.querySelector("[data-services-prev]")?.addEventListener("click", () => goTo(activeIndex - 1));
    document.querySelector("[data-services-next]")?.addEventListener("click", () => goTo(activeIndex + 1));
    let drag = null;
    let blockNextClick = false;
    track.addEventListener("pointerdown", event => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      drag = { x: event.clientX, left: track.scrollLeft, moved: false };
      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    });
    track.addEventListener("pointermove", event => {
      if (!drag) return;
      const distance = event.clientX - drag.x;
      if (Math.abs(distance) > 4) drag.moved = true;
      track.scrollLeft = drag.left - distance;
    });
    const endDrag = () => {
      if (!drag) return;
      track.classList.remove("is-dragging");
      blockNextClick = drag.moved;
      drag = null;
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("click", event => {
      if (!blockNextClick) return;
      event.preventDefault();
      event.stopPropagation();
      blockNextClick = false;
    }, true);
    track.addEventListener("scroll", () => {
      const cards = [...track.querySelectorAll(".service-card")];
      if (!cards.length) return;
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      const nearest = cards.reduce((best, card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs((rect.left + rect.right) / 2 - trackCenter);
        return distance < best.distance ? { index, distance } : best;
      }, { index: 0, distance: Infinity });
      activeIndex = nearest.index;
      cards.forEach((card, index) => card.classList.toggle("is-current", index === activeIndex));
      setStatus();
    }, { passive: true });
  }

  bindCarousel();
  render();loadServices();
  window.addEventListener("portfolio-language-changed", render);
  window.addEventListener("storage", event => {
    if (event.key !== KEY) return;
    loadServices();
    activeIndex = 0;
    render();
  });
})();
