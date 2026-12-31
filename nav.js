/* shared menu: ruled rows on phones, one dropdown open at a time */
(()=>{
const s=document.createElement("style");
s.textContent=`
body nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:0;row-gap:4px}
body nav>a,body nav>details{margin:0;padding:0;white-space:nowrap;border-right:1px solid #30363d}
body nav>a,body nav>details>summary{display:block;padding:8px 14px;line-height:1.4;cursor:pointer}
body nav>:last-child{border-right:0}
body nav summary{list-style:none}body nav summary::-webkit-details-marker{display:none}
body nav details{position:relative}
body nav details>ul{z-index:80;margin:0;list-style:none;padding:4px 0}
body nav details li{margin:0;border-bottom:1px solid #30363d}body nav details li:last-child{border-bottom:0}
body nav details li a{display:block;padding:9px 14px;margin:0}
@media(max-width:640px){
 body nav{flex-direction:column;align-items:stretch;border:1px solid #30363d;border-radius:10px;overflow:hidden;row-gap:0}
 body nav>a,body nav>details{width:100%;border-right:0;border-bottom:1px solid #30363d;text-align:left}
 body nav>:last-child{border-bottom:0}
 body nav>a,body nav>details>summary{padding:12px 16px}
 body nav details>ul{position:static!important;width:100%;box-sizing:border-box;border:0!important;border-top:1px solid #30363d!important;border-radius:0;box-shadow:none;background:#0d1117}
 body nav details li a{padding:11px 30px;white-space:normal}
 #merry{font-size:6.4vw!important;text-wrap:balance}
}`;
document.head.append(s);
const all=[...document.querySelectorAll("nav details")];
all.forEach(d=>d.addEventListener("toggle",()=>{if(d.open)all.forEach(o=>{if(o!==d)o.open=false})}));
document.addEventListener("click",e=>all.forEach(d=>{if(!d.contains(e.target))d.open=false}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")all.forEach(d=>d.open=false)});
addEventListener("pageshow",()=>all.forEach(d=>d.open=false));
})();
