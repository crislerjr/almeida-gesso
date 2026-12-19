/* Comportamento do site: menu, animações, parallax e links do WhatsApp.
   Número e fotos ficam em config.js. */
const AZ="#0E1A29",OU="#D6AB39";
const BG=["linear-gradient(#243a58,#0E1A29)","linear-gradient(160deg,#0E1A29,#2b3d58)","linear-gradient(#718096,#0E1A29)"];
const ART={capa:v=>`<defs><radialGradient id="cg"><stop offset="0" stop-color="${OU}" stop-opacity=".6"/><stop offset="1" stop-color="${OU}" stop-opacity="0"/></radialGradient></defs><path vector-effect="non-scaling-stroke" d="M52 0V100M74 0V100M94 0V100M52 40H100M52 70H100" fill="none" stroke="#F6F7F9" stroke-opacity=".07"/><rect x="58" y="28" width="38" height="24" rx="2.2" fill="${OU}" fill-opacity=".05" stroke="${OU}" stroke-opacity=".55" vector-effect="non-scaling-stroke"/><rect x="61.2" y="31.2" width="31.6" height="17.6" rx="1.2" fill="none" stroke="${OU}" stroke-opacity=".28" vector-effect="non-scaling-stroke"/><g><circle cx="66" cy="40" r="3.4" fill="url(#cg)" opacity=".45"/><circle cx="77" cy="40" r="3.4" fill="url(#cg)" opacity=".45"/><circle cx="88" cy="40" r="3.4" fill="url(#cg)" opacity=".45"/></g><g fill="#fff3d1"><circle cx="66" cy="40" r=".5"/><circle cx="77" cy="40" r=".5"/><circle cx="88" cy="40" r=".5"/></g>`,
forro:v=>`<g stroke="#F6F7F9" stroke-width=".3" opacity=".5"><path d="M0 ${25+v*5}h100M0 60h100M${25+v*8} 0v100M68 0v100"/></g><g fill="${OU}"><circle cx="46" cy="42" r="2.5"/><circle cx="82" cy="42" r="2.5"/><circle cx="46" cy="78" r="2.5"/></g>`,
sanca:v=>`<path d="M10 20h80v60H10z" fill="none" stroke="#F6F7F9" stroke-width=".4" opacity=".5"/><rect x="18" y="${26+v*6}" width="64" height="2" fill="${OU}"/><rect x="18" y="${26+v*6}" width="64" height="30" fill="${OU}" opacity=".14"/>`,
parede:v=>`<g fill="#F6F7F9" opacity=".2"><rect x="8" y="12" width="26" height="76"/><rect x="37" y="12" width="26" height="76"/><rect x="66" y="12" width="26" height="76"/></g><path d="M8 88h84" stroke="${OU}" stroke-width="1.2"/>`};
const art=(e)=>{e.style.setProperty("--g",BG[e.dataset.v%3]);e.insertAdjacentHTML("afterbegin",`<svg viewBox="0 0 100 100" preserveAspectRatio="${e.dataset.art=="capa"?"xMaxYMid":"xMidYMid"} slice">${ART[e.dataset.art](+e.dataset.v)}</svg>`)};
const ALT={capa:"Teto de gesso com sanca iluminada",quem1:"Gilvane, fundador da Almeida Gesso e Acabamentos",quem4:"Logotipo da Almeida Gesso e Acabamentos",forros:"Forro de gesso",sancas:"Sanca de gesso com iluminação",paredes:"Parede em drywall"};
const setImg=(e,k)=>{const u=FOTOS[k];if(u){e.style.backgroundImage=`url("${u}")`;e.querySelector("svg")?.remove();e.setAttribute("role","img");e.setAttribute("aria-label",ALT[k]||ALT[k.replace(/\d+$/,"")]||"")}};
document.querySelectorAll("[data-art]").forEach(art);
const lz=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){setImg(x.target,x.target.dataset.img);lz.unobserve(x.target)}}),{rootMargin:"600px 0px"});
document.querySelectorAll("[data-img]").forEach(e=>e.closest(".cover")?setImg(e,e.dataset.img):lz.observe(e));
const msg=encodeURIComponent("Olá! Gostaria de fazer um orçamento com a Almeida Gesso e Acabamentos.");
document.querySelectorAll("[data-wa]").forEach(a=>a.href=`https://wa.me/${WHATSAPP}?text=${msg}`);
Promise.race([Promise.all([document.fonts?document.fonts.ready:0,new Promise(r=>{if(!FOTOS.capa)return r();const i=new Image();i.onload=i.onerror=r;i.src=FOTOS.capa})]),new Promise(r=>setTimeout(r,2500))]).then(()=>setTimeout(()=>{document.querySelector(".load").classList.add("off");setTimeout(startText,350)},120));
const hd=document.getElementById("top"),mb=document.querySelector(".menu"),nv=document.getElementById("menu");
addEventListener("scroll",()=>hd.classList.toggle("sc",scrollY>20),{passive:true});
const tg=o=>{nv.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Fechar menu":"Abrir menu")};
mb.onclick=()=>tg(!nv.classList.contains("open"));nv.querySelectorAll("a").forEach(a=>a.onclick=()=>tg(false));
addEventListener("keydown",e=>e.key==="Escape"&&tg(false));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
/* animação dos textos ao rolar */
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.querySelectorAll("h1,h2,h3").forEach(h=>{const s=h.textContent.trim();h.setAttribute("aria-label",s);h.innerHTML=s.split(/\s+/).map((w,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(" ");h.classList.add("tx")});
document.querySelectorAll(".cover p,.svc .sum,.svc dl").forEach(e=>e.classList.add("tx2"));
const ap=document.querySelector(".about p");
ap.setAttribute("aria-label",ap.textContent.trim());
ap.innerHTML=ap.textContent.trim().split(/\s+/).map(w=>`<span class="sw" aria-hidden="true">${w}</span>`).join(" ");
const sw=[...ap.children];
const lit=()=>{const r=ap.getBoundingClientRect(),h=innerHeight,p=Math.min(1,Math.max(0,(h*.88-r.top)/(h*.45)));sw.forEach((w,i)=>w.classList.toggle("on",still||i<p*sw.length))};
addEventListener("scroll",lit,{passive:true});lit();
function startText(){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.2});document.querySelectorAll(".tx,.tx2").forEach(e=>o.observe(e))}
/* parallax */
const els=[...document.querySelectorAll("[data-speed]")];
if(!matchMedia("(prefers-reduced-motion:reduce)").matches){let t=false;const run=()=>{t=false;const h=innerHeight;els.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>h+200)return;e.style.transform=`translateY(${-(r.top+r.height/2-h/2)*e.dataset.speed}px)`})};
addEventListener("scroll",()=>{if(!t){t=true;requestAnimationFrame(run)}},{passive:true});run()}
