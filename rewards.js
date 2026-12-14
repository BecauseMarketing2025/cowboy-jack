/* Jack's Junior Deputies: front-end demo of the kids rewards program.
   Everything lives in localStorage on this device. A real build swaps
   load/save/login for a backend (auth + database). */
(function(){
const KEY='cj-rb1',DEMO_EMAIL='parent@cowboyjack.show',DEMO_PW='giddyup',PER_EP=10,CHECK_MIN=5,SHIP=6.95,SIGNUP=25;
const LV=[
 {n:'Greenhorn',s:0,c:'#7D8FB0',off:0,ship:false},
 {n:'Trail Buddy',s:30,c:'#2F9BEA',off:5,ship:false},
 {n:'Ranch Hand',s:80,c:'#2E9E5B',off:10,ship:false},
 {n:'Wrangler',s:150,c:'#E8A317',off:10,ship:true},
 {n:'Trail Boss',s:250,c:'#E5412D',off:15,ship:true},
 {n:'Junior Sheriff',s:400,c:'#B8862B',off:20,ship:true}
];
// unlockable content, by level
const U=[
 {k:'passport',t:'Field Trip Passport',ty:'Printable',lv:0},
 {k:'coloring',t:'Coloring pages pack',ty:'Printable',lv:1},
 {k:'bingo',t:'Truck spotting bingo',ty:'Game',lv:1},
 {k:'helpers',t:'Community helper cards',ty:'Printable',lv:2},
 {k:'almostfell',t:'"We almost fell!" animated short',ty:'Members-only video',lv:3},
 {k:'jackmail',t:'Video mail to Cowboy Jack',ty:'Message Jack',lv:3},
 {k:'match',t:'Critter match game',ty:'Game',lv:4,soon:true},
 {k:'vault2',t:'The Adventures of Cowboy Jack: next episode',ty:'Members-only video',lv:5,soon:true}
];
const B=[
 {k:'rex',n:'Rex',img:'r/dino-green.webp',lv:0},
 {k:'sunny',n:'Sunny',img:'r/dino-wave.webp',lv:1},
 {k:'pebbles',n:'Pebbles',img:'r/dino-sit.webp',lv:2},
 {k:'jack',n:'Cowboy Jack',img:'r/jk-wave.webp',lv:3},
 {k:'passjack',n:'Passport Jack',img:'r/jk-passport.webp',lv:4},
 {k:'sheriff',n:'Sheriff Jack',img:'r/jack-jump.webp',lv:5}
];
const F=[
 {k:'plain',n:'Plain',lv:0},{k:'sky',n:'Sky',lv:1},{k:'rope',n:'Rope',lv:2},
 {k:'sun',n:'Sunshine',lv:3},{k:'barn',n:'Barn star',lv:4},{k:'gold',n:'Gold sheriff',lv:5}
];
// critters that pop up on the TV's sheriff badge
const CR=[
 {k:'dino',n:'Dinosaur',img:'r/dino-green.webp'},{k:'egg',n:'Dino egg',img:'r/egg.webp'},
 {k:'volcano',n:'Volcano',img:'r/volcano.webp'},{k:'hat',n:'Cowboy hat',img:'r/hat.webp'},
 {k:'train',n:'Train',img:'r/p-train.webp'},{k:'truck',n:'Truck',img:'r/p-truck.webp'},
 {k:'pup',n:'Puppy',img:'r/p-pup.webp'}
];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ago=n=>{const d=new Date(Date.now()-n*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const hash=s=>{let h=5381;for(const ch of s)h=(h*33^ch.charCodeAt(0))>>>0;return h.toString(36)};
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let S;
const blank=()=>({v:1,auth:null,acct:null,kids:[],active:null,demo:true});
const load=()=>{try{S=JSON.parse(localStorage.getItem(KEY))||blank()}catch(e){S=blank()}if(!S.kids)S=blank();return S};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
load();
const seedKids=()=>[
 {id:'k1',name:'Ellie',stars:140,buddy:'pebbles',frame:'rope',limit:6,today:{d:today(),n:1},
  eps:[{id:'lX8qMv1VUfk',t:'Ambulance Tour for Kids',d:today()},{id:'KY43X7wEm8U',t:'Snow Cone Truck Tour',d:ago(1)},{id:'GbLS8bO35mU',t:'Dentist for Kids with Cowboy Jack',d:ago(2)},{id:'2FT-Q42k6gc',t:'Sandcastle Lesson',d:ago(4)}]},
 {id:'k2',name:'Max',stars:20,buddy:'rex',frame:'plain',limit:3,today:{d:today(),n:0},
  eps:[{id:'GbLS8bO35mU',t:'Dentist for Kids with Cowboy Jack',d:ago(3)},{id:'KY43X7wEm8U',t:'Snow Cone Truck Tour',d:ago(6)}]}
];
const lvOf=st=>{let i=0;LV.forEach((l,j)=>{if(st>=l.s)i=j});return i};
const kid=()=>S.auth&&S.kids.find(k=>k.id===S.active)||null;
const famLv=()=>S.auth&&S.kids.length?Math.max(...S.kids.map(k=>lvOf(k.stars))):-1;
const RB={
 LV,U,B,F,CR,PER_EP,CHECK_MIN,SHIP,SIGNUP,DEMO_EMAIL,DEMO_PW,esc,today,
 get s(){return S},load,save,lvOf,kid,famLv,
 authed:()=>!!S.auth,
 login(email,pw){email=String(email||'').trim().toLowerCase();
  if(email===DEMO_EMAIL&&pw===DEMO_PW){if(!S.auth||S.auth.email!==DEMO_EMAIL||!S.kids.length){S=blank();S.auth={email,name:'Sam Rivera'};S.acct={email,pw:hash(pw),consent:ago(21)};S.kids=seedKids()}else S.auth={email,name:'Sam Rivera'};save();return true}
  if(S.acct&&S.acct.email===email&&S.acct.pw===hash(pw)){S.auth={email,name:S.acct.name||'Parent'};save();return true}
  return false},
 signup(name,email,pw,kidName){S=blank();email=email.trim().toLowerCase();S.acct={email,pw:hash(pw),name,consent:today()};S.auth={email,name};
  S.kids=[{id:'k'+Date.now().toString(36),name:kidName,stars:SIGNUP,welcome:true,buddy:'rex',frame:'plain',limit:6,today:{d:today(),n:0},eps:[]}];save()},
 logout(){S.auth=null;S.active=null;save()},
 reset(){S=blank();save()},
 pick(id){S.active=id;save()},
 addKid(name){const k={id:'k'+Date.now().toString(36),name,stars:SIGNUP,welcome:true,buddy:'rex',frame:'plain',limit:6,today:{d:today(),n:0},eps:[]};S.kids.push(k);save();return k},
 delKid(id){S.kids=S.kids.filter(k=>k.id!==id);if(S.active===id)S.active=null;save()},
 setKid(id,patch){const k=S.kids.find(x=>x.id===id);if(k){Object.assign(k,patch);save()}},
 // what the signed-in family gets
 has(key){const u=U.find(x=>x.k===key);if(!u)return true;const k=kid();const l=k?lvOf(k.stars):famLv();return l>=u.lv&&!u.soon},
 perks(){const l=famLv();return l<0?null:{lv:l,off:LV[l].off,ship:LV[l].ship}},
 todayN(k){k=k||kid();if(!k)return 0;if(!k.today||k.today.d!==today())k.today={d:today(),n:0};return k.today.n},
 capLeft(k){k=k||kid();return k?Math.max(0,k.limit-RB.todayN(k)):0},
 credited(id,k){k=k||kid();return !!(k&&k.eps.some(e=>e.id===id&&e.d===today()))},
 // a critter check comes every 5 minutes of play (CHECK_MIN); each round of an episode earns stars once a day
 roundDone(id,r,k){k=k||kid();return !!(k&&k.rounds&&k.rounds.d===today()&&k.rounds.keys.includes(id+'#'+r))},
 // credit one passed critter check; returns {ok, why, stars, from, to}
 award(id,title,r){const k=kid();if(!k)return{ok:false,why:'login'};r=r||0;
  if(RB.roundDone(id,r,k))return{ok:false,why:'dup'};
  if(RB.capLeft(k)<=0)return{ok:false,why:'cap'};
  if(!k.rounds||k.rounds.d!==today())k.rounds={d:today(),keys:[]};k.rounds.keys.push(id+'#'+r);
  const from=lvOf(k.stars);k.stars+=PER_EP;k.today.n++;if(!RB.credited(id,k))k.eps.unshift({id,t:title||'Cowboy Jack episode',d:today()});k.eps=k.eps.slice(0,60);save();
  return{ok:true,stars:k.stars,from,to:lvOf(k.stars)}},
 next(k){k=k||kid();const l=lvOf(k.stars);if(l>=LV.length-1)return null;const need=LV[l+1].s-k.stars;return{lv:l+1,need,eps:Math.ceil(need/PER_EP),mins:Math.ceil(need/PER_EP)*CHECK_MIN,pct:(k.stars-LV[l].s)/(LV[l+1].s-LV[l].s)}},
 badge(i,size,locked){const l=LV[i],c=locked?'#C9D2E2':l.c,id='bg'+i+(locked?'l':'')+Math.random().toString(36).slice(2,6);size=size||64;
  const pts=[];for(let j=0;j<12;j++){const r=j%2?21:38,a=Math.PI/6*j-Math.PI/2;pts.push((50+r*Math.cos(a)).toFixed(1)+','+(50+r*Math.sin(a)).toFixed(1))}
  const tips=[0,2,4,6,8,10].map(j=>{const a=Math.PI/6*j-Math.PI/2;return`<circle cx="${(50+40*Math.cos(a)).toFixed(1)}" cy="${(50+40*Math.sin(a)).toFixed(1)}" r="6" fill="url(#${id})" stroke="#16203A" stroke-width="2.5"/>`}).join('');
  return`<svg class="rbbadge" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${locked?'#E3E8F2':'#fff'}" stop-opacity="${locked?1:.55}"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>${tips}<polygon points="${pts.join(' ')}" fill="url(#${id})" stroke="#16203A" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="50" r="15" fill="#fff" stroke="#16203A" stroke-width="2.5"/>${locked?'<path d="M44 50v-3a6 6 0 0112 0v3m-14 0h16v10H42z" fill="#C9D2E2" stroke="#16203A" stroke-width="2.2" stroke-linejoin="round"/>':`<text x="50" y="56.5" text-anchor="middle" font-family="Fredoka,system-ui,sans-serif" font-weight="700" font-size="18" fill="#16203A">${i+1}</text>`}</svg>`},
 avatar(k,size){size=size||56;const b=B.find(x=>x.k===k.buddy)||B[0];return`<span class="rbav rbf-${esc(k.frame||'plain')}" style="--sz:${size}px"><img src="${b.img}" alt=""></span>`},
 toast(msg){let t=document.getElementById('rbtoast');if(!t){t=document.createElement('div');t.id='rbtoast';t.setAttribute('role','status');document.body.appendChild(t)}
  t.innerHTML=msg;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),3200)},
 // big Cowboy Jack level-up celebration
 celebrate(to,name){const l=LV[to],un=U.filter(u=>u.lv===to),bd=B.find(b=>b.lv===to),fr=F.find(f=>f.lv===to),prev=LV[to-1]||LV[0];
  const items=[];if(l.off!==prev.off)items.push(`<b>${l.off}% off</b> in the shop`);if(l.ship&&!prev.ship)items.push('<b>Free shipping</b> on every order');
  un.forEach(u=>items.push(`${esc(u.ty)}: <b>${esc(u.t)}</b>${u.soon?' (coming soon)':''}`));if(bd)items.push(`New buddy: <b>${esc(bd.n)}</b>`);if(fr)items.push(`New frame: <b>${esc(fr.n)}</b>`);
  const o=document.createElement('div');o.className='rbcel';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Level up');
  o.innerHTML=`<canvas class="rbconf"></canvas><div class="rbcbox"><div class="rbrays"></div><img class="rbjack" src="r/jack-jump.webp" alt=""><div class="rbcb">${RB.badge(to,150)}</div>
   <div class="rbbub">Yeehaw${name?', '+esc(name):''}!</div><h2>You're a ${esc(l.n)} now!</h2><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul><button class="rbok">Awesome!</button></div>`;
  document.body.appendChild(o);requestAnimationFrame(()=>o.classList.add('on'));
  const cv=o.querySelector('.rbconf'),cx=cv.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();
  const cols=['#FFC53D','#E5412D','#2F9BEA','#2E9E5B','#fff',l.c];let P=[],run=!rm;
  for(let i=0;i<160;i++)P.push({x:innerWidth/2+(Math.random()-.5)*120,y:innerHeight*.42,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,r:Math.random()*6+4,c:cols[i%cols.length],a:Math.random()*6,va:(Math.random()-.5)*.3});
  const tick=()=>{if(!run)return;cx.clearRect(0,0,cv.width,cv.height);let alive=0;P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;if(p.y<cv.height+20)alive++;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);cx.restore()});if(alive)requestAnimationFrame(tick)};tick();
  const done=()=>{run=false;o.classList.remove('on');setTimeout(()=>o.remove(),300);document.removeEventListener('keydown',key)};
  const key=e=>{if(e.key==='Escape')done()};document.addEventListener('keydown',key);
  const ok=o.querySelector('.rbok');ok.onclick=done;o.onclick=e=>{if(e.target===o)done()};setTimeout(()=>ok.focus(),60)}
};
// shared styles: toast, avatar frames, celebration
const css=`
#rbtoast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,250%);visibility:hidden;z-index:2147483000;background:#16203A;color:#fff;font:700 16px/1.3 Nunito,system-ui,sans-serif;padding:12px 20px;border-radius:22px;box-shadow:0 10px 30px #0006;transition:transform .35s cubic-bezier(.2,1.4,.4,1);max-width:calc(100vw - 32px);text-align:center}
#rbtoast.on{transform:translate(-50%,0);visibility:visible}
.rbav{--sz:56px;width:var(--sz);height:var(--sz);border-radius:50%;display:inline-grid;place-items:center;background:radial-gradient(circle at 50% 35%,#E6F5FF,#9DD8FF);overflow:hidden;flex:none;box-sizing:border-box;border:calc(var(--sz)*.07) solid #fff;box-shadow:0 0 0 2px #16203A22}
.rbav img{width:86%;height:86%;object-fit:contain;object-position:50% 80%}
.rbf-sky{border-color:#2F9BEA}
.rbf-rope{border:calc(var(--sz)*.08) dashed #B07A3C;background-color:#FFF3DC;background-image:radial-gradient(circle at 50% 35%,#FFF6E3,#F4D9A6)}
.rbf-sun{border-color:#FFC53D;box-shadow:0 0 0 3px #fff,0 0 0 calc(3px + var(--sz)*.04) #FFC53D}
.rbf-barn{border-color:#E5412D;background-image:radial-gradient(circle at 50% 35%,#FFE9E5,#FFB4A6);box-shadow:0 0 0 3px #fff,0 0 0 6px #E5412D}
.rbf-gold{border:calc(var(--sz)*.08) solid transparent;background:radial-gradient(circle at 50% 35%,#FFF7D6,#FFD978) padding-box,conic-gradient(#B8862B,#FFE38A,#B8862B,#FFE38A,#B8862B) border-box;box-shadow:0 0 18px #FFC53D99}
.rbcel{position:fixed;inset:0;z-index:2147482000;background:#0B1730cc;display:grid;place-items:center;padding:20px;opacity:0;transition:opacity .25s}
.rbcel.on{opacity:1}
.rbconf{position:fixed;inset:0;pointer-events:none}
.rbcbox{position:relative;width:min(440px,100%);background:#fff;border-radius:32px;padding:150px 26px 26px;text-align:center;box-shadow:0 30px 80px #0008;transform:scale(.6);transition:transform .5s cubic-bezier(.2,1.5,.4,1);font-family:Nunito,system-ui,sans-serif;color:#16203A;overflow:visible}
.rbcel.on .rbcbox{transform:scale(1)}
.rbrays{position:absolute;left:50%;top:-40px;width:420px;height:420px;margin-left:-210px;border-radius:50%;background:repeating-conic-gradient(#FFC53D55 0 10deg,transparent 10deg 20deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 68%);mask:radial-gradient(circle,#000 30%,transparent 68%);animation:rbspin 14s linear infinite;pointer-events:none}
@keyframes rbspin{to{transform:rotate(360deg)}}
.rbjack{position:absolute;left:-30px;top:-120px;width:200px;height:auto;filter:drop-shadow(0 12px 18px #0005);animation:rbjump 1s cubic-bezier(.3,1.6,.5,1) both .15s}
@keyframes rbjump{from{transform:translateY(140px) rotate(-12deg);opacity:0}to{transform:none;opacity:1}}
.rbcb{position:absolute;left:50%;top:-30px;margin-left:-75px;animation:rbpop .7s cubic-bezier(.2,1.6,.4,1) both .45s}
.rbcb svg{filter:drop-shadow(0 10px 14px #0004)}
@keyframes rbpop{from{transform:scale(0) rotate(-200deg)}to{transform:none}}
.rbbub{position:absolute;right:14px;top:18px;background:#FFC53D;font:700 18px/1 Fredoka,system-ui,sans-serif;padding:10px 14px;border-radius:18px;transform:rotate(6deg);animation:rbpop .5s both .9s}
.rbcbox h2{font:700 30px/1.1 Fredoka,system-ui,sans-serif;margin:0 0 12px}
.rbcbox ul{list-style:none;padding:0;margin:0 0 20px;display:grid;gap:8px;text-align:left}
.rbcbox li{background:#F3F6FB;border-radius:14px;padding:10px 14px 10px 40px;position:relative;font-size:16px}
.rbcbox li:before{content:"";position:absolute;left:14px;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:#2E9E5B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.5l2.5 2.5L12 5.5' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}
.rbok{min-height:52px;width:100%;border:0;border-radius:999px;background:#E5412D;color:#fff;font:600 20px Fredoka,system-ui,sans-serif;box-shadow:0 5px 0 #A82D1E;cursor:pointer}
.rbok:active{transform:translateY(3px);box-shadow:0 2px 0 #A82D1E}
@media(max-width:480px){.rbjack{width:150px;left:-16px;top:-90px}.rbcbox{padding-top:130px}.rbcbox h2{font-size:26px}}
@media(prefers-reduced-motion:reduce){.rbrays,.rbjack,.rbcb,.rbbub{animation:none}}
#rbpop{position:fixed;right:18px;bottom:18px;z-index:60;width:min(330px,calc(100vw - 24px));font:600 14px/1.35 Nunito,system-ui,sans-serif;color:#16203A;background:#fff;border-radius:30px;box-shadow:0 18px 50px #0B173040,0 0 0 3px #FFC53D;padding:14px 16px 12px;transform:translateY(140%) scale(.9);opacity:0;visibility:hidden;transition:transform .5s cubic-bezier(.2,1.4,.4,1),opacity .3s,visibility 0s .5s}
#rbpop.on{transform:none;opacity:1;visibility:visible;transition:transform .5s cubic-bezier(.2,1.4,.4,1),opacity .3s}
#rbpop.min{width:auto;padding:0;background:none;box-shadow:none}
.rbpm{display:flex;align-items:center;gap:8px;border:0;cursor:pointer;background:#16203A;color:#fff;border-radius:24px;padding:6px 16px 6px 6px;box-shadow:0 10px 30px #0B173055,0 0 0 3px #FFC53D;font:600 16px Fredoka,system-ui,sans-serif;animation:rbbob 3s ease-in-out infinite}
.rbpi{font-size:30px;width:52px;text-align:center}
@keyframes rbbob{50%{transform:translateY(-4px)}}
.rbph{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.rbph>span:not(.rbav){flex:1;min-width:0}.rbph b{display:block;font:600 16px/1.1 Fredoka,system-ui,sans-serif}.rbph small{display:block;font-size:12px;color:#6A7794;font-weight:700}
.rbpx{width:30px;height:30px;border-radius:50%;border:0;background:#EEF2F8;color:#16203A;font:800 18px/1 Nunito,system-ui,sans-serif;cursor:pointer}
.rbpb{display:flex;gap:12px;align-items:flex-start;background:#FFF6DA;border-radius:20px;padding:12px;animation:rbin .45s cubic-bezier(.2,1.3,.4,1)}
@keyframes rbin{from{transform:translateX(16px);opacity:0}}
.rbpic{flex:none;width:46px;height:46px;display:grid;place-items:center;font-size:32px;line-height:1}
.rbpb h4{margin:0 0 3px;font:600 17px/1.15 Fredoka,system-ui,sans-serif}.rbpb p{margin:0;font-size:13px;color:#3B4763}
.rbpbar{display:block;height:7px;border-radius:9px;background:#16203A1f;margin-top:8px;overflow:hidden}.rbpbar i{display:block;height:100%;background:#E5412D;border-radius:9px}
.rbpf{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}
.rbpa{background:#E5412D;color:#fff!important;text-decoration:none;border-radius:999px;padding:8px 14px;font:600 14px Fredoka,system-ui,sans-serif;box-shadow:0 3px 0 #A82D1E}
.rbpn{font-size:11px;color:#6A7794;font-weight:700}
.rbpd{margin-left:auto;display:flex;gap:4px}.rbpd button{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:#C9D2E2;cursor:pointer}.rbpd button.on{background:#16203A;width:18px;border-radius:9px}
@media(max-width:600px){#rbpop{right:12px;bottom:12px}}
@media(prefers-reduced-motion:reduce){.rbpm,.rbpb{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// account pop-out (bottom right): level stats and nudges for whoever is signed in
// rank uses the same sample level spread as the admin demo (not real viewer data)
const SAMPLE=[1940,1310,890,560,330,150];
RB.rank=k=>{const l=lvOf(k.stars),nx=RB.next(k),tot=SAMPLE.reduce((a,b)=>a+b,0);let hi=SAMPLE.slice(l+1).reduce((a,b)=>a+b,0)+SAMPLE[l]*(1-(nx?nx.pct:1));return Math.max(1,Math.round(hi/tot*100))};
const popTips=()=>{const k=kid(),p=RB.perks(),T=[];if(!S.auth)return T;
 if(!k){T.push({ic:'🤠',h:'Who\'s watching?',t:'Pick a kid so every critter they spot earns stars.',a:'Pick a kid',u:'rewards.html#who'});
  if(p&&(LV[p.lv].off||LV[p.lv].ship))T.push({ic:'🛍️',h:`Claim your ${[LV[p.lv].off?LV[p.lv].off+'% off':'',LV[p.lv].ship?'free shipping':''].filter(Boolean).join(' + ')}`,t:'Your family\'s level saves you money on all Cowboy Jack merch.',a:'Shop the merch',u:'shop.html'});
  return T}
 const l=lvOf(k.stars),nx=RB.next(k),L=LV[l];
 if(nx)T.push({ic:RB.badge(nx.lv,46),h:`Only ${nx.need} stars to ${esc(LV[nx.lv].n)}!`,t:`That's about ${nx.mins} minutes of watching. Spot the critters to get there.`,a:'Watch & earn ⭐',u:'index.html#watch',bar:nx.pct});
 else T.push({ic:RB.badge(l,46),h:'You\'re a Junior Sheriff!',t:'Top of the trail. Every perk in the club is yours.',a:'See my badges',u:'rewards.html#kid'});
 const un=U.filter(u=>u.lv<=l&&!u.soon);
 if(un.length)T.push({ic:'🎁',h:`Your level gets you ${un.length} free thing${un.length>1?'s':''}!`,t:un.slice(-3).map(u=>esc(u.t)).join(' · '),a:'Get my free stuff',u:'rewards.html#kid'});
 const bu=B.filter(b=>b.lv<=l).length,fr=F.filter(f=>f.lv<=l).length;
 T.push({ic:RB.avatar(k,46),h:'Change your look!',t:`You've unlocked ${bu} buddies and ${fr} frames for your avatar.`,a:'Change my avatar',u:'rewards.html#kid'});
 if(L.off||L.ship)T.push({ic:'🛍️',h:`Claim your ${[L.off?L.off+'% off':'',L.ship?'free shipping':''].filter(Boolean).join(' + ')}!`,t:'For your grown-up: member savings on Cowboy Jack merch.',a:'Shop the merch',u:'shop.html'});
 else if(nx)T.push({ic:'🛍️',h:`${nx.need} stars to 5% off merch`,t:'Reach Trail Buddy and your family saves on every order.',a:'See the shop',u:'shop.html'});
 const r=RB.rank(k);if(r<=60)T.push({ic:'🏆',h:`You're in the top ${r}% of Junior Deputies!`,t:'Keep spotting critters to climb higher.',a:'See my stars',u:'rewards.html#kid',note:'Sample data'});
 const nu=nx&&U.find(u=>u.lv===nx.lv);if(nu)T.push({ic:'🔓',h:`Next unlock: ${esc(nu.t)}`,t:`It opens at ${esc(LV[nx.lv].n)}${nu.soon?' (coming soon)':''}.`,a:'How to level up',u:'rewards.html#kid'});
 return T};
RB.pop=()=>{if(/rewards\.html/.test(location.pathname)||document.getElementById('rbpop'))return;
 const w=document.createElement('aside');w.id='rbpop';w.setAttribute('aria-label','Your Cowboy Jack Club stats');document.body.appendChild(w);
 let i=0,tm=null,hov=false;const min=()=>sessionStorage.getItem('cj-pop')==='min';
 const draw=()=>{const T=popTips(),k=kid();if(!T.length){w.className='';w.innerHTML='';return}i=i%T.length;const t=T[i];
  if(min()){w.className='on min';w.innerHTML=`<button class="rbpm" aria-label="Open my club stats">${k?RB.avatar(k,52):'<span class="rbpi">⭐</span>'}<b>${k?k.stars+' ⭐':'Club'}</b></button>`;return}
  w.className='on';w.innerHTML=`<div class="rbph">${k?RB.avatar(k,34):''}<span><b>${k?esc(k.name):'Cowboy Jack Club'}</b><small>${k?esc(LV[lvOf(k.stars)].n)+' · '+k.stars+' ⭐':'Grown-up account'}</small></span><button class="rbpx" aria-label="Minimize">–</button></div>
   <div class="rbpb" aria-live="polite"><div class="rbpic">${t.ic}</div><div><h4>${t.h}</h4><p>${t.t}</p>${t.bar!=null?`<i class="rbpbar"><i style="width:${Math.max(4,t.bar*100)}%"></i></i>`:''}</div></div>
   <div class="rbpf"><a class="rbpa" href="${t.u}">${t.a}</a>${t.note?`<small class="rbpn">${t.note}</small>`:''}<span class="rbpd">${T.map((_,j)=>`<button aria-label="Tip ${j+1}" class="${j===i?'on':''}" data-j="${j}"></button>`).join('')}</span></div>`};
 const go=()=>{clearInterval(tm);tm=setInterval(()=>{if(!hov&&!min()&&!document.hidden){i++;draw()}},7000)};
 w.addEventListener('click',e=>{if(e.target.closest('.rbpx')){sessionStorage.setItem('cj-pop','min');draw();return}
  if(e.target.closest('.rbpm')){sessionStorage.removeItem('cj-pop');draw();go();return}
  const d=e.target.closest('[data-j]');if(d){i=+d.dataset.j;draw();go()}});
 w.addEventListener('mouseenter',()=>hov=true);w.addEventListener('mouseleave',()=>hov=false);
 RB.popRefresh=draw;setTimeout(()=>{draw();go();
  // small screens: show it once, then tuck it into the corner unless they're using it
  if(matchMedia('(max-width:600px)').matches&&!min())setTimeout(()=>{if(!hov&&!w.contains(document.activeElement)){sessionStorage.setItem('cj-pop','min');draw()}},9000)},2200)};
window.RB=RB;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',RB.pop);else RB.pop();
})();
