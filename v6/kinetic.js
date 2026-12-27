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
  const scenes = all('.stage').map((el,n)=>{
    const id=Number(el.dataset.plate);
    if(!id)return {el,n,items:[...el.firstChild.children]};
    const css=getComputedStyle(el);
    return {el,n,id,canvas:el.firstChild,palette:['--fg','--bg','--accent'].map(x=>css.getPropertyValue(x).trim())};
  });
  const accents = all('h2,.petition,.punctum,.verdict,.cry').map(el=>({el}));
  let still = motion.matches, width,height,max,starts,chapter=-1,frame=0,dirty=true;
  let drag=null, trigger=null, previous=-1, endY=0, intro=[];
  const update = () => { if(!frame) frame=requestAnimationFrame(render) };
  function measure(){
    width=root.clientWidth; height=window.innerHeight;
    max=Math.max(1,root.scrollHeight-height);
    const y=window.scrollY, top=el=>el.getBoundingClientRect().top+y;
    starts=articles.map(top); endY=top($('footer'));
    for(const row of [...scenes,...accents]){
      row.y=top(row.el);row.h=row.el.offsetHeight;row.at=-1;
      if(row.canvas)row.w=row.canvas.clientWidth;
      if(row.items) row.font=parseFloat(getComputedStyle(row.el.firstChild).fontSize);
    }
    previous=-1;dirty=false;
  }
  // The units below are fractions of a local typesetting area. Read no layout during drawing.
  function draw(row,p){
    if(row.canvas){
      PrintLab.fit(row.canvas,row.w);
      PrintLab.paint(row.canvas,row.id,p,row.palette);
      return;
    }
    const {n,items:a,h,font}=row, w=Math.min(width,h*2.15,1520);
    const unit=Math.min(w*.13,h*.246)/font;
    function put(i,x,y,s=1,r=0,alpha=1,sx=1){
      const st=a[i].style;
      st.transform='translate3d('+ (x*w).toFixed(2)+'px,'+(y*h).toFixed(2)+'px,0) rotate('+r.toFixed(2)+'deg) scale('+(s*unit*sx).toFixed(4)+','+(s*unit).toFixed(4)+')';
      st.opacity=clamp(alpha).toFixed(3);
    }
    const wave=sin(p*pi), q=p-.5;
    switch(n){
      case 10:
        put(0,-.21+.21*p,0,1.21+p*.49);put(1,.24+.39*p,0,.92,15*p,1-p);break;
      case 11:
        for(let i=0;i<3;i++)put(i,-.39+.2*i+.38*p,(i-1)*.285,.8);break;
      case 12:
        put(0,.29*wave,-.262*cos(pi*p),.96,-8*wave);
        put(1,-.29*wave,.262*cos(pi*p),.96,8*wave);
        // Offset the crossing on either side of the measuring mark.
        put(2,0,0,.42);break;
      case 17:
        put(0,0,0,1.30-.62*p,0,1,1-.21*p);
        for(let i=1;i<=6;i++)put(i,Math.sign(i-3.5)*(.238-.117*p+(Math.abs(i-3.5)-.5)*.119),.31*(i%2?1:-1)*(1-p),.35+.18*p,0,.5+.5*p);break;
      case 18:
        put(0,-.173,-.15*q,1.18+1.01*p,-4*p);put(1,.29,.46*q,1.18-.56*p,-4*p);break;
      case 21:{
        const t=.76*sin(q*pi), length=Math.min(.76*h,.445*w);
        put(0,-.316,-.274,.8);put(1,.316,-.274,.8);
        put(2,length*sin(t)/w,-.49+length*cos(t)/h,.84,-t*180/pi);break;
      }
      case 22:
        for(let i=0;i<5;i++){
          let f=ease((p-i*.075)*1.56),y=(i-2)*.191;
          put(i,-.16-.13*(1-f),y,.576);put(5+i,.187+.22*(1-f),y,.576,0,f);
        }break;
    }
  }
  // Time in seconds. Bound both velocity and the integrated time after a missed frame.
  // Reversals change the target, preserving position and velocity.
  const cover={},tail={},look={pos:.5,speed:0};
  let aim=.5;
  const face=$('.top');
  face.addEventListener('pointermove',e=>{
    if(still||e.pointerType!=='mouse')return;
    aim=clamp(e.clientX/width);update();
  });
  face.addEventListener('pointerleave',()=>{aim=.5;update()});
  let last=0;
  function follow(row,target,dt,limit=.48,k=10){
    if(row.pos===undefined){row.pos=target;row.speed=0}
    let x=row.pos,v=row.speed;
    if(x===target && v===0)return x;
    const steps=Math.ceil(dt*120),h=dt/steps;
    for(let i=0;i<steps;i++){
      v+=(k*k*(target-x)-2*k*v)*h;
      v=Math.max(-limit,Math.min(limit,v));
      x=clamp(x+v*h);
    }
    if(Math.abs(target-x)<.00025 && Math.abs(v)<.002){x=target;v=0}
    else update();
    row.pos=x;row.speed=v;return x;
  }
  function outside(row,y){
    const gap=Math.max(row.y-y-height,y-row.y-row.h);
    if(gap>height*.68 && row.pos!==undefined){
      row.pos=undefined;row.at=-1;
      if(row.canvas)row.canvas.width=row.canvas.height=1;
    }
    return gap>64;
  }
  function render(){
    const now=performance.now();
    const dt=Math.max(.001,Math.min(.032,(now-last)/1000));last=now;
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
    if(y<height*1.25){
      const t=follow(cover,clamp(y/height),dt,.6);
      const angle=38*t+23*(follow(look,aim,dt,.76,7)-.5);
      if(angle!==previous){
        previous=angle;
        shell.style.transform='rotate('+angle+'deg)';
        title.style.transform='translate3d(0,'+(t*height*.049)+'px,0)';
      }
    }else cover.pos=undefined;
    for(const row of scenes){
      if(outside(row,y))continue;
      const p=clamp((y+height-row.y)/(height+row.h));
      const held=drag?.row===row;
      const f=follow(row,held?drag.value:clamp((p-.135)/.73),dt,held ? .86 : .48,held ? 15 : 10);
      if(row.at!==f){draw(row,f);row.at=f}
    }
    for(const row of accents){
      if(outside(row,y))continue;
      const p=follow(row,clamp((y+height-row.y)/(height+row.h)),dt,.72,11);
      if(row.at===p)continue;
      row.at=p;
      let lead=1-ease(p/.43),e=row.el;
      if(e.tagName==='H2'){
        const sign=e.parentNode.classList.contains('light')?1:-1;
        e.style.transform='translate3d('+sign*lead*2+'vw,0,0)';
        if(e.lastElementChild.tagName==='SPAN') e.lastElementChild.style.transform='scaleX('+(1-.055*lead)+')';
      }else if(e.className==='petition'){
        e.style.transform='translate3d('+lead*3+'vw,0,0)';
      }else{
        e.style.transform='translate3d(0,'+lead*19+'px,0) rotate('+(e.className==='cry'?-4+lead*6:0)+'deg)';
      }
    }
    if(y+height>endY-60)ending.style.transform='rotate('+54*follow(tail,clamp((max-y)/Math.max(1,max+height-endY)),dt,.48)+'deg)';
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
    still=value;drag=null;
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
      const last=$('.note a'), first=$('#close');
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
      if(!e.isPrimary||e.button!==0||still||row.at<0)return;
      el.setPointerCapture(e.pointerId);
      drag={row,x:e.clientX,from:row.at,value:row.at,id:e.pointerId};
    };
    el.onpointermove=e=>{
      if(drag?.row!==row||e.pointerId!==drag.id)return;
      drag.value=clamp(drag.from+(e.clientX-drag.x)/(.58*width));update();
    };
    el.onlostpointercapture=()=>{if(drag?.row===row){drag=null;update()}};
  }
  root.classList.add('js');setMode(still);render();
  if(!still&&!window.scrollY&&!location.hash&&title.animate){
    intro=fans.map((f,i)=>f.animate([{transform:'rotate('+[-29,23,-37][i]+'deg) scale(.92)'},{transform:'rotate(0) scale(1)'}],{duration:2180+275*i,easing:'cubic-bezier(.27,.62,.22,1)'}));
    all('h1 b').forEach((el,i)=>{
      intro.push(el.animate([{opacity:.48,transform:'translateY(.14em) scaleY(.86)'},{opacity:1,transform:'none'}],
        {duration:1470+i*170,delay:i*110,fill:'backwards',easing:'cubic-bezier(.26,.63,.23,1)'}));
    });
  }
  window.addEventListener('blur',()=>{drag=null;update()});
  // Do the one-time glyph sampling before its chapter arrives, when idle.
  if('requestIdleCallback' in window && 'IntersectionObserver' in window){
    const warm=new IntersectionObserver(entries=>{
      for(const e of entries){
        if(!e.isIntersecting)continue;
        warm.unobserve(e.target);
        const {id,palette}=scenes.find(row=>row.el===e.target);
        requestIdleCallback(()=>{if(!still)PrintLab.prepare(id,palette)});
      }
    },{rootMargin:'180% 0px'});
    for(const row of scenes)if(row.id)warm.observe(row.el);
  }
  if(still && /^#study[0-9]{2}$/.test(location.hash))$(location.hash)?.closest('article').scrollIntoView();
  const resize=()=>{dirty=true;update()};
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',()=>{if(width!==root.clientWidth)resize();else{height=innerHeight;max=Math.max(1,root.scrollHeight-height);update()}});
  window.addEventListener('pageshow',resize);
  document.fonts.ready.then(resize);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(document.body);
})();
