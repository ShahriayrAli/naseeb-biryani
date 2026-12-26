export default function r(){return {rules:{userAgent:'*',allow:'/'},sitemap:'https://'+(process.env.VERCEL_PROJECT_PRODUCTION_URL||'localhost:3000')+'/sitemap.xml'}}
