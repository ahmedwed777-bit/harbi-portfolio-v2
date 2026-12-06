// Extract only the bundled, source-controlled content, not browser storage or mock activity.
const fs=require('node:fs');const vm=require('node:vm');
function literal(file,start,end){const source=fs.readFileSync(file,'utf8');const i=source.indexOf(start)+start.length;const j=source.indexOf(end,i);if(i<start.length||j<0)throw new Error(file);return vm.runInNewContext('('+source.slice(i,j).trim()+')',Object.create(null),{timeout:100});}
const projects=literal('public/javascript/projects.js','const projectCatalog = ',';\nlet activeProjects');
const services=literal('public/javascript/services.js','const defaults = ',';\n  const copy');
const cv=literal('public/javascript/cv.js','const cvTranslations = ',';\n\nfunction renderCVLanguage');
function value(v){if(Array.isArray(v))return 'ARRAY['+v.map(value).join(',')+']::text[]';if(typeof v==='boolean')return v?'true':'false';if(typeof v==='number')return String(v);return "'"+String(v??'').replaceAll("'","''")+"'";}
function insert(table,row){return `insert into public.${table} (${Object.keys(row).join(',')}) values (${Object.values(row).map(value).join(',')}) on conflict (id) do nothing;`;}
let out=['-- Original bundled content, not customer data or simulated activity.','begin;'];
projects.forEach((p,i)=>out.push(insert('projects',{id:p.id,title:p.title.ar,title_en:p.title.en,category:p.category,category_ar:p.categoryLabel.ar,category_en:p.categoryLabel.en,summary:p.summary.ar,summary_en:p.summary.en,status:p.status.ar,status_en:p.status.en,image:p.image.replace(/^\.\./,''),image_alt_ar:p.imageAlt.ar,image_alt_en:p.imageAlt.en,tags:p.tags,featured:p.featured,year:p.year,published:true,sort_order:i})));
services.forEach((p,i)=>out.push(insert('services',{id:p.id,name:p.name,name_en:p.nameEn,description:p.description,description_en:p.descriptionEn,image:p.image,contact_service:p.contactService,published:true,sort_order:i})));
out.push(insert('credentials',{id:'level-9-networking',type:'certificate',title:cv.ar.certificateName,title_en:cv.en.certificateName,description:cv.ar.certificateDescription,description_en:cv.en.certificateDescription,published:true}));
['HTML5','CSS3','JavaScript','PHP','Python','C++','MySQL'].forEach((name,i)=>out.push(insert('skills',{id:'skill-'+i,name,name_en:name,published:true,sort_order:i})));
// Preserve the exact bilingual CV text, without fabricating contact information or credentials.
for(const [i,key] of ['summary','profileText','educationName','educationDescription','achievementTitle','achievementText'].entries())out.push(insert('site_content',{id:'cv-'+key,content_ar:cv.ar[key],content_en:cv.en[key],published:true,sort_order:i}));
const tr=literal('public/javascript/language.js','const translations = ',';\n\n\n// 2. Get saved language');
for(const [i,key] of ['heroStatus','heroSubtitle','heroTitle','heroDescription','metaField','metaFieldLabel','metaFocus','metaFocusLabel','visualLabel','imageCaption','imageSubCaption','techHeading','techSubHeading','aboutTitle','aboutParagraph1','aboutParagraph2','servicesTitle','servicesDescription','serviceCtaTitle','serviceCtaDescription','projectsTitle','projectsPageDescription','projectContactTitle','projectContactDescription','contactPageTitle','contactPageDescription','reviewsTitle','assistantTitle','assistantDescription','footerText'].entries()){
 if(typeof tr.ar[key]==='string'&&typeof tr.en[key]==='string')out.push(insert('site_content',{id:'site-'+key,content_ar:tr.ar[key],content_en:tr.en[key],published:true,sort_order:i+10}));
}
out.push('commit;');fs.writeFileSync('supabase/migrations/202612060002_original_content.sql',out.join('\n')+'\n');
