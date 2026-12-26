export default function Preloader(){
 return <div className="pre" aria-hidden="true">
  <svg viewBox="0 0 200 200">
   <circle className="pre-ring" cx="100" cy="100" r="94" pathLength="1"/>
   <circle className="pre-beads" cx="100" cy="100" r="85"/>
   <g className="pre-steam">
    <path d="M80 98c-12-14 12-20 0-38" pathLength="1"/>
    <path d="M100 94c-13-17 13-25 0-46" pathLength="1"/>
    <path d="M120 98c-12-14 12-20 0-38" pathLength="1"/>
   </g>
   <g className="pre-lid">
    <path d="M58 108q42-34 84 0z"/>
    <circle cx="100" cy="87" r="6"/>
   </g>
   <g className="pre-pot">
    <rect x="50" y="110" width="100" height="9" rx="4.5"/>
    <path d="M58 122h84c8 36-12 48-42 48s-50-12-42-48z"/>
    <path className="pre-band" d="M57 136q43 10 86 0"/>
   </g>
  </svg>
  <p className="pre-name">Naseeb</p>
  <p className="pre-urdu" lang="ur">نصیب بریانی</p>
 </div>}
