import 'server-only';
import { redirect } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
export async function requireAdminPage(){
 const db=await supabaseServer();
 const {data:{user},error}=await db.auth.getUser();
 if(error||!user)redirect('/admin/login');
 const {data,error:roleError}=await db.rpc('is_admin');
 if(roleError||data!==true)redirect('/admin/login');
}
