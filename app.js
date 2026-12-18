const ICONS={
shirt:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M22 12 8 22l7 10 5-3v23h24V29l5 3 7-10-14-10a10 10 0 0 1-20 0z"/></svg>',
jacket:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M24 10 12 18l6 12 4-2v26h20V28l4 2 6-12-12-8-8 8z"/><path d="M32 18v36"/></svg>',
pants:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M20 8h24l3 48H36l-4-30-4 30H17z"/><path d="M20 16h24"/></svg>',
bag:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M18 22a14 14 0 0 1 28 0v30a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z"/><path d="M24 36h16v12H24zM26 22v-4a6 6 0 0 1 12 0v4"/></svg>',
watch:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M26 6h12l2 12H24zM24 46h16l-2 12H26z"/><circle cx="32" cy="32" r="14"/><path d="M32 24v8l6 4"/></svg>',
glasses:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M6 24h52l-4 16a8 8 0 0 1-8 6h-4a8 8 0 0 1-7-4l-3-6-3 6a8 8 0 0 1-7 4h-4a8 8 0 0 1-8-6z"/></svg>',
shoe:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M6 44V32l16-4 10 8h14a12 12 0 0 1 12 12v2H6z"/><path d="M6 52h52M26 34l6 4M32 38l6 3"/></svg>',
sandal:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M14 54c-4-14 2-34 14-42l6 8c-8 6-10 20-8 34zM38 54c-2-14 0-28 8-34l6-8c12 8 10 28 6 42z"/></svg>'};
const P=[["قميص قطني","ملابس",350,"shirt","#e0e7ff"],["جاكيت خفيف","ملابس",890,"jacket","#fce7f3"],["بنطلون كاجوال","ملابس",520,"pants","#dbeafe"],["حقيبة ظهر","إكسسوارات",640,"bag","#fef3c7"],["ساعة يد","إكسسوارات",1200,"watch","#e5e7eb"],["نظارة شمس","إكسسوارات",410,"glasses","#d1fae5"],["حذاء رياضي","أحذية",980,"shoe","#ffedd5"],["صندل صيفي","أحذية",330,"sandal","#fae8ff"]].map((p,i)=>({id:i,name:p[0],cat:p[1],price:p[2],e:p[3],bg:p[4]}));
const $=s=>document.querySelector(s);let cat="الكل",q="";let cart={};try{cart=JSON.parse(localStorage.getItem("khait_cart")||"{}")}catch(e){}
const money=n=>n.toLocaleString("ar-EG")+" ج.م";
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function tabs(){const t=$("#tabs");t.replaceChildren();["الكل",...new Set(P.map(p=>p.cat))].forEach(c=>{const b=el("button",c===cat?"on":"",c);b.onclick=()=>{cat=c;tabs();grid()};t.append(b)})}
function grid(){const g=$("#grid");g.replaceChildren();const l=P.filter(p=>(cat==="الكل"||p.cat===cat)&&p.name.includes(q));$("#none").hidden=l.length>0;
l.forEach(p=>{const c=el("div","card"),i=el("div","img");i.innerHTML=ICONS[p.e]||"";i.setAttribute("aria-hidden","true");i.style.background=`linear-gradient(150deg,#ffffff88,transparent 55%),${p.bg}`;const f=el("div","info");const b=el("button","","أضف للسلة");b.onclick=()=>add(p.id);f.append(el("span","cat",p.cat),el("h3","",p.name),el("span","price",money(p.price)),b);c.append(i,f);g.append(c)})}
function save(){localStorage.setItem("khait_cart",JSON.stringify(cart));draw()}
function add(id){cart[id]=(cart[id]||0)+1;save();$("#drawer").hidden=false}
function draw(){const it=$("#items");it.replaceChildren();let tot=0,n=0;Object.entries(cart).forEach(([id,k])=>{const p=P[id];if(!p)return;tot+=p.price*k;n+=k;const r=el("div","row"),t=el("div","t");t.innerHTML=ICONS[p.e]||"";t.setAttribute("aria-hidden","true");t.style.background=p.bg;const nm=el("div","n");nm.append(el("div","",p.name),el("small","",money(p.price)));const q=el("div","qty");const m=el("button","","−"),pl=el("button","","+");m.onclick=()=>{cart[id]--;if(cart[id]<=0)delete cart[id];save()};pl.onclick=()=>{cart[id]++;save()};q.append(m,el("span","",k),pl);r.append(t,nm,q);it.append(r)});
if(!n)it.append(el("p","","السلة فارغة."));$("#count").textContent=n;$("#total").textContent=money(tot)}
$("#cartBtn").onclick=()=>{$("#drawer").hidden=false};$("#close").onclick=()=>{$("#drawer").hidden=true};
$("#q").oninput=e=>{q=e.target.value.trim();grid()};
$("#checkout").onclick=()=>{if(!Object.keys(cart).length){$("#note").textContent="أضف منتجًا أولًا.";return}cart={};save();$("#note").textContent="تم تسجيل الطلب (تجريبي). لا يوجد دفع."};
tabs();grid();draw();
