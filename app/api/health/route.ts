import { supabaseServer } from '@/lib/supabase/server';
import { failure, HttpError, json } from '@/lib/server/http';
export async function GET(){try{const db=await supabaseServer(true);const {error}=await db.from('projects').select('id').limit(1);if(error)throw new HttpError(503,'DATABASE_UNAVAILABLE');return json({status:'ok',database:'reachable'});}catch(e){return failure(e);}}
