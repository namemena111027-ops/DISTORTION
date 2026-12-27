'use strict'
const clamp=x=>Math.min(1,Math.max(0,x))
const mix=(a,b,p)=>a+(b-a)*p
function ease(p,a=0,b=1){let u=clamp((p-a)/(b-a));return u*u*(3-2*u)}
const put=(el,s)=>el.style.transform=s
const at=(x,y,a=0,z=1)=>'translate('+x+'%,'+y+'%) rotate('+a+'deg) scale('+z+')'
const fade=(el,x)=>el.style.opacity=x

let acts=[],sheets=[],ticker=0,amends=['',''],changed=[false,false],distance=0
const rate=.8
let reading, lastSheet, lastDirection
const readOnce=new Set()
function revealText(keep){
 reading?.disconnect()
 if(quiet||!('IntersectionObserver' in window)||!Element.prototype.animate)return
 const nodes=all('.mast small,.lead,h2 small,h2 span,.text p,aside small,aside p,blockquote,.alone,.correction>small,.correction p:not(#trace),footer>small,footer>p')
 const order=new Map(nodes.map((node,i)=>[node,i]))
 reading=new IntersectionObserver(entries=>{
  const delays=new Map()
  for(const entry of entries){
   const el=entry.target
   if(!entry.isIntersecting||!el.isConnected)continue
   reading.unobserve(el)
   readOnce.add(order.get(el))
   const top=entry.boundingClientRect.top
   // Restored positions and rapid jumps must already be legible.
   if(performance.now()<fastUntil || top<innerHeight*.46 && !(el.closest('#cover')&&!keep&&!scrollY))continue
   const i=delays.get(el.parentElement)||0
   delays.set(el.parentElement,i+1)
   const label=el.matches('small')
   el.animate([{opacity:label ? .5 : .32,transform:'translateY('+(label?10:20)+'px)'},{opacity:1,transform:'none'}],
    {duration:900/rate,delay:Math.min(i,2)*90/rate,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'})
  }
 },{threshold:.12})
 nodes.forEach((node,i)=>{
  if(readOnce.has(i))return
  if(keep&&node.getBoundingClientRect().top<innerHeight&&node.getBoundingClientRect().bottom>0)readOnce.add(i)
  else reading.observe(node)
 })
}
function rings(){
 const words=['本人已詳細閱讀並同意以上所有條款　※　|I HAVE READ AND AGREED TO THE TERMS　※　','為你好・為你好・為你好・|FOR YOUR OWN GOOD ・ ','我自願　我同意　我瞭解　|I AGREE　I UNDERSTAND　','一切後果由本人自行承擔　／　|AT MY OWN RISK　/　','正常　合群　積極　樂觀　|NORMAL ・ SOCIAL ・ POSITIVE ・ ','請勿自行發揮　※　|STICK TO THE SCRIPT　※　','自願自願自願|VOLUNTARY ・ ']
 const radii=[457,417,370,321,292,240,214,179,154,126,102,79,58],sizes=[54,25,34,42,20,47,19,28,19,23,17,14,12]
 $('#m2').innerHTML=seq(radii.length,i=>{
 let r=radii[i],len=2*Math.PI*r,sz=sizes[i],x=500,y=500
 let count=Math.round(len/sz*(en?1.45:.925))
 let msg=t(words[i%7]).repeat(14).slice(0,count)
 return `<svg viewBox="0 0 1000 1000"><g><path id="r${i}" d="M${x-r} ${y} a${r} ${r} 0 1 1 ${r*2} 0 a${r} ${r} 0 1 1 ${-r*2} 0" fill="none"/><text style="font-size:${sz}px;${[2,5,9,12].includes(i)?'fill:var(--red)':''}"><textPath href="#r${i}" textLength="${len-4}" lengthAdjust="spacingAndGlyphs">${msg}</textPath></text></g></svg>`
 })+`<svg viewBox="0 0 1000 1000"><text x="500" y="524" font-size="73" text-anchor="middle" class="pivot">${t('我|I')}</text></svg>`
}
function install(){
 rings()

 sheets=all('section,footer')
 const title=all('h1 b'),wheel=all('#m2 svg:not(:last-child)'), stamp=$('#m2'), intro=$('#cover')
 // Expand the *distance* by 1/rate. Preserve each scene's original 0..1 interval.
 document.body.style.setProperty('--travel',quiet?1:1/rate)
 const tracks=new Map()
 if(!quiet)for(const node of all('#cover,.pend,.prohibit')){
  const track=document.createElement('div')
  track.className='runway'+(node===intro?' opening':'')
  node.before(track);track.append(node);tracks.set(node,track)
 }
 function sizes(){
  const dims=Array.from(tracks,([el,track])=>[track,el.offsetHeight])
  for(const [track,height] of dims)track.style.setProperty('--frame',height+'px')
  for(const a of acts){
   const node=a.node===stamp?intro:a.node,frame=tracks.get(node)||node
   a.top=frame.getBoundingClientRect().top+scrollY
   a.height=frame.offsetHeight
   a.cover=node===intro
   a.measure?.()
   a.dirty=true
  }
  sheets.forEach(e=>e.y=(tracks.get(e)||e).getBoundingClientRect().top+scrollY)
  queue()
 }
 const add=(node,draw,measure)=>{
  const act={node,draw,measure,x:.5,aim:.5,hot:false,v:0,weight:0}
  acts.push(act)
  if(!node.matches('[tabindex],.whorl')||quiet)return
  const reset=()=>{act.hot=false;act.aim=.5;queue()}
  const point=e=>{if(e.pointerType!=='mouse'&&!node.hasPointerCapture(e.pointerId))return
   let box=node.getBoundingClientRect()
   act.hot=true;act.aim=clamp((e.clientX-box.left)/box.width);queue()}
  node.addEventListener('pointerdown',e=>{node.setPointerCapture(e.pointerId);point(e)})
  node.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.movementX||e.movementY) point(e)})
  for(const evt of ['pointercancel','pointerleave','lostpointercapture','blur'])node.addEventListener(evt,reset)
  node.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();act.hot=true;act.aim=clamp(act.aim+(e.key==='ArrowLeft'?-.09:.09));queue()
  })
 }
 add(stamp,(p,x,hot)=>{
   let f=p
   wheel.forEach((el,i)=>{
    let a=(i%2?1:-1)*(i*49+f*(92+i*19)+(x-.5)*(24+i*9))
    put(el,'rotate('+a+'deg)')
   })
   put(stamp,'rotate(-13deg) scale('+(1+.25*f)+')')
   title.forEach((b,i)=>{let k=ease(f,i*.027,i*.027+.59);put(b,'translateY('+k*38+'%) scaleY('+(1-k*.45)+')')})
 })
 if(!quiet&&!location.hash&&!scrollY&&!window.didOpen) title.forEach((el,i)=>el.animate([{transform:'translateY(-75%) scaleY(1.68)',opacity:0},{transform:'translateY(0) scaleY(1)',opacity:1}],{duration:760/rate,delay:38*i/rate,composite:'add',easing:'cubic-bezier(.17,.84,.24,1)',fill:'backwards'}))
 window.didOpen=true
 const voices=all('.chorus span')
 add($('.chorus'),p=>voices.forEach((v,i)=>{
   let a=ease(p,.5-.35/rate,.5+.35/rate),odd=i%2
   put(v,'translateX('+((odd?1:-1)*(a-.5)*(22+i*2))+'%) rotate('+mix((odd?1:-1)*(i*1.5+4),0,a)+'deg)')
 }))
 const scene=(id,fn,measure)=>{const node=$('#m'+id),el=node.querySelector('.type'),bs=all('b',el)
  add(node,(p,x,hot)=>fn(bs,p,x,hot,el),measure)}
 scene(6,(b,p)=>b.forEach((v,i)=>{
  let f=ease(p,.24+.035*i,.48+.035*i),d=ease(p,.025*i,.19+.025*i)
  put(v,'translate('+mix([10,-18,15,-10][i],(en?[-36,-12,5,28]:[-37,-16,5,31])[i],f)+'vw,'+mix(-380*(1-d)+[38,1,-56,102][i],0,f)+'%) rotate('+[15,-11,21,-8][i]*(1-f)+'deg) scale('+mix(1,en?.63:.82,f)+')')
 }))
 scene(3,(b,p,x,h,el)=>{
  let f=ease(p,.1,.65)-.17*ease(p,.65,.92)
  el.firstChild.style.width=(94-56*f)+'%'
  b.forEach((v,i)=>{const j=Math.abs(i-(b.length-1)/2)/(b.length/2)
   put(v,'scale('+(1-f*(.59+j*.14))+','+(1+f*(.24+j*.16))+') skewX('+(i%2?1:-1)*f*4+'deg)')
   v.style.width=(100/b.length)+'%';v.style.textAlign='center'
  })
 })
 let wordWidths=[]
 scene(9,(b,p,x,h,el)=>{
  let z=ease(p,.27,.4)+ease(p,.56,.7)
  el.children[1].style.width=(mix(wordWidths[Math.floor(z)],wordWidths[Math.ceil(z)],z%1)+.28*wordWidths[0])+'px'
  b.forEach((v,i)=>put(v,at(-50,-50+110*(i-z))))
 },()=>wordWidths=all('.drum b').map(v=>v.offsetWidth))
 scene(12,(b,p)=>b.forEach((v,i)=>{
   let u=ease(p,.08+i*.009,.25+i*.009),z=ease(p,.39+i*.006,.63+i*.006),a=i%7-3,c=Math.floor(i/7)-2
   put(v,at(z*z*a*8,z*z*c*8,0,.25+u*.34+z*.52));fade(v,u)
   v.style.backgroundColor=i===23?'transparent':'rgba(240,66,42,'+z+')'
   v.style.borderColor=i===23?'var(--fg)':'rgba(240,66,42,'+(1-z)+')'
 }))
 scene(10,(b,p)=>b.forEach((v,i)=>{
  let z=(i/9+p*.69)%1
  v.style.zIndex=i===0?'0':Math.round(z*99)
  v.style.color=i===4?'var(--r)':'var(--fg)'
  put(v,'translate('+Math.sin(8*z)*12+'%,'+((z-.5)*345)+'%) scale('+(.18+2.8*z*z)+')')
  fade(v,ease(z,0,.1)*(1-ease(z,.87,1)))
 }))
 scene(4,(b,p,x,hot)=>b.forEach((v,i)=>{
  let q=mix(p,x,hot),y=i/31,f=Math.exp(-((y-q)**2)*25)
  put(v,'translateX('+((q-.5)*f*57)+'%) skewX('+((q-.5)*f*25)+'deg)')
  v.style.color=i>16&&i<23?'var(--red)':'inherit'
 }))
 scene(11,(b,p,x,hot,el)=>{
  let u=ease(p,.2,.7),w=35+u*65
  let left=(100-w)*(mix(.5,x,hot))
  el.firstChild.style.clipPath='inset('+(57*(1-u))+'% '+(100-left-w)+'% '+(20*(1-u))+'% '+left+'%)'
  put(b[0],at(0,-166*u,0,1-.59*u));fade(b[0],1-ease(u,.18,.66))
 })
 let dust=[],base=0
 scene(8,(b,p,x,hot,el)=>dust.forEach((v,i)=>{
   let a=(i*17%53)/53,u=ease(p+(hot*.24*(1-Math.abs(a-x)*3)),.07+a*.4+.15*Math.sin(i*7),.32+a*.42+.08*Math.cos(i*93))
   put(v,'translate('+((a-.5)*base+(hot*(x-.5)*80*(1-u)))+'px,'+(-base*(en?.073:.1)-(1-u)*innerHeight*.34-(i%3)*3)+'px) rotate('+((1-u)*i*13+i%9-4)+'deg)')
 }),()=>{dust=all('.dust i');base=$('.dust b').offsetWidth})
 scene(7,(b,p)=>b.forEach((v,i)=>{
  let f=ease(p,.33+i*.06,.58+i*.06)
  put(v,'translate('+((i%2?1:-1)*f*112)+'vw,'+((i-1)*93-f*23)+'%) rotate('+([-7,4,-3][i]+f*26)+'deg) scale('+(1+f*.55)+')')
 }))
 scene(1,(b,p)=>{
  let f=ease(p,.17,.62)
  put(b[0],at(0,0,0,.58+.42*f))
  b.slice(1).forEach((v,i)=>{
    let a=i*Math.PI/4+.16
    put(v,'translate('+Math.cos(a)*f*38+'vw,'+Math.sin(a)*f*24+'svh) rotate('+Math.sin(i*57)*23+'deg)')
    fade(v,ease(f,0,.16))
  })
 })
 scene(14,(b,p,x,hot,el)=>{
   let f=ease(p,.09,.6);el.style.clipPath='inset('+(49.8-f*49.8)+'% 0)'
   put(el.lastChild,'translateX('+((1-ease(p,.43,.73))*90)+'vw) rotate(-4deg)')
 })
 scene(15,(b,p)=>b.slice(1).forEach((v,i)=>{
  let z=clamp((p-i*.085)*2.36),k=z*z
  put(v,'translate('+(i%2?1:-1)*(9+k*52)+'vw,'+([-1,1,1,-1,1,-1][i])*(2+k*57)+'svh) scale('+(.06+k*3.6)+') rotate('+(i%2?7:-9)+'deg)')
  fade(v,ease(z,0,.34)*(1-ease(z,.84,1)))
 }))
 let cel=[],width
 $('.erode .type>div').innerHTML=seq(240,i=>'<i></i>')
 scene(13,(b,p,x,h,el)=>{
  let u=mix(clamp(1.5*p-.13),x,h)
  b[0].style.maskImage='linear-gradient(90deg,#000 '+(100*u-16)+'%,transparent '+100*u+'%,#000 '+(100*u+16)+'%)'
  cel.forEach((v,i)=>{
   let y=Math.abs((i%24+.5)/24-u),f=Math.max(0,1-y*6)
   if(!f&&v.style.opacity==='0')return
   fade(v,f*(.5+.5*Math.sin(i*281)));put(v,'scale('+(f*1.25)+')')
  })
 },()=>{cel=all('.erode i');let box=$('.erode b');Object.assign($('.erode .type>div').style,{width:box.offsetWidth+'px',height:box.offsetHeight*.74+'px'})})
 let refuse=all('.prohibit b')
 add($('.prohibit'),p=>refuse.forEach((b,i)=>{let q=ease(p,i*.02,.53+i*.016);put(b,at(0,(1-q)*Math.sin(i*87)*130,(1-q)*Math.cos(i*79)*42))}))
 add($('.pend'),p=>put($('.pend b'),'rotate('+Math.sin(p*9-1.5)*Math.min(innerWidth/innerHeight*32,41)+'deg)'))
 scene(16,(b,p,x,h,el)=>{
   let cut=100*(mix(1-ease(p,.32,.63),x,h))
   el.lastChild.style.clipPath='inset(0 0 0 '+cut+'%)'
   el.firstChild.style.clipPath='inset(0 '+(100-cut)+'% 0 0)'
 })
 const receipt=$('.receipt'),ins=receipt.querySelector('ins')
 add(receipt,p=>{receipt.style.setProperty('--strike',ease(p,.16/rate,.48/rate));let f=ease(p,.4/rate,.65/rate);put(ins,at(-45*(1-f),-40*(1-f),-8*(1-f)));fade(ins,f)})
 sizes();queue()
 return sizes
}
let resize,prev=0
function queue(){if(!ticker)ticker=requestAnimationFrame(paint)}
function paint(now){
 ticker=0
 const dt=Math.min(.04,Math.max(0,(now-prev)/1000))*rate
 prev=now
 const y=Math.max(0,scrollY),h=innerHeight
 const cur=sheets.filter(a=>a.y<=y+36).pop()||sheets[0]
 $('.track').style.setProperty('--x',clamp(y/Math.max(1,document.documentElement.scrollHeight-h)))
 if(cur!==lastSheet){
  lastSheet=cur
  $('header').style.setProperty('--bg',cur.classList.contains('ink')?'var(--ink)':cur.classList.contains('rust')?'#b82419':'var(--paper)')
  $('header').style.setProperty('--fg',cur.matches('.ink,.rust')?'var(--paper)':'var(--ink)')
 }
 if(!quiet)for(const a of acts){
  const target=a.cover?clamp((y-a.top)/a.height):clamp((y+h-a.top)/(h+a.height))
  if(y+h<a.top||y>a.top+a.height){
   if(a.pos!==undefined){
    a.draw(target,.5,0)
    a.pos=undefined;a.hot=false;a.x=a.aim=.5;a.v=a.weight=0
   }
   continue
  }
  // One target per scene. A reversal replaces it without queuing tweens.
  if(a.pos===undefined){a.pos=target;a.dirty=true}
  const delta=target-a.pos,w=Number(a.hot)
  if(!a.dirty&&!delta&&!a.v&&a.x===a.aim&&a.weight===w)continue
  a.dirty=false
  const step=Math.min(dt*1.25,Math.abs(delta)*(1-Math.exp(-dt*25)))
  a.pos=Math.abs(delta)<.0001?target:a.pos+Math.sign(delta)*step
  a.weight+=(w-a.weight)*(1-Math.exp(-dt*16))
  if(Math.abs(w-a.weight)<.001)a.weight=w
  if(Math.abs(a.aim-a.x)>.0004||Math.abs(a.v)>.002){
   const n=Math.max(1,Math.ceil(dt*120)),d=dt/n
   for(let i=0;i<n;i++){
    a.v+=(a.aim-a.x)*260*d;a.v*=Math.exp(-20*d);a.x+=a.v*d
   }
  }else{a.x=a.aim;a.v=0}
  a.draw(a.pos,a.x,a.weight)
  if(a.pos!==target||a.weight!==w||a.v||a.x!==a.aim)queue()
 }
 if((cur.id==='witness'||cur.id==='end')&&lastDirection!==Math.sign(distance)){
  recordDirection()
 }
}
function recordDirection(){
  lastDirection=Math.sign(distance)
  $('#trace').textContent=t('本頁記下的，是你最近一次移動頁面的方向。|This page recorded the direction of its last movement.')+' '+(distance===0?t('尚無紀錄|No record'):distance>0?t('向下。|Down.'):t('向上。|Up.'))+' '+t('至於你贊不贊成，紀錄裡沒有這一欄。|There is no column for consent.')
}
let sy=scrollY,scrollAt=0,fastUntil=0
addEventListener('scroll',()=>{
 const now=performance.now(),dy=scrollY-sy
 if(dy)distance=dy
 if(Math.abs(dy)/Math.max(12,Math.min(60,now-scrollAt))>innerHeight*.003)fastUntil=now+100
 scrollAt=now;sy=scrollY;queue()
},{passive:true})
addEventListener('resize',()=>resize())
const dialog=$('#catalog')
function build(keep=false){
 let yy=scrollY+innerHeight*.36
 const node=keep&&all('section,footer,.chorus,.device,.text,aside,blockquote,.correction,.pend,.alone,.prohibit').filter(e=>e.getBoundingClientRect().top<innerHeight*.36).pop()
 const inside=node?(yy-node.getBoundingClientRect().top-scrollY)/node.offsetHeight:0
 const order=node?all('section,footer,.chorus,.device,.text,aside,blockquote,.correction,.pend,.alone,.prohibit').indexOf(node):0
 document.documentElement.lang=en?'en':'zh-Hant'
 document.title=t('本人自願。|Of my own free will.')+' — DISTORTION V'
 document.body.classList.toggle('quiet',quiet)
 $('#start').innerHTML=book()
 $('#lang').textContent=en?'繁中':'EN'
 $('#read').textContent=quiet?t('動態|Motion'):t('靜讀|Still')
 $('#toc span').textContent=t('目錄|Index')
 $('#shut').textContent=t('關閉 ×|Close ×')
 dialog.setAttribute('aria-label',t('目錄|Index'))
 $('#links').innerHTML=names.map((s,i)=>'<a href="#'+anchor[i]+'"><small>'+nums[i]+'</small>'+t(s)+'</a>').join('')
 $('#credit').textContent=t('《本人自願。》由原作者的序章、二十一章與終章改編。場景、對白及英語版均為本版創作。敘事中的我是一名虛構編輯。捲動可倒讀，靜讀可展開動態文字。|A fictional editor narrates this adaptation of the prologue, twenty-one essays and epilogue. Scenes, dialogue and English text were written for this edition. Scroll back to reverse. Still mode unfolds the moving text.')
 if(en)all('.dust i').forEach(el=>el.textContent='+1')
 if(quiet)all('.device').forEach(el=>{el.removeAttribute('tabindex');el.removeAttribute('aria-label')})
 const line=$('#line'),which=+en
 const updateCover=()=>{
   if(!changed[which])return
   const s=amends[which].trim()
   const lead=$('#firstline')
   lead.textContent=t('更正　／　本人|Correction　/　I ')+(s||'＿＿')
   lead.classList.add('new')
   $('h1').classList.add('errata')
 }
 if(changed[which])line.textContent=amends[which]
 updateCover()
 line.addEventListener('input',()=>{amends[which]=line.innerText;changed[which]=true;updateCover();resize()})
 line.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();line.blur()}})
 recordDirection();acts=[];resize=install()
 if(node){
 let next=all('section,footer,.chorus,.device,.text,aside,blockquote,.correction,.pend,.alone,.prohibit')[order]
 scrollTo(0,scrollY+next.getBoundingClientRect().top+inside*next.offsetHeight-innerHeight*.36)
 }
 revealText(keep)
}
$('#lang').onclick=()=>{en=!en;build(true)}
$('#read').onclick=()=>{quiet=!quiet;build(true)}
$('#toc').onclick=()=>dialog.showModal()
$('#shut').onclick=()=>dialog.close()
$('#links').onclick=e=>{if(e.target.closest('a'))dialog.close()}
reduce.addEventListener('change',e=>{quiet=e.matches;build(true)})
build()
document.fonts.ready.then(()=>resize())
addEventListener('load',()=>{resize();if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({block:/^#m/.test(location.hash)?'center':'start'})})
