import { z } from 'zod';
import { body, dbError, failure, identity, json } from '@/lib/server/http';
export async function GET(){try{const {db,user}=await identity();const {data,error}=await db.from('profiles').select('id,display_name,created_at').eq('id',user.id).single();dbError(error);return json({data});}catch(e){return failure(e);}}
export async function PATCH(req:Request){try{const input=z.object({display_name:z.string().trim().min(1).max(100)}).strict().parse(await body(req));const {db,user}=await identity();const {data,error}=await db.from('profiles').update(input).eq('id',user.id).select('id,display_name,created_at').single();dbError(error);return json({data});}catch(e){return failure(e);}}
