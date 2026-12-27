'use strict'
const clamp=x=>Math.min(1,Math.max(0,x))
const mix=(a,b,p)=>a+(b-a)*p
function ease(p,a=0,b=1){let u=clamp((p-a)/(b-a));return u*u*(3-2*u)}
const put=(el,s)=>el.style.transform=s
const at=(x,y,a=0,z=1)=>'translate('+x+'%,'+y+'%) rotate('+a+'deg) scale('+z+')'
const fade=(el,x)=>el.style.opacity=x

const $=s=>document.querySelector(s),all=(s,el=document)=>Array.from(el.querySelectorAll(s))
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let quiet=reduce.matches,acts=[],sheets=[],ticker=0,distance=0
const en=false,t=v=>v.split('|')[0]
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
 const sizes=()=>{acts.forEach(a=>{a.top=a.node.getBoundingClientRect().top+scrollY;a.height=a.node.offsetHeight;a.measure?.()});sheets.forEach(e=>e.y=e.getBoundingClientRect().top+scrollY);queue()}
 const add=(node,draw,measure)=>{
  const act={node,draw,measure,x:.5,aim:.5,hot:false,v:0}
  acts.push(act)
  if(!node.matches('.whorl')&&!node.querySelector('.tip'))return
  // The control belongs to the paragraph. Its graphic is decorative.
  const keys=node.closest('p')||node
  const reset=()=>{act.hot=false;act.aim=.5;queue()}
  const point=e=>{if(quiet)return;if(e.pointerType!=='mouse'&&!node.hasPointerCapture(e.pointerId))return
   let box=node.getBoundingClientRect()
   act.hot=true;act.aim=clamp((e.clientX-box.left)/box.width);queue()}
  node.addEventListener('pointerdown',e=>{node.setPointerCapture(e.pointerId);point(e)})
  node.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.movementX||e.movementY) point(e)})
  for(const evt of ['pointercancel','pointerleave','lostpointercapture','blur'])node.addEventListener(evt,reset)
  keys.addEventListener('blur',reset)
  keys.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();act.hot=true;act.aim=clamp(act.aim+(e.key==='ArrowLeft'?-.09:.09));queue()
  })
 }
 add(stamp,(p,x,hot)=>{
   let f=clamp(scrollY/intro.offsetHeight)
   wheel.forEach((el,i)=>{
    let a=(i%2?1:-1)*(i*49+f*(92+i*19)+(x-.5)*(24+i*9))
    put(el,'rotate('+a+'deg)')
   })
   put(stamp,'rotate(-13deg) scale('+(1+.25*f)+')')
   title.forEach((b,i)=>{let k=ease(f,i*.027,i*.027+.59);put(b,'translateY('+k*38+'%) scaleY('+(1-k*.45)+')')})
 })
 if(!quiet&&!location.hash&&!scrollY&&!window.didOpen) title.forEach((el,i)=>el.animate([{transform:'translateY(-75%) scaleY(1.68)',opacity:0},{transform:'translateY(0) scaleY(1)',opacity:1}],{duration:760,delay:38*i,easing:'cubic-bezier(.17,.84,.24,1)',fill:'backwards'}))
 window.didOpen=true
 const voices=all('.voices span')
 add($('.chorus'),p=>voices.forEach((v,i)=>{
   let a=ease(p,.15,.85),odd=i%2
   put(v,'translateX('+((odd?1:-1)*(a-.5)*(22+i*2))+'%) rotate('+mix((odd?1:-1)*(i*1.5+4),0,a)+'deg)')
 }))
 const scene=(id,fn,measure)=>{const node=$('#m'+id),el=node.querySelector('.type'),bs=all('b',el)
  add(node,(p,x,hot)=>fn(bs,p,x,hot,el),measure)}
 scene(6,(b,p)=>b.forEach((v,i)=>{
  let f=ease(p,.15+.029*i,.404+.029*i),d=ease(p,.025*i,.19+.025*i)
  put(v,'translate('+mix([10,-18,15,-10][i],(en?[-36,-12,5,28]:[-36,-13,10,33])[i],f)+'vw,'+mix(-380*(1-d)+[38,1,-56,102][i],0,f)+'%) rotate('+[15,-11,21,-8][i]*(1-f)+'deg) scale('+mix(1,en?.63:.82,f)+')')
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
  let z=ease(p,.508,.682)
  fade(el.children[2],1-ease(z,0,.46));fade(el.children[3],ease(z,.54,1))
  put(el.children[2],at(0,-55*z));put(el.children[3],at(0,55*(1-z)))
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
  let q=hot?x:p,y=i/31,f=Math.exp(-((y-q)**2)*25)
  put(v,'translateX('+((q-.5)*f*57)+'%) skewX('+((q-.5)*f*25)+'deg)')
  v.style.color=i>16&&i<23?'var(--red)':'inherit'
 }))
 scene(11,(b,p,x,hot,el)=>{
  let u=ease(p,.2,.7),w=35+u*65
  let left=(100-w)*(hot?x:.5)
  el.firstChild.style.clipPath='inset('+(57*(1-u))+'% '+(100-left-w)+'% '+(20*(1-u))+'% '+left+'%)'
  put(b[0],at(0,-166*u,0,1-.59*u));fade(b[0],1-ease(u,.18,.66))
 })
 let dust=[],base=0
 scene(8,(b,p,x,hot,el)=>dust.forEach((v,i)=>{
   let a=(i*17%53)/53,u=ease(p+(hot?.24*(1-Math.abs(a-x)*3):0),.07+a*.4+.15*Math.sin(i*7),.32+a*.42+.08*Math.cos(i*93))
   put(v,'translate('+((a-.5)*base+(hot?(x-.5)*80*(1-u):0))+'px,'+(-base*(en?.073:.1)-(1-u)*innerHeight*.34-(i%3)*3)+'px) rotate('+((1-u)*i*13+i%9-4)+'deg)')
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
 let cel=[]
 $('.erode .type>.unit').innerHTML=seq(240,i=>'<i></i>')
 scene(13,(b,p,x,h,el)=>{
  let u=h?x:clamp(1.5*p-.13)
  b[0].style.maskImage='linear-gradient(90deg,#000 '+(100*u-16)+'%,transparent '+100*u+'%,#000 '+(100*u+16)+'%)'
  cel.forEach((v,i)=>{
   let y=Math.abs((i%24+.5)/24-u),f=Math.max(0,1-y*6)
   if(f===0&&v.style.opacity==='0')return
   fade(v,f*(.5+.5*Math.sin(i*281)));put(v,'scale('+(f*1.25)+')')
  })
 },()=>{cel=all('.erode i');let box=$('.erode b');Object.assign($('.erode .type>.unit').style,{width:box.offsetWidth+'px',height:box.offsetHeight*.74+'px'})})
 let refuse=all('.prohibit b')
 add($('.prohibit'),p=>refuse.forEach((b,i)=>{let q=ease(p,i*.02,.53+i*.016);put(b,at(0,(1-q)*Math.sin(i*87)*130,(1-q)*Math.cos(i*79)*42))}))
 add($('.pend'),p=>put($('.pend b'),'rotate('+Math.sin(p*9-1.5)*Math.min(innerWidth/innerHeight*32,41)+'deg)'))
 scene(16,(b,p,x,h,el)=>{
   let cut=100*(h?x:1-ease(p,.505,.707))
   el.lastChild.style.clipPath='inset(0 0 0 '+cut+'%)'
   el.firstChild.style.clipPath='inset(0 '+(100-cut)+'% 0 0)'
 })
 const receipt=$('.receipt'),ins=receipt.querySelector('ins')
 add(receipt,p=>{receipt.style.setProperty('--strike',ease(p,.16,.48));let f=ease(p,.4,.65);put(ins,at(-45*(1-f),-40*(1-f),-8*(1-f)));fade(ins,f)})

 // Counterpoints set directly into the original paragraphs.
 const quietLine=$('.silence')
 add(quietLine,p=>{
  const u=ease(p,.18,.63)
  put(quietLine.children[0],at(0,-45*u));fade(quietLine.children[0],1-.84*u)
  put(quietLine.children[1],at(0,-80*u));fade(quietLine.children[1],1-.84*u)
  put(quietLine.lastChild,at(0,-70*u,0,.88+.12*u))
 })
 const lovers=all('.couple>span')
 add($('.couple'),p=>lovers.forEach((row,i)=>{
  const u=ease(p,.06+.13*i,.54+.13*i)
  put(row,at((i?1:-1)*(27-27*u),(i?1:-1)*20*(1-u)))
  all('b',row).forEach((word,j)=>put(word,at(0,(i===j?1:-1)*(1-u)*42,0,.8+.2*u)))
 }))
 const shutter=$('.shutter')
 add(shutter,p=>{
  const u=ease(p,.515,.755)
  shutter.style.setProperty('--shut',u)
  for(let i=0;i<3;i++)fade(shutter.children[i],1-ease(p,.485+i*.035,.575+i*.035))
  put(shutter.lastChild,at(0,-20*u,0,.87+.13*u))
 })
 const ruler=all('.ruler span')
 add($('.ruler'),p=>{
  const u=ease(p,.505,.735)
  const split=Math.sin(Math.PI*u)
  ruler.forEach((row,i)=>put(row,at((i?1:-1)*25*split,(i?-1:1)*100*u,0,1-.55*split)))
  // The ruler stays where it was while the two positions trade places.
  ruler[0].parentNode.style.setProperty('--ticks',1-split)
 })
 for(const sel of ['.relabel','.faith']){
  const group=$(sel),words=all('b',group)
  add(group,p=>words.forEach((el,i)=>{
   const u=ease(p,.11+.059*i,.307+.059*i)
   el.style.setProperty('--censor',1-u);put(el,at(0,25*(1-u)))
  }))
 }
 const votes=all('.votes i')
 add($('.majority'),p=>votes.forEach((el,i)=>{
  const u=ease(p,.13+i*.008,.31+i*.008)
  put(el,at(0,58*(1-u),0,.18+.82*u));fade(el,.1+.9*u)
 }))
 const free=all('.unbound b')
 add($('.unbound'),p=>free.forEach((el,i)=>{
  const u=ease(p,.27+i*.04,.68+i*.04)
  put(el,at((i-1.5)*17*u,Math.sin(i*87)*20*u,Math.cos(i*79)*18*u))
 }))
 const love=all('.love b')
 add($('.love'),p=>love.forEach((el,i)=>{
  const u=ease(p,.08+i*.048,.39+i*.048)
  put(el,at(0,(i%2?-1:1)*65*(1-u),0,.82+.18*u))
 }))
 for(const line of all('.answer')){
  const reply=line.querySelector('b')
  add(line,p=>{
   const u=ease(p,.11,.46)
   reply.style.setProperty('--extent',u);put(reply,at(0,19*(1-u)));fade(reply,.45+.55*u)
  })
 }
 sizes();queue()
 return sizes
}
let resize,prev=0,lastSheet
function queue(){if(!ticker)ticker=requestAnimationFrame(paint)}
function paint(now){
 ticker=0
 let dt=clamp((now-prev)/30)*.03;prev=now
 let y=scrollY,h=innerHeight
 const cur=sheets.filter(a=>a.y<=y+36).pop()||sheets[0]
 track.style.setProperty('--x',clamp(y/Math.max(1,document.documentElement.scrollHeight-h)))
 if(cur!==lastSheet){
 lastSheet=cur
 $('header').style.setProperty('--bg',cur.classList.contains('ink')?'var(--ink)':cur.classList.contains('rust')?'#b82419':'var(--paper)')
 $('header').style.setProperty('--fg',cur.matches('.ink,.rust')?'var(--paper)':'var(--ink)')
 }
 if(!quiet)for(const a of acts){
  if(y+h<a.top-24||y>a.top+a.height+24)continue
  let p=clamp((y+h-a.top)/(h+a.height))
  if(Math.abs(a.aim-a.x)>.0004||Math.abs(a.v)>.002){
    a.v+=(a.aim-a.x)*260*dt;a.v*=Math.exp(-20*dt);a.x+=a.v*dt;queue()
  }else{a.x=a.aim;a.v=0}
  a.draw(p,a.x,a.hot||Math.abs(a.x-.5)>.01)
 }

 if(cur.id==='end'&&Math.sign(distance)!==direction){
  direction=Math.sign(distance)
  $('#trace').textContent='本頁記下的，是你最近一次移動頁面的方向。 '+(direction===0?'尚無紀錄':direction>0?'向下。':'向上。')+' 至於你贊不贊成，紀錄裡沒有這一欄。'
 }
}
let sy=scrollY,direction=null
addEventListener('scroll',()=>{if(sy!==scrollY)distance=scrollY-sy;sy=scrollY;queue()},{passive:true})
addEventListener('resize',()=>resize())
const dialog=$('#catalog')
const controls=all('.tip').map(el=>el.closest('p'))
const track=$('.track')
function mode(value,restore=true){
 const axis=innerHeight*.38
 const item=restore&&all('#cover,.prose,h2,footer').filter(el=>el.getBoundingClientRect().top<=axis).pop()
 const part=item?clamp((axis-item.getBoundingClientRect().top)/item.offsetHeight):0
 quiet=value
 document.body.classList.toggle('quiet',quiet)
 $('#read').textContent=quiet?'動態':'靜讀'
 $('#read').setAttribute('aria-pressed',String(quiet))
 controls.forEach(p=>{
   if(quiet){p.removeAttribute('tabindex');p.removeAttribute('aria-description')}
   else{p.tabIndex=0;p.setAttribute('aria-description','用左右方向鍵移動字面')}
 })
 if(restore){
  if(quiet){
   all('#start [style]').forEach(el=>{
    for(const prop of ['transform','opacity','--ticks','--extent','--strike','--shut','--censor'])el.style.removeProperty(prop)
   })
   all('#cover b').forEach(el=>el.getAnimations().forEach(anim=>anim.cancel()))
  }
  for(const a of acts){a.hot=false;a.aim=a.x=.5;a.v=0}
  resize()
  if(item)scrollBy(0,item.getBoundingClientRect().top+part*item.offsetHeight-axis)
  queue()
 }
}
$('#read').onclick=()=>mode(!quiet)
reduce.addEventListener('change',e=>mode(e.matches))
$('#toc').onclick=()=>{
 const current=sheets.filter(a=>a.y<=scrollY+innerHeight*.3).pop()||sheets[0]
 all('#links a').forEach(link=>link.removeAttribute('aria-current'))
 const link=$('#links a[href="#'+current.id+'"]')||all('#links a')[current.id==='end'?22:0]
 link.setAttribute('aria-current','location')
 dialog.showModal()
 link.scrollIntoView({block:'nearest'})
}
$('#shut').onclick=()=>dialog.close()
$('#links').onclick=e=>{if(e.target.closest('a'))dialog.close()}
const line=$('#line')
line.oninput=()=>{
 $('#firstline').textContent='更正　／　本人'+(line.innerText.trim()||'＿＿')
 $('#firstline').classList.add('new')
 $('h1').classList.add('errata')
 resize()
}
line.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();line.blur()}}
mode(quiet,false)
resize=install()
document.fonts.ready.then(()=>resize())
addEventListener('load',()=>{resize();if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({block:/^#m/.test(location.hash)?'center':'start'})})
