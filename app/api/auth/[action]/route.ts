import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { body, failure, HttpError, identity, json } from '@/lib/server/http';
import { config } from '@/lib/supabase/config';

const email=z.string().trim().email().max(254);
const login=z.object({email,password:z.string().min(1).max(128),admin:z.boolean().optional()}).strict();
const register=z.object({email,password:z.string().min(8).max(128),name:z.string().trim().min(1).max(100)}).strict();
const recovery=z.object({email}).strict();
const reset=z.object({password:z.string().min(8).max(128)}).strict();
function callback(type:'confirm'|'recovery'){
 const origin=process.env.APP_ORIGIN || (process.env.NODE_ENV==='development'?'http://localhost:3000':undefined);
 if(!origin)throw new HttpError(503,'SERVICE_NOT_CONFIGURED');
 const url=new URL('/auth/confirm',origin);url.searchParams.set('flow',type);return url.toString();
}
export async function GET(_:Request,{params}:{params:Promise<{action:string}>}){
 try{const {action}=await params;if(action!=='session')throw new HttpError(404,'NOT_FOUND');
 const {db,user}=await identity();const {data,error}=await db.rpc('is_admin');if(error)throw new HttpError(503,'AUTHORIZATION_UNAVAILABLE');
 return json({user:{id:user.id,email:user.email,name:user.user_metadata?.name??'',admin:data===true}});
 }catch(error){return failure(error);}
}
export async function POST(req:Request,{params}:{params:Promise<{action:string}>}){
 try{
  const {action}=await params;const input=await body(req);config();const db=await supabaseServer(true);
  if(action==='login'){
   const {email,password,admin}=login.parse(input);const {data,error}=await db.auth.signInWithPassword({email,password});
   if(error||!data.user||!data.session){if(error?.status===429)throw new HttpError(429,'TOO_MANY_REQUESTS');if(error?.code==='email_not_confirmed')throw new HttpError(403,'EMAIL_NOT_CONFIRMED');if(error&&error.status&&error.status>=500)throw new HttpError(503,'AUTH_UNAVAILABLE');throw new HttpError(401,'INVALID_CREDENTIALS');}
   if(admin){const {data:isAdmin,error:roleError}=await db.rpc('is_admin');if(roleError||isAdmin!==true){await db.auth.signOut({scope:'local'});throw new HttpError(roleError?503:403,roleError?'AUTHORIZATION_UNAVAILABLE':'ADMIN_REQUIRED');}}
   await db.rpc('record_login');
   return json({authenticated:true});
  }
  if(action==='register'){
   const {email,password,name}=register.parse(input);const {data,error}=await db.auth.signUp({email,password,options:{data:{name}}});
   if(error){if(error.status===429)throw new HttpError(429,'TOO_MANY_REQUESTS');if(error.code==='user_already_exists'||error.code==='email_exists')throw new HttpError(409,'ACCOUNT_EXISTS');if(error.code==='weak_password')throw new HttpError(400,'WEAK_PASSWORD');if(error.code==='signup_disabled'||(error.status&&error.status>=500))throw new HttpError(503,'AUTH_UNAVAILABLE');throw new HttpError(400,'REGISTRATION_FAILED');}
   if(!data.session||!data.user)throw new HttpError(409,'SIGNUP_SESSION_MISSING');
   await db.rpc('record_login');
   return json({authenticated:true,confirmationRequired:false},201);
  }
  if(action==='forgot'){
   const {email}=recovery.parse(input);const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:callback('recovery')});
   if(error?.status===429)throw new HttpError(429,'TOO_MANY_REQUESTS');
   if(error)throw new HttpError(503,'RECOVERY_UNAVAILABLE');return json({accepted:true});
  }
  if(action==='reset'){
   const {password}=reset.parse(input);const {data:{user},error:identityError}=await db.auth.getUser();if(identityError||!user)throw new HttpError(401,'AUTH_REQUIRED');
   const {error}=await db.auth.updateUser({password});if(error)throw new HttpError(400,'PASSWORD_UPDATE_FAILED');return json({updated:true});
  }
  if(action==='logout'){
   z.object({}).strict().parse(input);const {error}=await db.auth.signOut({scope:'local'});if(error)throw new HttpError(503,'LOGOUT_FAILED');return json({signedOut:true});
  }
  throw new HttpError(404,'NOT_FOUND');
 }catch(error){return failure(error);}
}
