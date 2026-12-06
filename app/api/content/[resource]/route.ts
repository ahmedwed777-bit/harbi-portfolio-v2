import { supabaseServer } from '@/lib/supabase/server';
import { dbError, failure, HttpError, json, pagination } from '@/lib/server/http';
import { idSchema, published } from '@/lib/server/resources';
export async function GET(req:Request,{params}:{params:Promise<{resource:string}>}){
 try{const {resource}=await params;const {limit,offset}=pagination(req);const db=await supabaseServer(true);const project=new URL(req.url).searchParams.get('project');
 if(resource==='reviews'){const {data,error}=await db.rpc('published_reviews',{p_limit:limit,p_offset:offset});dbError(error);const stats=await db.rpc('review_summary');dbError(stats.error);return json({data,limit,offset,total:stats.data?.total,average:stats.data?.average});}
 if(resource==='comments'){const {data,error}=await db.rpc('published_comments',{p_project:idSchema.parse(project),p_limit:limit,p_offset:offset});dbError(error);return json({data,limit,offset});}
 if(resource==='like-count'){const {data,error}=await db.rpc('project_like_count',{p_project:idSchema.parse(project)});dbError(error);return json({count:data});}
 if(!published.has(resource))throw new HttpError(404,'NOT_FOUND');const {data,error,count}=await db.from(resource).select('*',{count:'exact'}).eq('published',true).order('sort_order').order('id').range(offset,offset+limit-1);dbError(error);return json({data,count,limit,offset});
 }catch(e){return failure(e);}
}
