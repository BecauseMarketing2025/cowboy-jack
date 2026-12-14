// Accessibility helper: a wheelchair button in the bottom-left corner opens a panel of display options.
// Choices are saved on this device. The button can be shrunk to a small "+" tab and grown back.
(()=>{
if(window.CJA11Y)return;
const KEY='cj-a11y',root=document.documentElement;
let st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const OPTS=[
 {k:'text',n:'Bigger text',d:'Makes words and buttons larger',steps:[0,1,2],lab:['Off','Large','Largest']},
 {k:'contrast',n:'High contrast',d:'Stronger colors and darker text'},
 {k:'still',n:'Stop animations',d:'Pauses moving pictures, sparkles and slides'},
 {k:'links',n:'Highlight links',d:'Underlines every link and button'},
 {k:'font',n:'Easy-read font',d:'Plain letters with more spacing'},
 {k:'cursor',n:'Big cursor',d:'A larger mouse pointer'}];
const WHEEL='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="3.6" r="1.9" fill="currentColor" stroke="none"/><path d="M10.5 7.2v6.3h5.6l2.6 5.3 1.8-.8"/><path d="M10.5 10.2h4.6"/><path d="M8 10.4a5.6 5.6 0 1 0 7.9 6.4"/></svg>';
const apply=()=>{OPTS.forEach(o=>root.classList.toggle('a11y-'+o.k,!!st[o.k]));root.classList.toggle('a11y-text2',st.text===2);
 window.dispatchEvent(new CustomEvent('cj-a11y',{detail:st}))};
apply();
const css=`
.a11y-skip{position:fixed;left:12px;top:-60px;z-index:2147483600;background:#16203A;color:#fff;font:700 16px Nunito,system-ui,sans-serif;padding:10px 16px;border-radius:12px;text-decoration:none;transition:top .2s}
.a11y-skip:focus{top:12px;outline:3px solid #FFC53D}
:focus-visible{outline:3px solid #FFC53D!important;outline-offset:2px!important;box-shadow:0 0 0 6px #16203A!important}
#a11yw{position:fixed;left:18px;bottom:18px;z-index:2147483300;font:600 15px/1.35 Nunito,system-ui,sans-serif}
#a11yb{width:60px;height:60px;border-radius:50%;border:3px solid #FFC53D;background:#1A74C0;color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 10px 26px #0B173055;transition:transform .2s}
#a11yb:hover{transform:scale(1.06)}
#a11yb svg{width:34px;height:34px}
#a11ym{position:absolute;right:-8px;top:-8px;width:26px;height:26px;border-radius:50%;border:2px solid #fff;background:#16203A;color:#fff;font:800 17px/1 Nunito,system-ui,sans-serif;display:grid;place-items:center;cursor:pointer;padding:0 0 2px}
#a11yw.min #a11yb,#a11yw.min #a11ym{display:none}
#a11yplus{display:none;align-items:center;gap:4px;height:34px;padding:0 10px 0 8px;border-radius:999px;border:2px solid #FFC53D;background:#1A74C0;color:#fff;font:800 18px/1 Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 16px #0B173040}
#a11yplus svg{width:18px;height:18px}
#a11yw.min #a11yplus{display:inline-flex}
#a11yp{position:absolute;left:0;bottom:74px;width:min(330px,calc(100vw - 24px));max-height:calc(100vh - 110px);overflow:auto;background:#fff;color:#16203A;border-radius:28px;box-shadow:0 24px 60px #0B173055,0 0 0 3px #FFC53D;padding:16px;display:none}
#a11yp.on{display:block}
#a11yp h2{display:flex;align-items:center;gap:10px;margin:0 0 4px;font:700 20px/1.1 Fredoka,system-ui,sans-serif;color:#16203A}
#a11yp h2 span{width:34px;height:34px;border-radius:50%;background:#1A74C0;color:#fff;display:grid;place-items:center}#a11yp h2 svg{width:22px;height:22px}
#a11yp>p{margin:0 0 12px;color:#3B4763;font-size:14px}
#a11yp .x{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;border:0;background:#EEF2F8;color:#16203A;font:800 20px/1 Nunito,system-ui,sans-serif;cursor:pointer}
#a11yp ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
#a11yp li button{width:100%;display:flex;align-items:center;gap:12px;text-align:left;border:2px solid #E1E6EF;background:#F6F8FC;border-radius:18px;padding:10px 12px;cursor:pointer;color:#16203A;font:inherit}
#a11yp li button b{display:block;font:600 16px Fredoka,system-ui,sans-serif}#a11yp li button small{display:block;font-size:13px;color:#4A5470;font-weight:600}
#a11yp li button span{flex:1}
#a11yp li button i{flex:none;font-style:normal;font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#E1E6EF;color:#3B4763}
#a11yp li button[aria-pressed=true]{border-color:#1A74C0;background:#E8F2FC}
#a11yp li button[aria-pressed=true] i{background:#1A74C0;color:#fff}
#a11yp .rs{margin-top:12px;width:100%;min-height:46px;border-radius:999px;border:0;background:#D93A26;color:#fff;font:600 17px Fredoka,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 0 #A82D1E}
#a11yp .nt{margin:10px 2px 0;font-size:12px;color:#4A5470}
@media(max-width:600px){#a11yw{left:12px;bottom:12px}#a11yb{width:56px;height:56px}#a11yp{bottom:68px}}
html.a11y-text body{zoom:1.15}html.a11y-text2 body{zoom:1.3}
html.a11y-text #a11yw,html.a11y-text #rbpop{zoom:.87}html.a11y-text2 #a11yw,html.a11y-text2 #rbpop{zoom:.77}
html.a11y-contrast body{filter:contrast(1.3) saturate(1.1)}
html.a11y-contrast body *{text-shadow:none!important}
html.a11y-contrast p,html.a11y-contrast li,html.a11y-contrast small,html.a11y-contrast label{opacity:1!important}
html.a11y-still *,html.a11y-still *::before,html.a11y-still *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
html.a11y-links a,html.a11y-links button{text-decoration:underline!important;text-underline-offset:3px;outline:2px dashed #FFC53D;outline-offset:2px}
html.a11y-font body,html.a11y-font body *:not(svg):not(svg *){font-family:Verdana,Tahoma,Arial,sans-serif!important;letter-spacing:.03em!important;word-spacing:.1em!important}
html.a11y-font p,html.a11y-font li{line-height:1.75!important}
html.a11y-cursor,html.a11y-cursor *{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 24 24'%3E%3Cpath d='M3 2l7.5 19 2.6-7.6L21 10.8z' fill='%2316203A' stroke='%23fff' stroke-width='1.4' stroke-linejoin='round'/%3E%3C/svg%3E") 4 3,auto!important}
`;
const sty=document.createElement('style');sty.textContent=css;document.head.appendChild(sty);
const build=()=>{
 if(!document.querySelector('.a11y-skip')){const tgt=document.querySelector('main,#main,section,[role=main]');if(tgt){if(!tgt.id)tgt.id='main-content';const sk=document.createElement('a');sk.className='a11y-skip';sk.href='#'+tgt.id;sk.textContent='Skip to main content';document.body.prepend(sk)}}
 const w=document.createElement('div');w.id='a11yw';w.setAttribute('role','region');w.setAttribute('aria-label','Accessibility options');
 w.innerHTML=`<div id="a11yp" role="dialog" aria-modal="false" aria-labelledby="a11yh"><button class="x" aria-label="Close accessibility options">×</button><h2 id="a11yh"><span>${WHEEL}</span>Accessibility</h2><p>Make the site easier to see, read and use.</p><ul></ul><button class="rs">Reset all</button><p class="nt">Your choices are saved on this device.</p></div>
  <button id="a11yb" aria-label="Accessibility options" aria-expanded="false" aria-controls="a11yp" title="Accessibility options">${WHEEL}</button><button id="a11ym" aria-label="Shrink the accessibility button" title="Shrink">−</button><button id="a11yplus" aria-label="Show the accessibility button" title="Accessibility options">+${WHEEL}</button>`;
 document.body.appendChild(w);
 const p=w.querySelector('#a11yp'),ul=p.querySelector('ul'),b=w.querySelector('#a11yb');
 const draw=()=>{ul.innerHTML=OPTS.map(o=>{const v=st[o.k]||0,lab=o.lab?o.lab[v]:v?'On':'Off';return`<li><button data-k="${o.k}" aria-pressed="${!!v}"><span><b>${o.n}</b><small>${o.d}</small></span><i>${lab}</i></button></li>`}).join('')};
 const open=on=>{p.classList.toggle('on',on);b.setAttribute('aria-expanded',on);if(on){draw();setTimeout(()=>p.querySelector('li button').focus(),30)}};
 const setMin=m=>{w.classList.toggle('min',m);st.min=m;save();if(m)open(false)};
 if(st.min)w.classList.add('min');
 b.onclick=()=>open(!p.classList.contains('on'));
 w.querySelector('#a11ym').onclick=()=>setMin(true);
 w.querySelector('#a11yplus').onclick=()=>{setMin(false);b.focus()};
 p.querySelector('.x').onclick=()=>{open(false);b.focus()};
 p.querySelector('.rs').onclick=()=>{const m=st.min;st={min:m};save();apply();draw()};
 ul.onclick=e=>{const t=e.target.closest('[data-k]');if(!t)return;const o=OPTS.find(x=>x.k===t.dataset.k);
  const fr=scrollY/Math.max(1,document.documentElement.scrollHeight);st[o.k]=o.steps?((st[o.k]||0)+1)%o.steps.length:!st[o.k];if(!st[o.k])delete st[o.k];save();apply();draw();if(o.k==='text'||o.k==='font')scrollTo({top:fr*document.documentElement.scrollHeight,behavior:'instant'});ul.querySelector(`[data-k="${o.k}"]`).focus()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&p.classList.contains('on')){open(false);b.focus()}});
 document.addEventListener('click',e=>{if(p.classList.contains('on')&&!e.composedPath().includes(w))open(false)})};
window.CJA11Y={get state(){return st},still:()=>!!st.still||matchMedia('(prefers-reduced-motion: reduce)').matches};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
