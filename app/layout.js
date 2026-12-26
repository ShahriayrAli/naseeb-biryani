import './globals.css';
import Preloader from './Preloader';
import ChickenLeg from './ChickenLeg';
export const metadata={title:{default:'Naseeb Biryani & Pulao Center',template:'%s | Naseeb Biryani'},description:'Pakistani chicken biryani, beef pulao and biryani catering. Order on WhatsApp.',keywords:['Naseeb Biryani','Naseeb Pulao Center','Pakistani Biryani','Chicken Biryani','Pakistani Pulao','Biryani Catering'],openGraph:{title:'Naseeb Biryani & Pulao Center',type:'website'}};
const ld={'@context':'https://schema.org','@type':'Restaurant',name:'Naseeb Biryani & Pulao Center',telephone:'+923435628185',servesCuisine:'Pakistani'};
export default function L({children}){return <html lang="en"><body><Preloader/><ChickenLeg/>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/></body></html>}
