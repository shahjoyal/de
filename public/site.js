const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');let products=[],settings={},cfg={whatsapp:''};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ph=(s,w=800)=>`https://picsum.photos/seed/${s}/${w}/600`;
const T=(k,d)=>esc(settings[k]||d);
const api=async(u,o)=>{const r=await fetch(u,o);if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||'Request failed');return r.json()};

const wave=`<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none"><path fill="#F1F5F9" d="M0 50C200 90 400 0 720 40s560 40 720 10V90H0z"/><path fill="#087E83" d="M0 60C260 20 520 90 800 55s450-20 640 5V90H0z" style="opacity:.25"/></svg>`;
const applications=[['⚙️','Mould making','Precision moulds for resin, PU, wax and concrete casting.'],['🔌','Electronics','Potting and encapsulation that protects sensitive components.'],['🍽️','Food & kitchenware','Food-grade silicone for baking moulds and utensils.'],['🏭','Industrial parts','Gaskets, seals and soft-touch components.'],['🎨','Art & prototyping','Fast, accurate replicas of detailed originals.'],['🩺','Medical devices','Clean, consistent grades for device manufacturing.']];
const why=[['✅','Consistent quality','Every batch is tested before it ships.'],['🚚','On-time delivery','Reliable stock and dispatch across India.'],['🧪','Technical support','Datasheets, MSDS and guidance with every order.'],['💰','Fair pricing','Direct supply with transparent quotes.']];
let loaded=false;const sk=()=>'<div class="card pc sk"><div class="im"></div><div class="tx"><span class="tag">&nbsp;</span><h3>&nbsp;</h3><p>&nbsp;</p></div></div>';
const feat=()=>products.slice(0,4).map((p,i)=>card(p,i).replace('card pc rv','card pc')).join('');
const clients=['Client One','Client Two','Client Three','Client Four','Client Five','Client Six','Client Seven','Client Eight'];

const card=(p,i=0)=>`<a class="card pc rv" style="--i:${i}" href="#/product/${p._id}"><div class="im"><img loading="lazy" src="${esc(p.images?.[0]||ph(p._id))}" alt="${esc(p.name)}"></div><div class="tx"><span class="tag">${esc(p.category)}</span><h3>${esc(p.name)}</h3><p>${esc(p.short)}</p><span class="more">View details →</span></div></a>`;
const enqForm=(prod='')=>`<form class="f" data-prod="${esc(prod)}"><input name="name" placeholder="Your name *" required><input name="phone" placeholder="Phone number *" required type="tel"><input name="email" placeholder="Email" type="email"><input name="company" placeholder="Company"><textarea class="full" name="message" placeholder="Tell us what you need"></textarea><button class="btn full" style="justify-content:center">Send enquiry</button></form>`;

const pages={
home(){return`<div class="pt">
<section class="hero"><div class="wrap hgrid"><div>
 <h1><span><b>Silicone that</b></span><span><b>performs</b></span><span><b>every pour.</b></span></h1>
 <p class="lead" data-key="heroSub">${T('heroSub','Dhruv Enterprises supplies addition cure, condensation cure and high tear strength silicone rubbers, plus primers, to manufacturers across India.')}</p>
 <div class="hbtns"><a class="btn" href="#/products">Explore products</a><a class="btn ghost" href="#/contact">Talk to our team</a></div></div>
 <div class="vis"><div class="ring"></div><div class="photo"><img src="${ph('factory',700)}" alt="Dhruv Enterprises facility"></div>
  <div class="chip c1">Platinum cure<small>Low shrinkage grades</small></div><div class="chip c2">Fast cure<small>Demould in 30 min</small></div></div></div>${wave}</section>
<section class="alt" style="padding-top:20px"><div class="wrap who"><div class="pic rv"><img src="${ph('lab',800)}" alt="Quality lab"></div><div class="rv"><h2>Who are we?</h2>
 <p class="lead" style="margin-top:18px" data-key="whoText">${T('whoText','Dhruv Enterprises is a trusted supplier of industrial silicone rubbers. We help moulders, electronics makers and manufacturers get reliable materials, clear technical data and honest pricing.')}</p>
 <div class="stats"><div><b data-count="10">0</b>Years of experience</div><div><b data-count="150">0</b>Clients served</div><div><b data-count="25">0</b>Products</div></div></div></div></section>
<section><div class="wrap"><div class="head rv"><h2>Our applications</h2><p>Where our silicones are used every day.</p></div><div class="grid">${applications.map((a,i)=>`<div class="card rv" style="--i:${i}"><div class="ic">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('')}</div></div></section>
<section class="alt"><div class="wrap"><div class="head rv"><h2>Why us?</h2></div><div class="grid">${why.map((a,i)=>`<div class="card rv" style="--i:${i}"><div class="ic">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('')}</div></div></section>
<section><div class="wrap"><div class="head rv"><h2>Featured products</h2><p>Click any product for features, datasheet and pack sizes.</p></div><div class="fp"><div class="fp-track">${loaded?feat():[1,2,3,4].map(sk).join('')}</div><button class="fp-btn prev" aria-label="Previous product">‹</button><button class="fp-btn next" aria-label="Next product">›</button></div>
 <p style="margin-top:36px" class="rv"><a class="btn" href="#/products">Explore all products</a></p></div></section>
<section class="alt"><div class="wrap"><div class="head rv"><h2>Our clients</h2></div></div><div class="marq rv"><div class="track">${[...clients,...clients].map(c=>`<div class="logo">${c}</div>`).join('')}</div></div></section>
<section><div class="wrap enq"><div class="rv"><h2>Want to enquire something else?</h2><p class="lead" style="margin-top:14px">Share your requirement and our team will reach out to you shortly.</p></div><div class="rv">${enqForm()}</div></div></section>
<section style="padding-top:0"><div class="wrap"><div class="cta rv"><h2>Need pricing today?</h2><a class="btn" data-wa>Request quote on WhatsApp</a></div></div></section></div>`},

products(){const cats=['All',...new Set(products.map(p=>p.category))];
 return`<div class="pt"><div class="pagehead"><div class="wrap"><h1>Products</h1><p>Silicone rubbers and primers for every process.</p></div></div>
 <section><div class="wrap"><div class="filters">${cats.map((c,i)=>`<button class="${i?'':'on'}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="grid" id="plist">${loaded?products.map(card).join(''):[1,2,3,4].map(sk).join('')}</div></div></section></div>`},

product(id){if(!loaded)return`<div class="pt page"><section><div class="wrap"><div class="grid">${sk()}</div></div></section></div>`;const p=products.find(x=>x._id===id);if(!p)return`<div class="page wrap"><h2>Product not found</h2><a class="btn" href="#/products">Back to products</a></div>`;
 const ims=p.images?.length?p.images:[ph(p._id)];
 return`<div class="pt page"><section style="padding-top:20px"><div class="wrap"><a class="crumb" href="#/products">← Back to products</a><div class="det">
 <div class="gal"><img id="big" src="${esc(ims[0])}" alt="${esc(p.name)}"><div class="thumbs">${ims.map(i=>`<img src="${esc(i)}" alt="" onclick="big.src=this.src">`).join('')}</div></div>
 <div><span class="tag">${esc(p.category)}</span><h1 style="font-size:clamp(2rem,4vw,3rem)">${esc(p.name)}</h1><p style="margin:16px 0 24px">${esc(p.description)}</p>
 <h3>Features</h3><ul>${(p.features||[]).map(f=>`<li>${esc(f)}</li>`).join('')}</ul><h3>Applications</h3><ul>${(p.applications||[]).map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
 <h3>Pack sizes</h3><div class="pills">${(p.packSizes||[]).map(f=>`<span>${esc(f)}</span>`).join('')}</div>
 <p class="price" style="margin-bottom:20px">${esc(p.price||'On request')}</p>
 <div class="docs">${p.datasheet?`<a class="btn ghost sm" href="${esc(p.datasheet)}" target="_blank">Technical datasheet (PDF)</a>`:''}${p.msds?`<a class="btn ghost sm" href="${esc(p.msds)}" target="_blank">MSDS (PDF)</a>`:''}</div>
 <a class="btn" href="#enq">Enquire about this product</a></div></div>
 <div id="enq" style="margin-top:70px" class="card"><h2 style="margin-bottom:20px">Enquire about ${esc(p.name)}</h2>${enqForm(p.name)}</div></div></section></div>`},

services(){return`<div class="pt"><div class="pagehead"><div class="wrap"><h1>Services</h1><p>More than supply. Support from selection to production.</p></div></div><section><div class="wrap grid">
 ${[['🧬','Material selection','We help you pick the right grade for your mould, cure time and budget.'],['📦','Custom packing','Pack sizes from 1 kg to bulk drums.'],['🛠️','Technical support','Datasheets, MSDS and process advice on call.'],['🚛','Pan-India delivery','Reliable dispatch to your factory gate.']].map((a,i)=>`<div class="card rv" style="--i:${i}"><div class="ic">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]}</p></div>`).join('')}</div></section></div>`},

about(){return`<div class="pt"><div class="pagehead"><div class="wrap"><h1>About us</h1><p>The people and the story behind Dhruv Enterprises.</p></div></div>
 <section><div class="wrap who"><div class="pic rv"><img src="${ph('owner',800)}" alt="Dhruv Enterprises"></div><div class="rv"><h2>How we started</h2>
 <p class="lead" style="margin-top:18px" data-key="aboutText">${T('aboutText','Dhruv Enterprises began with a simple goal: give Indian manufacturers dependable silicone materials with honest technical support. Today we supply moulders, electronics makers and industrial buyers across the country.')}</p>
 <div class="owner"><img class="avatar" src="${ph('suresh',200)}" alt="Suresh Kedia"><div><h3>Suresh Kedia</h3><p>Business Owner, Dhruv Enterprises</p></div></div></div></div></section></div>`},

contact(){return`<div class="pt"><div class="pagehead"><div class="wrap"><h1>Contact us</h1><p>We usually reply within one working day.</p></div></div>
 <section><div class="wrap enq"><div class="rv"><div class="grid" style="grid-template-columns:1fr">
 <div class="card"><h3>Address</h3><p data-key="address">${T('address','Your address, City, India')}</p></div>
 <div class="card"><h3>Phone</h3><p>${T('phone','+91 00000 00000')}</p></div>
 <div class="card"><h3>Email</h3><p>${T('email','sales@dhruventerprises.com')}</p></div></div></div>
 <div class="rv"><h2 style="margin-bottom:20px">Send an enquiry</h2>${enqForm()}</div></div></section></div>`}
};

function bind(){
 // reveal
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
 // counters
 const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=+e.target.dataset.count;let t0;const f=t=>{t0??=t;const k=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(n*(1-Math.pow(1-k,3)))+'+';k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}));$$('[data-count]').forEach(e=>co.observe(e));
 // card spotlight
 $$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
 // filters
 $$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const c=b.dataset.cat;
  $('#plist').innerHTML=products.filter(p=>c==='All'||p.category===c).map(card).join('');$$('#plist .rv').forEach(e=>setTimeout(()=>e.classList.add('in'),30))});
 // enquiry forms
 $$('form.f').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));d.product=f.dataset.prod;const b=$('button',f);b.disabled=true;b.textContent='Sending…';
  try{await api('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});f.outerHTML='<div class="ok">Thank you! Our team will reach out to you shortly.</div>'}
  catch(err){b.disabled=false;b.textContent='Send enquiry';alert(err.message)}});
 initCarousel();
 $$('[data-wa]').forEach(a=>{a.href=wa();a.target='_blank'});
}
const wa=(t='Hello Dhruv Enterprises, I would like to request a quote.')=>`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(t)}`;

let fpTimer;
function initCarousel(){
 clearInterval(fpTimer);const fp=$('.fp');if(!fp)return;const tr=$('.fp-track',fp);
 const mobile=()=>matchMedia('(max-width:900px)').matches;
 const step=()=>{const c=tr.children[0];return c?c.getBoundingClientRect().width+14:0};
 const go=d=>{if(!mobile())return;const max=tr.scrollWidth-tr.clientWidth;
  if(d>0&&tr.scrollLeft>=max-4)tr.scrollTo({left:0,behavior:'smooth'});
  else if(d<0&&tr.scrollLeft<=4)tr.scrollTo({left:max,behavior:'smooth'});
  else tr.scrollBy({left:d*step(),behavior:'smooth'})};
 $('.next',fp).onclick=()=>{go(1);restart()};$('.prev',fp).onclick=()=>{go(-1);restart()};
 const restart=()=>{clearInterval(fpTimer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)fpTimer=setInterval(()=>go(1),3000)};
 ['touchstart','pointerenter'].forEach(e=>tr.addEventListener(e,()=>clearInterval(fpTimer),{passive:true}));
 ['touchend','pointerleave'].forEach(e=>tr.addEventListener(e,restart,{passive:true}));
 restart();
}
function route(){
 const h=location.hash.slice(2)||'';const [pg,id]=h.split('/');
 if(location.hash==='#enq')return $('#enq')?.scrollIntoView({behavior:'smooth'});
 const name=pages[pg]?pg:'home';app.innerHTML=pages[name](id);
 $$('#links a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/'+(name==='product'?'products':name==='home'?'':name)));
 closeMenu();window.scrollTo(0,0);document.body.classList.toggle('inner',name!=='home');$('#nav').classList.toggle('solid',name!=='home');bind();
 if(id&&name==='product')$('#wa').href=wa('Hi, I am interested in '+(products.find(p=>p._id===id)?.name||'your products'));else $('#wa').href=wa();
 document.title=(name==='home'?'':name[0].toUpperCase()+name.slice(1)+' | ')+'Dhruv Enterprises';
}
const closeMenu=()=>{$('#links').classList.remove('open');$('#burger').classList.remove('open');$('#burger').setAttribute('aria-expanded','false')};
$('#burger').onclick=()=>{const o=$('#links').classList.toggle('open');$('#burger').classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o)};
addEventListener('scroll',()=>{$('#nav').classList.toggle('solid',scrollY>30||document.body.classList.contains('inner'));const h=document.documentElement;$('#progress').style.width=scrollY/(h.scrollHeight-h.clientHeight)*100+'%'},{passive:true});
$('#sub').onsubmit=async e=>{e.preventDefault();try{await api('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('input',e.target).value})});e.target.reset();$('#subMsg').textContent='Subscribed. Thank you!'}catch(x){$('#subMsg').textContent=x.message}};
$('#yr').textContent=new Date().getFullYear();
addEventListener('hashchange',route);

(async()=>{
 route();
 try{[products,settings,cfg]=await Promise.all([api('/api/products'),api('/api/settings'),api('/api/config')])}catch(e){console.warn(e)}
 loaded=true;
 for(const[k,v]of Object.entries(settings))$$(`[data-key="${k}"]`).forEach(el=>el.textContent=v);
 const cur=(location.hash.slice(2)||'').split('/')[0];
 if(cur==='products'||cur==='product')route();
 else{const tr=$('.fp-track');if(tr){tr.innerHTML=feat();$$('.card',tr).forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));initCarousel()}}
 $('#wa').href=wa();$$('[data-wa]').forEach(x=>x.href=wa());
})();
