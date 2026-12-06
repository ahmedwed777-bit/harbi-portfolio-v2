# HARBI V1 — واجهات API

جميع المسارات نسبية إلى `http://localhost:3000`. الطلبات التي تغير البيانات تحتاج Origin مطابق لـ APP_ORIGIN، `Content-Type: application/json` (إلا رفع الملفات)، والجلسة في cookies عندما تكون لازمة. الاختبارات السحابية مطلوبة قبل اعتبار هذا العقد نهائيًا. الاستجابات تحفظ `Cache-Control: private, no-store`.

| المسار | الطريقة | الصلاحية | المدخلات |
|---|---|---|---|
| `/api/health` | GET | عام | لا شيء |
| `/api/auth/register` | POST | عام | email, password, name |
| `/api/auth/login` | POST | عام | email, password, admin اختياري |
| `/api/auth/forgot` | POST | عام | email |
| `/auth/confirm` | GET | رمز PKCE | code, flow=confirm أو recovery |
| `/api/auth/reset` | POST | جلسة صحيحة | password |
| `/api/auth/session` | GET | جلسة صحيحة | لا شيء |
| `/api/auth/logout` | POST | جلسة | {} |
| `/api/profile` | GET | الحساب | لا شيء |
| `/api/profile` | PATCH | الحساب | display_name |
| `/api/content/[resource]` | GET | عام | limit, offset؛ project للتعليقات وعدد الإعجابات |
| `/api/admin/[resource]` | GET | مدير | limit, offset |
| `/api/admin/[resource]` | POST | مدير | بيانات عنصر حسب النوع |
| `/api/admin/[resource]?id=...` | PATCH | مدير | حقول التحديث حسب النوع |
| `/api/admin/[resource]?id=...` | DELETE | مدير | {}؛ إخفاء المحتوى لا الحذف الفعلي |
| `/api/customer/[resource]` | GET | حساب | limit, offset، بياناته فقط |
| `/api/customer/[resource]` | POST | حساب | حقول النوع |
| `/api/customer/project_likes` | DELETE | حساب | project_id |
| `/api/inquiries/service` | POST | زائر أو حساب | name,email,details, service_id,service_label,project_name,location,budget,timeline,features الاختيارية |
| `/api/inquiries/contact` | POST | زائر أو حساب | name,email,details |
| `/api/media` | POST | مدير | جسم الملف الثنائي الخام ونوع MIME |
| `/api/media?id=...` | GET | مدير | UUID الملف |

## الموارد

- المحتوى العام: `projects`, `services`, `credentials`, `skills`, `site_content`, `reviews`, `comments`, `like-count`. التعليقات تحتاج `?project=harbi-portfolio`. مراجعات وتعليقات منشورة فقط؛ يتم إخفاء UUID المستخدم من نتيجة RPC العامة. الإعجابات العامة عدد مجمع فقط.
- الإدارة: قراءة الموارد الموجودة في `lib/server/resources.ts`، وإنشاء/تعديل/إخفاء `projects`, `services`, `credentials`, `skills`, `site_content`؛ تعديل `status` للطلبات والرسائل والتعليقات والتقييمات. ليست كل جداول القراءة قابلة للكتابة عبر API. إدارة الدور تتم عبر SQL editor في V1، وليست endpoint عامة.
- حسابات العملاء: `comments`, `project_likes`, `reviews`, `service_requests`, `contact_messages`, `notifications` (قراءة فقط للإشعارات). حقول التحقق في `app/api/customer/[resource]/route.ts`. يتولى PostgreSQL ضبط user_id من `auth.uid()`؛ لا يُقبل إرسال user_id أو status من العميل. مراجعة التفاعلات وإظهارها في الواجهة V2.

## اختبار بالمتصفح (بعد تسجيل دخول المدير الحقيقي)

افتح DevTools Console على `http://localhost:3000` في بيئة التطوير فقط. لا تضع كلمات مرور أو مفاتيح في الـConsole. مثال مشروع غير منشور ثم نشره:

```js
const response = await fetch('/api/admin/projects', {
  method: 'POST', headers: {'Content-Type':'application/json'},
  body: JSON.stringify({id:'phase1-check',title:'مشروع اختبار',title_en:'Phase 1 test',published:false})
});
console.log(response.status, await response.json());
```

المتوقع 201 بعد نجاح قاعدة البيانات. اختبر القراءة العامة قبل النشر وبعده:

```js
await fetch('/api/content/projects').then(r=>r.json());
await fetch('/api/admin/projects?id=phase1-check', {
  method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({published:true})
}).then(r=>r.json());
await fetch('/api/content/projects').then(r=>r.json());
```

لإخفاء المشروع:

```js
await fetch('/api/admin/projects?id=phase1-check',{
  method:'DELETE',headers:{'Content-Type':'application/json'},body:'{}'
}).then(r=>r.json());
```

بيانات الاختبار هذه لا تُنشأ تلقائيًا ولا تدخل في seed. نفّذ على قاعدة تطوير فقط.

## الاستجابات المتوقعة

| الحالة | المعنى |
|---|---|
| 200 / 201 | نجاح القراءة/العملية |
| 400 | مدخل غير صالح |
| 401 | جلسة/بيانات اعتماد غير صالحة |
| 403 | الدور أو الأصل أو صلاحيات غير مسموحة |
| 404 | المورد غير موجود |
| 405 | العملية غير مدعومة |
| 409 | قيد التفرد أو علاقة تمنع العملية |
| 413 | تجاوز حد الحجم |
| 415 | نوع محتوى غير مدعوم |
| 429 | حد محاولات المصادقة أو طلبات الضيوف |
| 503 | عدم تهيئة الخدمة أو تعطل قاعدة البيانات/التفويض |

## ERD مبدئي فعلي وفق ملفات migrations

```mermaid
erDiagram
 AUTH_USERS ||--|| PROFILES : identity
 AUTH_USERS ||--|| USER_ROLES : role
 AUTH_USERS ||--o{ COMMENTS : writes
 AUTH_USERS ||--o{ PROJECT_LIKES : likes
 AUTH_USERS ||--o{ REVIEWS : writes
 AUTH_USERS ||--o{ SERVICE_REQUESTS : requests
 AUTH_USERS ||--o{ CONTACT_MESSAGES : contacts
 AUTH_USERS ||--o{ NOTIFICATIONS : receives
 AUTH_USERS ||--o{ MEDIA_FILES : uploads
 AUTH_USERS ||--o{ AUDIT_LOGS : acts
 AUTH_USERS ||--o{ LOGIN_EVENTS : signs_in
 PROJECTS ||--o{ PROJECT_IMAGES : displays
 MEDIA_FILES ||--o{ PROJECT_IMAGES : references
 PROJECTS ||--o{ COMMENTS : receives
 COMMENTS o|--o{ COMMENTS : parent
 PROJECTS ||--o{ PROJECT_LIKES : receives
 SERVICES o|--o{ SERVICE_REQUESTS : requested
 SERVICE_REQUESTS ||--o{ REQUEST_STATUS_HISTORY : history
 VISITOR_SESSIONS o|--o{ ANALYTICS_EVENTS : records
 PROJECTS o|--o{ ANALYTICS_EVENTS : viewed
```

الجداول المستقلة: credentials (الشهادات والخبرات)، skills، site_content، site_settings، analytics_daily. بعض العلاقات تسمح بـNULL لحسابات محذوفة أو للضيوف. الإحصائيات والتسجيل الحقيقي للأحداث لا يزالان من مسؤولية V2.
