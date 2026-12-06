import 'server-only';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
export class HttpError extends Error { constructor(public status:number, public code:string){super(code);} }
export function json(data:unknown,status=200){return NextResponse.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});}
export function failure(error:unknown){
 if(error instanceof HttpError)return json({error:error.code},error.status);
 if(error instanceof z.ZodError)return json({error:'INVALID_INPUT',fields:error.issues.map(i=>i.path.join('.'))},400);
 if(error instanceof Error && error.message==='SUPABASE_NOT_CONFIGURED')return json({error:'SERVICE_NOT_CONFIGURED'},503);
 return json({error:'INTERNAL_ERROR'},500);
}
export function trustedOrigin(req:Request){
 const expected=process.env.APP_ORIGIN || (process.env.NODE_ENV==='development'?'http://localhost:3000':undefined);
 let origin:string;try{if(!expected)throw new Error();origin=new URL(expected).origin;}catch{throw new HttpError(503,'SERVICE_NOT_CONFIGURED');}
 if(req.headers.get('origin')!==origin)throw new HttpError(403,'INVALID_ORIGIN');
}
export async function body(req:Request){
 trustedOrigin(req);
 if(!req.headers.get('content-type')?.split(';')[0].trim().toLowerCase().match(/^application\/json$/))throw new HttpError(415,'JSON_REQUIRED');
 const reader=req.body?.getReader(); if(!reader)throw new HttpError(400,'INVALID_JSON');
 let size=0; const chunks:Uint8Array[]=[];
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>65536){await reader.cancel();throw new HttpError(413,'BODY_TOO_LARGE');}chunks.push(value);}}finally{reader.releaseLock();}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown;}catch{throw new HttpError(400,'INVALID_JSON');}
}
export async function identity(admin=false){
 const db=await supabaseServer(true); const {data:{user},error}=await db.auth.getUser();
 if(error||!user)throw new HttpError(401,'AUTH_REQUIRED');
 if(admin){const {data,error}=await db.rpc('is_admin');if(error)throw new HttpError(503,'AUTHORIZATION_UNAVAILABLE');if(data!==true)throw new HttpError(403,'ADMIN_REQUIRED');}
 return {db,user};
}
export function dbError(error:{code?:string}|null){if(!error)return; const code=error.code;
 if(code==='23505')throw new HttpError(409,'CONFLICT');
 if(code==='23503')throw new HttpError(409,'RELATED_RECORD_CONFLICT');
 if(code==='23514'||code==='22P02'||code==='23502'||code==='22023')throw new HttpError(400,'INVALID_INPUT');
 if(code==='42501')throw new HttpError(403,'FORBIDDEN');
 throw new HttpError(503,'DATABASE_ERROR');
}
export function pagination(req:Request){const p=new URL(req.url).searchParams;return z.object({limit:z.coerce.number().int().min(1).max(100).default(30),offset:z.coerce.number().int().min(0).max(10000).default(0)}).parse({limit:p.get('limit')??undefined,offset:p.get('offset')??undefined});}
