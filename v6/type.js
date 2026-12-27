// Sixteen typographic scores. Only the decorative layer is rasterized.
// Each plate is a pure function of its transport position, not a clock.
window.PrintLab = (() => {
  const PI=Math.PI,{cos,sin,abs,min,max,exp}=Math;
  const sat=t=>max(0,min(1,t)), mix=(a,b,p)=>a+(b-a)*p;
  function ramp(a,b,t){const u=sat((t-a)/(b-a));return u*u*(3-2*u)}
  function noise(i){const a=sin(91.27*i+23)*6731;return a-Math.floor(a)}
  const gothic='"PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
  const song='"Songti TC","Noto Serif CJK TC","PMingLiU",serif';
  let c,F,B,R;
  function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function outline(x,y,w,h,col,line=2){c.lineWidth=line;c.strokeStyle=col;c.strokeRect(x,y,w,h)}
  function crop(x,y,w,h,fn){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()}
  // Cache reusable type at one resolution per size band. Bound the working set
  // so a trip through the manuscript doesn't keep every rendered glyph alive.
  const stamps=new Map();
  let area=0;
  function word(t,x,y,s,col=F,rot=0,k=1,h=1,stroke=0,font=gothic){
    const z=stroke?s:s<=81?104:s<=145?192:s<=278?330:540;
    const key=[t,z,col,stroke,font].join('|');
    let tile=stamps.get(key);
    if(!tile){
      const w=Math.ceil((t.length+.19)*z),ht=Math.ceil(z*1.26);
      tile=buffer(w,ht);
      const g=tile.getContext('2d');
      g.font='900 '+z+'px '+font;g.textAlign='center';g.textBaseline='middle';
      if(stroke){g.lineWidth=stroke;g.strokeStyle=col;g.strokeText(t,w/2,ht/2)}
      else{g.fillStyle=col;g.fillText(t,w/2,ht/2)}
      stamps.set(key,tile);area+=w*ht;
      while(area>3600000 && stamps.size>1){
        const [first,old]=stamps.entries().next().value;
        stamps.delete(first);area-=old.width*old.height;
      }
    }
    c.save();c.translate(x,y);c.rotate(rot);c.scale(k*s/z,h*s/z);
    c.drawImage(tile,-tile.width/2,-tile.height/2);c.restore();
  }
  const line=(s,x,y,z,col=F)=>word(s,x,y,z,col,0,1,1,0,song);
  const each=(s,f)=>Array.from(s).forEach(f);
  function buffer(w,h){
    let canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;return canvas;
  }
  function raster(t,size){
    const main=c,tmp=buffer(1000,600);c=tmp.getContext('2d',{willReadFrequently:true});
    word(t,500,300,size,'white');const data=c.getImageData(0,0,1000,600).data;c=main;
    return (x,y)=>data[4*(y*1000+x)+3]>100;
  }
  let dots,landings,glass,ink,signature,faces;
  // Sort the rings near their crossover so neighboring letters stay together on the way to the grid.
  function orbit(j,p){
    const k=Math.floor(j/20),a=(j%20-10)*PI/10+(k===1?-1:1)*p*1.12,r=251-70*k;
    return {j,a,x:500+sin(a)*r,y:300-r*cos(a)};
  }
  const ring=Array.from({length:60},(_,i)=>orbit(i,.52)).sort((a,b)=>a.y-b.y);
  const slots=Array.from({length:6},(_,i)=>ring.slice(10*i,10*i+10).sort((a,b)=>a.x-b.x)).flat();
  function matchDots(){
    const a=points('野蠻'),b=points('文明'),L=max(a.length,b.length);
    if(!a.length || !b.length)return [];
    return Array.from({length:L},(_,i)=>{
      const [x,y]=a[Math.floor(i*a.length/L)],end=b[Math.floor(i*b.length/L)];
      return {x,y,dx:end[0]-x,dy:end[1]-y,start:.125+.17*noise(i),end:.715+.16*noise(i+12),
        hx:(noise(i+79)-.5)*278,hy:(noise(i+94)-.5)*365,switchAt:noise(i+7)};
    });
  }
  function points(t){
    const a=[],on=raster(t,393);
    for(let y=65;y<550;y+=8)for(let x=75;x<925;x+=8)if(on(x,y))a.push([x,y]);
    return a;
  }
  function score(n,p){
    const v=sin(PI*p),q=p-.5;
    switch(n){
    case 1:{
      const a=ramp(.05,.92,p);
      for(let i=0;i<24;i++){
        const j=i%3,b=i*PI/12-.51*(1-a),t=ramp(.03+j*.055,.89+j*.04,p);
        c.save();c.translate(500,300);c.rotate(b);
        word(['過勞','剝削','崩潰'][j],0,-(119+(j===1?143:112)*t),40,i%2?F:R,PI/2,.66+t*.66,1);
        c.restore();
      }
      const w=333+26*a;box(500-w/2,203,w,194,B);
      word('夢想',500,299,168-12*a,F,0,1,1,0,song);
      break}
    case 2:{
      const f=ramp(.18,.64,p);
      for(let i=0;i<60;i++){
        const {j}=slots[i],{a,x,y}=orbit(j,p);
        const t=ramp(.17+.12*noise(j),.8+.18*noise(j+6),p);
        word(i===25?'異':i%2?'識':'共',mix(x,115+i%10*86,t),mix(y,84+Math.floor(i/10)*86,t),32+30*t,i===25?R:F,a*(1-t));
      }
      c.save();c.globalAlpha=1-f;line('異',500,300,135-75*f,R);c.restore();break}
    case 3:{
      const w=932-p*555,x=500-w/2;
      outline(x,91,w,418,R,4);
      each('獨立思考',(t,i)=>{
        const k=w/4,d=sin(q*4+i*.94)*v;
        word(t,x+k*(i+.5),300+d*12,227,i===1?R:F,0,k/218,1.11+.67*p+.09*d,3.3);
      });
      for(let i=0;i<=10;i++)box(x+w*i/10-1,511,2,i%5?10:24,R);
      break}
    case 4:{
      const center=95+810*p;
      if(!ink){
        const main=c;
        ink=[F,R].map(col=>{
          const src=buffer(1300,520);c=src.getContext('2d');c.scale(1.3,1.3);
          word('愛情',500,200,370,col,0,1,1,0,song);return src;
        });
        c=main;
      }
      for(let x=96;x<904;x+=6){
        const d=(x-center)/132,e=exp(-d*d),h=310+e*206;
        c.drawImage(ink[+(abs(x-center)<34)],x*1.3,0,7.8,520,x,286-h/2+d*e*157,6.4,h);
      }
      line('所有權',center,545,50,R);break}
    case 5:{
      const h=245*ramp(.35,1,p),words=['一個人','安靜','地','活著'];
      function gather(col){
        words.forEach((s,i)=>{
          const t=ramp(.01+i*.06,.71+i*.06,p);
          word(s,mix([239,800,322,683][i],[240,500,655,814][i],t),mix([90,198,485,432][i],317,t),99,col,[-.25,.11,.2,-.12][i]*(1-t),1,1,0,song);
        });
      }
      gather(F);
      for(let i=0;i<84;i++)for(let j=0;j<28;j++){
        const d=sat((h+34*sin(i*.15+p*4)+30*cos(.26*i-p*3)-j*12)/115)*11;
        if(d>0)box(i*12+6-d/2,593-j*12-d/2,d,d,R);
      }
      break}
    case 6:{
      each('請保持微笑',(s,i)=>{
        const b=1.1+.65*sin(p*6.1-i*1.24)*v;
        word(s,140+i*180,300,186,F,0,1,b+.51);
      });
      const y=104+392*p;
      c.save();c.globalCompositeOperation='difference';box(0,y-42,1000,84,'white');c.restore();
      box(327,y-42,346,84,R);word('負面情緒',500,y,66,B);break}
    case 7:{
      dots ||= matchDots();
      c.save();c.globalAlpha=.095;line('重新命名',500,300,245,F);c.restore();
      for(const d of dots){
        const t=ramp(d.start,d.end,p),k=sin(PI*t);
        box(d.x+t*d.dx+k*d.hx-3,d.y+t*d.dy+k*d.hy-3,7,7,d.switchAt<t?R:F);
      }break}
    case 8:{
      const x=40+605*p;
      outline(635,59,332,480,F);line('契約',800,125,75);
      for(let j=0;j<5;j++)box(670,221+j*61,260,2,F);
      if(!signature){
        const main=c;signature=buffer(620,350);c=signature.getContext('2d');
        box(0,0,620,350,R);line('從未簽署',310,175,138,B);c=main;
      }
      for(let i=0;i<62;i++){
        const dy=sin(PI*i/61)*v*94;
        c.drawImage(signature,10*i,0,10,350,x+5*i,233-dy,5.4,175);
      }break}
    case 9:{
      if(!faces){
        const main=c;
        faces=['神的啟示','自己的聲音'].map(text=>{
          const src=buffer(580,386);c=src.getContext('2d');
          box(0,0,580,386,B);outline(1,1,578,384,F);
          for(let j=-2;j<3;j++)word(text,290,193+j*74,67,F);
          return src;
        });
        c=main;
      }
      function planes(){
        for(let i=4;i>=0;i--){
          const t=ramp(i*.08,.66+i*.08,p),h=cos(t*PI);
          c.save();c.translate(500+(i-2)*42,300+(i-2)*24);c.rotate((i-2)*.11+q*.22);
          c.scale(1,abs(h));c.drawImage(faces[+(h<0)],-290,-193);c.restore();
        }
      }
      planes();
      const main=c;c=sheet();c.save();c.translate(-81+q*110,-96);c.scale(1.23,1.32);planes();c.restore();
      c.globalAlpha=.46;box(0,0,1000,600,R);c.globalAlpha=1;
      c.globalCompositeOperation='destination-in';
      word('神',500,300,506,F,0,1.33,1,0,song);
      c=main;c.drawImage(glass,0,0,1000,600);word('神',500,300,506,R,0,1.33,1,4,song);break}
    case 10:{
      each('他人即地獄',(s,i)=>{
        const t=ramp(i*.062,.75+i*.06,p);
        const top=mix(75,318,t*t),bottom=mix(155,505,1-(1-t)**2);
        word(s,146+177*i,(top+bottom)/2,181,i===2?R:F,0,.98,(bottom-top)/165);
      });
      box(57,521,886,3,R);break}
    case 11:{
      each('集體榮譽',(s,i)=>{
        const drop=ramp(i*.058,.37+i*.053,p),lift=ramp(.5+i*.044,.86+i*.044,p);
        const heap=drop*(1-lift);
        word(s,169+i*220+(1.5-i)*93*heap,122+drop*([359,255,326,356][i])*(1-lift)+45*lift,146+64*lift,i===1?R:F,heap*[.29,-.45,.6,-.21][i]);
      });
      box(43,565,914,3,F);
      c.save();c.globalAlpha=ramp(.43,.97,p);
      for(let i=0;i<8;i++)word('到場',112+i*111,511,51,R);
      c.restore();break}
    case 12:{
      const t=ramp(.32,.97,p);
      line('正義',500,295,161+89*t,R);
      for(let i=0;i<5;i++){
        const a=ramp(i*.053,.38+i*.05,p),f=ramp(.4+i*.05,.75+i*.06,p);
        c.save();c.translate(500+(i-2)*(225-207*a)+(i%2?1:-1)*f*(429+i*11),300+(i-2)*9+sin(i*5)*f*206);c.rotate(.13*(i-2)+f*(i-2)*.21);
        box(-179,-179,358,358,B);outline(-179,-179,358,358,F,3);word(['悲劇','證人','沉默','遲到','缺席'][i],0,0,127,F);c.restore();
      }break}
    case 13:{
      if(!landings){
        const hit=raster('不在乎',276);landings=[];
        for(let x=95;x<905;x+=4)for(let y=151;y<445;y+=3)if(hit(x,y)){landings.push([x,y]);break}
      }
      word('不在乎',500,300,276,F);
      for(let i=0;i<105;i++){
        const [x,y]=landings[Math.floor(noise(i)*landings.length)]||[500,170];
        const start=(x-90)/835*.61+noise(i+76)*.085;
        if(p<start)continue;
        const t=sat((p-start)/.285),s=i%8?9:26;
        const cy=mix(55,y-s/2-noise(3*i)*32,t*t);
        if(i%8)box(x,cy,s,s,R);else word('讚',x,cy,s,R,(1-t)*1.3);
      }
      line('讚',90+815*sat(p/.72),53,51,R);break}
    case 14:{
      const u=2*p,k=min(1,Math.floor(u)),t=ramp(.14,.86,u-k);
      const w=284+108*(k?t:0);
      const x=684+(w-284)*.16;
      word('稱為',x-131-w/2,300,93,F);
      c.beginPath();c.roundRect(x-w/2,209,w,182,91);c.fillStyle=R;c.fill();
      crop(x-w/2,218,w,164,()=>{
        ['外交','共識','為你好'].forEach((s,i)=>word(s,x,300+183*(i-k-t),106,B));
      });
      crop(0,217,300,166,()=>{
        ['謊言','欺騙','剝削'].forEach((s,i)=>line(s,149,300-183*(i-k-t),105));
      });break}
    case 15:{
      for(let j=7;j>=0;j--){
        const scale=exp((p*1.72-j)*.45);
        c.save();c.translate(500,300);c.scale(scale,scale);
        c.globalAlpha=sat(1.4-j*.162);
        for(let i=0;i<4;i++){
          c.save();c.rotate(i*PI/2);
          const w=i%2?220:425,h=i%2?425:220;
          crop(-w,h-72,2*w,106,()=>word('我轉發，故我在。',(i%2?-1:1)*q*125,h-25,i%2?51:93,j%2?R:F));c.restore();
        }
        c.restore();
      }
      line('我',500,300,41+38*p,R);break}
    case 16:{
      const x=117+p*766,y=301+86*sin(p*PI*2);
      word('很高興',500,179,213,F);word('見到你',500,415,213,F);
      crop(x-188,y-143,376,286,()=>{
        box(0,0,1000,600,F);word('很高興',500,179,213,B);word('見到你',500,415,213,B);
        box(x-188,y-58,376,116,R);line('立刻消失',x,y,81,B);
      });outline(x-188,y-143,376,286,R,5);break}
    }
  }
  function sheet(){
    glass ||= buffer(700,420);
    const ctx=glass.getContext('2d');ctx.setTransform(.7,0,0,.7,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.clearRect(0,0,1000,600);return ctx;
  }
  function paint(canvas,id,p,palette){
    c=canvas.getContext('2d');[F,B,R]=palette;
    c.setTransform(canvas.width/1000,0,0,canvas.height/600,0,0);
    box(0,0,1000,600,B);score(id,sat(p));
  }
  function fit(canvas,width){
    const pixels=min(1500,Math.ceil(width*min(devicePixelRatio,2)));
    if(pixels!==canvas.width){canvas.width=pixels;canvas.height=Math.round(pixels*.6)}
  }
  function prepare(id,palette){
    if(id===7){dots ||= matchDots();return}
    if(id===9&&faces || id===4&&ink || id===8&&signature || id===13&&landings)return;
    paint(buffer(10,6),id,.36,palette);
  }
  return {paint,fit,prepare};
})();
