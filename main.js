{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5587991922148?text="+encodeURIComponent(t),liga=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Gym Center Fitness e quero saber como começar a treinar."));
$("[data-year]").textContent=new Date().getFullYear();
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
// títulos: cada palavra sobe
$$("h2:not(.fixo)").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));addEventListener("keydown",e=>{if(e.key=="Escape"&&nav.classList.contains("open")){abre(false);bg.focus()}});$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Petrolina
const H={0:[8,12],1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,22],6:[13,18]};
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Recife",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=h>=o[0]&&h<o[1],q=on?`até as ${o[1]}h de hoje`:h<o[0]?`abre hoje às ${o[0]}h`:`abre amanhã às ${H[(d+1)%7][0]}h`;
document.body.classList.toggle("on",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=q;$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+q+".";
$$(".pla li").forEach(l=>l.classList.toggle("hoje",l.dataset.d.split(" ").includes(""+d)))};
hora();setInterval(hora,6e4);
// menu com logo e WhatsApp aparecem quando a logo grande sai
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez
const conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w]").forEach(e=>olho.observe(e));}
