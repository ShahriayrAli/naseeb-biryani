import {PAGES} from './data';
export default function s(){const b='https://'+(process.env.VERCEL_PROJECT_PRODUCTION_URL||'localhost:3000');return Object.keys(PAGES).map(k=>({url:`${b}/${k}`}))}
