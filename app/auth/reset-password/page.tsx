'use client';
import { useState, type FormEvent } from 'react';
export default function ResetPassword(){
 const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const form=new FormData(e.currentTarget);const password=String(form.get('password')||'');if(password!==form.get('confirm')){setMessage('كلمتا المرور غير متطابقتين.');return;}
 setBusy(true);try{const res=await fetch('/api/auth/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});if(!res.ok)throw new Error();window.location.assign('/html/account.html?auth=reset');}catch{setMessage('تعذر تغيير كلمة المرور. اطلب رابط استعادة جديدًا أو تحقق من اتصالك.');}finally{setBusy(false);}}
 return <main className="login-screen"><section className="login-card"><h1>تغيير كلمة المرور</h1><form onSubmit={submit} className="login-form"><label htmlFor="reset-password">كلمة المرور الجديدة</label><input id="reset-password" name="password" type="password" minLength={8} maxLength={128} autoComplete="new-password" required/><label htmlFor="reset-confirm">تأكيد كلمة المرور</label><input id="reset-confirm" name="confirm" type="password" minLength={8} maxLength={128} autoComplete="new-password" required/><button type="submit" className="admin-primary" disabled={busy}>{busy?'جارٍ الحفظ…':'حفظ كلمة المرور'}</button>{message&&<p role="alert">{message}</p>}</form><a href="/html/account.html">العودة للحساب</a></section></main>;
}
