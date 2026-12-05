/* Hero illustration: Downtown Miami skyline over Biscayne Bay at golden hour, palms and the marina. Pure SVG, no images. */
function rng(seed){ let x=seed; return ()=>((x=(x*16807)%2147483647)/2147483647); }
const fx = n => Math.round(n*10)/10;
function palm(x,base,h,lean,c){
  const tx=x+lean, ty=base-h; let s=`<path d="M${x-1.6} ${base} Q${fx(x+lean*.2)} ${fx(base-h*.55)} ${fx(tx)} ${fx(ty)} L${fx(tx+1.2)} ${fx(ty+1)} Q${fx(x+lean*.2+2)} ${fx(base-h*.55)} ${x+1.6} ${base}Z" fill="${c}"/>`;
  [[-26,6],[-16,12],[-6,15],[6,14],[17,11],[27,5],[-22,-2],[22,-3]].forEach(([dx,dy])=>{
    s+=`<path d="M${fx(tx)} ${fx(ty)} Q${fx(tx+dx*.5)} ${fx(ty-8+dy*.1)} ${fx(tx+dx)} ${fx(ty+dy)}" stroke="${c}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`; });
  return s;
}
const SCENES = {
  mia:{label:"Downtown Miami · Brickell", hdr:"#1F4E6B", svg:()=>{
    const r=rng(5); let towers="", lights="";
    const tw=[[8,56],[26,74],[40,48],[58,90],[76,66],[92,100],[112,58],[128,80],[146,112],[168,70],[184,94],[204,60],[220,84],[238,122],[258,76],[274,96],[292,64],[310,88],[328,54],[346,72],[364,46],[380,60]];
    tw.forEach(([x,h],i)=>{ const w=12+r()*8, y=118-h; towers+=`<rect x="${fx(x)}" y="${fx(y)}" width="${fx(w)}" height="${fx(h)}" rx="1"/>`;
      if(i%3===1) towers+=`<rect x="${fx(x+w/2-1)}" y="${fx(y-10)}" width="2" height="10"/>`;
      for(let k=0;k<5;k++){ if(r()<.55) lights+=`<rect x="${fx(x+2+r()*(w-5))}" y="${fx(y+6+r()*(h-14))}" width="2" height="2.4"/>`; } });
    let boats=""; [[60,128],[118,134],[300,130]].forEach(([x,y])=>{ boats+=`<path d="M${x} ${y} h22 l-4 5 h-15Z" fill="#F7F1E6"/><path d="M${x+9} ${y} v-16 l9 15Z" fill="#F7F1E6" opacity=".9"/>`; });
    return `<defs><linearGradient id="mis" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F4E6B"/><stop offset=".5" stop-color="#E0887A"/><stop offset=".85" stop-color="#FFC98B"/></linearGradient>
      <linearGradient id="miw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C7C8C"/><stop offset="1" stop-color="#123447"/></linearGradient></defs>
      <rect width="400" height="160" fill="url(#mis)"/><circle cx="196" cy="104" r="26" fill="#FFE2A8" opacity=".9"/>
      <g fill="#2A3550" opacity=".92">${towers}</g><g fill="#FFE2A8" opacity=".75">${lights}</g>
      <rect y="118" width="400" height="42" fill="url(#miw)"/>
      <path d="M176 124 h40 M182 132 h28 M188 140 h16" stroke="#FFE2A8" stroke-width="1.4" opacity=".55"/>
      ${boats}
      ${palm(22,160,70,6,"#132433")}${palm(44,160,54,-6,"#132433")}${palm(352,160,82,-8,"#132433")}${palm(380,160,62,6,"#132433")}`; }}
  ,keywest:{label:"Key West · שקיעה על האיים", hdr:"#2A5A74", svg:()=>{
    let houses="", wins=""; 
    [[10,30,26],[46,24,22],[78,34,28],[118,26,24],[286,30,26],[322,36,30],[360,26,24]].forEach(([x,w,h])=>{
      houses+=`<rect x="${x}" y="${116-h}" width="${w}" height="${h}"/><path d="M${x-3} ${116-h} L${x+w/2} ${116-h-14} L${x+w+3} ${116-h}Z"/>`;
      wins+=`<rect x="${x+5}" y="${116-h+7}" width="4" height="5"/><rect x="${x+w-10}" y="${116-h+7}" width="4" height="5"/>`; });
    let boats=""; [[70,132],[210,138],[330,130]].forEach(([x,y])=>{ boats+=`<path d="M${x} ${y} h24 l-4 5 h-16Z" fill="#F7F1E6"/><path d="M${x+11} ${y} v-18 l10 17Z" fill="#F7F1E6" opacity=".92"/>`; });
    return `<defs><linearGradient id="kws" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A5A74"/><stop offset=".45" stop-color="#E5806B"/><stop offset=".85" stop-color="#FFC27A"/></linearGradient>
      <linearGradient id="kww" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F7F92"/><stop offset="1" stop-color="#143A4C"/></linearGradient></defs>
      <rect width="400" height="160" fill="url(#kws)"/><circle cx="214" cy="112" r="30" fill="#FFE0A0" opacity=".92"/>
      <g fill="#33405A" opacity=".9">${houses}</g><g fill="#FFE0A0" opacity=".8">${wins}</g>
      <g><path d="M186 118 L190 52 H206 L210 118Z" fill="#F4EDE0"/><path d="M188.6 84 H207.4 M187.6 100 H208.4" stroke="#33405A" stroke-width="3" opacity=".5"/><rect x="187" y="44" width="22" height="10" fill="#222A3C"/><path d="M185 44 L198 32 L211 44Z" fill="#222A3C"/><rect x="194" y="46" width="8" height="6" fill="#FFE0A0"/></g>
      <rect y="116" width="400" height="44" fill="url(#kww)"/>
      <path d="M184 124 h60 M192 132 h44 M200 140 h28" stroke="#FFE0A0" stroke-width="1.4" opacity=".55"/>
      ${boats}
      ${palm(24,160,74,6,"#132433")}${palm(48,160,56,-6,"#132433")}${palm(356,160,84,-8,"#132433")}${palm(382,160,62,6,"#132433")}`; }}
};
function sceneSVG(k){ return `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${SCENES[k].svg()}</svg>`; }
