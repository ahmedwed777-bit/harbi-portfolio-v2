import type { MetadataRoute } from 'next';
import { publicOrigin } from '@/lib/site-origin';
export const dynamic='force-dynamic';
export default function sitemap():MetadataRoute.Sitemap {
 const origin=publicOrigin();if(!origin||process.env.ALLOW_INDEXING!=='true')return [];
 return ['index','projects','services','cv','contact','technologies'].map(page=>({url:origin+'/html/'+page+'.html'}));
}
