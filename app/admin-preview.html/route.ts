import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { identity, failure } from '@/lib/server/http';
export const dynamic='force-dynamic';
export async function GET(){try{
 await identity(true);
 const html=await readFile(join(process.cwd(),'legacy','admin-preview.html'),'utf8');
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Frame-Options':'SAMEORIGIN','X-Content-Type-Options':'nosniff'}});
}catch(e){return failure(e);}}
