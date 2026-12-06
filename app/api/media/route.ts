import { randomUUID } from 'node:crypto';
import { dbError, failure, HttpError, identity, json, trustedOrigin } from '@/lib/server/http';
const MAX=10*1024*1024;
function extension(bytes:Uint8Array,type:string){
 if(type==='image/png'&&Buffer.from(bytes.subarray(0,8)).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'png';
 if(type==='image/jpeg'&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return 'jpg';
 if(type==='image/webp'&&Buffer.from(bytes.subarray(0,4)).toString()==='RIFF'&&Buffer.from(bytes.subarray(8,12)).toString()==='WEBP')return 'webp';
 if(type==='application/pdf'&&Buffer.from(bytes.subarray(0,5)).toString()==='%PDF-')return 'pdf';
 throw new HttpError(415,'UNSUPPORTED_FILE');
}
export async function POST(req:Request){try{trustedOrigin(req);const {db}=await identity(true);const type=req.headers.get('content-type')||'';
 const reader=req.body?.getReader();if(!reader)throw new HttpError(400,'FILE_REQUIRED');let total=0;const chunks:Uint8Array[]=[];try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>MAX){await reader.cancel();throw new HttpError(413,'FILE_TOO_LARGE');}chunks.push(value);}}finally{reader.releaseLock();}
 if(total===0)throw new HttpError(400,'FILE_REQUIRED');const bytes=Buffer.concat(chunks);const ext=extension(bytes,type);const path=`${randomUUID()}.${ext}`;
 const {error:uploadError}=await db.storage.from('harbi-media').upload(path,bytes,{contentType:type,upsert:false});if(uploadError)throw new HttpError(503,'UPLOAD_FAILED');
 const {data,error}=await db.from('media_files').insert({path,mime_type:type,bytes:total}).select().single();if(error){await db.storage.from('harbi-media').remove([path]);dbError(error);}return json({data},201);
 }catch(e){return failure(e);}}
export async function GET(req:Request){try{const {db}=await identity(true);const id=new URL(req.url).searchParams.get('id');if(!id||!/^[0-9a-f-]{36}$/i.test(id))throw new HttpError(400,'INVALID_ID');const {data,error}=await db.from('media_files').select('path').eq('id',id).maybeSingle();dbError(error);if(!data)throw new HttpError(404,'NOT_FOUND');const signed=await db.storage.from('harbi-media').createSignedUrl(data.path,60,{download:true});if(signed.error||!signed.data?.signedUrl)throw new HttpError(503,'DOWNLOAD_FAILED');return json({url:signed.data.signedUrl,expiresIn:60});}catch(e){return failure(e);}}
