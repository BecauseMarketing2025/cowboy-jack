/* Cowboy Jack flip book: page-turn preview for the coloring book.
   CJFlip.mount(el,{pages:[urls],back:url,title:''}) builds a two-page spread with 3D page turns. */
(function(){
const css=`
.fbk{--pw:340px;position:relative;width:calc(var(--pw)*2);max-width:100%;margin:0 auto;user-select:none;-webkit-user-select:none}
.fbk .fbstage{position:relative;width:100%;aspect-ratio:1360/880;perspective:2600px}
.fbk .book{position:absolute;inset:0;transition:transform .7s cubic-bezier(.3,.7,.3,1)}
.fbk .book.closed{transform:translateX(-25%)}.fbk .book.ended{transform:translateX(25%)}
.fbk .leaf{position:absolute;top:0;left:50%;width:50%;height:100%;transform-origin:left center;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.45,.05,.2,1);cursor:pointer}
.fbk .leaf.flip{transform:rotateY(-180deg)}
.fbk .face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fff;overflow:hidden;box-shadow:0 10px 30px #16203a33}
.fbk .face img{width:100%;height:100%;display:block;object-fit:cover;pointer-events:none}
.fbk .front{border-radius:2px 10px 10px 2px}
.fbk .back{transform:rotateY(180deg);border-radius:10px 2px 2px 10px}
.fbk .front::after{content:"";position:absolute;inset:0 auto 0 0;width:28px;background:linear-gradient(90deg,#0000002e,#0000)}
.fbk .back::after{content:"";position:absolute;inset:0 0 0 auto;width:28px;background:linear-gradient(270deg,#0000002e,#0000)}
.fbk .leaf.c0 .front{border-radius:4px 12px 12px 4px}
.fbk .backc{display:grid;place-items:center;height:100%;background:#FFC53D;text-align:center;padding:12%}
.fbk .backc img{width:70%;height:auto;object-fit:contain}
.fbk .bar{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:16px}
.fbk .bar button{width:48px;height:48px;border-radius:50%;border:0;background:#16203A;color:#fff;font:800 22px/1 Fredoka,system-ui,sans-serif;cursor:pointer}
.fbk .bar button:disabled{opacity:.3;cursor:default}
.fbk .bar span{font:700 16px Nunito,system-ui,sans-serif;color:#16203A;min-width:130px;text-align:center}
.fbk .hint{position:absolute;right:2%;bottom:3%;background:#16203Acc;color:#fff;font:800 13px Nunito,system-ui,sans-serif;padding:6px 12px;border-radius:99px;pointer-events:none;transition:opacity .4s}
`;
let styled=false;
function mount(el,o){
 if(!styled){const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);styled=true}
 const pages=o.pages.slice();const n=Math.ceil((pages.length+1)/2);
 el.classList.add('fbk');
 const img=(u,i)=>`<img src="${u}" alt="${o.title||'Coloring book'} page ${i}" loading="${i<3?'eager':'lazy'}" draggable="false">`;
 let h='<div class="fbstage"><div class="book closed">';
 for(let i=0;i<n;i++){const f=pages[2*i],b=pages[2*i+1];
  h+=`<div class="leaf c${i}" data-i="${i}"><div class="face front">${img(f,2*i)}</div><div class="face back">${b?img(b,2*i+1):`<div class="backc">${o.back?`<img src="${o.back}" alt="">`:''}</div>`}</div></div>`}
 h+=`</div><span class="hint">Tap a page to turn it</span></div><div class="bar"><button class="pv" aria-label="Previous page">‹</button><span aria-live="polite"></span><button class="nx" aria-label="Next page">›</button></div>`;
 el.innerHTML=h;
 const book=el.querySelector('.book'),leaves=[...el.querySelectorAll('.leaf')],lab=el.querySelector('.bar span'),pv=el.querySelector('.pv'),nx=el.querySelector('.nx'),hint=el.querySelector('.hint');
 let k=0;// leaves turned
 let mv=-1,tm=0;
 const draw=()=>{leaves.forEach((l,i)=>{const f=i<k;l.classList.toggle('flip',f);l.style.zIndex=i===mv?3*n:f?i+1:n-i});
  book.classList.toggle('closed',k===0);book.classList.toggle('ended',k===n);
  lab.textContent=k===0?'Cover':k===n?'Back cover':`Pages ${2*k-1} to ${Math.min(2*k,pages.length-1)} of ${pages.length-1}`;
  pv.disabled=k===0;nx.disabled=k===n};
 const go=d=>{const t=Math.max(0,Math.min(n,k+d));if(t===k)return;mv=d>0?k:t;k=t;draw();hint.style.opacity=0;clearTimeout(tm);tm=setTimeout(()=>{mv=-1;draw()},900)};
 pv.onclick=()=>go(-1);nx.onclick=()=>go(1);
 leaves.forEach((l,i)=>l.onclick=()=>go(i<k?-1:1));
 el.tabIndex=0;el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(1);e.preventDefault()}if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}});
 let sx=null;el.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
 el.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>40){go(dx<0?1:-1)}},{passive:true});
 draw();
 return{go,reset:()=>{k=0;draw()}};
}
window.CJFlip={mount};
})();
