/* Jack's Junior Deputies: front-end demo of the kids rewards program.
   Everything lives in localStorage on this device. A real build swaps
   load/save/login for a backend (auth + database). */
(function(){
const KEY='cj-rb1',DEMO_EMAIL='parent@cowboyjack.show',DEMO_PW='giddyup',PER_EP=10,CHECK_MIN=5,SHIP=6.95,SIGNUP=25;
const LV=[
 {n:'Greenhorn',s:0,c:'#7D8FB0',off:0,ship:false},
 {n:'Trail Buddy',s:30,c:'#1A74C0',off:5,ship:false},
 {n:'Ranch Hand',s:80,c:'#2E9E5B',off:10,ship:false},
 {n:'Wrangler',s:150,c:'#E8A317',off:10,ship:true},
 {n:'Trail Boss',s:250,c:'#D93A26',off:15,ship:true},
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
  const cols=['#FFC53D','#D93A26','#1A74C0','#2E9E5B','#fff',l.c];let P=[],run=!rm;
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
.rbf-sky{border-color:#1A74C0}
.rbf-rope{border:calc(var(--sz)*.08) dashed #B07A3C;background-color:#FFF3DC;background-image:radial-gradient(circle at 50% 35%,#FFF6E3,#F4D9A6)}
.rbf-sun{border-color:#FFC53D;box-shadow:0 0 0 3px #fff,0 0 0 calc(3px + var(--sz)*.04) #FFC53D}
.rbf-barn{border-color:#D93A26;background-image:radial-gradient(circle at 50% 35%,#FFE9E5,#FFB4A6);box-shadow:0 0 0 3px #fff,0 0 0 6px #D93A26}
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
.rbok{min-height:52px;width:100%;border:0;border-radius:999px;background:#D93A26;color:#fff;font:600 20px Fredoka,system-ui,sans-serif;box-shadow:0 5px 0 #A82D1E;cursor:pointer}
.rbok:active{transform:translateY(3px);box-shadow:0 2px 0 #A82D1E}
@media(max-width:480px){.rbjack{width:150px;left:-16px;top:-90px}.rbcbox{padding-top:130px}.rbcbox h2{font-size:26px}}
@media(prefers-reduced-motion:reduce){.rbrays,.rbjack,.rbcb,.rbbub{animation:none}}
#rbpop{position:fixed;left:18px;bottom:92px;z-index:60;width:min(320px,calc(100vw - 24px));font:600 14px/1.35 Nunito,system-ui,sans-serif;color:#16203A;background:#fff;border-radius:30px;box-shadow:0 18px 50px #0B173040,0 0 0 3px #FFC53D;padding:14px 16px 14px;transform:translateX(calc(-100% - 40px));visibility:hidden;transition:transform .5s cubic-bezier(.3,1.3,.5,1),visibility 0s .5s}
#rbpop.on{transform:none;visibility:visible;transition:transform .5s cubic-bezier(.2,1.4,.4,1)}
.rbpx{position:absolute;right:10px;top:10px;width:30px;height:30px;border-radius:50%;border:0;background:#EEF2F8;color:#16203A;font:800 18px/1 Nunito,system-ui,sans-serif;cursor:pointer}
.rbpb{display:flex;gap:12px;align-items:flex-start;padding-right:26px}
.rbpic{flex:none;width:46px;height:46px;display:grid;place-items:center;font-size:32px;line-height:1}
.rbpb h4{margin:0 0 3px;font:600 17px/1.15 Fredoka,system-ui,sans-serif}.rbpb p{margin:0;font-size:14px;color:#3B4763}
.rbpk{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12px;color:#5A6680;font-weight:700}
.rbpbar{display:block;height:7px;border-radius:9px;background:#16203A1f;margin-top:8px;overflow:hidden}.rbpbar i{display:block;height:100%;background:#D93A26;border-radius:9px}
.rbpf{display:flex;align-items:center;gap:8px;margin-top:12px;flex-wrap:wrap}
.rbpa{background:#D93A26;color:#fff!important;text-decoration:none;border-radius:999px;padding:8px 14px;font:600 15px Fredoka,system-ui,sans-serif;box-shadow:0 3px 0 #A82D1E}
.rbpn{font-size:11px;color:#5A6680;font-weight:700}
@media(max-width:600px){#rbpop{left:12px;bottom:84px}}
@media(prefers-reduced-motion:reduce){#rbpop,#rbpop.on{transition:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// account pop-out (bottom right): level stats and nudges for whoever is signed in
// rank uses the same sample level spread as the admin demo (not real viewer data)
const SAMPLE=[1940,1310,890,560,330,150];
RB.rank=k=>{const l=lvOf(k.stars),nx=RB.next(k),tot=SAMPLE.reduce((a,b)=>a+b,0);let hi=SAMPLE.slice(l+1).reduce((a,b)=>a+b,0)+SAMPLE[l]*(1-(nx?nx.pct:1));return Math.max(1,Math.round(hi/tot*100))};
// "Did you know" facts for everyone (real channel numbers), each with somewhere to go
const FACTS=[
 {ic:'📺',h:'Did you know?',t:'Cowboy Jack videos have been watched over 320 million times!',a:'See all videos',u:'index.html#watch'},
 {ic:'🚑',h:'Did you know?',t:'The Ambulance Tour alone has 11 million views. It\'s the one most families start with.',a:'Watch it now',u:'https://www.youtube.com/watch?v=lX8qMv1VUfk'},
 {ic:'🤠',h:'Did you know?',t:'239,000 families subscribe to Cowboy Jack.',a:'Find an episode',u:'index.html#watch'},
 {ic:'🎬',h:'Did you know?',t:'There are 363 Cowboy Jack field trips, and counting.',a:'Browse episodes',u:'index.html#watch'},
 {ic:'🍿',h:'Did you know?',t:'You can also watch Cowboy Jack on Prime Video, Tubi, Pluto TV and more.',a:'Where to watch',u:'index.html#where'},
 {ic:'🖍️',h:'New!',t:'Cowboy Jack coloring books, in print or as a printable download.',a:'See the books',u:'index.html#book'},
 {ic:'🎂',h:'Birthday coming up?',t:'Get a personal video message from Cowboy Jack.',a:'Book a Cameo',u:'index.html#cameo'},
 {ic:'🍦',h:'Club perks',t:'Club families save at ice cream shops, zoos and trampoline parks.',a:'See the perks',u:'index.html#perks'}];
const popTips=()=>{const k=kid(),p=RB.perks(),T=[];
 if(!S.auth){T.push({ic:'⭐',h:'Join the Cowboy Jack Club',t:`Kids earn stars for watching, and you get ${SIGNUP} free stars just for signing up.`,a:'Join free',u:'rewards.html#join'});return T}
 if(!k){T.push({ic:'🤠',h:'Who\'s watching?',t:'Pick a kid so every critter they spot earns stars.',a:'Pick a kid',u:'rewards.html#who'});
  if(p&&(LV[p.lv].off||LV[p.lv].ship))T.push({ic:'🛍️',h:`Claim your ${[LV[p.lv].off?LV[p.lv].off+'% off':'',LV[p.lv].ship?'free shipping':''].filter(Boolean).join(' + ')}`,t:'Your family\'s level saves you money on all Cowboy Jack merch.',a:'Shop the merch',u:'shop.html'});
  return T}
 const l=lvOf(k.stars),nx=RB.next(k),L=LV[l];
 if(nx)T.push({ic:RB.badge(nx.lv,46),h:`Only ${nx.need} stars to ${esc(LV[nx.lv].n)}!`,t:`That's about ${nx.mins} minutes of watching. Spot the critters to get there.`,a:'Watch & earn ⭐',u:'index.html#watch',bar:nx.pct});
 const un=U.filter(u=>u.lv<=l&&!u.soon);
 if(un.length)T.push({ic:'🎁',h:`Your level gets you ${un.length} free thing${un.length>1?'s':''}!`,t:un.slice(-3).map(u=>esc(u.t)).join(' · '),a:'Get my free stuff',u:'rewards.html#kid'});
 const bu=B.filter(b=>b.lv<=l).length,fr=F.filter(f=>f.lv<=l).length;
 T.push({ic:RB.avatar(k,46),h:'Change your look!',t:`You've unlocked ${bu} buddies and ${fr} frames for your avatar.`,a:'Change my avatar',u:'rewards.html#kid'});
 if(L.off||L.ship)T.push({ic:'🛍️',h:`Claim your ${[L.off?L.off+'% off':'',L.ship?'free shipping':''].filter(Boolean).join(' + ')}!`,t:'For your grown-up: member savings on Cowboy Jack merch.',a:'Shop the merch',u:'shop.html'});
 const r=RB.rank(k);if(r<=60)T.push({ic:'🏆',h:`You're in the top ${r}% of Junior Deputies!`,t:'Keep spotting critters to climb higher.',a:'See my stars',u:'rewards.html#kid',note:'Sample data'});
 const nu=nx&&U.find(u=>u.lv===nx.lv);if(nu)T.push({ic:'🔓',h:`Next unlock: ${esc(nu.t)}`,t:`It opens at ${esc(LV[nx.lv].n)}${nu.soon?' (coming soon)':''}.`,a:'How to level up',u:'rewards.html#kid'});
 return T};
// one tip at a time slides in from the bottom left at random moments, then slides away
RB.pop=()=>{if(/rewards\.html|admin\.html/.test(location.pathname)||document.getElementById('rbpop'))return;
 const w=document.createElement('aside');w.id='rbpop';w.setAttribute('aria-label','Cowboy Jack tip');w.setAttribute('aria-live','polite');document.body.appendChild(w);
 const onHome=/(^|\/)(index\.html)?$/.test(location.pathname);let hide=null,next=null,hov=false,last=-1,deck=[];
 const href=u=>onHome&&u.startsWith('index.html#')?u.slice(10):u;
 const busy=()=>document.hidden||document.querySelector('.tvm.on,#modal.on,#cmd.on,#drawer.on,.rbcel,#bkpop.on,.md.on,#bko.on,#a11yp.on');
 const pick=()=>{const T=popTips(),all=[...T,...T,...FACTS];if(!deck.length)deck=all.map((_,i)=>i).sort(()=>Math.random()-.5);let i=deck.pop();if(i===last&&deck.length)i=deck.pop();last=i;return all[i]};
 const out=()=>{clearTimeout(hide);w.classList.remove('on');sched(25000+Math.random()*35000)};
 const show=()=>{if(busy())return sched(8000);const t=pick(),k=kid();
  w.innerHTML=`<button class="rbpx" aria-label="Close tip">×</button><div class="rbpb"><div class="rbpic">${t.ic}</div><div><h4>${t.h}</h4><p>${t.t}</p>${t.bar!=null?`<i class="rbpbar"><i style="width:${Math.max(4,t.bar*100)}%"></i></i>`:''}${k&&!FACTS.includes(t)?`<small class="rbpk">${RB.avatar(k,22)} ${esc(k.name)} · ${k.stars} ⭐</small>`:''}</div></div><div class="rbpf"><a class="rbpa" href="${href(t.u)}">${t.a} →</a>${t.note?`<small class="rbpn">${t.note}</small>`:''}</div>`;
  w.classList.add('on');clearTimeout(hide);hide=setTimeout(function h(){if(hov||w.contains(document.activeElement)){hide=setTimeout(h,2000);return}out()},11000)};
 const sched=ms=>{clearTimeout(next);next=setTimeout(show,ms)};
 w.addEventListener('click',e=>{if(e.target.closest('.rbpx'))out();else if(e.target.closest('.rbpa'))setTimeout(out,300)});
 w.addEventListener('mouseenter',()=>hov=true);w.addEventListener('mouseleave',()=>hov=false);
 RB.popRefresh=()=>{};sched(6000+Math.random()*8000)};
window.RB=RB;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',RB.pop);else RB.pop();
})();
