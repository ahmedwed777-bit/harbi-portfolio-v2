import type { NextConfig } from 'next';
const securityHeaders=[
 {key:'X-Content-Type-Options',value:'nosniff'},
 {key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},
 {key:'X-Frame-Options',value:'SAMEORIGIN'},
 {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
 {key:'Content-Security-Policy',value:"object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self' https://puter.com https://*.puter.com"},
];
const nextConfig:NextConfig={poweredByHeader:false,outputFileTracingIncludes:{'/admin-preview.html':['./legacy/admin-preview.html']},async headers(){return [
 {source:'/:path*',headers:securityHeaders},
 {source:'/html/index.html',headers:[{key:'Cross-Origin-Opener-Policy',value:'same-origin-allow-popups'}]},
 {source:'/admin/:path*',headers:[{key:'Cache-Control',value:'private, no-store'},{key:'X-Robots-Tag',value:'noindex, nofollow'}]},
 {source:'/admin-preview.html',headers:[{key:'Cache-Control',value:'private, no-store'},{key:'X-Robots-Tag',value:'noindex, nofollow'}]},
 {source:'/api/:path*',headers:[{key:'Cache-Control',value:'private, no-store'},{key:'X-Robots-Tag',value:'noindex, nofollow'}]},
 {source:'/auth/:path*',headers:[{key:'Cache-Control',value:'private, no-store'},{key:'X-Robots-Tag',value:'noindex, nofollow'}]}
];}};
export default nextConfig;
