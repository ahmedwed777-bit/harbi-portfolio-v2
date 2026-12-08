"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if(busy)return; setMessage(""); setBusy(true);
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/login", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:String(data.get("email")||""),password:String(data.get("password")||""),admin:true})});
      if (!response.ok) {
        const result=await response.json();
        setMessage(result.error==='EMAIL_NOT_CONFIRMED'?"هذا الحساب غير مؤكد. راجع إعدادات Supabase.":result.error==='INVALID_ORIGIN'?"عنوان الموقع لا يطابق APP_ORIGIN.":response.status===403?"هذا الحساب غير مخول بإدارة الموقع.":response.status===503?"خدمة المصادقة غير متاحة أو لم يتم إعدادها.":response.status===429?"محاولات كثيرة. حاول لاحقًا.":"تعذر تسجيل الدخول. تحقق من البريد وكلمة المرور.");
        return;
      }
      router.replace("/admin/dashboard"); router.refresh();
    } catch { setMessage("تعذر الاتصال بالخادم."); } finally { setBusy(false); }
  }

  return <main className="login-screen">
    <a className="login-back" href="/html/index.html">↗ العودة إلى الموقع</a>
    <section className="login-card">
      <div className="login-brand"><span className="brand-mark-small">&lt;/&gt;</span><span>HARBI<span className="brand-period">.</span></span></div>
      <span className="admin-kicker">ADMINISTRATOR ACCESS</span>
      <h1>مرحبًا بعودتك</h1>
      <p className="login-intro">سجّل الدخول للوصول إلى لوحة إدارة الموقع.</p>
      <form onSubmit={submit} className="login-form">
        <label htmlFor="admin-email">البريد الإلكتروني</label>
        <input id="admin-email" name="email" type="email" placeholder="admin@example.com" autoComplete="username" required />
        <label htmlFor="admin-password">كلمة المرور</label>
        <input id="admin-password" name="password" type="password" placeholder="••••••••••" autoComplete="current-password" minLength={6} required />
        {message && <p className="form-error" role="alert">{message}</p>}
        <button className="admin-primary login-submit" type="submit" disabled={busy}>{busy ? "جارٍ التحقق…" : "الدخول إلى لوحة الإدارة"}<span>↗</span></button>
      </form>
      <div className="login-security"><span>⌁</span> يتم التحقق من هوية المدير وصلاحياته في الخادم.</div>
      <a href="/html/account.html">استعادة كلمة المرور</a>
    </section>
    <span className="login-ornament ornament-one"/><span className="login-ornament ornament-two"/>
  </main>;
}
