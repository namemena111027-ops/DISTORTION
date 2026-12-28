/* Two conductors, one score. A paper position controls the book.
   Only the pendulum is released into real time. */
(() => {
'use strict';
const $=s=>document.querySelector(s), root=document.documentElement;
const sizeProbe=$('#size');
const mast=$('#mast'), here=$('.here'), menu=$('#menu'), toc=$('#contents'), drawer=$('.drawer');
const quiet=$('#quiet'), watch=$('#watch'), cinema=$('#cinema'), gauge=$('.total i');
const shortNames='序章 契約 教育 校慶 思想 共識 面具 孤獨 愛情 社群 慈善 公平 鏡中人 成功 正義 正能量 文明 自由 法典 神 初戀 鐘擺 終章'.split(' ');
const contents=[...toc.querySelectorAll('.list a')];
const minimal=matchMedia('(prefers-reduced-motion: reduce)');
const wide=matchMedia('(min-width:921px),(min-width:670px) and (max-height:550px)');
const pad=i=>String(i).padStart(2,'0');
const chapters=[...document.querySelectorAll('.chapter')].map((el,i)=>({
 el,i,leaf:el.querySelector('.leaf'), title:el.querySelector('h2'), scene:el.querySelector('.scene'),
 hold:el.querySelector('.hold'), art:el.querySelector('.plate'), draw:el.querySelector('canvas'),
 passage:el.querySelector('.passage'), rule:el.querySelector('.ruler i'), bars:contents[i], last:NaN
}));
let still=minimal.matches, current=-1, w=0,h=0,bar=0,limit=0,side=false, raf=0;
let pending=false,lastSpot=null,retain=null,manual=false,holdSpot=null;
const bob={state:'ready',since:0,time:0,last:0};
function prefs(){
 root.classList.toggle('live',!still);
 quiet.setAttribute('aria-pressed',String(still));
 quiet.textContent=still?'動態':'靜讀';
 quiet.setAttribute('aria-label',still?'切回動態閱讀':'切換靜讀');
}
function measure(){
 w=root.clientWidth;h=sizeProbe.offsetHeight||innerHeight;bar=mast.offsetHeight;side=wide.matches;
 const room=h-bar-14;
 // Measure all captions before assigning hold distance. A tall passage
 // never waits below a pinned illustration.
 const dims=chapters.map(a=>[a.hold.offsetHeight,a.draw.getBoundingClientRect().width]);
 for(const a of chapters){
  const [hh,cw]=dims[a.i];
  a.travel=still||side||hh>room?0:Math.round(Math.min(580,room*(a.i===12?.46:.255)));
  a.inset=a.travel?Math.round(Math.min(86,8+(room-hh)*.29)):8;
  a.scene.style.setProperty('--travel',a.travel+'px');
  a.scene.style.setProperty('--inset',a.inset+'px');
  a.pixels=Math.max(1,Math.min(1100,Math.round(cw*Math.min(2.5,devicePixelRatio||1))));
  a.last=NaN;
 }
 const y=scrollY;
 for(const a of chapters){
  const b=a.el.getBoundingClientRect(),s=a.scene.getBoundingClientRect(),q=a.passage.getBoundingClientRect();
  a.top=y+b.top; a.end=y+b.bottom;
  if(side){
   a.start=a.top-bar;
   a.distance=Math.max(room*.48,b.height-h+bar);
   a.pivot=clamp((q.top-b.top+q.height/2-room/2)/a.distance);
   a.pivot=Math.min(.8,Math.max(.19,a.pivot));
   a.lo=a.top; a.hi=a.end;
  }else{
   a.lo=s.top+y;a.hi=s.bottom+y;
   const lead=a.travel?room*.27:room*.48;
   a.start=a.lo-bar-a.inset-lead;
   a.distance=Math.max(1,lead+a.travel+(a.travel?room*.16:Math.min(room*.44,s.height*.39)));
   if(a.i===0&&a.start<0){a.distance=Math.max(1,a.distance+a.start);a.start=0}
   a.pivot=.5;
  }
 }
 limit=Math.max(0,root.scrollHeight-root.clientHeight);
}
function chapterAt(y){
 let i=0;
 while(i<22 && y+bar+2>=chapters[i+1].top)i++;
 return chapters[i];
}
function local(a,y){
 const v=clamp((y-a.start)/a.distance),m=a.pivot;
 // Continuous inverse mapping at a single real scroll coordinate.
 return v*(1-m)/(m+(1-2*m)*v);
}
function place(a,u){
 let m=a.pivot;
 return a.start+a.distance*(u*m/(1-m-u*(1-2*m)));
}
function transfer(i){
 if(current===i)return;
 for(const item of contents)if(item.hasAttribute('aria-current'))item.removeAttribute('aria-current');
 current=i;
 const a=chapters[i];
 a.bars.setAttribute('aria-current','location');
 here.textContent=pad(i)+(w<440?' / ':'　/　')+shortNames[i];
 mast.classList.toggle('night',dark.includes(i));
 $('meta[name=theme-color]').content=dark.includes(i)?ink:paper;
}
function paint(a,t,u){
 if(t===a.last)return;
 const c=a.draw, size=a.pixels;
 if(c.width!==size){
  c.width=size;c.height=Math.round(815*size/720);
 }
 ctx=c.getContext('2d',{alpha:false});
 const k=size/720;
 ctx.setTransform(k,0,0,k,0,-114*k);
 page(a.i,t,0,true);
 a.rule.style.transform='translateX('+(u*733.333)+'%)';
 a.passage.style.setProperty('--mark',100*E(.14,.86,u)+'%');
 a.passage.style.setProperty('--line',.16+.84*E(.02,.91,u));
 a.last=t;
}
function sleepBob(){bob.last=0;if(bob.state==='waiting')bob.state='ready'}
function updateBob(a,now,visible){
 if(!visible){
  if(bob.state==='running'){bob.state='spent';bob.time=9}
  sleepBob();return;
 }
 if(bob.state==='ready'){bob.state='waiting';bob.since=now}
 if(bob.state==='waiting'&&now-bob.since>=125){
   bob.state='running';bob.last=now;
 }
 if(bob.state==='running'){
   if(bob.last)bob.time+=Math.max(0,now-bob.last)/1000;
   bob.last=now;
   if(bob.time>=8.9){bob.state='spent';bob.time=9}
 }
 if(bob.state!=='spent')wake();
}
function drawBook(now){
 const y=scrollY,view=innerHeight,active=chapterAt(y);
 transfer(active.i);
 gauge.style.transform='scaleX('+clamp(y/Math.max(1,limit))+')';
 if(!still){
  for(const a of chapters){
   const gap=Math.max(a.lo-y-view,y+bar-a.hi);
   if(a.i===21){
    const inside=side?gap<-Math.min(h*.53,340):gap<-Math.min(h*.42,300);
    updateBob(a,now,inside||(bob.state==='running'&&gap<0))
   }
   if(gap>60){
    if(gap>h*2 && a.draw.width>1){
     a.draw.width=a.draw.height=1;a.last=NaN;
    }
    continue
   }
   const u=local(a,y),t=a.i===21?bob.time:u*(duration[a.i]-(a.i===12?2.08:.66));
   paint(a,t,a.i===21?clamp(t/8.9):u);
  }
 }
}
function wake(){
 if(!raf&&!document.hidden&&!toc.open&&!cinema.open)raf=requestAnimationFrame(tick);
}
function tick(now){
 raf=0;
 if(document.hidden||toc.open||cinema.open)return;
 if(pending){
  pending=false;
  const changed=w!==root.clientWidth;
  measure();
  if(changed)current=-1;
  if(retain)restore(retain);
  retain=null;remember();
 }
 drawBook(now);
}
// Capture a glyph in the first visible line, not a percentage of the book.
// The same Text node survives changes of presentation and font size.
function bookmark(){
 const y=scrollY,a=chapterAt(y+40);
 if(y<2)return {top:true};
 if(y>limit-3)return {bottom:true};
 const q=a.passage.getBoundingClientRect(),u=local(a,y);
 if(!side&&!still && q.top>bar && q.top<h && a.hold.getBoundingClientRect().top<bar+a.inset+40)
  return {el:a.passage,dy:Math.min(q.top-bar,h*.27),chapter:a,phase:u};
 let element=null,range=null;
 const x=side&&!still?a.passage.getBoundingClientRect().left+24:Math.max(w/2-45,16);
 for(let dy=26;dy<Math.min(266,h-bar);dy+=26){
  const sy=bar+dy;
  const node=document.elementFromPoint(x,sy);
  if(!node)continue;
  element=node.closest('.prose,h2');
  if(!element)continue;
  if(document.caretPositionFromPoint){
   const pos=document.caretPositionFromPoint(x,sy);
   if(pos && pos.offsetNode.nodeType===3){range=new Range();range.setStart(pos.offsetNode,pos.offset);range.collapse(true)}
  }else if(document.caretRangeFromPoint)range=document.caretRangeFromPoint(x,sy);
  if(range && (!element.contains(range.startContainer)||!range.getBoundingClientRect().height))range=null;
  break
 }
 const el=range||element||a.title;
 return {el,dy:el.getBoundingClientRect().top-bar,chapter:a};
}
function restore(b){
 if(b.top||b.bottom){scrollTo(0,b.top?0:limit);return}
 let y=scrollY+b.el.getBoundingClientRect().top-bar-b.dy;
 if(!side&&!still&&b.phase==null && b.chapter?.passage.contains(b.el.startContainer||b.el)){
  y=place(b.chapter,.5);
 }
 if(!side&&!still&&b.phase!=null)y=place(b.chapter,b.phase);
 if(side&&!still&&b.phase!=null)y=scrollY+b.el.getBoundingClientRect().top-bar-h*.25;
 scrollTo(0,Math.min(limit,Math.max(0,y)));
}
let settled=0;
function remember(){lastSpot=null;clearTimeout(settled);settled=setTimeout(()=>{if(!pending&&!cinema.open&&!toc.open&&!document.hidden)lastSpot=bookmark()},140)}
function layout(e){
 // Collapsing browser chrome changes the visible crop, never the lengths
 // of all preceding scenes. Track intrinsic reflow independently.
 if(e?.type==='resize'&&root.clientWidth===w&&sizeProbe.offsetHeight===h){
  limit=Math.max(0,root.scrollHeight-root.clientHeight);
  wake();return;
 }
 if(!pending)retain=(e?.type==='pageshow'||cinema.open||toc.open)?null:lastSpot;
 pending=true;wake();
}
function toggleMode(state){
 if(state===still)return;
 const currentSpot=bookmark();
 const returnToFrame=!state&&holdSpot&&Math.abs(scrollY-holdSpot.y)<2;
 if(state)holdSpot={bookmark:currentSpot};
 still=state;prefs();
 pending=false;retain=null;sleepBob();
 measure();
 if(returnToFrame)restore(holdSpot.bookmark);
 else restore(currentSpot);
 if(state)holdSpot.y=scrollY;else holdSpot=null;
 drawBook(performance.now());remember()
}
quiet.onclick=()=>{manual=true;toggleMode(!still)};
minimal.onchange=()=>{if(!manual)toggleMode(minimal.matches);if(minimal.matches)run(false)};
function jumpTo(hash,focus=true){
 lastSpot=null;retain=null;
 const found=/^#(ch|s)(\d\d)$/.exec(hash);
 if(!found)return;
 const a=chapters[Number(found[2])];if(!a)return;
 if(pending){measure();pending=false;retain=null}
 const scene=found[1]==='s';
 let y=a.top-bar;
 if(scene){
  const rect=a.passage.getBoundingClientRect(),textTop=scrollY+rect.top;
  if(still)y=textTop-bar-Math.min(h*.28,190);
  else if(!side)y=place(a,.5);
  else {
   const upper=textTop-bar-20,lower=textTop+rect.height-h+20;
   y=Math.min(upper,Math.max(lower,place(a,.5)));
  }
 }
 if(focus){let node=scene?a.passage:a.title;node.tabIndex=-1;node.focus({preventScroll:true})}
 scrollTo(0,Math.max(0,y));drawBook(performance.now());remember()
}
function go(hash){
 if(location.hash!==hash || location.search)history.pushState({bookEntry:true},'',location.pathname+hash);
 jumpTo(hash)
}
let slide=null;
function closeMenu(immediate=false){
 if(!toc.open)return;
 menu.setAttribute('aria-expanded','false');
 if(immediate||minimal.matches||!slide||!slide.currentTime){
  if(slide)slide.cancel();slide=null;
  toc.close();wake();return
 }
 if(slide.playbackRate>0)slide.reverse()
}
function openMenu(){
 if(toc.open){
  if(slide&&slide.playbackRate<0){slide.reverse();menu.setAttribute('aria-expanded','true')}
  return;
 }
 sleepBob();toc.showModal();menu.setAttribute('aria-expanded','true');
 const lane=toc.querySelector('nav'),row=chapters[current].bars;
 lane.scrollTop=row.offsetTop-lane.clientHeight*.4;
 if(!minimal.matches){
  slide=drawer.animate([{transform:'translateX(100%)'},{transform:'translateX(0)'}],{duration:325,fill:'both',easing:'cubic-bezier(.29,.04,.18,1)'});
  slide.onfinish=()=>{if(slide&&slide.playbackRate<0)closeMenu(true)};
 }
}
menu.onclick=openMenu;
toc.querySelector('button').onclick=()=>closeMenu();
toc.addEventListener('cancel',e=>{e.preventDefault();closeMenu()});
toc.onclick=e=>{if(e.target===toc)closeMenu()};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();closeMenu(true);closeFilm();go(a.hash)
});
// Real-time projection mode. Pauses keep the precise position and there is
// never a queue of pending chapter transitions.
const screen=$('#screen'),seek=$('#seek'),play=$('#play'),next=$('#next'),prev=$('#prev');
const length=filmLength;
let sec=0,idx=-1,playing=false,clock=0,job=0,drag=null;
seek.max=length; watch.setAttribute('aria-label','從本章開始連播');
function frameAt(t){
 sec=Math.max(0,Math.min(t,length));const i=film(screen,sec);
 if(idx!==i){
  idx=i;$('#position').textContent=pad(i)+'　'+poses[i][0];
  $('#toText').href='#s'+pad(i);next.disabled=i>=22;
 }
 seek.value=sec;
 const stamp=pad(Math.floor(sec/60))+':'+pad(Math.floor(sec%60));
 if($('#timer').textContent!==stamp){$('#timer').textContent=stamp;seek.setAttribute('aria-valuetext',stamp)}
}
function projection(now){
 if(!playing)return;
 frameAt(Math.max(sec,(now-clock)/1000));
 if(sec>=length)run(false);
 else job=requestAnimationFrame(projection)
}
function run(on){
 cancelAnimationFrame(job);
 playing=on&&cinema.open&&!document.hidden;
 if(playing){
  if(sec>=length)frameAt(0);
  clock=performance.now()-sec*1000;
  job=requestAnimationFrame(projection)
 }
 play.classList.toggle('playing',playing);
 play.setAttribute('aria-label',playing?'暫停':'播放')
}
function showFilm(i){
 sleepBob();cinema.showModal();
 frameAt(starts[i]);run(!minimal.matches)
}
function closeFilm(){
 if(!cinema.open)return;
 run(false);drag=null;cinema.close();
 if(new URLSearchParams(location.search).has('film'))history.replaceState({bookEntry:true},'',location.pathname+location.hash);
 wake()
}
function moveScene(step){
 const running=playing;
 frameAt(starts[Math.max(0,Math.min(idx+step,22))]);run(running)
}
watch.onclick=()=>showFilm(current);
$('#leave').onclick=closeFilm;
cinema.addEventListener('cancel',e=>{e.preventDefault();closeFilm()});
cinema.onclick=e=>{if(e.target.classList.contains('screen'))closeFilm()};
play.onclick=()=>run(!playing);
prev.onclick=()=>moveScene(-1);next.onclick=()=>moveScene(1);
seek.onpointerdown=()=>run(false);
seek.oninput=()=>{run(false);frameAt(Number(seek.value))};
screen.onpointerdown=e=>{
 if(drag||e.button!==0)return;
 screen.setPointerCapture(e.pointerId);
 drag={x:e.clientX,t:sec,id:e.pointerId,run:playing,moved:false,width:screen.clientWidth};run(false)
};
screen.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x;
 if(Math.abs(dx)>3)drag.moved=true;
 if(drag.moved)frameAt(drag.t+dx/Math.max(1,drag.width)*6)
};
screen.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 run(!drag.moved&&!drag.run);drag=null
};
screen.onpointercancel=screen.onlostpointercapture=()=>{drag=null};
cinema.onkeydown=e=>{
 if(e.target===seek || e.altKey || e.metaKey)return;
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();run(!playing)}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();run(false);frameAt(sec+(e.key==='ArrowLeft'?-1:1)/60)
 }
};
addEventListener('scroll',()=>{wake();remember()},{passive:true});
for(const name of ['pointerdown','wheel','touchstart','keydown'])addEventListener(name,()=>retain=null,{passive:true});
addEventListener('resize',layout,{passive:true});
// A desktop scene is a grid group with display:contents. A freshly
// entered fragment has no box for the UA to scroll to. Identify these new
// fragments separately from Back/Forward, which restore the reader's place.
function markEntry(){
 try{history.replaceState({...history.state,bookEntry:true},'')}catch{}
}
markEntry();
addEventListener('hashchange',()=>{
 if(history.state?.bookEntry)return;
 if(/^#s[0-9]{2}$/.test(location.hash))jumpTo(location.hash,false);
 markEntry();
});
addEventListener('popstate',()=>{closeMenu(true);closeFilm();wake()});
addEventListener('pageshow',()=>{layout();remember()});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){cancelAnimationFrame(raf);raf=0;run(false);sleepBob()}
 else layout()
});
if('ResizeObserver' in window){
 const sizes=new ResizeObserver(()=>layout());
 sizes.observe(sizeProbe);sizes.observe(mast);sizes.observe($('main'));
}
document.fonts?.ready.then(()=>{layout();remember()});
root.classList.add('enhanced');prefs();measure();drawBook(performance.now());
if(location.hash){
 jumpTo(location.hash,false);
 if(/^#s[0-9]{2}$/.test(location.hash))addEventListener('load',()=>requestAnimationFrame(()=>jumpTo(location.hash,false)),{once:true})
}
if(new URLSearchParams(location.search).get('film')==='1')showFilm(current);
remember();
})();
