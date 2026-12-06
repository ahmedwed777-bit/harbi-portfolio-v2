/* Read editable public copy and skills from V1 API. Original bundled text remains a labeled fallback. */
(() => {
  let copyRows = null, skills = null;
  const list = document.querySelector('.tech-list');
  const iconClasses = {HTML5:'devicon-html5-plain colored',CSS3:'devicon-css3-plain colored',JavaScript:'devicon-javascript-plain colored',PHP:'devicon-php-plain colored',Python:'devicon-python-plain colored','C++':'devicon-cplusplus-plain colored',MySQL:'devicon-mysql-plain colored'};
  const english = () => document.documentElement.lang === 'en';
  function render(){
    if(copyRows)for(const row of copyRows){
      const prefix=row.id.startsWith('site-')?'site-':row.id.startsWith('cv-')?'cv-':null;
      if(!prefix)continue;
      const key=row.id.slice(prefix.length);const attr=prefix==='site-'?'data-i18n':'data-cv';
      document.querySelectorAll(`[${attr}]`).forEach(el=>{if(el.getAttribute(attr)===key)el.textContent=english()?row.content_en:row.content_ar;});
    }
    if(list&&skills){list.replaceChildren(...skills.map(skill=>{const box=document.createElement('div');box.className='tech-item';const icon=iconClasses[skill.name];if(icon){const i=document.createElement('i');i.className=icon;box.append(i);}const label=document.createElement('span');label.textContent=english()?(skill.name_en||skill.name):skill.name;box.append(label);return box;}));}
  }
  async function load(resource){const r=await fetch(`/api/content/${resource}?limit=100`,{cache:'no-store'});if(!r.ok)throw new Error('Content unavailable');const payload=await r.json();return payload.data;}
  function unavailable(){if(document.querySelector('[data-harbi-content-status]'))return;const status=document.createElement('p');status.dataset.harbiContentStatus='true';status.setAttribute('role','status');status.className='harbi-content-status';status.textContent=english()?'Live content unavailable. Showing original bundled content.':'المحتوى المباشر غير متاح؛ يُعرض المحتوى الأصلي المرفق.';const main=document.querySelector('main')||document.querySelector('section');if(main)main.prepend(status);}
  load('site_content').then(rows=>{copyRows=rows;render();}).catch(unavailable);
  if(list)load('skills').then(rows=>{skills=rows;render();}).catch(unavailable);
  window.addEventListener('portfolio-language-changed',()=>{render();const status=document.querySelector('[data-harbi-content-status]');if(status)status.textContent=english()?'Live content unavailable. Showing original bundled content.':'المحتوى المباشر غير متاح؛ يُعرض المحتوى الأصلي المرفق.';});
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
