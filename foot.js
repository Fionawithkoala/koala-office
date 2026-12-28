// Footprints: a galaxy that turns slowly, with one bright star for every place in PLACES. Opening a star flies to it and lays out its photos.
{
const box=document.getElementById("space"),cv=box.querySelector("canvas"),x=cv.getContext("2d"),list=box.querySelector(".names"),panel=box.querySelector(".place"),look=document.getElementById("look"),{sin,cos,PI,min,max,exp,hypot,sqrt,abs}=Math;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,zh=()=>Site.lang==="zh",L=(en,z)=>zh()?z:en,esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let seed=23;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,g=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
const TILT=.52,ROLL=-.16,CR=cos(ROLL),SR=sin(ROLL);
// Places sit on a sunflower spiral, so any number of them spreads evenly over the disc
const N=PLACES.length,stars=PLACES.map((p,i)=>({p,i,r:N<2?.4:.27+.69*sqrt((i+.35)/N),a:i*2.39996+.5,hot:0,x:0,y:0,beat:.6+rnd()*.7}));
// Thread each star to its nearest neighbour already on the constellation
const threads=[];{const done=stars.slice(0,1),rest=stars.slice(1),at=s=>[cos(s.a)*s.r,sin(s.a)*s.r];while(rest.length){let best=[9];for(const s of rest)for(const q of done){const[a,b]=at(s),[c,d]=at(q),l=hypot(a-c,b-d);if(l<best[0])best=[l,s,q]}threads.push([best[1],best[2]]);done.push(best[1]);rest.splice(rest.indexOf(best[1]),1)}}
// The disc is painted once and then only turned
const disc=(()=>{const c=document.createElement("canvas"),D=innerWidth<700?1100:1700,m=D/2;c.width=c.height=D;const q=c.getContext("2d");q.translate(m,m);q.globalCompositeOperation="lighter";q.lineCap="round";
  for(let i=0;i<900;i++){const rho=.10+rnd()*.82,arm=i%2*PI,a=arm-Math.log(rho/.1)*2.0+g()*(.30+.25*rho),len=.10+rnd()*.35;q.strokeStyle=`rgba(${rnd()>.35?"214,184,142":"168,160,176"},${(.016+rnd()*.026)*(1.15-rho)})`;q.lineWidth=(3+rnd()*20)*D/1700;q.beginPath();for(let k=0;k<=8;k++){const r=rho*exp(-(k/8-.5)*len/2.0),t=a+(k/8-.5)*len;q.lineTo(cos(t)*r*m,sin(t)*r*m)}q.stroke()}
  const G=q.createRadialGradient(0,0,0,0,0,m*.30);G.addColorStop(0,"rgba(255,232,190,.50)");G.addColorStop(.18,"rgba(240,204,150,.20)");G.addColorStop(1,"rgba(200,160,110,0)");q.fillStyle=G;q.fillRect(-m,-m,D,D);
  for(let i=0;i<9500;i++){const far=rnd()>.74,rho=far?sqrt(rnd())*.98:.05+Math.pow(rnd(),.8)*.88,a=far?rnd()*2*PI:i%2*PI-Math.log(rho/.1)*2.0+g()*(.34+.3*rho),b=(.16+rnd()*.6)*(far?.6:1)*(rho>.8?(1-rho)*5:1),s=(.5+rnd()*.9+(rnd()>.985?1.2:0))*D/1500;q.fillStyle=`rgba(255,${230+rnd()*22|0},${196+rnd()*50|0},${b})`;q.beginPath();q.arc(cos(a)*rho*m,sin(a)*rho*m,s,0,7);q.fill()}
  return c})();
const near=Array.from({length:150},()=>({x:rnd(),y:rnd(),z:.4+rnd()*1.2,b:rnd()*7})),glow=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const q=c.getContext("2d"),G=q.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,"rgba(255,226,170,.95)");G.addColorStop(.16,"rgba(255,206,130,.42)");G.addColorStop(.5,"rgba(240,170,90,.10)");G.addColorStop(1,"rgba(240,170,90,0)");q.fillStyle=G;q.fillRect(0,0,128,128);return c})();
let w=0,h=0,R=1,turn=0,time=0,open=null,zoom=0,fx=0,fy=0,prev=0,seen=false,small=false,wide=false;
const plane=s=>{const a=s.a+turn,X=cos(a)*s.r*R,Y=sin(a)*s.r*R*TILT*(small?2.75:1);return[X*CR-Y*SR,X*SR+Y*CR]};
function size(){w=box.clientWidth;h=box.clientHeight;if(!w)return;const d=min(devicePixelRatio,2);cv.width=w*d;cv.height=h*d;x.setTransform(d,0,0,d,0,0);small=w<h*1.1;wide=innerWidth>1000||w>h*1.4;R=small?min(w*.41,h*.32):min(w*.44,h*.80);fit();draw(0)}
// Photo height: all of them side by side where that leaves them large enough, otherwise a strip to swipe
function fit(){if(!open)return;const n=open.p.imgs.length,room=panel.clientWidth-16*(n-1)-10,sum=[...panel.querySelectorAll(".pics button")].reduce((t,b)=>t+(+b.style.getPropertyValue("--r")||.75),0),rest=panel.offsetHeight-panel.querySelector(".pics").offsetHeight,most=wide?min(h*.56,h-rest-60):min(h*.37,h*.76-rest-44),all=room/sum;panel.style.setProperty("--h",Math.round(all>most*.5?min(most,all):most)+"px")}
function mark(X,Y,s,hot,pulse){const r=(small?40:52)*(1+hot*.5)*pulse*s;x.globalAlpha=1;x.drawImage(glow,X-r,Y-r,r*2,r*2);const a=(small?9:11)*(1+hot*.45)*pulse*s,k=a*.13;x.fillStyle="#fff6df";x.beginPath();for(let i=0;i<8;i++){const t=i*PI/4-PI/2+.06,l=i%2?k*1.5:(i%4?a*.72:a);x.lineTo(X+cos(t)*l,Y+sin(t)*l)}x.closePath();x.fill();x.beginPath();x.arc(X,Y,a*.24,0,7);x.fill()}
function draw(dt){if(!w)return;time+=dt;const k=calm?1:1-exp(-dt*3.4);zoom+=((open?1:0)-zoom)*k;if(!calm)turn+=dt*.022*(1-zoom);
  const e=zoom*zoom*(3-2*zoom),z=1+e*2.1,home=[w*.5,h*(small?.50:.52)],to=wide?[w*.20,h*.5]:[w*.5,h*.14];
  if(open){const[a,b]=plane(open);fx+=(a-fx)*(calm?1:min(1,dt*6));fy+=(b-fy)*(calm?1:min(1,dt*6))}
  const ox=home[0]+(to[0]-home[0])*e-fx*z*e,oy=home[1]+(to[1]-home[1])*e-fy*z*e;
  x.globalCompositeOperation="source-over";x.clearRect(0,0,w,h);x.globalCompositeOperation="lighter";
  x.save();x.globalAlpha=1-.84*e;x.translate(ox,oy);x.rotate(ROLL);x.scale(z,z*TILT*(small?2.75:1));x.rotate(turn);x.drawImage(disc,-R*1.12,-R*1.12,R*2.24,R*2.24);x.restore();
  for(const s of near){const X=((s.x*w+(ox-home[0])*.05*s.z)%w+w)%w,Y=((s.y*h+(oy-home[1])*.05*s.z)%h+h)%h;x.globalAlpha=(.25+.3*sin(time*s.z*.8+s.b)**2)*min(1,Y/60,(h-Y)/60);x.fillStyle="#fff3dc";x.beginPath();x.arc(X,Y,s.z*.8,0,7);x.fill()}
  for(const s of stars){const[a,b]=plane(s);s.x=ox+a*z;s.y=oy+b*z}
  // A faint constellation
  x.strokeStyle="#e9cf9c";x.lineWidth=1.1;x.setLineDash([2,7]);x.lineCap="round";x.globalAlpha=.42*(1-e);x.beginPath();for(const[s,q]of threads){const mx=(s.x+q.x)/2+(s.y-q.y)*.08,my=(s.y+q.y)/2-(s.x-q.x)*.08;x.moveTo(q.x,q.y);x.quadraticCurveTo(mx,my,s.x,s.y)}x.stroke();x.setLineDash([]);
  for(const s of stars){s.hot+=((s===open||s.el?.matches(":hover,:focus-visible")?1:0)-s.hot)*(calm?1:min(1,dt*8));const own=s===open;x.globalAlpha=1;if(s.x>-90&&s.x<w+90&&s.y>-90&&s.y<h+90){x.save();if(!own)x.globalAlpha=1-e;mark(s.x,s.y,(own?1+e*.9:1-e*.35),s.hot,calm?1:1+.09*sin(time*s.beat*2+s.i*2));x.restore()}
    if(e<.98){s.el.parentNode.style.transform=`translate(${s.x.toFixed(1)}px,${s.y.toFixed(1)}px)`;}}
  if(e<.98&&(calm||(sorted-=dt)<0)){sorted=.4;sides()}
}
// Each name goes on whichever side of its star is free: right, left, below or above
let sorted=0;const SIDE=["","left","down","up"];
function sides(){const H=small?32:36,rects=[],dots=stars.map(s=>[s.x-13,s.y-13,s.x+13,s.y+13]),lap=(a,b)=>max(0,min(a[2],b[2])-max(a[0],b[0]))*max(0,min(a[3],b[3])-max(a[1],b[1]));
  for(const s of stars){const W=s.w,at=[[s.x+22,s.y-H/2],[s.x-22-W,s.y-H/2],[s.x-W/2,s.y+18],[s.x-W/2,s.y-18-H]];let best=1e9,pick=0;
    at.forEach(([a,b],k)=>{const free=a;if(k>1)a=max(6,min(w-6-W,a));const q=[a,b,a+W,b+H];let c=k*6-(s.side===k?60:0);for(const o of rects)c+=lap(q,o)*2;dots.forEach((o,j)=>{if(stars[j]!==s)c+=lap(q,o)});c+=(max(0,6-q[0])+max(0,q[2]-w+6))*200+(max(0,4-q[1])+max(0,q[3]-h+4))*200;if(c<best){best=c;pick=k;s.box=q;s.slide=a-free}});
    rects.push(s.box);s.el.firstChild.style.translate=s.slide?s.slide.toFixed(0)+"px 0":"";if(s.side!==pick){s.side=pick;s.el.parentNode.className=SIDE[pick]}}}
function names(){list.innerHTML=stars.map(s=>`<li><button type="button" data-i="${s.i}"><b>${esc(s.p[Site.lang][0])}</b></button></li>`).join("");stars.forEach((s,i)=>{s.el=list.children[i].firstChild;s.side=null;s.w=s.el.firstChild.offsetWidth;s.el.onclick=()=>visit(s)});if(open)fill();words();draw(0)}
function fill(){const s=open,[n,d,land]=s.p[Site.lang],last=panel.querySelector(".pics")?.scrollLeft;
  panel.innerHTML=`<h3 tabindex="-1">${esc(n)}${land?`<small>${esc(land)}</small>`:""}</h3>${d?`<p>${esc(d)}</p>`:""}<div class="pics">${s.p.imgs.map((f,i)=>`<button type="button" data-n="${i}" style="--r:.75;--a:${[-1.4,1.1,-.7,1.5][i%4]}deg;--dy:${[-6,8,-3,6][i%4]}px"><img src="photos/${esc(f)}" alt="${esc(L(`${n}, photo ${i+1}`,`${n}，第 ${i+1} 张照片`))}"></button>`).join("")}</div>
  <div class="hop"><button type="button" data-go="0">${L("Back to the galaxy","回到星系")}</button><button type="button" data-go="1">${L("Next star","下一颗")}</button></div>`;
  panel.querySelectorAll("img").forEach((m,i)=>{const b=m.parentNode,set=()=>{if(m.naturalWidth){b.style.setProperty("--r",(m.naturalWidth/m.naturalHeight).toFixed(4));fit()}};m.complete&&m.naturalWidth?set():m.addEventListener("load",set);b.onclick=()=>show(i)});
  panel.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>+b.dataset.go?visit(stars[(open.i+1)%N]):leave());fit();if(last)panel.querySelector(".pics").scrollLeft=last}
function visit(s){const from=open;open=s;box.classList.add("open");panel.inert=false;panel.setAttribute("aria-label",s.p[Site.lang][0]);if(!from){[fx,fy]=plane(s)}fill();panel.querySelector("h3").focus({preventScroll:true});
  if(!calm)panel.querySelectorAll(".pics button").forEach((b,i)=>b.animate([{opacity:0,transform:`translate(${wide?-120-i*130:0}px,${wide?0:-90}px) scale(.2)`},{opacity:1,transform:"none"}],{duration:760,delay:(from?80:420)+i*110,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"}));else draw(0)}
function leave(){if(!open)return;const s=open;open=null;box.classList.remove("open");panel.inert=true;s.el.focus({preventScroll:true});if(calm)draw(0)}
cv.addEventListener("click",()=>{if(open)leave()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&open&&!document.querySelector("dialog[open]"))leave()});
// ---------- One photo, whole ----------
let at=0;const pic=look.querySelector("img");
function show(i){const p=open.p,n=p.imgs.length;at=(i+n)%n;pic.src="photos/"+p.imgs[at];pic.alt=L(`${p.en[0]}, photo ${at+1} of ${n}`,`${p.zh[0]}，第 ${at+1} 张，共 ${n} 张`);look.querySelectorAll("[data-step]").forEach(b=>b.hidden=n<2);if(!look.open)look.showModal()}
look.addEventListener("click",e=>{const b=e.target.closest("button");if(b?.dataset.step)show(at+ +b.dataset.step);else if(e.target!==pic)look.close()});look.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(at-1);if(e.key==="ArrowRight")show(at+1)});
function words(){const[s,a,b]=look.querySelectorAll("button");s.textContent=L("Close","关闭");a.textContent=L("Previous","上一张");b.textContent=L("Next","下一张");look.setAttribute("aria-label",L("Photo","照片"))}
if(N){Site.more.push(names);names();size();new ResizeObserver(size).observe(box);new IntersectionObserver(e=>seen=e.at(-1).isIntersecting).observe(box);
  document.fonts?.addEventListener("loadingdone",()=>stars.forEach(s=>s.w=s.el.firstChild.offsetWidth));
  Site.foot={tick:draw,visit:i=>visit(stars[i]),leave,stars};
  if(!calm)requestAnimationFrame(function loop(now){requestAnimationFrame(loop);const dt=min(.05,(now-prev)/1000||0);prev=now;if(seen&&!window.STOP&&!document.querySelector("dialog[open]"))draw(dt)})}
else document.getElementById("footprint").hidden=true;
}
