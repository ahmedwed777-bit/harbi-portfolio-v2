import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { config as supabaseConfig } from '@/lib/supabase/config';

export async function proxy(request: NextRequest) {
 const path=request.nextUrl.pathname;
 const protectedPage=(path.startsWith('/admin/')||path==='/admin'||path==='/admin-preview.html') && path!=='/admin/login';
 let response=NextResponse.next({request});
 const finish=(res:NextResponse)=>{response.cookies.getAll().forEach(c=>res.cookies.set(c));res.headers.set('Cache-Control','private, no-store');return res;};
 try{
  const {url,key}=supabaseConfig();
  const db=createServerClient(url,key,{cookies:{getAll:()=>request.cookies.getAll(),setAll(values){values.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});values.forEach(({name,value,options})=>response.cookies.set(name,value,{...options,httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/'}));}}});
  const {data:{user},error}=await db.auth.getUser();
  if(protectedPage){
   if(error||!user)return finish(NextResponse.redirect(new URL('/admin/login',request.url)));
   const {data,error:roleError}=await db.rpc('is_admin');
   if(roleError)return finish(new NextResponse('Authorization unavailable',{status:503}));
   if(data!==true)return finish(new NextResponse('Forbidden',{status:403}));
  }
  response.headers.set('Cache-Control','private, no-store');return response;
 }catch{
  if(protectedPage)return finish(new NextResponse('Authentication service unavailable',{status:503}));
  return response;
 }
}
export const config = {matcher:['/admin/:path*','/admin-preview.html']};
