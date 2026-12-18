/* Hero illustrations for each day in Washington, pure SVG, no images.
   navy: Nationals Park and holiday lights at night. capitol: the Capitol and the Monument at a winter sunset.
   zoo: ZooLights lanterns. fly: dawn take-off from BWI. */
function rng(seed){ let x=seed; return ()=>((x=(x*16807)%2147483647)/2147483647); }
const fx = n => Math.round(n*10)/10;
function bulbs(y,x0,x1,step,sag,colors,r){ let s=""; const n=Math.round((x1-x0)/step);
  for(let i=0;i<=n;i++){ const x=x0+i*step, t=i/n, yy=y+Math.sin(t*Math.PI)*sag; s+=`<circle cx="${fx(x)}" cy="${fx(yy)}" r="${r||1.8}" fill="${colors[i%colors.length]}"/>`; }
  return `<path d="M${x0} ${y} Q${fx((x0+x1)/2)} ${fx(y+sag*2)} ${x1} ${y}" stroke="#1B2333" stroke-width=".6" fill="none"/>`+s; }
function stars(seed,n,h){ const r=rng(seed); let s=""; for(let i=0;i<n;i++) s+=`<circle cx="${fx(r()*400)}" cy="${fx(r()*h)}" r="${fx(.4+r()*.8)}" fill="#fff" opacity="${fx(.3+r()*.6)}"/>`; return s; }
const XMAS=["#FF5A5F","#FFD166","#06D6A0","#7FC8F8","#FFFFFF"];

const SCENES = {
  navy:{label:"Navy Yard · Nationals Park", hdr:"#14213D", svg:()=>{
    const r=rng(11); let towers="", lights="";
    [[6,46],[30,62],[52,40],[300,58],[322,72],[346,50],[370,66]].forEach(([x,h])=>{ const w=18+r()*6, y=112-h; towers+=`<rect x="${x}" y="${y}" width="${fx(w)}" height="${h}"/>`;
      for(let k=0;k<6;k++) if(r()<.6) lights+=`<rect x="${fx(x+2+r()*(w-5))}" y="${fx(y+5+r()*(h-10))}" width="2" height="2.4"/>`; });
    let tree=""; for(let k=0;k<5;k++){ const w=46-k*8, y=104-k*11; tree+=`<path d="M${200-w/2} ${y} L200 ${y-16} L${200+w/2} ${y}Z" fill="#0F5132"/>`; }
    let tl=""; for(let k=0;k<26;k++){ const t=r(), yy=52+t*50, half=(yy-48)*.42; tl+=`<circle cx="${fx(200+(r()*2-1)*half)}" cy="${fx(yy)}" r="1.5" fill="${XMAS[k%5]}"/>`; }
    return `<defs><linearGradient id="nvs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1226"/><stop offset=".7" stop-color="#24345C"/><stop offset="1" stop-color="#3B4F7A"/></linearGradient>
      <radialGradient id="nvg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF4CC" stop-opacity=".9"/><stop offset="1" stop-color="#FFF4CC" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="160" fill="url(#nvs)"/>${stars(3,40,70)}
      <g fill="#111A30">${towers}</g><g fill="#FFE2A8" opacity=".7">${lights}</g>
      <path d="M96 112 Q200 70 304 112Z" fill="#1A2440"/><path d="M110 112 Q200 80 290 112" stroke="#C8102E" stroke-width="3" fill="none"/>
      <rect x="112" y="40" width="3" height="58" fill="#2A3555"/><rect x="285" y="40" width="3" height="58" fill="#2A3555"/>
      <rect x="104" y="34" width="20" height="8" rx="1" fill="#FFF4CC"/><rect x="276" y="34" width="20" height="8" rx="1" fill="#FFF4CC"/>
      <circle cx="114" cy="38" r="22" fill="url(#nvg)"/><circle cx="286" cy="38" r="22" fill="url(#nvg)"/>
      ${tree}<g>${tl}</g><path d="M200 34 l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6Z" fill="#FFD166"/>
      <rect y="112" width="400" height="48" fill="#0E1A33"/>
      ${bulbs(120,0,130,9,4,XMAS,1.6)}${bulbs(120,270,400,9,4,XMAS,1.6)}
      <path d="M150 140 h100 M168 148 h64" stroke="#FFE2A8" stroke-width="1.2" opacity=".4"/>`; }},
  capitol:{label:"Capitol Hill · National Mall", hdr:"#1F3B63", svg:()=>{
    let cols=""; for(let i=0;i<13;i++) cols+=`<rect x="${144+i*9}" y="96" width="3" height="18"/>`;
    let wcols=""; for(let i=0;i<10;i++) wcols+=`<rect x="${174+i*5.5}" y="58" width="2" height="12"/>`;
    return `<defs><linearGradient id="cps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B4C7E"/><stop offset=".55" stop-color="#C9849A"/><stop offset=".9" stop-color="#F6C58B"/></linearGradient></defs>
      <rect width="400" height="160" fill="url(#cps)"/><circle cx="330" cy="92" r="18" fill="#FFE6B0" opacity=".85"/>
      <g fill="#E9E4DA"><path d="M58 128 L62 22 L66 128Z"/><path d="M60 26 L62 16 L64 26Z"/></g>
      <g fill="#F2EEE6"><rect x="96" y="104" width="208" height="24"/><rect x="132" y="92" width="136" height="12"/><rect x="164" y="70" width="72" height="22"/>
        <path d="M168 70 Q200 22 232 70Z"/><rect x="196" y="22" width="8" height="12"/><circle cx="200" cy="18" r="4"/></g>
      <g fill="#C9C2B4">${cols}${wcols}</g><rect x="180" y="104" width="40" height="24" fill="#DAD3C5"/><path d="M176 104 L200 94 L224 104Z" fill="#E4DED2"/>
      <rect y="128" width="400" height="32" fill="#E8EEF2"/><rect y="128" width="400" height="4" fill="#C9D4DC"/>
      <path d="M0 144 Q100 136 200 144 T400 144" stroke="#C3CFD8" stroke-width="2" fill="none"/>
      ${[16,34,330,352,376].map(x=>`<path d="M${x} 128 L${x+8} 104 L${x+16} 128Z" fill="#2E4A3A"/><path d="M${x+3} 118 L${x+8} 106 L${x+13} 118Z" fill="#F4F7F9" opacity=".7"/>`).join("")}`; }},
  zoo:{label:"National Mall · ZooLights", hdr:"#1B1E3F", svg:()=>{
    const panda=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="16" ry="13" fill="#FFF6E0"/><circle cx="-12" cy="-11" r="5" fill="#2B2B3A"/><circle cx="12" cy="-11" r="5" fill="#2B2B3A"/>
      <ellipse cx="-6" cy="-1" rx="4" ry="5" fill="#2B2B3A"/><ellipse cx="6" cy="-1" rx="4" ry="5" fill="#2B2B3A"/><circle cx="0" cy="6" r="2" fill="#2B2B3A"/></g>`;
    const giraffe=(x)=>`<g fill="#FFC857"><rect x="${x}" y="70" width="5" height="40"/><rect x="${x+16}" y="70" width="5" height="40"/><ellipse cx="${x+12}" cy="72" rx="16" ry="9"/><path d="M${x+20} 68 L${x+30} 30 L${x+36} 32 L${x+28} 70Z"/><ellipse cx="${x+36}" cy="30" rx="8" ry="5"/></g>
      <g fill="#E07A1F" opacity=".7"><circle cx="${x+8}" cy="72" r="2.4"/><circle cx="${x+17}" cy="70" r="2"/><circle cx="${x+28}" cy="48" r="1.8"/></g>`;
    let arch=""; for(let k=0;k<3;k++) arch+=`<path d="M${150+k*10} 116 Q200 ${40+k*8} ${250-k*10} 116" stroke="${["#7FC8F8","#FF5A5F","#06D6A0"][k]}" stroke-width="3" fill="none" opacity=".85"/>`;
    return `<defs><linearGradient id="zs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D0F2B"/><stop offset="1" stop-color="#2C2F6B"/></linearGradient>
      <radialGradient id="zg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="160" fill="url(#zs)"/>${stars(7,46,80)}
      ${[60,200,330].map(x=>`<circle cx="${x}" cy="96" r="52" fill="url(#zg)"/>`).join("")}
      ${giraffe(36)}${arch}${panda(320,92,1.4)}${panda(356,104,.9)}
      <rect y="116" width="400" height="44" fill="#141633"/>
      ${bulbs(10,0,200,10,6,XMAS,1.7)}${bulbs(10,200,400,10,6,XMAS,1.7)}
      <path d="M0 132 Q200 122 400 132" stroke="#FFE9A8" stroke-width="1" opacity=".35" fill="none"/>`; }},
  fly:{label:"BWI · חזרה הביתה", hdr:"#3A2E5C", svg:()=>{
    let rw=""; for(let i=0;i<14;i++) rw+=`<rect x="${20+i*28}" y="140" width="12" height="2" fill="#F4F1EA" opacity=".8"/>`;
    let ed=""; for(let i=0;i<20;i++) ed+=`<circle cx="${10+i*20}" cy="130" r="1.4" fill="#FFD166"/><circle cx="${10+i*20}" cy="152" r="1.4" fill="#06D6A0"/>`;
    return `<defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1B3A"/><stop offset=".55" stop-color="#7A4F7E"/><stop offset=".85" stop-color="#F3A56B"/></linearGradient></defs>
      <rect width="400" height="160" fill="url(#fs)"/>${stars(9,24,50)}<circle cx="70" cy="118" r="20" fill="#FFD9A0" opacity=".8"/>
      <g transform="translate(250 54) rotate(-14)" fill="#F7F3EE"><ellipse cx="0" cy="0" rx="46" ry="7"/><path d="M-6 -2 L-26 -30 L-16 -30 L12 -2Z"/><path d="M-6 2 L-24 26 L-14 26 L12 2Z"/>
        <path d="M-40 -2 L-50 -18 L-43 -18 L-32 -2Z"/><circle cx="40" cy="-1" r="1.6" fill="#7A4F7E"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${-24+i*9}" cy="-1.5" r="1.2" fill="#7A4F7E"/>`).join("")}</g>
      <path d="M150 104 Q200 92 240 72" stroke="#FFF" stroke-width="1" stroke-dasharray="3 4" opacity=".5" fill="none"/>
      <rect y="124" width="400" height="36" fill="#232036"/><rect y="134" width="400" height="14" fill="#36324D"/>${rw}${ed}`; }}
};
function sceneSVG(k){ return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${SCENES[k].svg()}</svg>`; }
