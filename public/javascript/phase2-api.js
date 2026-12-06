window.harbiApi = async function(path, method='GET', data) {
 const response = await fetch(path,{method,cache:'no-store',...(data===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})});
 const result=await response.json(); if(!response.ok)throw Object.assign(new Error(result.error||'REQUEST_FAILED'),{status:response.status}); return result;
};
window.harbiError = function(error){const en=document.documentElement.lang==='en';return error.status===401?(en?'Sign in to continue.':'سجّل الدخول للمتابعة.'):error.status===503?(en?'Service unavailable. Try again later.':'الخدمة غير متاحة حاليًا. حاول لاحقًا.'): (en?'Request failed. Please try again.':'تعذر تنفيذ الطلب. حاول مرة أخرى.');};
