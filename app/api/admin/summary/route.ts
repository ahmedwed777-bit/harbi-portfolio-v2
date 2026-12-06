import { z } from 'zod';
import { dbError,failure,identity,json } from '@/lib/server/http';
export async function GET(req:Request){try{const {db}=await identity(true);const days=z.coerce.number().int().min(1).max(366).parse(new URL(req.url).searchParams.get('days')||30);const {data,error}=await db.rpc('admin_summary',{p_days:days});dbError(error);return json({data});}catch(e){return failure(e);}}
