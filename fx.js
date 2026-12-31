/* sub-page effects: lantern glow and dust motes; on/off is remembered per page */
(()=>{
const key="fx-sub:"+(location.pathname.split("/").pop()||"index"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let on=!still;try{const v=localStorage.getItem(key);if(v)on=v==="on"}catch(e){}
const css=document.createElement("style");
css.textContent="#fxglow,#fxdust{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;mix-blend-mode:screen;z-index:50}#fxglow{background:radial-gradient(280px circle at var(--mx,50%) var(--my,30%),rgba(255,214,140,.20),rgba(255,160,60,.11) 32%,rgba(255,110,20,.04) 62%,transparent 100%)}#fxbtn{position:fixed;top:12px;right:14px;z-index:60;display:flex;align-items:center;gap:8px;background:rgba(22,27,34,.94);border:1px solid #30363d;border-radius:999px;padding:6px 12px;font-family:inherit;font-size:.8rem;font-weight:700;color:#e6edf3;cursor:pointer}#fxbtn i{width:42px;height:22px;border-radius:999px;background:#30363d;position:relative;transition:.25s}#fxbtn i::after{content:'';position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#8b949e;transition:.25s}#fxbtn[aria-checked=true] i{background:#2ea043;box-shadow:0 0 10px 3px rgba(72,230,110,.75)}#fxbtn[aria-checked=true] i::after{left:23px;background:#fff;box-shadow:0 0 8px #fff}";
document.head.append(css);
const glow=Object.assign(document.createElement("div"),{id:"fxglow"}),c=Object.assign(document.createElement("canvas"),{id:"fxdust"}),b=Object.assign(document.createElement("button"),{id:"fxbtn",type:"button"});
document.body.append(glow,c);b.setAttribute("role","switch");b.innerHTML="<span></span><i></i>";document.body.append(b);
const g=c.getContext("2d");let W,H,id=0,last=0,D=[];
const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight;const n=Math.min(220,Math.round(W*H/7000));D=Array.from({length:n},()=>[Math.random()*W,Math.random()*H,.8+Math.random()*1.6,Math.random()*6.28])};
addEventListener("resize",size);size();
addEventListener("pointermove",e=>{document.documentElement.style.setProperty("--mx",e.clientX+"px");document.documentElement.style.setProperty("--my",e.clientY+"px")},{passive:true});
function draw(ms){id=requestAnimationFrame(draw);if(ms-last<40)return;last=ms;const t=ms/1000;g.clearRect(0,0,W,H);g.fillStyle="#ffe9bd";
for(const m of D){m[0]=(m[0]+Math.sin(t*.3+m[3])*.25+W)%W;m[1]=(m[1]-.12-m[2]*.05+H)%H;g.globalAlpha=Math.max(.05,.35+.35*Math.sin(t*1.3+m[3]*3));g.beginPath();g.arc(m[0],m[1],m[2],0,6.3);g.fill()}}
function set(){glow.hidden=c.hidden=!on;cancelAnimationFrame(id);if(on)id=requestAnimationFrame(draw);b.firstChild.textContent=on?"Effects OFF":"Effects On";b.setAttribute("aria-checked",on)}
b.onclick=()=>{on=!on;try{localStorage.setItem(key,on?"on":"off")}catch(e){}set()};
set();
})();
