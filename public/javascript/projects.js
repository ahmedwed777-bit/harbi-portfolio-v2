/*
 * HARBI project catalog and preview interactions.
 * Backend handoff: keep the project object shape stable and replace the
 * repository methods below with API requests when the admin dashboard exists.
 */
const projectCatalog = [
  {
    id: "harbi-portfolio",
    category: "web",
    categoryLabel: { ar: "تطوير الويب", en: "Web development" },
    featured: true,
    year: "2026",
    status: { ar: "قيد التطوير", en: "In progress" },
    image: "../assets/images/project-portfolio.svg",
    imageAlt: { ar: "تصميم تجريبي لواجهة موقع HARBI الشخصي", en: "HARBI personal portfolio interface preview" },
    title: { ar: "موقع HARBI الشخصي", en: "HARBI Personal Portfolio" },
    summary: {
      ar: "موقع شخصي ثنائي اللغة لعرض نبذتي ومهاراتي وأعمالي، مع دعم اتجاهي RTL وLTR والثيمين الفاتح والداكن.",
      en: "A bilingual personal website for presenting my profile, skills, and work, with RTL/LTR and light/dark theme support."
    },
    tags: ["HTML5", "CSS3", "JavaScript"]
  },
  {
    id: "coding-practice",
    category: "practice",
    categoryLabel: { ar: "تطبيقات تعليمية", en: "Learning projects" },
    featured: true,
    year: "2026",
    status: { ar: "تطبيق تعليمي", en: "Learning project" },
    image: "../assets/images/project-code-practice.svg",
    imageAlt: { ar: "رسم توضيحي لملف تمارين برمجية", en: "Illustration of a programming practice workspace" },
    title: { ar: "تمارين وتطبيقات برمجية", en: "Programming Practice" },
    summary: {
      ar: "تطبيق المفاهيم الأساسية في JavaScript وPython وC++ من خلال تمارين ومشاريع تعليمية صغيرة.",
      en: "Applying core JavaScript, Python, and C++ concepts through exercises and small learning projects."
    },
    tags: ["JavaScript", "Python", "C++"]
  }
];
let activeProjects = projectCatalog;

const projectText = {
  ar: {
    like: "إعجاب", liked: "أعجبني", comments: "التعليقات", addComment: "أضف تعليقًا",
    commentPlaceholder: "اكتب تعليقك هنا...", submitComment: "إرسال", emptyComments: "لا توجد تعليقات بعد.",
    projectNumber: "مشروع", dragHint: "اسحب لمعاينة بقية المشاريع"
  },
  en: {
    like: "Like", liked: "Liked", comments: "Comments", addComment: "Add a comment",
    commentPlaceholder: "Write a comment...", submitComment: "Post", emptyComments: "No comments yet.",
    projectNumber: "Project", dragHint: "Drag to browse more projects"
  }
};


const getLanguage = () => document.documentElement.lang === "en" ? "en" : "ar";
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));

const engagementCache = new Map();
const projectRepository = {
  async getAll() {
    try {
      const response=await fetch('/api/content/projects?limit=100',{cache:'no-store'});
      if(!response.ok)throw new Error('Content unavailable');
      const {data}=await response.json();
      return data.map(p=>({id:p.id,category:p.category,categoryLabel:{ar:p.category_ar,en:p.category_en},featured:p.featured,year:p.year,status:{ar:p.status,en:p.status_en},image:p.image,imageAlt:{ar:p.image_alt_ar,en:p.image_alt_en},title:{ar:p.title,en:p.title_en||p.title},summary:{ar:p.summary,en:p.summary_en||p.summary},tags:p.tags}));
    } catch {
      console.warn('HARBI: database content unavailable; showing original bundled portfolio, not live data.');
      document.querySelectorAll('[data-project-grid],[data-project-track]').forEach(el=>el.dataset.contentSource='bundled');
      return projectCatalog;
    }
  },
  async getFeatured() {
    return activeProjects.filter(project => project.featured);
  },
  getEngagement(projectId) { return engagementCache.get(projectId)||{liked:false,likes:null,comments:[],available:false}; },
  async refresh(projectId) {
    const [count,comments,own]=await Promise.all([harbiApi('/api/content/like-count?project='+encodeURIComponent(projectId)),harbiApi('/api/content/comments?project='+encodeURIComponent(projectId)),harbiApi('/api/customer/project_likes?project='+encodeURIComponent(projectId)).catch(e=>{if(e.status===401)return {data:[]};throw e;})]);
    const value={liked:own.data.length>0,likes:count.count,comments:comments.data.map(c=>({text:c.body})),available:true};engagementCache.set(projectId,value);return value;
  }
};

window.harbiProjectRepository = projectRepository;

function renderProjectCard(project, index) {
  const language = getLanguage();
  const labels = projectText[language];
  const title = project.title[language];
  const engagement = projectRepository.getEngagement(project.id);
  const comments = Array.isArray(engagement.comments) ? engagement.comments : [];
  const status = project.status[language];
  const likeLabel = engagement.liked ? labels.liked : labels.like;
  const categoryLabel = project.categoryLabel[language];
  const commentItems = comments.length
    ? comments.map(comment => `<li class="project-comment-item">${escapeHtml(comment.text)}</li>`).join("")
    : `<li class="project-comment-empty">${engagement.available ? labels.emptyComments : (language === "en" ? "Comments unavailable" : "التعليقات غير متاحة")}</li>`;

  return `
    <article class="project-card" data-project-card data-project-id="${escapeHtml(project.id)}" data-category="${escapeHtml(project.category)}" style="--card-index:${index}">
      <figure class="project-cover">
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt[language])}" loading="lazy">
        <span class="project-cover-category">${escapeHtml(categoryLabel)}</span>
      </figure>
      <div class="project-card-content">
        <div class="project-card-meta">
          <span class="project-status"><i aria-hidden="true"></i>${escapeHtml(status)}</span>
          <span class="project-year">${escapeHtml(project.year)}</span>
        </div>
        <h3>${escapeHtml(title)}</h3>
        <p class="project-summary">${escapeHtml(project.summary[language])}</p>
        <ul class="project-tags" aria-label="${language === "ar" ? "التقنيات المستخدمة" : "Technologies used"}">
          ${project.tags.map(tag => `<li>${escapeHtml(tag)}</li>`).join("")}
        </ul>
        <div class="project-engagement">
          <button class="project-action project-like" type="button" data-project-action="like" aria-pressed="${engagement.liked ? "true" : "false"}" aria-label="${escapeHtml(likeLabel)} — ${escapeHtml(title)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 4.2-8.8 10.1-8.8 10.1S3.2 12.9 3.2 8.7A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8.8 2.3Z"/></svg>
            <span data-like-label>${likeLabel}</span><span class="engagement-count" data-like-count>${engagement.likes ?? "—"}</span>
          </button>
          <button class="project-action" type="button" data-project-action="comments" aria-expanded="false" aria-label="${labels.comments} — ${escapeHtml(title)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H7l-3 2v-5.2a7.5 7.5 0 1 1 16-4.3Z"/><path d="M8 11h8M8 14h5"/></svg>
            <span>${labels.comments}</span><span class="engagement-count" data-comment-count>${engagement.available ? comments.length : "—"}</span>
          </button>
        </div>
        <section class="project-comment-panel" data-comment-panel hidden aria-label="${labels.comments}">
          <h4>${labels.addComment}</h4>
          <ul class="project-comment-list" data-comment-list>${commentItems}</ul>
          <form class="project-comment-form" data-comment-form>
            <label class="visually-hidden" for="comment-${escapeHtml(project.id)}-${index}">${labels.addComment}</label>
            <textarea id="comment-${escapeHtml(project.id)}-${index}" name="comment" maxlength="500" required placeholder="${labels.commentPlaceholder}"></textarea>
            <button class="btn btn-primary" type="submit">${labels.submitComment}</button>
          </form>
        </section>
      </div>
    </article>`;
}

function renderProjectCollections() {
  const featuredTrack = document.querySelector("[data-project-carousel]");
  const projectGrid = document.querySelector("[data-project-grid]");
  if (featuredTrack) {
    featuredTrack.innerHTML = activeProjects.filter(project => project.featured)
      .map(renderProjectCard).join("");
  }
  if (projectGrid) {
    projectGrid.innerHTML = activeProjects.map(renderProjectCard).join("");
  }
  applyProjectFilters();
  updateCarouselControls();
}

function applyProjectFilters() {
  const query = (document.querySelector("[data-project-search]")?.value || "").trim().toLocaleLowerCase();
  const activeFilter = document.querySelector("[data-project-filter][aria-pressed='true']")?.dataset.projectFilter || "all";
  const cards = [...document.querySelectorAll("[data-project-grid] [data-project-card]")];
  let visibleCount = 0;
  cards.forEach(card => {
    const project = activeProjects.find(item => item.id === card.dataset.projectId);
    const searchable = `${project.title[getLanguage()]} ${project.summary[getLanguage()]} ${project.tags.join(" ")}`.toLocaleLowerCase();
    const matches = (activeFilter === "all" || project.category === activeFilter) && searchable.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount++;
  });
  const emptyState = document.querySelector("[data-project-empty]");
  if (emptyState) emptyState.hidden = visibleCount > 0;
}

function updateCarouselControls() {
  const total = document.querySelector("[data-project-total]");
  if (total) total.textContent = `${String(activeProjects.length).padStart(2, "0")} ${getLanguage() === "ar" ? "مشاريع" : "PROJECTS"}`;
  const track = document.querySelector("[data-project-carousel]");
  if (!track) return;
  const cards = [...track.querySelectorAll("[data-project-card]")];
  track.setAttribute("aria-label", projectText[getLanguage()].dragHint);
  const controls = document.querySelector(".projects-carousel");
  if (controls) controls.dataset.slideCount = String(cards.length);
  const status = document.querySelector("[data-carousel-status]");
  if (status) status.textContent = `1 / ${cards.length}`;
}

function setupCarousel() {
  const track = document.querySelector("[data-project-carousel]");
  if (!track) return;
  const moveTo = direction => {
    const cards = [...track.querySelectorAll("[data-project-card]")];
    if (cards.length < 2) return;
    const currentPosition = track.getBoundingClientRect();
    const currentIndex = cards.reduce((closestIndex, card, index) => {
      const cardRect = card.getBoundingClientRect();
      const distance = Math.abs(cardRect.right - currentPosition.right);
      const bestRect = cards[closestIndex].getBoundingClientRect();
      const bestDistance = Math.abs(bestRect.right - currentPosition.right);
      return distance < bestDistance ? index : closestIndex;
    }, 0);
    const nextIndex = (currentIndex + direction + cards.length) % cards.length;
    cards[nextIndex].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    const status = document.querySelector("[data-carousel-status]");
    if (status) status.textContent = `${nextIndex + 1} / ${cards.length}`;
  };

  document.querySelector("[data-carousel-previous]")?.addEventListener("click", () => moveTo(-1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => moveTo(1));

  let pointerStart = null;
  track.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("button, a, input, textarea")) return;
    pointerStart = { x: event.clientX, scrollLeft: track.scrollLeft, id: event.pointerId };
    track.classList.add("is-dragging");
    track.setPointerCapture(event.pointerId);
  });
  track.addEventListener("pointermove", event => {
    if (!pointerStart) return;
    track.scrollLeft = pointerStart.scrollLeft - (event.clientX - pointerStart.x);
  });
  const stopDragging = () => {
    pointerStart = null;
    track.classList.remove("is-dragging");
  };
  track.addEventListener("pointerup", stopDragging);
  track.addEventListener("pointercancel", stopDragging);
  track.addEventListener("lostpointercapture", stopDragging);
  let scrollFrame = 0;
  track.addEventListener("scroll", () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      const cards = [...track.querySelectorAll("[data-project-card]")];
      if (!cards.length) return;
      const edge = track.getBoundingClientRect().right;
      const currentIndex = cards.reduce((bestIndex, card, index) => {
        const distance = Math.abs(card.getBoundingClientRect().right - edge);
        const bestDistance = Math.abs(cards[bestIndex].getBoundingClientRect().right - edge);
        return distance < bestDistance ? index : bestIndex;
      }, 0);
      const status = document.querySelector("[data-carousel-status]");
      if (status) status.textContent = `${currentIndex + 1} / ${cards.length}`;
    });
  }, { passive: true });
}

function showProjectNote(card,text){let note=card.querySelector('[data-live-note]');if(!note){note=document.createElement('p');note.dataset.liveNote='';note.setAttribute('role','status');card.querySelector('.project-card-content').append(note);}note.textContent=text;}
function syncEngagement(id,value){for(const card of document.querySelectorAll('[data-project-card]')){if(card.dataset.projectId!==id)continue;const button=card.querySelector('[data-project-action="like"]');button.setAttribute('aria-pressed',String(value.liked));card.querySelector('[data-like-label]').textContent=value.liked?projectText[getLanguage()].liked:projectText[getLanguage()].like;card.querySelector('[data-like-count]').textContent=value.likes;card.querySelector('[data-comment-count]').textContent=value.comments.length;const list=card.querySelector('[data-comment-list]');list.replaceChildren(...value.comments.map(c=>{const li=document.createElement('li');li.className='project-comment-item';li.textContent=c.text;return li;}));}}
function setupProjectInteractions() {
  document.addEventListener('click', async event=>{
    const card=event.target.closest('[data-project-card]'),action=event.target.closest('[data-project-action]');if(!card||!action)return;const id=card.dataset.projectId;
    if(action.dataset.projectAction==='comments'){const panel=card.querySelector('[data-comment-panel]');panel.hidden=!panel.hidden;action.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden){if(window.harbiAnalyticsAllowed?.())harbiApi('/api/analytics','POST',{kind:'project_view',project_id:id}).catch(()=>{});try{syncEngagement(id,await projectRepository.refresh(id));}catch(e){showProjectNote(card,harbiError(e));}}return;}
    action.disabled=true;try{const value=await projectRepository.refresh(id);await harbiApi('/api/customer/project_likes',value.liked?'DELETE':'POST',{project_id:id});syncEngagement(id,await projectRepository.refresh(id));}catch(e){showProjectNote(card,harbiError(e));}finally{action.disabled=false;}
  });
  document.addEventListener('submit',async event=>{const form=event.target.closest('[data-comment-form]');if(!form)return;event.preventDefault();const card=form.closest('[data-project-card]'),input=form.querySelector('textarea'),button=form.querySelector('button');button.disabled=true;try{await harbiApi('/api/customer/comments','POST',{project_id:card.dataset.projectId,body:input.value.trim()});input.value='';showProjectNote(card,getLanguage()==='en'?'Comment submitted for moderation.':'تم إرسال التعليق للمراجعة.');}catch(e){showProjectNote(card,harbiError(e));}finally{button.disabled=false;}});
  document.querySelector("[data-project-search]")?.addEventListener("input", applyProjectFilters);
  document.querySelectorAll("[data-project-filter]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-project-filter]").forEach(item => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      applyProjectFilters();
    });
  });
}

async function initProjects() {
  activeProjects = await projectRepository.getAll();
  renderProjectCollections();
  setupCarousel();
  setupProjectInteractions();
  for(const p of activeProjects)projectRepository.refresh(p.id).then(v=>syncEngagement(p.id,v)).catch(()=>{});
}

window.addEventListener("portfolio-language-changed", renderProjectCollections);
initProjects();
