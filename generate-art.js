import { writeFileSync } from 'node:fs';
const rays=Array.from({length:96},(_,i)=>{
 const a=i*Math.PI/48, r=136, s=i%2?149:161;
 return '<path d="M'+(526+Math.cos(a)*r)+' '+(190+Math.sin(a)*r)+' L'+(526+Math.cos(a)*s)+' '+(190+Math.sin(a)*s)+'" stroke="#f6b75c" opacity=".48" stroke-width="1.2"/>';
}).join('');
const roofLines=Array.from({length:13},(_,i)=>{
 const y=139+i*8.2, half=12+(y-139)*1.39;
 return '<path d="M'+(526-half)+' '+y+' H'+(526+half)+'" stroke="#ffe099" stroke-width="1" opacity=".72"/>';
}).join('');
const tiles=Array.from({length:25},(_,i)=>{
 const x=342+i*15.3;
 return '<path d="M526 131 L'+x+' 250" stroke="#70321b" stroke-width="1.1" opacity=".72"/>';
}).join('');
const pillars=[389,425,470,582,627,663].map(x=>'<g><path d="M'+(x-7)+' 258 h14 l-2 9 v66 l4 6 v7 h-22 v-7 l4-6 v-66Z" fill="url(#wood)" stroke="#e7a351" stroke-width="1.2"/><path d="M'+(x-9)+' 269 h18 m-17 5 h16 m-15 48 h14 m-17 14 h20" stroke="#edac5d" fill="none"/><path d="M'+(x-3)+' 277 v42 m6-42 v42" stroke="#eaa657" opacity=".65"/></g>').join('');
const steps=Array.from({length:18},(_,i)=>{
 const y=337+i*4.3,w=56+i*3.3;
 return '<path d="M'+(526-w)+' '+y+' h'+(2*w)+' l2 3.5 h-'+(2*w+4)+'Z" fill="'+(i%2?'#8b4727':'#b96930')+'" stroke="#e3a052" stroke-width=".8"/>';
}).join('');
const trees=Array.from({length:36},(_,i)=>{
 const x=i*27-12,y=305+Math.sin(i*2.1)*12,h=20+(i*17%28);
 return '<path d="M'+x+' '+y+' q-6 -8 1 -13 q-9 -6 -1 -13 q-4 -9 3 -'+(h-20)+' q10 7 6 15 q13 6 6 13 q10 8 2 15Z" fill="#492019" opacity=".8"/>';
}).join('');
const lamps=[295,343,712,764].map((x,i)=>'<g transform="translate('+x+' '+(i%2?365:379)+')"><circle cy="-3" r="15" fill="#ffac43" opacity=".12"/><path d="M0 -13 Q-9 0 0 5 Q9 0 0 -13Z" fill="#ffd47a"/><path d="M-12 6 Q0 12 12 6 L7 14 H-7Z M-2 14 H2 L5 27 H10 V30 H-10 V27 H-5Z" fill="#bc7134" stroke="#efae62"/></g>').join('');
writeFileSync('temple.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 460" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#45171d"/><stop offset=".55" stop-color="#a54527"/><stop offset="1" stop-color="#4b1b19"/></linearGradient>
 <radialGradient id="sun"><stop stop-color="#ffe3a0"/><stop offset=".65" stop-color="#f3a347"/><stop offset="1" stop-color="#c96127"/></radialGradient>
 <linearGradient id="roof" x2=".8" y2="1"><stop stop-color="#ffe39a"/><stop offset=".42" stop-color="#e5a33d"/><stop offset="1" stop-color="#a44e20"/></linearGradient>
 <linearGradient id="wood"><stop stop-color="#733419"/><stop offset=".48" stop-color="#cd8039"/><stop offset="1" stop-color="#57251a"/></linearGradient>
 <clipPath id="roofclip"><path d="M514 132 H538 L693 249 H359Z"/></clipPath>
 <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="#ffd88c" opacity=".23"/><circle cx="5" cy="4" r=".4" fill="#200b0d" opacity=".35"/></pattern>
</defs>
<path fill="url(#sky)" d="M0 0h900v460H0z"/>
<circle cx="526" cy="190" r="169" fill="#f59e42" opacity=".08"/>
<circle cx="526" cy="190" r="158" fill="none" stroke="#e99b49" opacity=".5"/>
${rays}
<circle cx="526" cy="190" r="131" fill="url(#sun)" stroke="#ffcc79" stroke-width="2"/>
<circle cx="526" cy="190" r="123" fill="none" stroke="#ffe0a0" opacity=".6" stroke-dasharray="2 4"/>
<path d="M0 276 L66 232 96 249 160 184 214 225 260 206 319 255 374 220 431 264 484 238 560 263 636 206 670 224 722 173 775 211 811 197 900 246 V460 H0Z" fill="#883927"/>
<path d="M0 306 L76 270 120 279 190 238 247 270 302 252 379 292 440 271 510 302 601 258 667 278 743 238 816 268 900 236 V460 H0Z" fill="#682b21"/>
<path d="M0 332 Q95 292 171 314 T323 307 T459 313 T607 309 T757 302 T900 289 V460 H0Z" fill="#55241d"/>
${trees}
<!-- Kerala-style timber shrine with a sloping copper roof -->
<g stroke-linejoin="round">
 <path d="M375 253 H678 V343 H375Z" fill="#4a2219" stroke="#b97136"/>
 <path d="M393 268 H660 V334 H393Z" fill="#351912"/>
 <path d="M490 333 V274 Q526 258 562 274 V333Z" fill="#26130f" stroke="#bd7233" stroke-width="3"/>
 <path d="M504 329 V284 Q526 269 548 284 V329" fill="none" stroke="#784023" stroke-width="2"/>
 <circle cx="526" cy="302" r="14" fill="#ef9c35" opacity=".16"/>
 <path d="M526 291 Q518 303 526 308 Q534 303 526 291Z" fill="#ffd080"/>
 ${pillars}
 <path d="M370 246 H682 L694 253 686 261 H366 L358 253Z" fill="url(#wood)" stroke="#f0b665" stroke-width="1.8"/>
 <path d="M359 249 L514 132 H538 L693 249Z" fill="url(#roof)" stroke="#ffd078" stroke-width="2"/>
 <g clip-path="url(#roofclip)">${tiles}${roofLines}</g>
 <path d="M359 249 H693 L686 255 H367Z" fill="#b6682a" stroke="#ffbf64" stroke-width="1.5"/>
 <path d="M514 132 Q526 123 538 132 L540 138 H512Z" fill="#e8a544" stroke="#ffda8d"/>
 <path d="M520 128 L521 116 Q512 110 521 104 L523 95 526 86 529 95 531 104 Q540 110 531 116 L532 128Z" fill="url(#roof)" stroke="#ffd17a" stroke-width="1.5"/>
 <path d="M517 109 H535 M520 117 H532 M522 99 H530" stroke="#8c431f" fill="none"/>
 <path d="M371 343 H681 L690 350 H362Z" fill="#9c542b" stroke="#e7a45b"/>
 ${steps}
</g>
<path d="M0 418 Q145 387 290 405 T445 421 Q520 433 616 419 T900 393 V460 H0Z" fill="#35171a"/>
<path d="M0 433 Q168 407 316 426 T607 436 T900 411" fill="none" stroke="#a35930" opacity=".65"/>
${lamps}
<path fill="url(#grain)" d="M0 0h900v460H0z"/>
</svg>`);
