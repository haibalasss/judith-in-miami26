/* Hero illustrations for each day in Tennessee, pure SVG, no images. */
function rng(seed){ let x=seed; return ()=>((x=(x*16807)%2147483647)/2147483647); }
const fx = n => Math.round(n*10)/10;
function bulbs(y,x0,x1,step,sag,colors,r){ let s=""; const n=Math.round((x1-x0)/step);
  for(let i=0;i<=n;i++){ const x=x0+i*step, t=i/n, yy=y+Math.sin(t*Math.PI)*sag; s+=`<circle cx="${fx(x)}" cy="${fx(yy)}" r="${r||1.8}" fill="${colors[i%colors.length]}"/>`; }
  return `<path d="M${x0} ${y} Q${fx((x0+x1)/2)} ${fx(y+sag*2)} ${x1} ${y}" stroke="#1B2333" stroke-width=".6" fill="none"/>`+s; }
function stars(seed,n,h){ const r=rng(seed); let s=""; for(let i=0;i<n;i++) s+=`<circle cx="${fx(r()*400)}" cy="${fx(r()*h)}" r="${fx(.4+r()*.8)}" fill="#fff" opacity="${fx(.3+r()*.6)}"/>`; return s; }
const XMAS=["#FF5A5F","#FFD166","#06D6A0","#7FC8F8","#FFFFFF"];

const pine=(x,y,h,c,snow)=>`<path d="M${x-h*.3} ${y} L${x} ${y-h} L${x+h*.3} ${y}Z" fill="${c}"/>${snow?`<path d="M${x-h*.12} ${y-h*.6} L${x} ${y-h} L${x+h*.12} ${y-h*.6}Z" fill="#F4F8FA" opacity=".9"/>`:""}`;
const SCENES = {
  cabin:{label:"Gatlinburg · חג מולד", hdr:"#1F3A34", svg:()=>`<defs><linearGradient id="cbs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1B2E"/><stop offset="1" stop-color="#37536B"/></linearGradient></defs>
    <rect width="400" height="160" fill="url(#cbs)"/>${stars(5,46,70)}<circle cx="60" cy="34" r="11" fill="#FFF4CC"/>
    <path d="M0 104 L60 66 L110 92 L176 50 L240 90 L300 58 L400 100 V160 H0Z" fill="#223B4C"/><path d="M0 122 L80 96 L160 116 L260 92 L400 120 V160 H0Z" fill="#1B3036"/>
    ${[18,44,96,300,336,372].map((x,k)=>pine(x,136,40+(k%3)*9,"#17302A",1)).join("")}
    <g><rect x="160" y="98" width="86" height="38" fill="#7A4A2B"/><path d="M150 100 L203 66 L256 100Z" fill="#5A341E"/><path d="M150 100 L203 66 L256 100 L250 100 L203 71 L156 100Z" fill="#F4F8FA"/><rect x="226" y="66" width="10" height="20" fill="#6B6F76"/>
    <path d="M231 62 q-6 -8 2 -15 t2 -15" stroke="#DDE6EC" stroke-width="3" fill="none" opacity=".6"/><rect x="170" y="108" width="16" height="14" fill="#FFD98A"/><rect x="222" y="108" width="16" height="14" fill="#FFD98A"/><rect x="196" y="108" width="16" height="28" fill="#3B2213"/></g>
    ${bulbs(100,152,254,8,2,XMAS,1.7)}<rect y="136" width="400" height="24" fill="#E8F0F4"/>`},
  mountains:{label:"Great Smoky Mountains", hdr:"#2F5268", svg:()=>`<defs><linearGradient id="mts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E8FB0"/><stop offset="1" stop-color="#F3D9BE"/></linearGradient></defs>
    <rect width="400" height="160" fill="url(#mts)"/><circle cx="310" cy="44" r="15" fill="#FFF1CC"/>
    ${[["#A9C1CE",70,3],["#86A6B7",86,5],["#638798",102,7],["#446878",118,11]].map(([c,y,sd])=>{const r=rng(sd);let p=`M0 ${y}`;for(let x=40;x<=400;x+=40)p+=` Q${x-20} ${fx(y-18*r())} ${x} ${fx(y-6+10*r())}`;return `<path d="${p} V160 H0Z" fill="${c}"/>`;}).join("")}
    ${[14,40,70,104,290,322,352,384].map((x,k)=>pine(x,160,40+(k%3)*12,"#23413C",1)).join("")}
    <path d="M150 160 Q210 146 190 132 T226 112" stroke="#E9EEF0" stroke-width="5" fill="none" opacity=".85"/>`},
  aquarium:{label:"Ripley's Aquarium · Pigeon Forge", hdr:"#0E4A66", svg:()=>`<defs><linearGradient id="aqs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C86A8"/><stop offset="1" stop-color="#0A3550"/></linearGradient></defs>
    <rect width="400" height="160" fill="url(#aqs)"/>${[60,150,250,330].map(x=>`<path d="M${x} 0 L${x+22} 0 L${x+60} 160 L${x-10} 160Z" fill="#fff" opacity=".05"/>`).join("")}
    <g transform="translate(110 52)" fill="#9FB6C2"><path d="M0 12 Q44 -10 96 10 Q50 28 0 12Z"/><path d="M92 10 L116 -6 L110 11 L118 26Z"/><path d="M42 0 L54 -16 L62 1Z"/><path d="M40 20 L30 36 L56 21Z"/><circle cx="14" cy="9" r="1.8" fill="#0A3550"/></g>
    ${[[270,40,"#FFD166"],[292,52,"#FF8A5B"],[262,60,"#FFD166"],[312,38,"#FF8A5B"]].map(([x,y,c])=>`<path d="M${x} ${y} q9 -8 18 0 q-9 8 -18 0 M${x+17} ${y} l8 -5 v10Z" fill="${c}"/>`).join("")}
    ${[66,98,330].map((x,k)=>`<g transform="translate(${x} ${118-(k%2)*3})"><ellipse cx="0" cy="8" rx="11" ry="17" fill="#14202B"/><ellipse cx="0" cy="11" rx="7" ry="12" fill="#F6F8F9"/><circle cx="0" cy="-10" r="8" fill="#14202B"/><circle cx="-3" cy="-11" r="1.3" fill="#fff"/><circle cx="3" cy="-11" r="1.3" fill="#fff"/><path d="M-2 -8 h4 l-2 4Z" fill="#FFB03A"/></g>`).join("")}
    <path d="M0 142 Q100 132 200 142 T400 140 V160 H0Z" fill="#DCE9EE"/>${[180,196,214,230].map((x,k)=>`<circle cx="${x}" cy="${120-k*13}" r="${2+k%3}" fill="none" stroke="#CFEAF4" opacity=".7"/>`).join("")}`},
  wheel:{label:"Pigeon Forge · חזרה הביתה", hdr:"#3A2E5C", svg:()=>{ let sp="",cab=""; for(let i=0;i<14;i++){const a=i*Math.PI/7,x=fx(130+54*Math.cos(a)),y=fx(74+54*Math.sin(a)); sp+=`<path d="M130 74 L${x} ${y}"/>`; cab+=`<circle cx="${x}" cy="${y}" r="5" fill="${XMAS[i%5]}"/>`;}
    return `<defs><linearGradient id="whs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2350"/><stop offset=".6" stop-color="#8A5580"/><stop offset="1" stop-color="#F3A56B"/></linearGradient></defs>
    <rect width="400" height="160" fill="url(#whs)"/>${stars(9,22,46)}<path d="M0 120 L70 96 L150 116 L240 88 L320 112 L400 94 V160 H0Z" fill="#4A3A66"/>
    <path d="M130 74 L104 142 M130 74 L156 142" stroke="#F4F1EA" stroke-width="4"/><g stroke="#F4F1EA" stroke-width="1" opacity=".8">${sp}</g><circle cx="130" cy="74" r="54" fill="none" stroke="#F4F1EA" stroke-width="3"/>${cab}<circle cx="130" cy="74" r="6" fill="#F4F1EA"/>
    <g transform="translate(300 46) rotate(-14) scale(.8)" fill="#F7F3EE"><ellipse rx="46" ry="7"/><path d="M-6 -2 L-26 -30 L-16 -30 L12 -2Z"/><path d="M-6 2 L-24 26 L-14 26 L12 2Z"/><path d="M-40 -2 L-50 -18 L-43 -18 L-32 -2Z"/></g>
    <rect y="140" width="400" height="20" fill="#241F3D"/>${bulbs(142,0,400,11,2,XMAS,1.5)}`;}}
};
function sceneSVG(k){ return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${SCENES[k].svg()}</svg>`; }
