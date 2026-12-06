"use client";

import { FormEvent, useEffect, useState } from "react";

type Service = {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  image: string;
  contactService: string;
};

const KEY = "harbi-admin-services-v1";
const seedServices: Service[] = [
  { id: "web-development", name: "تطوير مواقع الويب", nameEn: "Web Development", description: "تصميم وتطوير مواقع سريعة ومتجاوبة، من المواقع التعريفية إلى المتاجر والمنصات الرقمية.", descriptionEn: "Design and development of fast, responsive websites, from portfolios to stores and digital platforms.", image: "/assets/images/service-web-development.svg", contactService: "website" },
  { id: "mobile-apps", name: "تطبيقات الموبايل", nameEn: "Mobile App Development", description: "بناء تجارب موبايل عملية وسهلة الاستخدام لأنظمة Android وiOS، من الفكرة إلى واجهات قابلة للتوسع.", descriptionEn: "Practical, easy-to-use Android and iOS experiences, from the first product idea to scalable interfaces.", image: "/assets/images/service-mobile-apps.svg", contactService: "mobile" },
  { id: "online-lessons", name: "دروس تعليمية أونلاين", nameEn: "Online Learning", description: "دروس مباشرة وعملية في البرمجة وتطوير الويب، مصممة لتناسب مستواك وتساعدك على بناء مشاريع حقيقية.", descriptionEn: "Live, hands-on programming and web development lessons tailored to your level and focused on real projects.", image: "/assets/images/service-online-learning.svg", contactService: "course" }
];

function readServices(): Service[] {
  try {
    const value = localStorage.getItem(KEY);
    return value ? JSON.parse(value) as Service[] : seedServices;
  } catch { return seedServices; }
}

export default function ServiceManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setServices(readServices());
    setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key === KEY) setServices(readServices());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function save(next: Service[]) {
    setServices(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  }

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service: Service = {
      id: editing?.id || crypto.randomUUID(),
      name: String(data.get("name") || "").trim(),
      nameEn: String(data.get("nameEn") || "").trim(),
      description: String(data.get("description") || "").trim(),
      descriptionEn: String(data.get("descriptionEn") || "").trim(),
      image: String(data.get("image") || "").trim() || "/assets/images/service-web-development.svg",
      contactService: String(data.get("contactService") || "other")
    };
    save(editing ? services.map(item => item.id === editing.id ? service : item) : [...services, service]);
    setOpen(false);
    setEditing(null);
    notify(editing ? "تم تحديث الخدمة، وستظهر في الموقع بعد تحديث الصفحة." : "أضيفت الخدمة إلى الموقع.");
  }

  function remove(id: string) {
    if (!window.confirm("حذف هذه الخدمة من الموقع؟")) return;
    save(services.filter(service => service.id !== id));
    notify("حُذفت الخدمة من الموقع.");
  }

  if (!ready) return <div className="services-admin-loading">جارٍ تحميل الخدمات…</div>;

  return <>
    <div className="page-heading services-admin-heading">
      <div><span className="eyebrow">CONTENT / SERVICES</span><h1>إدارة الخدمات</h1><p>أضف خدماتك وعدّل وصفها وصورتها باللغتين، وستظهر في سلايدر الموقع وصفحة الخدمات.</p></div>
      <button className="admin-primary" onClick={() => { setEditing(null); setOpen(true); }}>＋ إضافة خدمة</button>
    </div>
    <div className="services-admin-note"><span>ⓘ</span><p>تُحفظ هذه المعاينة في المتصفح نفسه. استخدم مسار صورة من مجلد <code>public/assets/images</code> لإضافتها إلى بطاقات الموقع.</p></div>
    {services.length === 0
      ? <div className="panel empty-state services-admin-empty"><div>◈</div><h2>لا توجد خدمات مضافة</h2><p>أضف خدمتك الأولى لتظهر في قسم خدماتنا.</p><button className="admin-primary" onClick={() => { setEditing(null); setOpen(true); }}>إضافة أول خدمة</button></div>
      : <div className="services-admin-grid">{services.map(service => <article className="panel services-admin-card" key={service.id}>
        <div className="services-admin-image"><img src={service.image || "/assets/images/service-web-development.svg"} alt="" /></div>
        <div className="services-admin-copy"><span className="category-label">خدمة · {service.contactService || "أخرى"}</span><h2>{service.name}</h2><h3 dir="ltr">{service.nameEn}</h3><p>{service.description}</p><small dir="ltr">{service.descriptionEn}</small></div>
        <div className="services-admin-actions"><button className="admin-secondary" onClick={() => { setEditing(service); setOpen(true); }}>تعديل</button><button className="icon-button danger" onClick={() => remove(service.id)} aria-label="حذف الخدمة">⌫</button></div>
      </article>)}</div>}
    {toast && <div className="admin-toast" role="status">✓ {toast}</div>}
    {open && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) { setOpen(false); setEditing(null); } }}>
      <section className="project-modal services-admin-modal">
        <header><div><span className="eyebrow">SERVICE CONTENT</span><h2>{editing ? "تعديل الخدمة" : "إضافة خدمة"}</h2></div><button className="icon-button" onClick={() => { setOpen(false); setEditing(null); }} aria-label="إغلاق">×</button></header>
        <form className="admin-form" key={editing?.id || "new-service"} onSubmit={submit}>
          <div className="services-form-heading"><label>اسم الخدمة بالعربية<input name="name" required defaultValue={editing?.name} maxLength={90} placeholder="مثال: تطوير مواقع الويب" /></label><label>Service name in English<input name="nameEn" required defaultValue={editing?.nameEn} maxLength={90} dir="ltr" placeholder="Example: Website Development" /></label></div>
          <label>نبذة الخدمة بالعربية<textarea name="description" required defaultValue={editing?.description} maxLength={260} rows={3} placeholder="اكتب وصفًا موجزًا وواضحًا للخدمة" /></label>
          <label>Service description in English<textarea name="descriptionEn" required defaultValue={editing?.descriptionEn} maxLength={260} rows={3} dir="ltr" placeholder="A short, clear service description" /></label>
          <label>مسار صورة الخدمة<input name="image" defaultValue={editing?.image} placeholder="/assets/images/service-web-development.svg" dir="ltr" /><small>استخدم صورة داخل مجلد public أو رابط صورة مباشر.</small></label>
          <label>الخدمة المرتبطة بنموذج التواصل<select name="contactService" defaultValue={editing?.contactService || "other"}><option value="website">تطوير مواقع الويب</option><option value="mobile">تطبيقات الموبايل</option><option value="course">دروس أونلاين</option><option value="other">خدمة أخرى</option></select></label>
          <footer><button type="button" className="admin-secondary" onClick={() => { setOpen(false); setEditing(null); }}>إلغاء</button><button className="admin-primary">{editing ? "حفظ التعديلات" : "إضافة الخدمة"} ↗</button></footer>
        </form>
      </section>
    </div>}
  </>;
}
