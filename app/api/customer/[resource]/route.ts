import { z } from 'zod';
import { body, dbError, failure, HttpError, identity, json, pagination } from '@/lib/server/http';
import { idSchema } from '@/lib/server/resources';
const text=(max:number)=>z.string().trim().min(1).max(max);
const email=z.string().trim().email().max(254);
const schemas={
 comments:z.object({project_id:idSchema,body:text(2000),parent_id:z.string().uuid().nullable().optional()}).strict(),
 project_likes:z.object({project_id:idSchema}).strict(),
 reviews:z.object({display_name:text(100),body:text(2000),rating:z.number().int().min(1).max(5)}).strict(),
 service_requests:z.object({service_id:idSchema.nullable().optional(),name:text(100),email,phone:z.string().max(50).optional(),subject:z.string().max(200).optional(),details:text(10000),service_label:z.string().max(200).optional(),project_name:z.string().max(80).optional(),location:z.string().max(100).optional(),budget:z.enum(['','low','mid','high']).optional(),timeline:z.enum(['flexible','month','quarter','later']).optional(),features:z.array(z.enum(['responsive','accounts','payments','dashboard'])).max(4).optional()}).strict(),
 contact_messages:z.object({name:text(100),email,body:text(10000)}).strict()
};
type Context={params:Promise<{resource:string}>};
export async function GET(req:Request,ctx:Context){try{const {resource}=await ctx.params;const {db,user}=await identity();if(!Object.hasOwn(schemas,resource)&&resource!=='notifications')throw new HttpError(404,'NOT_FOUND');const {limit,offset}=pagination(req);let query=db.from(resource).select('*').eq('user_id',user.id);const project=new URL(req.url).searchParams.get('project');if(resource==='project_likes'&&project)query=query.eq('project_id',idSchema.parse(project));const {data,error}=await query.order('created_at',{ascending:false}).range(offset,offset+limit-1);dbError(error);return json({data,limit,offset});}catch(e){return failure(e);}}
export async function POST(req:Request,ctx:Context){try{const {resource}=await ctx.params;const {db}=await identity();if(!Object.hasOwn(schemas,resource))throw new HttpError(404,'NOT_FOUND');const parsed: Record<string, unknown> = schemas[resource as keyof typeof schemas].parse(await body(req));const {data,error}=await db.from(resource).insert(parsed).select().single();dbError(error);return json({data},201);}catch(e){return failure(e);}}
export async function DELETE(req:Request,ctx:Context){try{const {resource}=await ctx.params;const {db,user}=await identity();if(resource!=='project_likes')throw new HttpError(405,'METHOD_NOT_ALLOWED');const {project_id}=schemas.project_likes.parse(await body(req));const {error}=await db.from(resource).delete().eq('project_id',project_id).eq('user_id',user.id);dbError(error);return json({removed:true});}catch(e){return failure(e);}}
