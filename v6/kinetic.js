(() => {
  'use strict';
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, menu = $('#contents'), links = all('.list a');
  const articles = all('article'), fans = all('.fan'), shell = $('.shell'), title = $('h1'), bar = $('.progress');
  const ending = $('footer em'), current = $('.now'), quiet = $('#quiet'), size = $('#size');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = t => Math.max(0,Math.min(1,t));
  function ease(t){ t=clamp(t); return t*t*(3-2*t) }
  const pi = Math.PI, sin = Math.sin, cos = Math.cos;
  const scenes = all('.stage').map((el,n)=>({el,n,items:[...el.firstChild.children]}));
  const accents = all('h2,.petition,.punctum,.verdict,.cry').map(el=>({el}));
  let still = motion.matches, width,height,max,starts,chapter=-1,frame=0,dirty=true;
  let release=null,drag=null, trigger=null, previous=-1, endY=0, intro=[];
  const update = () => { if(!frame) frame=requestAnimationFrame(render) };
  function measure(){
    width=root.clientWidth; height=window.innerHeight;
    max=Math.max(1,root.scrollHeight-height);
    const y=window.scrollY, top=el=>el.getBoundingClientRect().top+y;
    starts=articles.map(top); endY=top($('footer'));
    for(const row of [...scenes,...accents]){
      row.y=top(row.el);row.h=row.el.offsetHeight;row.at=-1;
      if(row.items) row.font=parseFloat(getComputedStyle(row.el.firstChild).fontSize);
    }
    previous=-1;dirty=false;
  }
  // The units below are fractions of a local typesetting area. Read no layout during drawing.
  function draw(row,p){
    const {n,items:a,h,font}=row, w=Math.min(width,h*2.15,1520);
    const unit=Math.min(w*.13,h*.246)/font;
    function put(i,x,y,s=1,r=0,alpha=1,sx=1){
      const st=a[i].style;
      st.transform='translate3d('+ (x*w).toFixed(2)+'px,'+(y*h).toFixed(2)+'px,0) rotate('+r.toFixed(2)+'deg) scale('+(s*unit*sx).toFixed(4)+','+(s*unit).toFixed(4)+')';
      st.opacity=clamp(alpha).toFixed(3);
    }
    const wave=sin(p*pi), q=p-.5;
    switch(n){
      case 0: case 16:
        for(let i=0;i<3;i++){
          const f=ease((p-i*.068)*2.6),y=(i-1)*.295;
          put(i,-.22*f,y,1-.22*f,0,1-.44*f);
          a[i].style.setProperty('--line',f);
          put(i+3,.55-.35*f,y,.81,0,f);
        } break;
      case 1:
        for(let i=0;i<4;i++){
          let x=(i-1.5)*.234, f=ease((p-i*.075)*2.75);
          put(i,x,-.17,.66); put(i+4,x,.15,.63+(1-f)*.67,(-7+i*4)*f,f);
        } break;
      case 2:
        a.forEach((_,i)=>put(i,(i-1.5)*(.24-.112*p),(.28-i*.18)*(1-p),1.42,(i-1.5)*21*(1-p),1,1.1-.46*p));break;
      case 3:
        a.forEach((_,i)=>{const j=i%4,f=ease((p-j*.08)*2.85);put(i,(j-1.5)*.226,((i>>2)-1)*.278+.35*(1-f),.73,0,f)});break;
      case 4:
        a.forEach((_,i)=>{const f=ease((p-i*.036)*2.96);put(i,(i-2.5)*.025*(1-f),(.402-i*.16)*f,.635-(5-i)*.028,(1-f)*-6,.09+.91*f*(i+1)/6)});break;
      case 5:
        for(let i=0;i<8;i++){
          const t=i*pi/4+q*1.2;
          put(i,.345*cos(t),.362*sin(t),.59,10*q);
        }
        put(8,0,0,1.35-.68*p,-16*q);break;
      case 6:
        put(1,0,0,.9,0,clamp(p*4));
        put(0,0,-.33*p,1.16);put(2,0,.33*p,1.16);break;
      case 7:
        for(let i=0;i<8;i++){
          const t=i*pi/4;
          put(i,(.17+.49*p)*cos(t),(.17+.48*p)*sin(t),.76,-60*p,.84-p);
        }
        put(8,0,0,.55+1.15*p);break;
      case 8:
        put(0,-.364+.275*p,0,1.5,9*q);put(1,.364-.275*p,0,1.5,-9*q);
        put(2,0,.34*ease(p*1.64),.58+wave*.19,0,.4+.6*wave);break;
      case 9:
        put(0,0,0,1.7-.5*p);
        for(let i=1;i<=14;i++){
          const t=(p*1.45+i*.382)%1;
          put(i,((i*7)%15-7)*.061,t*1.34-.67,.28+(i%4)*.108,30*(t-.5),Math.min(1,Math.abs(t-.5)*4));
        }break;
      case 10:
        put(0,-.21+.21*p,0,1.21+p*.49);put(1,.24+.39*p,0,.92,15*p,1-p);break;
      case 11:
        for(let i=0;i<3;i++)put(i,-.39+.2*i+.38*p,(i-1)*.285,.8);break;
      case 12:
        put(0,.29*wave,-.262*cos(pi*p),.96,-8*wave);
        put(1,-.29*wave,.262*cos(pi*p),.96,8*wave);
        // Offset the crossing on either side of the measuring mark.
        put(2,0,0,.42);break;
      case 13:
        for(let i=0;i<6;i++){
          const t=i*pi/3+pi*p;
          put(i,.32*cos(t),.35*sin(t),.64,-10*sin(t),.7+.3*cos(t));
        }break;
      case 14:
        put(1,-.26,-.284,.61,0,1-p);put(2,.26,.284,.61,0,1-p);
        put(0,.76*(1-ease((p-.35)/.62)),0,1.7);break;
      case 15:
        for(let i=0;i<5;i++)put(i,(i%2?1:-1)*.68*q,(i-2)*.202,.735,0,i===2?1-wave:.78);
        put(5,0,0,.81,0,wave);break;
      case 17:
        put(0,0,0,1.30-.62*p,0,1,1-.21*p);
        for(let i=1;i<=6;i++)put(i,Math.sign(i-3.5)*(.238-.117*p+(Math.abs(i-3.5)-.5)*.119),.31*(i%2?1:-1)*(1-p),.35+.18*p,0,.5+.5*p);break;
      case 18:
        put(0,-.173,-.15*q,1.18+1.01*p,-4*p);put(1,.29,.46*q,1.18-.56*p,-4*p);break;
      case 19:
        put(0,0,-.145-.128*p,1.88-p);put(1,0,.185-.17*p,.54+.62*p);
        put(2,0,.4-.09*p,.47,0,p,1+2*p);break;
      case 20:
        a.forEach((_,i)=>put(i,(i-2)*.163,Math.sin((i-2)*1.2+2*pi*p)*wave*.27,1.06,(i-2)*q*26));break;
      case 21:{
        const t=.84*sin((p-.25)*2*pi), length=Math.min(.76*h,.445*w);
        put(0,-.316,-.274,.8);put(1,.316,-.274,.8);
        put(2,length*sin(t)/w,-.49+length*cos(t)/h,.84,-t*180/pi);break;
      }
      case 22:
        for(let i=0;i<5;i++){
          let f=ease((p-i*.043)*2.97),y=(i-2)*.191;
          put(i,-.16-.13*(1-f),y,.576);put(5+i,.187+.22*(1-f),y,.576,0,f);
        }break;
    }
  }
  function render(){
    frame=0;
    if(dirty)measure();
    const y=window.scrollY;
    bar.style.transform='scaleX('+clamp(y/max)+')';
    let n=0;
    while(n+1<starts.length && starts[n+1]<y+height*.37)n++;
    if(n!==chapter){
      if(chapter>=0)links[chapter].removeAttribute('aria-current');
      links[n].setAttribute('aria-current','location');
      current.textContent=String(n).padStart(2,'0')+'　／　'+(n?articles[n].querySelector('small').textContent.slice(0,-1):'序章');
      chapter=n;
    }
    if(still)return;
    const t=clamp(y/height);
    if(t!==previous){
      previous=t;
      shell.style.transform='rotate('+155*t+'deg)';
      title.style.transform='translate3d(0,'+(t*height*.067)+'px,0)';
    }
    for(const row of scenes){
      if(row.y>y+height+50||row.y+row.h<y-50)continue;
      const p=clamp((y+height-row.y)/(height+row.h));
      let f=drag?.row===row?drag.value:ease((p-.135)/.73);
      if(release?.row===row){
        const t=clamp((performance.now()-release.start)/360);
        f+=(release.from-f)*(1-t)**3;
        if(t<1)update();else release=null;
      }
      if(row.at!==f){draw(row,f); row.at=f}
    }
    for(const row of accents){
      if(row.y>y+height+50||row.y+row.h<y-50)continue;
      const p=clamp((y+height-row.y)/(height+row.h));
      if(row.at===p)continue;
      row.at=p;
      let lead=1-ease(p/.43),e=row.el;
      if(e.tagName==='H2'){
        const sign=e.parentNode.classList.contains('light')?1:-1;
        e.style.transform='translate3d('+sign*lead*3+'vw,0,0)';
        if(e.lastElementChild.tagName==='SPAN') e.lastElementChild.style.transform='translate3d('+(-sign*lead*7)+'vw,0,0)';
      }else if(e.className==='petition'){
        e.style.transform='translate3d('+lead*5+'vw,0,0)';
      }else{
        e.style.transform='translate3d(0,'+lead*26+'px,0) rotate('+(e.className==='cry'?-4+lead*12:0)+'deg)';
      }
    }
    if(y+height>endY)ending.style.transform='rotate('+125*clamp((max-y)/Math.max(1,max+height-endY))+'deg)';
  }

  function changeLayout(change){
    // Keep the closest text passage on the same line of sight, even after reflow.
    const center=height*.46;
    const nodes=[...articles[chapter].querySelectorAll('p,h1,h2'),$('footer p')];
    const target=nodes.map(e=>({e,r:e.getBoundingClientRect()})).sort((a,b)=>Math.abs(a.r.top-center)-Math.abs(b.r.top-center))[0];
    const onCover=window.scrollY<height*.55;
    change();dirty=true;
    if(frame)cancelAnimationFrame(frame);
    if(!onCover) window.scrollBy(0,target.e.getBoundingClientRect().top-target.r.top);
    render();
  }
  function setMode(value){
    still=value;drag=release=null;
    root.classList.toggle('still',still);
    quiet.setAttribute('aria-pressed',String(still));
    quiet.textContent=still?'動讀':'靜讀';
    quiet.setAttribute('aria-label',still?'開啟動態閱讀':'切換為靜讀');
    if(still){
      intro.forEach(a=>a.cancel());intro=[];
      for(const {el} of accents){el.style.transform='';if(el.tagName==='H2')el.lastElementChild.style.transform=''}
    }
  }
  quiet.onclick=()=>changeLayout(()=>setMode(!still));
  size.onclick=()=>changeLayout(()=>{
    const big=root.classList.toggle('large');
    size.firstElementChild.textContent=big?'－':'＋';
    size.setAttribute('aria-pressed',String(big));
  });
  motion.addEventListener('change',e=>changeLayout(()=>setMode(e.matches)));

  function toggleMenu(on,source){
    if(on)trigger=source;
    for(const el of all('header,main'))el.inert=on;
    menu.classList.toggle('show',on);
    $('#open').setAttribute('aria-expanded',String(on));
    if(on){
      $('#close').focus({preventScroll:true});
      links[chapter].scrollIntoView({block:'center'});
    }else trigger?.focus({preventScroll:true});
  }
  menu.setAttribute('role','dialog'); menu.setAttribute('aria-modal','true'); menu.setAttribute('aria-label','章節目錄');
  for(const a of all('[href="#contents"]'))a.onclick=e=>{e.preventDefault();toggleMenu(true,a)};
  $('#close').onclick=e=>{e.preventDefault();toggleMenu(false)};
  document.addEventListener('keydown',e=>{
    if(!menu.classList.contains('show'))return;
    if(e.key==='Escape')toggleMenu(false);
    if(e.key==='Tab'){
      const last=links[links.length-1], first=$('#close');
      if((e.target===first&&e.shiftKey)||(e.target===last&&!e.shiftKey)){
        e.preventDefault();(e.shiftKey?last:first).focus();
      }
    }
  });
  links.forEach((link,i)=>link.onclick=()=>{
    toggleMenu(false);
    articles[i].tabIndex=-1;
    articles[i].focus({preventScroll:true});
  });
  for(const row of scenes){
    const el=row.el;
    el.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||still)return;
      el.setPointerCapture(e.pointerId);
      release=null;drag={row,x:e.clientX,from:row.at,value:row.at,id:e.pointerId};
    };
    el.onpointermove=e=>{
      if(drag?.row!==row||e.pointerId!==drag.id)return;
      drag.value=clamp(drag.from+(e.clientX-drag.x)/(.58*width));update();
    };
    el.onlostpointercapture=()=>{if(drag?.row===row){release={row,from:row.at,start:performance.now()};drag=null;update()}};
  }
  root.classList.add('js');setMode(still);render();
  if(!still&&!window.scrollY&&!location.hash&&title.animate){
    intro=fans.map((f,i)=>f.animate([{transform:'rotate('+[-44,32,-68][i]+'deg) scale(.86)'},{transform:'rotate(0) scale(1)'}],{duration:890+115*i,easing:'cubic-bezier(.19,.76,.2,1)'}));
  }
  const resize=()=>{dirty=true;update()};
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',()=>{if(width!==root.clientWidth)resize();else{height=innerHeight;max=Math.max(1,root.scrollHeight-height);update()}});
  window.addEventListener('pageshow',resize);
  document.fonts.ready.then(resize);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(document.body);
})();
