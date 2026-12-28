let ctx;
const ink='#161616',paper='#f4efe2',red='#cc2e1b',flame='#ff5940',tau=Math.PI*2;
const song='"Songti TC","Noto Serif CJK TC","Songti SC",serif',hei='"PingFang TC","Noto Sans CJK TC",sans-serif',roman='"Times New Roman",serif';
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,u)=>a+(b-a)*u, S=t=>(t=clamp(t),t*t*t*(10+t*(6*t-15))),E=(a,b,t)=>S((t-a)/(b-a));
const poses=[["歡迎來到文明社會", "00", "歡迎來到文明社會", ["至少在夢裡，「它們」還願意承認自己是怪物。", "現實中的怪物則穿著西裝，面帶微笑，", "教導我們如何成為一個善良的人。"]], ["一份從未簽署的契約", "01", "一份從未簽署的契約", ["童年必須懂事，青春必須努力，成年必須成功，", "老年最好別成為負擔。"]], ["教育", "02", "教育，或者說人格的標準化工程", ["教育最偉大的成就，或許就是讓一群原本", "擁有不同思想的孩子，在畢業時成功擁有", "相同的大腦。"]], ["校慶", "03", "校慶，一場關於集體榮譽的儀式", ["它不需要確認參與者是否認同，", "只需要確認參與者是否到場。"]], ["思想", "04", "思想，一種需要遵守規範的活動", ["「我轉發，故我在。」畢竟，對現代人而言，", "存在不需要意識，只需要有人按讚。"]], ["共識", "05", "共識，或者說錯誤的規模化生產", ["因此，我並不害怕被稱為異類。畢竟，", "當整座精神病院都在慶祝自己的理智時，", "唯一拒絕鼓掌的人，自然會被診斷為瘋子。"]], ["面具", "06", "面具，人類最成功的社交發明", ["人們總說很高興見到你，即使他們最大的願望，", "就是你立刻消失。"]], ["孤獨", "07", "孤獨，一種尚未獲得集體批准的自由", ["孤獨並不可怕。可怕的是有人認為，", "你的獨處是一個等待他們解決的問題。"]], ["愛情", "08", "愛情，一場關於所有權的誤會", ["只是我更好奇，究竟是愛情使人盲目，", "還是盲目的人發明了愛情？"]], ["社群媒體", "09", "社群媒體，存在感的公開交易市場", ["最有趣的是，那些宣稱不在乎別人眼光的人，", "往往最在乎有多少人看見他們的不在乎。"]], ["慈善", "10", "慈善，公開展示的善良", ["他們將苦難變成故事，將同情變成流量，", "再將掌聲變成自己的榮耀。"]], ["公平", "11", "公平，一場起跑線各不相同的競賽", ["但努力能夠影響結果，", "並不意味著結果完全由努力決定。"]], ["鏡中人", "12", "鏡中人，反抗者與壓迫者的距離", ["曾經被羞辱的人成了羞辱者，", "曾經被排斥的人開始排斥他人。", "位置交換了，規則卻安然無恙。"]], ["成功", "13", "成功，一種需要持續證明的身分", ["他們將過勞稱為熱情，將剝削稱為機會，", "將崩潰稱為成長。"]], ["正義", "14", "正義，一種具有選擇性時效的原則", ["正義從不缺席，它只是習慣在悲劇落幕、", "證人散去、受害者沉默之後，才盛裝出席。"]], ["正能量", "15", "正能量，情緒的行政管理", ["「請保持微笑，", "您的負面情緒將影響其他人的受刑體驗。」"]], ["文明", "16", "文明，或者說野蠻的重新命名", ["它只是讓劊子手學會閱讀法律、穿著西裝，", "並在行刑前禮貌地詢問受害者", "是否同意隱私權政策。"]], ["自由", "17", "自由，一座裝潢精美的鳥籠", ["最諷刺的不是籠子上了鎖，而是籠子從未上鎖，", "人們卻早已將服從視為自由，將順從視為成熟，", "甚至主動維護那套限制自己的規則。"]], ["裝訂精美的本子", "18", "裝訂精美的本子", ["如果全世界80%的人在同一瞬間犯下了重罪，", "剩下的20%還會繼續相信法律嗎？"]], ["人類創造了神", "19", "人類創造了神，相信神，卻無法證明神的存在", ["至於他究竟是聖人還是罪人，", "畫框並不負責解釋。"]], ["關於我的初戀", "20", "關於我的初戀", ["薩特曾說過：「他人即地獄」　他是我的初戀。"]], ["叔本華的樂觀", "21", "叔本華的樂觀", ["畢竟，真正高明的監獄不需要鐵欄杆，", "只需要讓囚犯相信，明天的牢房會比今天更加", "舒適。"]], ["文明的自我審判", "22", "文明的自我審判", ["倘若我最後也將自己的懷疑視為不可質疑的", "真理，那麼我與自己所批判的人之間，", "又存在多少實質上的差別？"]]];
let fg,bg,r;
function font(s,f,w){ctx.font=w+' '+s+'px '+f;ctx.textBaseline='middle'}
function txt(v,x,y,s,c=fg,f=song,w=700,a='center',max=1000){
 font(s,f,w);ctx.fillStyle=c;ctx.textAlign=a;ctx.fillText(v,x,y,max)}
function line(x,y,X,Y,color=fg,width=1){ctx.beginPath();ctx.strokeStyle=color;ctx.lineWidth=width;ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function at(x,y,rad,scale,fn){ctx.save();ctx.translate(x,y);ctx.rotate(rad);ctx.scale(scale,scale);fn();ctx.restore()}
function opacity(alpha,fn){ctx.save();ctx.globalAlpha*=clamp(alpha);fn();ctx.restore()}
function frame(x,y,w,h,l,b){
 for(const sign of [-1,1]){let a=x+sign*w/2,c=y+sign*h/2;rect(a,c,-l*sign,-b*sign,r);rect(a,c,-b*sign,-l*sign,r)}
}
function drawFolio(i){
 let [name,no,title,rows]=poses[i];
 txt('DISTORTION',43,60,36,fg,roman,700,'left',232);txt('X',299,60,37,r,roman);
 txt(no+'    /    '+title,677,60,21,fg,hei,600,'right',340);line(44,103,676,103,fg,2);
 line(44,940,676,940,fg,1.4);
 rect(44,936,65,8,r);
 rows.forEach((v,k)=>txt(v,44,1010+k*56,30,fg,song,400,'left',633));
 txt('引 號 之 內',44,1222,20,fg,hei,600,'left');
 txt('—   '+["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI", "XXII", "XXIII"][i]+'   —',360,1221,22,fg,roman,400);
 txt('TYPE IN MOTION',676,1222,19,fg,roman,400,'right')
}
// An arc of type becomes a smile. Its ends are the corners of the quotation.
function opening(t){
 const p=E(.48,4.8,t),q=E(1.4,5.25,t);
 const arch=(v,dy,h,size,c,f)=>{
  [...v].forEach((z,j)=>{let u=j/(v.length-1)*2-1;at(360+u*266,dy+h*(1-u*u),Math.atan(-2*h*u/266),1,()=>txt(z,0,0,size,c,f,600))})
 };
 arch('誰說惡夢不會成真？',229,-70*(1-p),39,fg,song);
 let cy=494-40*p;
 at(360,cy,0,1,()=>{ctx.scale(1-.1*p,1+.07*p);txt('它們',0,0,221,fg,song)});
 for(let k=5;k>=0;k--){
  let u=E(.55+.135*k,4.23+.14*k,t),h=127*u;
  opacity(k===0?1:.2*(1-q*.58),()=>arch('歡迎來到文明社會。',711-33*u+16*k,h,43,k?r:fg,hei))
 }
 return [360,cy,567-70*p,291+30*p,79,18]
}
// Three kinds of correction are carried along the same ruling.
function school(t){
 let p=E(.28,4.6,t),a=E(.25,3.8,t),wall=E(1.7,4.85,t);
 for(let j=-2;j<=2;j++){
  let y=515+j*146;
  for(let k=0;k<4;k++){
   let s=E(.3+k*.39,3.15+k*.42,t);
   let x=146+k*143;
   opacity(.14+.38*s,()=>{line(x-68,y-68,x+68,y-68,fg);line(x-68,y+68,x+68,y+68,fg);line(x-68,y-68,x-68,y+68,fg);line(x+68,y-68,x+68,y+68,fg)});
   let z=(j===0?'不同思想':'標準答案')[k],angle=(1-s)*[.16,-.28,.19,-.11][k]*Math.cos(j*2);
   let shift=(1-s)*([22,-19,21,-12][k])*Math.cos(j*1.9);
   at(x+shift*.37,y+shift,angle,1,()=>{
    ctx.scale(1+(1-s)*[.1,-.2,.06,-.1][k],1+(1-s)*[-.22,.3,.14,-.22][k]);
    opacity(j===0?1:mix(.16,.38,s),()=>txt(z,0,0,106,j===0?fg:fg,song,700))
   })
  }
 }
 for(let k=0;k<2;k++){let side=k*2-1,x=360+side*mix(333,298,a);
 line(x,150,x,880,r,3);line(62,515+side*mix(361,76,wall),658,515+side*mix(361,76,wall),r,4)}
 return [360,515,666-p*70,742-590*wall,52,12]
}
// The six small voices and the recurring '正' are typeset once. Use
// accelerated bitmap transforms for the many rotated fragments. Hero type
// and the original DOM text remain live at their own display resolution.
function matrix(w,h){
 return typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):Object.assign(document.createElement('canvas'),{width:w,height:h})
}
function freeze(canvas){return canvas.transferToImageBitmap?.()||canvas}
function assemble(chars,cell,face,col){
 const tile=matrix(cell*chars.length,cell),c=tile.getContext('2d');
 c.font=face+' '+(cell*.8)+'px '+hei;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
 for(let i=0;i<chars.length;i++)c.fillText(chars[i],(i+.5)*cell,cell*.5);
 return freeze(tile)
}
function solitude(t){
 const c=E(.35,3.6,t)-E(3.6,5.74,t)*.88;
 for(let k=0;k<42;k++){let az=k/42*tau-.9;let v=E(.2+.28*Math.sin(k*7),3.56,t)-E(3.57+.05*Math.sin(k*3),5.9,t)*.95;
  let dist=mix(368+66*Math.sin(3*az)+40*Math.cos(k),145+16*Math.cos(4*az),v);
  if(!solitude.sorts)solitude.sorts=assemble('你是否寂寞？',60,500,fg);
  at(360,517,az+.36*v,1,()=>{for(let u=0;u<6;u++){
   let x=dist+(5-u)*43;
   const g=Math.min(33,x*.14)*1.25;
   ctx.globalAlpha=.56+.36*Math.sin(az*3+u*.2);
   if(x<582)ctx.drawImage(solitude.sorts,60*u,0,60,60,-g/2,-x-g/2,g,g)
  }})
 }
 txt('我',360,514,117,paper);
 return [360,517,268-c*91,268-c*91,38,9]
}
function mirror(t){
 // The two lines never change places. One movable type changes the grammar.
 const a=E(1.16,3.36,t), b=E(4.98,7.18,t), turn=E(3.65,4.62,t);
 const reach=E(.15,1.45,t),press=E(6.55,7.46,t);
 const top=E(4.34,5.87,t),bottom=1-E(2.47,4,t);
 const axis=515, pitch=139;
 const textRow=(offset,y,col)=>{
   for(let k=-1;k<=1;k++)txt('羞辱者'[k+1],360+offset*72+k*pitch,y,137,col)
 };
 for(const side of [-1,1]){
   const spread=side===1?bottom:top;
   const y=axis+side*248;
   const shadow=ctx.createLinearGradient(0,-side*70,0,side*72);
   shadow.addColorStop(0,'rgba(244,239,226,.35)');shadow.addColorStop(1,'rgba(244,239,226,0)');
   ctx.save();ctx.translate(0,axis+side*98);ctx.scale(1,-1.09);
   textRow(spread,0,shadow);
   ctx.restore();
   // Hairline interruptions leave the actual words intact.
   for(let j=0;j<36;j++){
     const u=j/36, h=axis+side*(24+u*148);
     rect(40,h,640,side*(3.6-2.9*u),bg)
   }
   const tight=side>0?reach*(1-E(1.36,2.58,t)):press;
   const left=360-(215+spread*72), right=720-left;
   const target=side===1?1-turn:turn;
   const end=axis+side*(65+target*122+tight*166);
   for(const [x,dir] of [[left-12,1],[right+12,-1]]){
     opacity(target*.8,()=>{
       line(x,axis,x,end,r,2);rect(x-2,end,dir*(14+tight*32),-side*5,r)
     })
   }
   textRow(spread,y,fg)
 }
 // The scale always has 80 divisions. Its measuring edge changes sides.
 const facing=Math.cos(Math.PI*turn),d= Math.abs(facing);
 const width=632,step=width/80;
 rect(44,axis-1,632,2,fg);
 for(let j=0;j<=80;j++){
   let x=44+j*step,len=(j%10===0?34:j%5===0?22:10);
   line(x,axis,x,axis+facing*len,fg,j%10===0?2.5:1.2);
   if(j%10===0)opacity(d,()=>txt(String(j),x,axis-facing*23,18,fg,roman,400))
 }
 const x=143+217*(E(2.4,3.97,t)-E(4.37,5.94,t)),y=axis+248*(1-a-b);
 // Lift until the type occupies the mirror. Set it into the opposite line.
 let lift=E(2.25,3.78,t)-E(4.56,6.09,t);
 let snap=E(6.75,7.13,t)-E(7.13,7.42,t);
 let mark=1+.61*lift-.038*snap;
 at(x,y,(-.033*Math.sin(Math.PI*a)+.033*Math.sin(Math.PI*b)),mark,()=>{
   let depth=lift*12;
   rect(-66-depth*.4,-67+depth,132,134,'#6c2118');
   rect(-66,-67,132,134,r);
   txt('被',0,-3,127,bg,song)
 });
 const close=1-E(1.27,2.1,t),lock=E(6.34,7.17,t),middle=E(3.19,3.93,t)-E(4.41,5.15,t);
 for(const [cy,v] of [[axis+248,close],[axis-248,lock]])if(v)frame(360,cy,633,226,46*v,10*v);
 return [360,axis,274,274,43*middle,10*middle]
}
function cage(t){
 const p=E(.54,4.82,t);
 for(let i=-9;i<=9;i++){if(i===0)continue;
   let k=Math.abs(i),s=Math.sign(i),j=k/9;
   let u=E(.38+.065*k,4.1+.074*k,t);
   let x=360+s*(k*31+12+u*(225-21*k)),xt=360+s*(k*31+12),bend=75*u;
   ctx.beginPath();ctx.moveTo(360+s*8,178);ctx.bezierCurveTo(xt,178,xt,310,x,409);ctx.bezierCurveTo(x,538,x,726,x+s*bend,825);
   ctx.strokeStyle=fg;ctx.lineWidth=k===1?4:1.7;ctx.stroke();
 }
 const gate=E(.835,4.618,t);
 for(let sign of [-1,1]){
   let x=360+sign*(229+gate*78);
   at(x+sign*gate*4,545,Math.PI/2,1,()=>{rect(-98,-17,196,34,bg);txt('你 可 以 離 開',0,0,24,fg,hei,600)})
 }
 line(264,177,456,177,fg,6);line(64,825,656,825,fg,5);
 rect(181,437,358,225,bg);txt('自由',360,547,138,fg);
 return [360,550,349+p*84,218+260*p,51,10]
}
function judgment(t){
 const p=E(.28,2.38,t),q=E(2.55,4.7,t);
 const words=[['倘若有人表現善良，','我認為他只是在偽裝；'],['倘若有人表現冷漠，','我認為他終於暴露了本性。']];
 for(let i=0;i<2;i++){
  let y=261+i*434;
  txt(words[i][0],72,y-42,39,fg,song,400,'left');
  txt(words[i][1],72,y+43,46,fg,song,700,'left');
  let x=72+46*(i?4:3),w=46*(i?7:6);
  rect(mix(x,72,p),y+84,mix(w,46,p),7,r)
 }
 let x=mix(360,96,p);
 // The judgment returns to its author, in the margin between the sentences.
 if(q>0)opacity(q,()=>txt('我',360,501,113*(.73+.27*q),fg));
 return [mix(x,360,q),505,mix(mix(636,87,p),177,q),mix(204,177,q),mix(49,26,p)+q*12,9]
}
function circle(x,y,rad,col,weight=0){
 ctx.beginPath();ctx.arc(x,y,rad,0,tau);if(weight){ctx.strokeStyle=col;ctx.lineWidth=weight;ctx.stroke()}else{ctx.fillStyle=col;ctx.fill()}
}
function poly(ps,col){
 ctx.beginPath();for(const [x,y] of ps)ctx.lineTo(x,y);ctx.closePath();ctx.fillStyle=col;ctx.fill()
}
function box(x,y,w,h,c,l=2){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.strokeRect(x,y,w,h)}
function contract(t){
 const fall=E(3.1,3.89,t),slide=E(2.82,3.32,t);
 for(let k=0;k<4;k++){
  let x=144+k*144,u=clamp((t-.32-k*.61)/.65),y=474-52*(1-u*u),impact=Math.sin(Math.PI*E(.96+k*.61,1.23+k*.61,t));
  txt(['童年','青春','成年','老年'][k],x,169,25,fg,hei,500)
  opacity(k===3?1-slide:1,()=>{box(x-66,216,132,321,fg);opacity(E(.65,1,u),()=>line(x-66,398,x+66,398,fg,1))})
  if(k===3)y+=161*fall;
  at(x,y,k===3?.1*fall:0,1,()=>{ctx.scale(1,1-.045*impact);let w=['懂事','努力','成功','負擔'][k];for(let z=0;z<2;z++)txt(w[z],0,z*143-143,103,k===3?r:fg)})
 }
 const h=E(3.25,4.57,t);line(73,711,648,711,fg,3);
 txt('一 份 從 未 簽 署 的 契 約',360,788,29,fg,hei,500);
 line(72,711,72+h*576,711,r,5);
 return [360,462,626,555,35,8]
}
function gala(t){
 const u=E(.45,2.7,t),latch=E(2.6,3.4,t);
 for(let i=0;i<4;i++){
  let x=139+147*i,y=349+Math.sin(t*5.3+(1-u)*i*1.55)*53*(1-latch);
  opacity(.18+.45*u,()=>{line(x-64,176,x-64,544,fg);line(x+64,176,x+64,544,fg)})
  at(x,y,(1-u)*Math.sin(i*2+t*4)*.16,1,()=>{for(let j=0;j<2;j++)txt(['唱歌','跳舞','繞場','歡呼'][i][j],0,j*115-57,101,fg,hei)})
 }
 line(52,544,668,544,fg,3);
 for(let i=0;i<2;i++){
  let y=640+i*151;
  txt(i?'只需要':'它不需要',54,y,33,fg,hei,500,'left');txt('確認參與者是否',201,y,33,fg,hei,500,'left')
  txt(i?'到場':'認同',541,y,57,i?r:fg);txt(i?'。':'，',617,y,46,fg,song,700,'left')
 }
 let v=E(3.12,3.96,t),z=clamp((t-3.89)/.48);
 rect(480,685,130*(1-v),4,r);
 if(z>0)opacity(Math.min(z*3,1),()=>at(541,790,-.055,1+.29*(1-z*z),()=>{box(-74,-50,148,100,r,6);box(-66,-42,132,84,r,1)}));
 return [359,349,620,408,42,9]
}
function thinking(t){
 const p=E(.18,2.62,t),q=E(2.12,4.83,t);
 txt('我思故我在。',376,241,88);
 for(let i=-6;i<=6;i++){
  let x=360+i*(48-9*q),y=613+35*Math.sin(i*4)*(1-q);
  ctx.beginPath();ctx.moveTo(244,302);ctx.bezierCurveTo(244,428,x,395,x,y);ctx.strokeStyle=i===0?r:fg;ctx.lineWidth=i===0?4:1.8;
  ctx.setLineDash([480*p,900]);ctx.stroke();ctx.setLineDash([]);
  opacity(E(1.75,2.9,t),()=>at(x,y,0,1,()=>{poly([[-6,0],[6,0],[0,12]],r);at(0,43,0,1,()=>{ctx.scale(1,Math.max(.001,Math.abs(Math.cos(q*Math.PI))));txt(q<.5?'思':'轉',0,0,30,q<.5?fg:r,hei)})}))
 }
 txt('我轉發，故我在。',383,786,74,r,song,700,'center',603);
 return [360,509,646,713,42,10]
}
function consensus(t){
 let turn=E(3.22,5.17,t),tilt=.48;
 at(360,515,-tilt*turn,1,()=>{
  for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){
   let d=Math.hypot(i+2,j+2),p=E(.26*d,.26*d+1.23,t);
   let odd=i===0&&j===0;
   at(i*80,j*80,odd?0:p*tilt,1,()=>{if(!consensus.sorts)consensus.sorts=assemble('正',120,700,fg);if(odd)txt('正',0,0,73,r,hei);
    else{ctx.globalAlpha=.34+p*.45;ctx.drawImage(consensus.sorts,-36.875,-36.875,73.75,73.75)}})
  }
 });
 return [360,515,100,100,23,7]
}
function mask(t){
 let q=E(.65,4.56,t),angle=Math.PI*q,cos=Math.cos(angle);
 txt('很高興見到你',360,189,41,paper,song,500);
 txt('你立刻消失',360,841,41,r,song,500);
 for(let i=4;i>=0;i--){
   let off=i*31+146;
   opacity((8-i)*.09,()=>{line(64,516-off,656,516-off,fg);line(64,516+off,656,516+off,fg)})
 }
 line(36,516,684,516,r,3);
 const front=cos>=0;
 for(let sign of [-1,1]){
  const z=sign*121*Math.sin(angle),h=sign*121*cos,w=280*660/(660-z);
  poly([[80,516],[640,516],[360+w,516+h],[360-w,516+h]],front?paper:r)
 }
 at(360,516,0,1,()=>{ctx.scale(1,Math.max(.0001,Math.abs(cos)));txt(front?'很高興見到你':'你立刻消失',0,0,86,ink,song,700,'center',510)});
 for(let s of [-1,1])circle(360+s*301,516,9,r)
 return [360,516,626,344+Math.sin(angle)*111,42,9]
}
function lovers(t){
 let p=E(.18,4.98,t),a=-.72+4.1*p,rad=222-103*p;
 let x=rad*Math.cos(a),y=rad*Math.sin(a),chain=E(.3,1.46,t);
 for(let i=0;i<7;i++)opacity(.18+i*.05,()=>circle(360,513,rad+14*i,fg,1));
 for(let j=0;j<2;j++){
  let s=j*2-1,dx=x*s,dy=y*s;
  ctx.beginPath();ctx.moveTo(360+dx,513+dy);ctx.quadraticCurveTo(360+dx*.45-dy*(1-p),513+dy*.45+dx*(1-p),360+dx*(1-chain),513+dy*(1-chain));ctx.strokeStyle=r;ctx.lineWidth=3;ctx.stroke()
 }
 for(let s of [-1,1]){
  let X=360+x*s,Y=513+y*s;
  circle(X,Y,100,s===1?r:fg);txt(s===1?'盲目':'愛情',X,Y,74,s===1?ink:bg,song)
 }
 circle(360,513,8,r);return [360,513,642,707,42,9]
}
function social(t){
 for(let j=0;j<14;j++)for(let i=0;i<6;i++){
   if(j>=5&&j<=8)continue;
   let order=((i*53+j*17)%79)/79,p=E(order*3.75,order*3.75+.96,t);
   let y=171+j*53,dy=(j<5?-1:1)*137*(1-p);
   if(p)opacity(p*(.44+.5*order),()=>txt('不在乎',94+i*106,y+dy,31,fg,hei,600))
 }
 txt('不在乎',360,515,176,fg);
 return [360,515,635,220,44,9]
}
function photo(t){
 let p=E(.28,3.36,t),q=E(3.54,5.07,t),x=360+670*q,y=453+7*p,w=596-79*p,h=372-84*p;
 for(let i=0;i<3;i++)txt(['苦難','尊嚴','貧困'][i],[174,531,361][i],[194,719,815][i],55,fg,song,500)
 at(x,y,0,1,()=>{
  rect(-w/2,-h/2,w,h,paper);
  for(let s of [-1,1]){line(-w/2,h*s/6,w/2,h*s/6,'#19191945');line(w*s/6,-h/2,w*s/6,h/2,'#19191945')}
  circle(-w/2+28,-h/2+28,7,red);txt('善良',0,0,99+94*p,ink)
 });
 return [x,y,w+27,h+27,61,10]
}
function race(t){
 let p=E(.42,4.24,t),q=E(3.16,4.68,t);
 for(let j=0;j<4;j++){
   let y=270+j*166,x=119+j*73;
   line(49,y+71,672,y+71,fg,1.5);
   line(x-67,y-59,x-67,y+58,r,5);rect(x-67,y+52,p*197,6,r);
   txt('努力',x+p*197,y,60,fg,hei);
   opacity(q,()=>txt('0'+(4-j),659,y,36,r,roman))
 }
 rect(610,167,3,q*684,r);return [359,512,660,721,31,8]
}
function stairs(t){
 let p=E(.2,5.08,t),rise=p*4;
 txt('成功',360,206,113,r);
 ctx.save();ctx.beginPath();ctx.rect(40,275,640,645);ctx.clip();
 for(let i=-3;i<=12;i++){
  let y=818-85*(i-rise*.82),x=102+68*i;
  opacity(E(900,775,y)*E(295,419,y),()=>{
   line(x-34,y,x+34,y,fg,3);line(x+34,y,x+34,y-85,fg,2);
   txt(['熱情','機會','成長'][(i+9)%3],x+95,y-35,42,fg,hei)
  })
 }
 const f=rise%1,i=Math.floor(rise),lift=E(.02,.61,f),cross=E(.24,.91,f);
 const x=102+68*(i+cross),y=818-85*(i+lift-rise*.82)-38-22*Math.sin(f*Math.PI)**2;
 txt('人',x,y,63,r);
 ctx.restore();return [360,516,630,749,44,9]
}
function justice(t){
 let p=E(.3,3.85,t),q=E(3.12,4.96,t);
 for(let i=0;i<4;i++){
  let y=757-i*147-769*p;
  opacity(.8*(1-p),()=>txt(['受害者','證人','悲劇','等待'][i],i%2?125:583,y,51,fg,song,400))
 }
 at(360,516,0,.64+.36*q,()=>{
  for(let i=0;i<36;i++){
    let a=tau*i/36;
    line(240*Math.cos(a),240*Math.sin(a), (240+q*(i%3?30:60))*Math.cos(a),(240+q*(i%3?30:60))*Math.sin(a),r,2)
  }
  circle(0,0,232,r,2);circle(0,0,224,r,1);
  font(182,song,700);ctx.textAlign='center';ctx.strokeStyle=r;ctx.lineWidth=1.4;ctx.strokeText('正義',0,0);
  opacity(q,()=>txt('正義',0,0,182,fg))
 });
 return [360,515,610,661,46,10]
}
function grin(t){
 let p=E(.32,4.94,t);
 for(let j=0;j<5;j++){
  ctx.beginPath();
  for(let i=-300;i<=300;i+=5){let x=i/300;ctx.lineTo(360+i,mix(746,640-239*x*x,p)+j*12)}
  ctx.strokeStyle=r;ctx.lineWidth=j===0?6:1;ctx.stroke()
 }
 for(let i=0;i<6;i++){
   let x=(i-2.5)*.33,rot=-Math.atan(478*x/300)*p;
   at(360+x*300,mix([421,421,646,646,310,310][i],548-239*x*x,p),rot,1,()=>txt('悲傷崩潰絕望'[i],0,0,84,fg,hei))
 }
 txt('請 保 持 微 笑',360,827,34,r,hei);return [360,518,647,764,41,10]
}
function peel(t){
 const old=['掠奪弱者','被迫勞動','野蠻'],now=['市場競爭','實現夢想的機會','文明'];
 for(let j=0;j<3;j++){
  let p=E(.25+j*.67,3.64+j*.67,t),y=191+j*234;
  rect(81,y,558,183,paper);txt(old[j],360,y+52,62,red);
  let h=103*p,fold=42*Math.sin(p*Math.PI);
  rect(81,y+h,558,184-h,red);
  for(let i=0;i<10;i++){
    let u=i/10,z=fold*Math.sin(u*Math.PI/2);
    rect(81-z*.23,y+h-z,558+z*.46,fold*.16+1,'hsl(42 30% '+(56+36*u)+'%)')
  }
  at(360,y+h*.5+92,0,1,()=>{ctx.scale(1,.61+.39*(1-p));txt(now[j],0,0,65,paper,hei,700,'center',510)})
 }
 return [360,517,617,733,48,11]
}
function codebook(t){
 let open=E(.12,2.09,t),separate=E(2.2,5.09,t);
 let left=124;
 for(let j=6;j>=1;j--)box(left-j*3,278+j*3,472,472,fg,1);
 for(let j=0;j<100;j++){
  const x=left+j%10*47.2,y=278+Math.floor(j/10)*47.2;
  const k=j%10,row=Math.floor(j/10),wave=Math.sin(.71*k+.67*row);
  let v=j<80?E(2.15+k*.095,4.28+k*.09,t):0;
  opacity(1-.82*separate,()=>box(x,y,47,47,fg,1));
  const X=81+k*62+16*wave,Y=279+row*46+24*Math.cos(k*.5+row*.4);
  circle(mix(x+23.6,X,v),mix(y+23.6,Y,v),12,j<80?r:fg)
 }
 opacity(1,()=>{txt('80%',168,188,73,r,roman);txt('20%',538,838,73,fg,roman)});
 if(open<1){
  const w=472*Math.cos(open*Math.PI/2);
  at(left,278,0,1,()=>{ctx.scale(w/472,1);
   rect(0,0,472,472,ink);box(13,12,446,446,paper);box(20,19,432,432,paper);
   txt('法 典',236,230,113,paper);
   for(let k=0;k<8;k++)rect(-8,40+53*k,38,5,r);
  })
 }
 return [355,514,612,743,42,10]
}
function altar(t){
 const v=E(.12,2.3,t),shift=E(1.68,4.91,t),x=204+312*shift;
 for(let j=0;j<42;j++){
  let a=tau*j/42,side=Math.sin(a),rise=Math.cos(a);
  opacity(.4,()=>line(x+side*126,520+rise*126,x+side*(130+188*v),520+rise*(130+188*v),r,1.1))
 }
 // Only the halo and its occupants move independently of this arch.
 if(!altar.plate){
  const tile=matrix(960,1110),target=ctx;
  ctx=tile.getContext('2d');
  ctx.scale(1.5,1.5);ctx.translate(320-x,-118);
 for(let k=0;k<5;k++){
  let R=118+36*k;
  opacity(.9-.09*k,()=>{
   ctx.beginPath();ctx.arc(x,470,R,Math.PI,tau);ctx.lineTo(x+R,810);ctx.moveTo(x-R,470);ctx.lineTo(x-R,810);ctx.strokeStyle=fg;ctx.lineWidth=k===4?4:1;ctx.stroke();
   const text='人類創造了神相信神卻無法證明神的存在';
   [...text].forEach((z,i)=>{
    let a=(i+.5)*Math.PI/text.length;
    at(x-(R+16)*Math.cos(a),470-(R+16)*Math.sin(a),a-Math.PI/2,1,()=>txt(z,0,0,Math.min(23,R*.145),fg,song,400))
   });
   for(let s of [-1,1])for(let i=0;i<10;i++)txt('替宇宙撰寫了創造歷史'[i],x+s*(R+17),489+i*32,20,fg,song,400)
  })
 }
  ctx=target;altar.plate=freeze(tile);
 }
 ctx.drawImage(altar.plate,x-320,118,640,740);
 for(let k=0;k<48;k++){
  let a=k*tau/48,rad=79+(31+Math.cos(a*8)*10)*v;
  line(x+79*Math.sin(a),520+79*Math.cos(a),x+rad*Math.sin(a),520+rad*Math.cos(a),r,1.7)
 }
 rect(x-156,811,312,8,fg);rect(x-174,826,348,3,fg);
 for(let j=0;j<2;j++){
  let k=j?shift:1-shift,cx=204+j*312;
  circle(cx,520,78,bg);
  txt(j?'人':'神',cx,520,99+36*k,fg);opacity(k,()=>txt(j?'人':'神',cx,520,99+36*k,r))
 }
 return [x,520,305,668,39,7]
}
function letter(t){
 const u=E(1.33,4.81,t);
 for(let k=0;k<7;k++){
  const p=E(1.12+.225*k,3.56+.21*k,t);
  for(let s of [-1,1]){
    let y=515+s*(495+43*k-339*p);
    for(let j=0;j<8;j++)txt('他人',71+j*83,y,38,k===0?r:fg,hei);
  }
 }
 for(let s of [-1,1])for(let k=0;k<3;k++){
  let x=360+s*(437+43*k-222*u);
  for(let j=0;j<6;j++)txt('他人'[j%2],x,412+41*j,38,k?r:fg,hei)
 }
 txt('他是我的初戀。',374,514,47,fg,song,400);
 return [360,515,610-u*240,671-447*u,39,8]
}
function pendulum(t){
 let time=Math.max(0,t-.32),L=410,decay=.29,w=3.22;
 let angle=-.716*Math.exp(-decay*time)*(Math.cos(w*time)+decay/w*Math.sin(w*time))*(1-E(5.1,8.55,time));
 let x=360+L*Math.sin(angle),y=286+L*Math.cos(angle);
 ctx.beginPath();ctx.arc(360,286,L,Math.PI/2-.72,Math.PI/2+.72);ctx.strokeStyle=fg;ctx.lineWidth=1;ctx.stroke();
 for(let i=-18;i<=18;i++){let a=i*.04,l=L+(i%3?10:23);
 line(360+L*Math.sin(a),286+L*Math.cos(a),360+l*Math.sin(a),286+l*Math.cos(a),fg,2)}
 txt('痛苦',125,429,59);txt('無聊',595,429,59);
 for(let i=0;i<10;i++){line(201+i*33,167,243+i*26,209,fg,1)}
 line(189,210,530,210,fg,4);line(360,210,360,286,fg,4);line(360,286,x,y,r,3);
 circle(360,286,18,fg);circle(360,286,8,r);
 circle(x,y,78,r);txt('明天',x,y,57,ink);
 return [360,517,654,757,44,10]
}

const acts=[opening,contract,school,gala,thinking,consensus,mask,solitude,lovers,social,photo,race,mirror,stairs,justice,grin,peel,cage,codebook,altar,letter,pendulum,judgment], dark=[6,7,8,9,10,12,13,14,16,19,21,22],duration=[6,6,6,6,6,6,6,7,6,6,6,6,10,6,6,6,6,6,6,6,6,10,7],starts=[0];
duration.forEach(n=>starts.push(starts.at(-1)+n));
const coda=starts.at(-1),filmLength=coda+3;
function page(i,t,y=0,book=false){
 bg=dark.includes(i)?ink:paper;fg=bg===ink?paper:ink;r=bg===ink?flame:red;
 ctx.save();ctx.translate(0,y);ctx.beginPath();ctx.rect(0,0,720,1280);ctx.clip();rect(0,0,720,1280,bg);if(!book)drawFolio(i);
 ctx.beginPath();ctx.rect(0,114,720,815);ctx.clip();let g=acts[i](t);frame(...g);ctx.restore()
}
function film(canvas,sec){
 ctx=canvas.getContext('2d',{alpha:false});
 let i=Math.min(22,starts.filter(x=>x<=sec).length-1),t=sec-starts[i],p=E(duration[i]-.97,duration[i],t);
 page(i,t,-1280*p);if(p>0 && i<22)page(i+1,0,1280*(1-p)-.5);
 if(p>0 && i===22){
  ctx.save();ctx.translate(0,1280*(1-p)-.5);rect(0,0,720,1282,ink);
  txt('而是一座規模龐大的屠宰場。',51,480,42,paper,song,700,'left',620);
  line(51,599,669,599,paper,1.4);
  txt('The End',50,736,132,paper,roman,400,'left',469);txt('?',568,736,132,flame,roman,400);
  ctx.restore()
 }
 return p>.5&&i<22?i+1:i
}
