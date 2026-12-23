(()=>{"use strict";const doc=document.documentElement,body=document.body,reduce=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let progress=document.querySelector(".page-progress"),top=document.getElementById("backTop");
if(!progress){progress=document.createElement("div");progress.className="page-progress";progress.setAttribute("aria-hidden","true");progress.innerHTML="<i></i>";body.prepend(progress)}
if(!top){top=document.createElement("button");top.id="backTop";top.type="button";top.className="back-top";top.hidden=true;top.innerHTML='<span aria-hidden="true">↑</span><span>Back to top</span>';body.append(top)}
function label(){const vi=doc.lang==="vi";top.setAttribute("aria-label",vi?"Về đầu trang":"Back to top");top.lastElementChild.textContent=vi?"Về đầu trang":"Back to top"}
label();if("MutationObserver" in window)new MutationObserver(label).observe(doc,{attributes:true,attributeFilter:["lang"]});
top.addEventListener("click",()=>window.scrollTo({top:0,behavior:reduce()?"auto":"smooth"}));
let pending=false;function update(){const max=Math.max(1,doc.scrollHeight-innerHeight),y=window.scrollY||0;progress.firstElementChild.style.width=Math.min(100,Math.max(0,y/max*100))+"%";top.hidden=y<480;body.classList.toggle("has-scrolled",y>20);pending=false}
window.addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});window.addEventListener("resize",update,{passive:true});update();
if("IntersectionObserver" in window&&!reduce()){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("motion-visible");observer.unobserve(entry.target)}}),{threshold:.17});document.querySelectorAll(".sectionhead,.intro-overview,.reader .article-text section").forEach(el=>observer.observe(el))}
})();