const L=document.documentElement.lang==='ar'?'ar':'en';
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const pref=store.get('lang')||(/^ar/i.test(navigator.language)?'ar':'en');
if(pref!==L)location.replace(L==='en'?'/ar/':'/');
document.querySelectorAll('[data-lang]').forEach(a=>a.addEventListener('click',()=>store.set('lang',a.dataset.lang)));
const T={en:{wp:'WordPress',cc:'Custom code',pc:'Personal project',v:'View site'},ar:{wp:'ووردبريس',cc:'كود مخصص',pc:'مشروع شخصي',v:'زيارة الموقع'}}[L];
const P=[
['Swat Health Gym','http://swathealthgym.com/','swat-gym.png',1,'Membership site with trainer profiles, class schedule and trial-booking flow.','موقع اشتراكات بملفات المدربين وجدول الحصص وحجز حصة تجريبية.'],
['Executive Tours & Travels','https://executivetourstravels.com','executive-tours.png',1,'Travel platform for northern Pakistan with destination galleries, hotel finder and vehicle booking.','منصة سفر لشمال باكستان مع معارض الوجهات والبحث عن الفنادق وحجز المركبات.'],
['Asif Real Estate','http://asifrealestate.com/','asif-real-estate.png',1,'Property listings with city, type and price filters and lead capture on every listing.','قوائم عقارات مع فلاتر المدينة والنوع والسعر وجمع بيانات العملاء في كل عقار.'],
['Peak Autos','https://www.peakautos.free.nf/','peak-autos.png',1,'Car dealership site with inventory browsing, test-drive booking and one-tap WhatsApp inquiries.','موقع معرض سيارات مع عرض المخزون وحجز تجربة القيادة واستفسار واتساب بنقرة واحدة.'],
['Aura Resorts','https://splendid-sunshine-2b1c77.netlify.app/','aura-resorts.png',0,'Hand-coded concept with custom scroll interactions. No templates, no plugins.','تصميم تجريبي مكتوب بالكود مع تفاعلات تمرير مخصصة، بلا قوالب ولا إضافات.'],
['Auditpass','https://auditpass.akhnd.com/','auditpass.png',0,'SaaS that generates SOC 2, ISO 27001, GDPR and HIPAA policies for startup founders.','منصة SaaS تنشئ سياسات SOC 2 وISO 27001 وGDPR وHIPAA للشركات الناشئة.'],
['Tools','https://tools.akhnd.com/','tools.png',0,'Free, fast utility tools for everyday use. No signup, no downloads.','أدوات مجانية وسريعة للاستخدام اليومي، بلا تسجيل ولا تحميل.'],
['Notepad','https://notepad.akhnd.com/','notepad.png',0,'Free online notepad for quick notes, with plenty of extra features.','مفكرة إلكترونية مجانية لتدوين الملاحظات بسرعة مع ميزات إضافية.']];
const esc=s=>s.replace(/&/g,'&amp;');
document.getElementById('work-grid').innerHTML=P.map(([n,u,i,c,en,ar])=>{
const h=new URL(u).hostname;
return `<article class="card"><a href="${u}" target="_blank" rel="noopener"><div class="host">${h}</div><img src="/assets/${i}" alt="${esc(n)}" width="1600" height="1000" loading="lazy"></a><div class="info"><h3>${esc(n)} <em class="tag${c?'':' c'}">${c?T.wp:T.cc}</em>${c?'':`<em class="tag">${T.pc}</em>`}</h3><p>${L==='ar'?ar:en}</p><a href="${u}" target="_blank" rel="noopener">${T.v}</a></div></article>`}).join('');
const nav=document.getElementById('nav'),mb=document.getElementById('menu');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}));
document.getElementById('form').addEventListener('submit',e=>{
e.preventDefault();const f=e.target,st=document.getElementById('st');
const n=f.n.value.trim(),p=f.p.value,d=f.d.value.trim();
if(!n||!p){st.className='err';st.textContent=L==='ar'?'اكتب اسمك ونوع المشروع.':'Enter your name and project type.';return}
st.className='';st.textContent=L==='ar'?'جارٍ فتح واتساب...':'Opening WhatsApp...';
const t=`New website inquiry\nName: ${n}\nProject: ${p}\nDetails: ${d||'-'}`;
window.open('https://wa.me/923365416775?text='+encodeURIComponent(t),'_blank','noopener');f.reset();
});