(() => {
  const form = document.querySelector("#accountForm");
  if (!form) return;
  const modes = ["login", "register", "forgot"];
  let mode = "login";
  const nameRow = document.querySelector("[data-auth-name-row]");
  const passwordRow = document.querySelector("[data-auth-password-row]");
  const confirmRow = document.querySelector("[data-auth-confirm-row]");
  const feedback = document.querySelector("[data-auth-feedback]");
  const submitLabel = document.querySelector("[data-auth-submit-label]");
  const loginTab = document.querySelector("#loginTab");
  const registerTab = document.querySelector("#registerTab");
  const accountCard = document.querySelector(".account-card");
  const accountHeading = document.querySelector("#accountHeading");
  const accountDescription = document.querySelector("[data-auth-description]");
  const forgotButton = document.querySelector("[data-auth-forgot]");
  const backButton = document.querySelector("[data-auth-back]");
  const copy = {
    ar: {
      login: "تسجيل الدخول", register: "إنشاء حساب العميل", forgot: "إرسال رابط الاستعادة",
      mismatch: "كلمتا المرور غير متطابقتين.",
      show: "إظهار كلمة المرور", hide: "إخفاء كلمة المرور",
      loginHeading: "مساحة عملك تبدأ هنا", registerHeading: "أنشئ مساحة عملك الآن", forgotHeading: "استعد الوصول إلى حسابك",
      loginDescription: "سجّل دخولك لمتابعة طلباتك وتحديثاتها من حسابك.",
      registerDescription: "أنشئ حسابك لتتمكن من متابعة الطلبات ومعلومات المشروع من مكان واحد.",
      forgotDescription: "أدخل بريدك الإلكتروني لبدء استعادة الوصول بشكل آمن."
    },
    en: {
      login: "Sign in", register: "Create client account", forgot: "Send reset link",
      mismatch: "The passwords do not match.",
      show: "Show password", hide: "Hide password",
      loginHeading: "Your workspace starts here", registerHeading: "Create your client space", forgotHeading: "Recover account access",
      loginDescription: "Sign in to follow your requests and their updates.",
      registerDescription: "Create an account to keep your requests and project details together.",
      forgotDescription: "Enter your email to start recovery."
    }
  };
  const strings = () => copy[document.documentElement.lang === "en" ? "en" : "ar"];
  const field = name => form.elements.namedItem(name);
  function showFeedback(message, state = "info") {
    feedback.textContent = message;
    feedback.dataset.state = state;
    feedback.hidden = false;
  }
  function setMode(next) {
    if (!modes.includes(next)) return;
    const previousEmail = field("email").value;
    mode = next;
    const isRegister = mode === "register";
    const isForgot = mode === "forgot";
    nameRow.hidden = !isRegister;
    passwordRow.hidden = isForgot;
    confirmRow.hidden = !isRegister;
    field("name").required = isRegister;
    field("password").required = !isForgot;
    field("confirmPassword").required = isRegister;
    field("email").autocomplete = "email";
    field("password").autocomplete = isRegister ? "new-password" : "current-password";
    loginTab.hidden = isForgot;
    registerTab.hidden = isForgot;
    if (isForgot) form.removeAttribute("aria-labelledby");
    else form.setAttribute("aria-labelledby", isRegister ? "registerTab" : "loginTab");
    loginTab.setAttribute("aria-selected", String(mode === "login"));
    registerTab.setAttribute("aria-selected", String(isRegister));
    loginTab.classList.toggle("is-active", mode === "login");
    registerTab.classList.toggle("is-active", isRegister);
    forgotButton.hidden = isRegister || isForgot;
    backButton.hidden = !isForgot;
    submitLabel.textContent = strings()[mode];
    accountCard.dataset.mode = mode;
    accountHeading.textContent = strings()[`${mode}Heading`];
    accountDescription.textContent = strings()[`${mode}Description`];
    feedback.hidden = true;
    form.reset();
    if (isForgot) field("email").value = previousEmail;
  }
  loginTab.addEventListener("click", () => setMode("login"));
  registerTab.addEventListener("click", () => setMode("register"));
  forgotButton.addEventListener("click", () => setMode("forgot"));
  backButton.addEventListener("click", () => setMode("login"));
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (mode === "register" && field("password").value !== field("confirmPassword").value) {
      showFeedback(strings().mismatch, "error");
      field("confirmPassword").focus();
      return;
    }
    const button=form.querySelector('[type="submit"]');button.disabled=true;
    const ar=document.documentElement.lang!=="en";
    try {
      const payload={email:field("email").value};
      if(mode!=="forgot")payload.password=field("password").value;
      if(mode==="register")payload.name=field("name").value;
      const response=await fetch(`/api/auth/${mode}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if(!response.ok){showFeedback(response.status===503?(ar?"خدمة الحسابات غير متاحة أو لم يتم إعدادها.":"Account service unavailable or not configured."):response.status===429?(ar?"محاولات كثيرة، حاول لاحقًا.":"Too many requests."):(ar?"تعذرت العملية. تحقق من البيانات وحاول مرة أخرى.":"Request failed. Check your details and try again."),"error");return;}
      const data=await response.json();
      if(mode==="forgot"){showFeedback(ar?"إذا كان البريد مؤهلًا للاستعادة فسيصلك رابط الاستعادة.":"If eligible, you will receive a password reset link.","success");}
      else if(data.authenticated){await loadSession();}
      else{showFeedback(ar?"تحقق من بريدك لإكمال التسجيل.":"Check your email to finish registration.","success");}
    } catch { showFeedback(ar?"تعذر الاتصال بالخادم.":"Could not connect to the server.","error"); }
    finally{button.disabled=false;field("password").value="";field("confirmPassword").value="";}

  });
  document.querySelectorAll("[data-password-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = button.parentElement.querySelector("input");
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      button.setAttribute("aria-pressed", String(reveal));
      button.setAttribute("aria-label", reveal ? strings().hide : strings().show);
    });
  });
  document.querySelectorAll("[data-password-toggle]").forEach(button => {
    button.setAttribute("aria-label", strings().show);
  });
  window.addEventListener("portfolio-language-changed", () => {
    submitLabel.textContent = strings()[mode];
    accountHeading.textContent = strings()[`${mode}Heading`];
    accountDescription.textContent = strings()[`${mode}Description`];
    document.querySelectorAll("[data-password-toggle]").forEach(button => {
      button.setAttribute("aria-label", button.getAttribute("aria-pressed") === "true" ? strings().hide : strings().show);
    });
  });
  const sessionPanel=document.createElement("div");sessionPanel.className="account-form";sessionPanel.hidden=true;form.after(sessionPanel);
  function showSession(user){
    const ar=document.documentElement.lang!=="en";
    form.hidden=true;loginTab.parentElement.hidden=true;sessionPanel.hidden=false;sessionPanel.replaceChildren();
    const heading=document.createElement("h2");heading.textContent=ar?"حسابك": "Your account";
    const email=document.createElement("p");email.textContent=user.email||"";
    const name=document.createElement("input");name.type="text";name.maxLength=100;name.value=user.name||"";name.setAttribute("aria-label",ar?"الاسم":"Display name");name.className="account-field";
    const save=document.createElement("button");save.type="button";save.className="btn btn-primary";save.textContent=ar?"حفظ الاسم":"Save name";
    const out=document.createElement("button");out.type="button";out.className="btn btn-primary";out.textContent=ar?"تسجيل الخروج":"Sign out";
    const note=document.createElement("p");note.setAttribute("role","status");
    save.onclick=async()=>{save.disabled=true;try{const r=await fetch("/api/profile",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({display_name:name.value})});if(!r.ok)throw new Error();note.textContent=ar?"تم حفظ الاسم.":"Name saved.";}catch{note.textContent=ar?"تعذر الحفظ.":"Save failed.";}finally{save.disabled=false;}};
    out.onclick=async()=>{out.disabled=true;try{const r=await fetch("/api/auth/logout",{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});if(!r.ok)throw new Error();sessionPanel.hidden=true;form.hidden=false;loginTab.parentElement.hidden=false;setMode("login");}catch{note.textContent=ar?"تعذر تسجيل الخروج.":"Sign out failed.";}finally{out.disabled=false;}};
    sessionPanel.append(heading,email,name,save,out,note);
    const activity=document.createElement('section');activity.className='account-activity';sessionPanel.append(activity);
    const resources={service_requests:ar?'طلباتي':'My requests',contact_messages:ar?'رسائلي':'My messages',comments:ar?'تعليقاتي':'My comments',project_likes:ar?'إعجاباتي':'My likes',reviews:ar?'تقييماتي':'My reviews',notifications:ar?'الإشعارات':'Notifications'};
    for(const [resource,label] of Object.entries(resources)){const details=document.createElement('details'),title=document.createElement('summary'),list=document.createElement('ul');title.textContent=label;details.append(title,list);activity.append(details);details.addEventListener('toggle',async()=>{if(!details.open)return;list.textContent=ar?'جارٍ التحميل…':'Loading…';try{const {data}=await harbiApi('/api/customer/'+resource+'?limit=100');list.replaceChildren(...data.map(row=>{const li=document.createElement('li');li.textContent=[row.subject||row.service_label||row.body||row.message||row.project_id||row.details||row.id,row.status,row.created_at?new Date(row.created_at).toLocaleDateString(ar?'ar':'en'):null].filter(Boolean).join(' · ');return li;}));if(!data.length)list.textContent=ar?'لا توجد سجلات.':'No records.';}catch(e){list.textContent=harbiError(e);}});}

    if(user.admin){const a=document.createElement("a");a.href="/admin/dashboard";a.textContent=ar?"لوحة التحكم":"Admin dashboard";sessionPanel.append(a);}
  }
  async function loadSession(){try{const r=await fetch("/api/auth/session",{cache:"no-store"});if(r.ok){const {user}=await r.json();const profile=await fetch("/api/profile",{cache:"no-store"});if(profile.ok){const {data}=await profile.json();user.name=data.display_name;}showSession(user);}else if(r.status!==401){showFeedback(document.documentElement.lang==="en"?"Account service unavailable.":"خدمة الحسابات غير متاحة.","error");}}catch{showFeedback(document.documentElement.lang==="en"?"Connection failed.":"تعذر الاتصال.","error");}}
  setMode("login");loadSession();
  const authResult=new URLSearchParams(location.search).get("auth");if(authResult==="failed")showFeedback(document.documentElement.lang==="en"?"Link expired or invalid.":"الرابط غير صالح أو منتهي.","error");
})();
