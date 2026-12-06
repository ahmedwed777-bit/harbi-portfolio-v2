import { z } from 'zod';
import { cookies } from 'next/headers';
import { randomUUID, createHash } from 'node:crypto';
import { body,dbError,failure,json } from '@/lib/server/http';
import { supabaseServer } from '@/lib/supabase/server';
const schema=z.discriminatedUnion('kind',[z.object({kind:z.literal('page_view'),page:z.enum(['index','projects','services','cv','contact','account'])}).strict(),z.object({kind:z.literal('project_view'),project_id:z.string().regex(/^[a-zA-Z0-9_-]{1,100}$/)}).strict()]);
export async function POST(req:Request){try{const input=schema.parse(await body(req));const jar=await cookies();const visitor=jar.get('harbi_visitor')?.value||randomUUID();const hash=createHash('sha256').update(visitor).digest('hex');const db=await supabaseServer(true);const {error}=await db.rpc('record_visit',{p_visitor:hash,p_kind:input.kind,p_page:input.kind==='page_view'?input.page:null,p_project:input.kind==='project_view'?input.project_id:null});dbError(error);const res=json({recorded:true});res.cookies.set('harbi_visitor',visitor,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',maxAge:60*60*24*30});return res;}catch(e){return failure(e);}}
