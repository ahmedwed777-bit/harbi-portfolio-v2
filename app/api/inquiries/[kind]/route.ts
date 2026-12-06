import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { body, dbError, failure, HttpError, json } from '@/lib/server/http';
import { idSchema } from '@/lib/server/resources';
const base=z.object({name:z.string().trim().min(1).max(100),email:z.string().trim().email().max(254),details:z.string().trim().min(1).max(10000)});
const service=base.extend({service_id:idSchema.nullable().optional(),service_label:z.string().max(200).optional(),project_name:z.string().max(80).optional(),location:z.string().max(100).optional(),budget:z.enum(['','low','mid','high']).optional(),timeline:z.enum(['flexible','month','quarter','later']).optional(),features:z.array(z.enum(['responsive','accounts','payments','dashboard'])).max(4).optional()}).strict();
export async function POST(req:Request,{params}:{params:Promise<{kind:string}>}){try{
 const {kind}=await params;if(kind!=='contact'&&kind!=='service')throw new HttpError(404,'NOT_FOUND');
 const input=await body(req);const data=kind==='service'?service.parse(input):base.strict().parse(input);const extra=kind==='service'?service.parse(input):undefined;
 const db=await supabaseServer(true);const {data:{user},error:authError}=await db.auth.getUser();
 if(authError&&authError.name!=='AuthSessionMissingError')throw new HttpError(401,'AUTH_REQUIRED');
 if(user){
  if(kind==='service'){
   const {data:created,error}=await db.from('service_requests').insert(data).select('id').single();
   dbError(error);return json({id:created?.id},201);
  }
  const {data:created,error}=await db.from('contact_messages').insert({name:data.name,email:data.email,body:data.details}).select('id').single();
  dbError(error);return json({id:created?.id},201);
 }
 const {data:id,error}=await db.rpc('submit_guest_inquiry',{p_kind:kind,p_name:data.name,p_email:data.email,p_details:data.details,p_service_id:extra?.service_id??null,p_service_label:extra?.service_label??'',p_project_name:extra?.project_name??'',p_location:extra?.location??'',p_budget:extra?.budget??'',p_timeline:extra?.timeline??'flexible',p_features:extra?.features??[]});
 if(error?.code==='P0001'&&error.message==='GUEST_RATE_LIMIT')throw new HttpError(429,'TOO_MANY_REQUESTS');dbError(error);return json({id},201);
}catch(e){return failure(e);}}
