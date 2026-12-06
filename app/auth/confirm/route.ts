import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';

// PKCE callback. Only same-site fixed destinations are allowed.
export async function GET(req:Request){
 const url=new URL(req.url);const code=url.searchParams.get('code');
 const flow=url.searchParams.get('flow');const origin=process.env.APP_ORIGIN||url.origin;
 let destination='/html/account.html?auth=failed';
 try{if(code&&(flow==='confirm'||flow==='recovery')){
  const db=await supabaseServer(true);const {error}=await db.auth.exchangeCodeForSession(code);
  if(!error)destination=flow==='recovery'?'/auth/reset-password':'/html/account.html?auth=confirmed';
 }}catch{/* Do not expose identity provider errors. */}
 return NextResponse.redirect(new URL(destination,origin),{headers:{'Cache-Control':'private, no-store','Referrer-Policy':'no-referrer'}});
}
