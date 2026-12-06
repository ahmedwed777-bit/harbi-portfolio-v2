import type { MetadataRoute } from 'next';
import { publicOrigin } from '@/lib/site-origin';
export const dynamic='force-dynamic';
export default function robots():MetadataRoute.Robots {
 const origin=publicOrigin();
 if(!origin||process.env.ALLOW_INDEXING!=='true')return {rules:{userAgent:'*',disallow:'/'}};
 return {rules:{userAgent:'*',allow:'/',disallow:['/admin','/api/','/auth/','/admin-preview.html','/html/account.html']},sitemap:origin+'/sitemap.xml'};
}
