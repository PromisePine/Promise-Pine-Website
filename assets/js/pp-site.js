
const ENDPOINT='https://formspree.io/f/xoeeepzw';
const RC_KEY='6Lc7agIuAAAAACby81EJZRbQKioPNHd20aNe--cp'; // reCAPTCHA v3 site key
if(RC_KEY){const sc=document.createElement('script');sc.src='https://www.google.com/recaptcha/api.js?render='+RC_KEY;document.head.appendChild(sc)}
const $=(s,r=document)=>r.querySelector(s);
const hd=document.getElementById('hd');addEventListener('scroll',()=>hd.classList.toggle('solid',scrollY>80));
const md=$('#md'),mb=$('#mb');
function closeFilm(){md.hidden=true;mb.innerHTML=''}
document.querySelectorAll('.film').forEach(b=>b.onclick=()=>{mb.style.paddingTop=b.dataset.r+'%';mb.style.width=`min(1000px,100%,calc((100vh - 120px)*${100/b.dataset.r}))`;mb.innerHTML=`<iframe src="https://player.vimeo.com/video/${b.dataset.id}?badge=0&autoplay=1&player_id=0&app_id=58479" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" referrerpolicy="strict-origin-when-cross-origin" title="${b.dataset.t}"></iframe>`;md.hidden=false});
md.onclick=e=>{if(e.target===md||e.target.id==='mx')closeFilm()};addEventListener('keydown',e=>{if(e.key==='Escape')closeFilm()});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.film').forEach(b=>{const g=$('.g',b),set=u=>{g.style.backgroundImage=`url("${u}")`};
if(b.dataset.img)set(b.dataset.img);else fetch('https://vimeo.com/api/oembed.json?width=1280&url='+encodeURIComponent('https://vimeo.com/'+b.dataset.id)).then(r=>r.json()).then(d=>set(d.thumbnail_url)).catch(()=>{});
const pv=document.createElement('div');pv.className='pv';b.insertBefore(pv,$('.play',b));let t;
b.addEventListener('mouseenter',()=>{if(reduce)return;t=setTimeout(()=>{pv.innerHTML=`<iframe src="https://player.vimeo.com/video/${b.dataset.id}?background=1&autoplay=1&muted=1&loop=1&autopause=0&app_id=58479" allow="autoplay" title=""></iframe>`;$('iframe',pv).onload=()=>setTimeout(()=>pv.classList.add('on'),400)},300)});
b.addEventListener('mouseleave',()=>{clearTimeout(t);pv.classList.remove('on');pv.innerHTML=''})});
// Tabs

// Inquiry form (Formspree)
function formHTML(interest,details,btn){return `<form class="f"><input type="hidden" name="_subject" value="Promise Pine inquiry: ${interest}"><input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off"><input type="hidden" name="interested_in" value="${interest}"><input type="hidden" name="details" value="${details}">
<div class="r"><input name="names" placeholder="Your names" required><input name="email" type="email" placeholder="Email" required></div>
<div class="r"><input name="wedding_date" placeholder="Wedding date"><input name="venue" placeholder="Venue (if you have one)"></div>
<textarea name="message" rows="3" placeholder="Tell me about your day"></textarea><div class="err" hidden>Something went wrong — please email matthew@promisepine.com.</div>
<button class="btn primary" type="submit" style="align-self:flex-start">${btn}</button><p style="font-size:12px;opacity:.6;margin:0">This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy">Privacy Policy</a> and <a href="https://policies.google.com/terms">Terms of Service</a> apply.</p></form>`}
function wire(box,ep=ENDPOINT){const f=$('form',box);f.onsubmit=async e=>{e.preventDefault();const b=$('button',f);b.disabled=true;b.textContent='Sending…';
try{const fd=new FormData(f);if(RC_KEY){if(!window.grecaptcha)throw new Error('reCAPTCHA unavailable');await Promise.race([new Promise(r=>grecaptcha.ready(r)),new Promise((_,reject)=>setTimeout(()=>reject(new Error('reCAPTCHA timeout')),10000))]);fd.set('g-recaptcha-response',await grecaptcha.execute(RC_KEY,{action:'submit'}))}const r=await fetch(ep,{method:'POST',body:fd,headers:{Accept:'application/json'}});
if(r.ok){f.outerHTML='<div class="ok">Thank you — I\'ll be in touch soon.</div>'}else {const data=await r.json().catch(()=>null);throw new Error('Formspree HTTP '+r.status+': '+(data?.errors?.map(x=>x.message).join('; ')||data?.error||'Submission rejected'))}}catch(err){console.error('Promise Pine inquiry failed:',err);const msg=$('.err',f);msg.textContent='Something went wrong — please email matthew@promisepine.com.';if(location.hostname==='promise-pine-preview.pages.dev')msg.textContent+=' (Preview diagnostic: '+(err?.message||'Unknown error')+')';msg.hidden=false;b.disabled=false;b.textContent='Try again'}}}
const pkf=$('#pkf');
document.addEventListener('click',e=>{const b=e.target.closest('.pkb');if(!b)return;pkf.innerHTML=formHTML(b.dataset.pk+' (from packages)','','Send inquiry');wire(pkf);pkf.scrollIntoView({behavior:'smooth',block:'center'})});
const mf=$('#main-form');if(mf){mf.innerHTML=formHTML('General inquiry','','Send inquiry');wire(mf);}
// Quiz
// ===== Pricing data: every price lives here once =====
const $m=n=>'$'+n.toLocaleString('en-US');
const ITEM={
ceremony:{name:'Full ceremony edit',price:350,d:'Complete ceremony edit with dedicated audio and multiple camera angles where captured.'},
speeches:{name:'Speeches edit',price:300,d:'Complete standalone edit of speeches and toasts held on the wedding day.'},
firstlook:{name:'First look / private vows edit',price:200,d:'Dedicated edit centered on this intimate part of the day.'},
doc:{name:'Documentary wedding film',price:850,d:'A longer-form chronological edit preserving more of the day and its unfolding story.'},
raw:{name:'RAW footage archive',price:350,d:'Organized usable original camera footage, unedited and without color grading.'},
reel:{name:'Social reel',price:250,d:'Short, shareable vertical edit for social platforms. Included in Signature and Heirloom.'},
hour:{name:'Additional coverage hour',price:250,d:'Extend wedding-day coverage by one hour.'},
second:{name:'Second shooter (up to 6 hours)',price:500,d:'An additional filmmaker for more perspectives and simultaneous moments. Up to 6 hours.'},
s8:{name:'Super 8mm film',price:300,d:'Authentic motion-picture film for a nostalgic, textured accent to the wedding film.'},
hi8:{name:'Hi8 camcorder',price:150,d:'Handheld analog home-video moments woven into the wedding film.'}};
const COL=[
{id:'archive',name:'The Archive Collection',price:750,items:['ceremony','speeches','firstlook'],tag:'For the moments you want to preserve in full.'},
{id:'story',name:'The Story Collection',price:1050,items:['doc','raw'],tag:'For a richer retelling of the day.'},
{id:'analog',name:'The Analog Memories Collection',price:400,items:['s8','hi8'],tag:'For the character and nostalgia of real analog formats.',note:'Availability and analog format details are confirmed before booking.'},
{id:'complete',name:'The Complete Collection',price:2200,items:['ceremony','speeches','firstlook','doc','raw','s8','hi8'],inc:['archive','story','analog'],tag:'All three collections, together.',feat:1}];
const PKG=[
{id:'Essentials',price:1975,film:'4–8',hrs:6},
{id:'Signature',price:2350,film:'8–12',hrs:9,reel:1,pop:1,credit:100},
{id:'Heirloom',price:3095,film:'12–18',hrs:12,reel:1,credit:300}];
const listVal=c=>c.items.reduce((t,k)=>t+ITEM[k].price,0);
const colVal=c=>c.inc?c.inc.reduce((t,i)=>t+listVal(COL.find(x=>x.id===i)),0):listVal(c);
if($('#pk3'))$('#pk3').innerHTML=PKG.map(p=>`<div class="pk${p.pop?' pop':''}">${p.pop?'<span class="tag">Most popular</span>':''}<h3>${p.id}</h3><div class="price"><span>Starting at</span><strong>${$m(p.price)}</strong></div><div class="hf"><small>Highlight film</small><b>${p.film} minutes</b></div><ul class="chk"><li>${p.id==='Heirloom'?'Up to ':''}${p.hrs} hours of coverage</li><li>Drone footage &amp; multi-cam setup</li><li>Personalized website gallery</li>${p.reel?'<li>Social reel</li>':'<li class="off">Social reel available as an add-on</li>'}${p.credit?`<li>${$m(p.credit)} credit toward any collection<a class="seec" href="#collections">See collections below</a></li>`:''}</ul><button class="btn ${p.pop?'primary':'dark'} pkb" data-pk="${p.id}">Inquire about the ${p.id}</button></div>`).join('');
if($('#colls'))$('#colls').innerHTML=COL.map(c=>{const lv=c.inc?c.inc.reduce((t,i)=>t+listVal(COL.find(x=>x.id===i)),0):listVal(c);
return `<div class="coll${c.feat?' feat':''}"><h3>${c.name}</h3><div class="cp">${$m(c.price)}</div><p class="tg">${c.tag}</p><ul class="lst">${(c.inc?c.inc.map(i=>COL.find(x=>x.id===i).name):c.items.map(k=>ITEM[k].name)).map(x=>`<li>${x}</li>`).join('')}</ul><div class="svl">Individually ${$m(lv)}. Save ${$m(lv-c.price)}.</div>${c.note?`<small>${c.note}</small>`:''}</div>`}).join('');
const row=k=>`<div class="mi"><div class="mt"><span class="nm">${ITEM[k].name}</span><span class="pr">${$m(ITEM[k].price)}${k==='hour'?' per hour':''}</span></div><p>${ITEM[k].d}</p></div>`;
const grp=(t,ks)=>`<div class="mg"><h3>${t}</h3>${ks.map(row).join('')}</div>`;
if($('#tiles'))$('#tiles').innerHTML=`<div class="mcol">${grp('Edits &amp; files',['ceremony','speeches','firstlook','doc','raw','reel'])}</div><div class="mcol">${grp('Coverage &amp; crew',['hour','second'])}${grp('Analog film',['s8','hi8'])}</div>`;

// Build your own: running estimate with automatic collection pricing
const bs={pkg:null,cols:new Set(),items:new Set(),hours:0};
const bc=$('#build-card'),est=$('#est');let bi=0;
function calc(){const p=PKG.find(x=>x.id===bs.pkg);if(!p)return{empty:1};
const L=[[p.id+' package',p.price]];let cols=[...bs.cols];if(cols.includes('complete'))cols=['complete'];
const cov=new Set();cols.forEach(id=>COL.find(c=>c.id===id).items.forEach(k=>cov.add(k)));
const rem=new Set([...bs.items].filter(k=>!cov.has(k)&&!(k==='reel'&&p.reel)));
const auto=[];[3,0,1,2].forEach(i=>{const c=COL[i];if(!cols.includes(c.id)&&c.items.every(k=>rem.has(k))){auto.push(c.id);c.items.forEach(k=>rem.delete(k))}});
let save=0,sumC=0;[...cols.map(id=>[id,0]),...auto.map(id=>[id,1])].forEach(([id,a])=>{const c=COL.find(x=>x.id===id);L.push([c.name+(a?' (applied automatically)':''),c.price]);save+=(c.inc?c.inc.reduce((t,i)=>t+listVal(COL.find(x=>x.id===i)),0):listVal(c))-c.price;sumC+=c.price});
const cr=Math.min(p.credit||0,sumC);if(cr)L.push([p.id+' collection credit',-cr]);
rem.forEach(k=>L.push([ITEM[k].name,ITEM[k].price]));
if(bs.hours)L.push(['Additional coverage hour × '+bs.hours,bs.hours*ITEM.hour.price]);
return{L,total:L.reduce((t,l)=>t+l[1],0),save}}
function renderEst(){const r=calc();
if(r.empty){est.innerHTML='<div class="k">YOUR ESTIMATE</div><h3>Start with a package</h3><p class="mu">Your estimate builds here as you choose.</p>';return}
est.innerHTML=`<div class="k">YOUR ESTIMATE</div>${r.L.map(l=>`<div class="rw"><span>${l[0]}</span><span>${l[1]<0?'−':''}${$m(Math.abs(l[1]))}</span></div>`).join('')}<div class="rw tot"><span>Estimated total</span><span class="am">${$m(r.total)}</span></div>${r.save?`<div class="sv2">Collection savings included: ${$m(r.save)}</div>`:''}<p class="mu">Packages are starting prices. Final pricing is confirmed on your consultation call.</p>`}
const opt=(a,t,p,on,dis,sub)=>`<button class="opt pr" ${a}aria-pressed="${on}"${dis?' disabled':''}><span>${t}${sub?`<small>${sub}</small>`:''}</span><em>${p}</em></button>`;
const nav=i=>`<div class="bn"><button class="btn dark" id="bn">Continue</button>${i<3?`<button class="btn ghost" id="bx">${i===1?'No collection':'No add-ons'}</button>`:''}<button class="back" id="bb" style="margin:0">Back</button></div>`;
function wireNav(i){$('#bn').onclick=()=>{bi=i+1;step()};if($('#bx'))$('#bx').onclick=()=>{if(i===1)bs.cols.clear();else{bs.items.clear();bs.hours=0}bi=i+1;step()};$('#bb').onclick=()=>{bi=i-1;step()}}
function step(){renderEst();const pr=`<div class="prog">${bi+1} of 4</div>`;
if(bi===0){bc.innerHTML=pr+`<div class="q">Which package fits your highlight film?</div><div class="opts">${PKG.map(p=>opt(`data-p="${p.id}" `,`<strong>${p.id}</strong> ${p.film} minute highlight film`,$m(p.price),bs.pkg===p.id,0,`${p.hrs} hours, drone &amp; multi-cam, personalized gallery${p.reel?', social reel':''}${p.credit?', '+$m(p.credit)+' collection credit':''}`)).join('')}</div>`;
bc.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{bs.pkg=b.dataset.p;bi=1;step()});return}
const p=PKG.find(x=>x.id===bs.pkg);
if(bi===1){bc.innerHTML=pr+`<div class="q">Add a collection?</div><div class="hint">Bundled add-ons, priced below buying them one by one.${p.credit?' Your '+$m(p.credit)+' '+p.id+' credit applies to any collection.':''}</div><div class="opts">${COL.map(c=>opt(`data-c="${c.id}" `,`<strong>${c.name}</strong>`,$m(c.price),bs.cols.has(c.id),0,(c.inc?'Everything in the Archive, Story and Analog Memories Collections':c.items.map(k=>ITEM[k].name).join(', '))+'. Save '+$m(colVal(c)-c.price)+'.')).join('')}</div>${nav(1)}`;
bc.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const id=b.dataset.c;if(bs.cols.has(id))bs.cols.delete(id);else{id==='complete'?bs.cols.clear():bs.cols.delete('complete');bs.cols.add(id)}step()});wireNav(1);return}
if(bi===2){const cov=new Set();(bs.cols.has('complete')?['complete']:[...bs.cols]).forEach(id=>COL.find(c=>c.id===id).items.forEach(k=>cov.add(k)));
bc.innerHTML=pr+`<div class="q">Anything to add on?</div><div class="opts">${['ceremony','speeches','firstlook','doc','raw','reel','second','s8','hi8'].map(k=>{const inc=k==='reel'&&p.reel,c=cov.has(k);return opt(`data-k="${k}" `,ITEM[k].name+(inc?' (in your package)':c?' (in your collection)':''),inc||c?'Included':$m(ITEM[k].price),bs.items.has(k)&&!inc&&!c,inc||c)}).join('')}<div class="step2"><span>Additional coverage hours <em>${$m(ITEM.hour.price)} each</em></span><span class="ctr"><button id="hm" aria-label="Fewer hours">−</button><b id="hv">${bs.hours}</b><button id="hp" aria-label="More hours">+</button></span></div></div>${nav(2)}`;
bc.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;bs.items.has(k)?bs.items.delete(k):bs.items.add(k);step()});
$('#hm').onclick=()=>{bs.hours=Math.max(0,bs.hours-1);step()};$('#hp').onclick=()=>{bs.hours=Math.min(6,bs.hours+1);step()};wireNav(2);return}
const r=calc(),txt=r.L.map(l=>l[0]+': '+(l[1]<0?'-':'')+$m(Math.abs(l[1]))).join(' | ')+' | Estimated total: '+$m(r.total);
bc.innerHTML=pr+`<div class="res"><div class="q">Your build</div><div class="t">${$m(r.total)} estimated</div><p>${r.L.map(l=>l[0]).join(', ')}.</p><button class="btn dark" id="bi" style="margin-top:20px">Inquire about this build</button><div id="bf"></div><div class="bn"><button class="back" id="bb" style="margin:0">Back</button><button class="back" id="br" style="margin:0">Start over</button></div></div>`;
$('#bi').onclick=()=>{const b=$('#bf');b.innerHTML=formHTML('Custom build',txt,'Send inquiry');wire(b);$('#bi').hidden=true};
$('#bb').onclick=()=>{bi=2;step()};$('#br').onclick=()=>{bs.pkg=null;bs.cols.clear();bs.items.clear();bs.hours=0;bi=0;step()}}
if(bc&&est)step();
// Testimonials
const sl=document.querySelectorAll('.slide'),dt=$('#dots');let ti=0;
sl.forEach((_,i)=>{const d=document.createElement('button');d.className='dot'+(i?'':' on');d.setAttribute('aria-label','Review '+(i+1));d.onclick=()=>show(i);dt.appendChild(d)});
function show(i){sl[ti].classList.remove('on');dt.children[ti].classList.remove('on');ti=i;sl[ti].classList.add('on');dt.children[ti].classList.add('on')}
if(sl.length)setInterval(()=>show((ti+1)%sl.length),7000);

const menu=document.querySelector('.menu-toggle');if(menu)menu.onclick=function(){const open=document.querySelector('#site-nav').classList.toggle('open');this.setAttribute('aria-expanded',open)};
if((location.pathname==='/'||location.pathname==='/index.html')&&['#build','#packages','#collections','#addons'].includes(location.hash))location.replace('/investment/'+location.hash);