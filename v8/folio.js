'use strict'
const clamp=x=>Math.min(1,Math.max(0,x))
const mix=(a,b,p)=>a+(b-a)*p
// Cosine shoulders meet a constant middle speed with continuous acceleration.
function ease(p,a=0,b=1){
 const u=clamp((p-a)/(b-a)), ramp=.25
 if(u===0||u===1)return u
 if(u>=ramp&&u<=1-ramp)return (u-ramp/2)/(1-ramp)
 const d=Math.min(u,1-u)
 const edge=(d-ramp/Math.PI*Math.sin(d*Math.PI/ramp))/(2*(1-ramp))
 return u<.5?edge:1-edge
}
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
 const wheel=all('#m2 svg:not(:last-child)')
 const sizes=()=>{
  const y=scrollY
  height=Math.max(1,innerHeight);head=bar.offsetHeight
  range=Math.max(1,document.documentElement.scrollHeight-height)
  for(const a of acts){
   const box=(a.cover?$('#cover'):a.node).getBoundingClientRect()
   a.top=box.top+y;a.height=box.height
   a.dirty=true;a.measure?.()
  }
  sheets.forEach(e=>e.y=e.getBoundingClientRect().top+y)
  lastY=NaN;queue()
 }
 const add=(node,draw,measure)=>{
  const act={node,draw,measure,x:.5,aim:.5,hot:false,blend:0}
  acts.push(act)
  if(!node.matches(interactive)&&node.id!=='m2')return
  // The control belongs to the paragraph. Its graphic is decorative.
  const keys=node.closest('p')||node
  const reset=()=>{touch=null;act.hot=false;act.aim=.5;queue()}
  const point=e=>{if(quiet)return;if(e.pointerType!=='mouse'&&!node.hasPointerCapture(e.pointerId))return
   let box=node.getBoundingClientRect()
   act.hot=true;act.aim=clamp((e.clientX-box.left)/Math.max(1,box.width))
   if(e.pointerType!=='mouse'){act.x=act.aim;act.xV=0;act.dirty=true}
   queue()}
  let touch
  node.addEventListener('pointerdown',e=>{
   if(quiet||!e.isPrimary||e.button!==0)return
   node.setPointerCapture(e.pointerId)
   if(e.pointerType==='mouse')point(e)
   else touch={id:e.pointerId,x:e.clientX,y:e.clientY}
  })
  node.addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse'){if(e.movementX||e.movementY)point(e);return}
   if(!node.hasPointerCapture(e.pointerId))return
   if(touch?.id===e.pointerId){
    const dx=Math.abs(e.clientX-touch.x),dy=Math.abs(e.clientY-touch.y)
    if(Math.max(dx,dy)<7)return
    touch=null
    if(dy>=dx){node.releasePointerCapture(e.pointerId);return}
   }
   point(e)
  })
  for(const evt of ['pointercancel','pointerleave','lostpointercapture','blur'])node.addEventListener(evt,reset)
  keys.addEventListener('blur',reset)
  keys.addEventListener('keydown',e=>{
   if(quiet||!['ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault();act.hot=true;act.aim=clamp(act.aim+(e.key==='ArrowLeft'?-.09:.09));queue()
  })
 }
 // Only the printed rings turn. Their datum is the untransformed cover.
 const stamp=$('#m2')
 const printWheel=(p,x)=>{
  const u=ease(p,.025,1)
  wheel.forEach((v,i)=>put(v,'rotate('+((i%2?1:-1)*(i*49+u*(74+14*i)+(x-.5)*(24+i*8)))+'deg)'))
  put(stamp,'rotate(-13deg) scale('+(1+.16*u)+')')
 }
 printWheel(0,.5)
 add(stamp,printWheel)
 acts.at(-1).cover=true
 const voices=all('.voices span')
 add($('.chorus'),p=>voices.forEach((v,i)=>{
   let a=ease(p,.15,.85),odd=i%2
   put(v,'translateX('+((odd?1:-1)*(a-.5)*(22+i*2))+'%) rotate('+mix((odd?1:-1)*(i*1.5+4),0,a)+'deg)')
 }))
 const scene=(id,fn,measure)=>{const node=$('#m'+id),el=node.querySelector('.type'),bs=all('b',el)
  add(node,(p,x,hot)=>fn(bs,p,x,hot,el),measure)}
 // The falling words occupy distinct lanes. Only the last misses the baseline.
 scene(6,(b,p)=>b.forEach((v,i)=>{
  const u=ease(p,.09+i*.038,.45+i*.038),d=1-u
  const dx=[23,-14,18,-23][i],dy=[-115,88,-85,125][i]
  const land=u*u*(3-2*u)
  put(v,at(dx*d,dy*d+(i===3?13*land:0),[15,-11,21,-8][i]*d-(i===3?5*land:0),.74+.26*u))
 }))
 scene(3,(b,p,x,h,el)=>{
  const f=ease(p,.105,.64)-.17*ease(p,.64,.93)
  const rail=1-.39*f
  put(el.querySelector('.unit'),'scaleX('+rail+')')
  b.forEach((v,i)=>{
   const j=(i===0||i===3)?1:0
   put(v,'scale('+((1-f*(.21+j*.055))/rail)+','+(1+f*(.24+j*.105))+') skewX('+(i%2?1:-1)*f*3.7+'deg)')
  })
 })
 // Keep the original two clauses in the reading layer above the mechanical drum.
 // Allocate the full aperture between the two faces, including letter clearance.
 const faces=all('.reel i'),prefixes=all('.reel small')
 scene(9,(_,p)=>{
  const u=(1-Math.cos(Math.PI*ease(p,.285,.715)))/2
  faces.forEach((face,i)=>{
   const d=i?1-u:u
   put(face,'translateY('+((i?1:-1)*d*50)+'%) scaleY('+(1-d)+')')
   fade(face,ease(1-d,.18,.38))
   put(prefixes[i],at(0,(i-u)*84))
   fade(prefixes[i],ease(1-d,.51,.76))
  })
 })
 scene(12,(b,p)=>b.forEach((v,i)=>{
  const u=ease(p,.055+i*.009,.26+i*.009),z=ease(p,.38+i*.006,.62+i*.006)
  const a=i%7-3,c=Math.floor(i/7)-2
  put(v,at(z*z*a*6,z*z*c*6,0,.32+u*.39+z*.32))
  fade(v,i===23?1:.36+.64*u)
  if(i!==23)v.style.setProperty('--fill',z)
 }))
 all('.echo b').forEach((v,i,rows)=>{
  v.style.height=(1.36*(.27+.73*(i/(rows.length-1))**2))+'em'
 })
 scene(10,(b,p)=>b.forEach((v,i)=>{
  const z=i/(b.length-1),u=ease(p,.035+.035*i,.43+.035*i)
  const size=.27+.73*z*z
  put(v,at((i%2?1:-1)*(1-u)*5,-8*(1-u),0,size*(.72+.28*u)))
  fade(v,(.12+.88*u)*(.23+.77*z))
 }))
 scene(4,(b,p,x,hot)=>b.forEach((v,i)=>{
  let q=mix(ease(p),x,hot),y=i/31,f=Math.exp(-((y-q)**2)*25)
  put(v,'translateX('+((q-.5)*f*57)+'%) skewX('+((q-.5)*f*25)+'deg)')

 }))
 const dust=all('.dust i'),dustWord=$('.dust b')
 let base=0
 scene(8,(b,p,x,hot)=>dust.forEach((v,i)=>{
  const a=(i*17%53)/53,landing=(i%10+(i>=10?.5:0))/9.5
  const u=ease(p+hot*.16*(1-Math.abs(a-x)*2),.055+a*.35+.095*Math.sin(i*7),.36+a*.41+.07*Math.cos(i*93))
  const spin=(i%2?1:-1)*(40+i*7)
  put(v,'translate('+((landing-.5)*base*.94+hot*(x-.5)*80*(1-u))+'px,'+(-base*(i>=10?.31:.223)-(1-u)*height*.31-(i%3)*1.5)+'px) rotate('+((1-u)*spin+i%9-4)+'deg)')
  fade(v,ease(u,0,.19))
 }),()=>{base=dustWord.offsetWidth})
 // Tangential release. The printed sheets move and turn about a corner as one.
 add($('#m7'),(p,x,h,now,a)=>{
  const dt=a.time?(now-a.time)/1000:0
  a.time=now
  a.notes.forEach((v,i)=>{
   const target=ease(p,.31+i*.065,.605+i*.065),k='paper'+i
   if(!a.active||lastJump>height*.5||dt>.24){a[k]=target;a[k+'V']=0}
   else follow(a,k,target,dt,27)
   const f=a[k],side=i%2?1:-1
   put(v,'translate('+(side*f*113)+'vw,'+((i-1)*111-22*f-12*Math.sin(Math.PI*f))+'%) rotate('+([-7,4,-3][i]+f*26)+'deg) scale('+(1+.45*f)+')')
  })
 })
 acts.at(-1).notes=all('#m7 b')
 scene(1,(b,p)=>{
  const f=ease(p,.16,.65)
  put(b[0],at(0,0,0,.58+.42*f))
  b.slice(1).forEach((v,i)=>{
   const t=i*Math.PI/4+.16,reach=.22+.78*f
   put(v,'translate('+Math.cos(t)*reach*39+'vw,'+Math.sin(t)*reach*24+'svh) rotate('+Math.sin(i*57)*23+'deg)')
   fade(v,ease(f,.035,.39))
  })
 })
 scene(14,(b,p,x,h,el)=>{
  const f=ease(p,.09,.61)
  el.style.clipPath='inset('+(49.8*(1-f))+'% 0)'
  put(el.lastChild,'translateX('+((1-ease(p,.36,.655))*94)+'vw) rotate(-4deg)')
 })
 scene(15,(b,p)=>b.slice(1).forEach((v,i)=>{
  const z=clamp((p-.079*i-.025)*2.16),k=ease(z)
  put(v,'translate('+(i%2?1:-1)*(8+52*k)+'vw,'+([-1,1,1,-1,1,-1][i])*(4+54*k)+'svh) scale('+(.09+3.43*k)+') rotate('+(i%2?7:-9)+'deg)')
  fade(v,ease(z,.02,.29)*(1-ease(z,.85,1)))
 }))
 // Ten pixels share the same horizontal distance from the moving cut.
 const grid=$('.erode .type>.unit')
 grid.innerHTML=seq(24,col=>'<span class="pixels">'+seq(10,row=>
  '<i style="opacity:'+(.5+.5*Math.sin((row*24+col)*281)).toFixed(4)+'"></i>')+'</span>')
 const columns=all('.pixels',grid)
 scene(13,(b,p,x,h)=>{
  const u=mix(ease(p,.13/1.5,1.13/1.5),x,h)
  b[0].style.maskPosition=(100-100*u)+'% 0'
  columns.forEach((v,i)=>{
   const f=clamp(1-Math.abs((i+.5)/24-u)*6)
   if(v.strength===f&&v.style.opacity)return
   v.strength=f
   fade(v,f);put(v,'scaleX('+(f*1.25)+')')
  })
 })
 const refuse=all('.prohibit b')
 add($('.prohibit'),p=>refuse.forEach((b,i)=>{
   const d=1-ease(p,.036+i*.023,.55+i*.015)
   put(b,at(0,Math.sin(i*87)*d*75,Math.cos(i*79)*d*25,1-.1*d))
 }))
 const pend=$('.pend'),bob=$('.pend b'),rod=$('.rod')
 let length
 function positionBob(theta){
   put(bob,'translate('+length*Math.sin(theta)+'px,'+length*(Math.cos(theta)-1)+'px)')
   put(rod,'rotate('+(-theta)+'rad)')
 }
 add(pend,(_,x,h,now,a)=>{
   // Single clock. Do not arm a new release on reversals or after visibility changes.
   if(!a.state)a.state='waiting'
   if(a.state==='waiting'&&a.p>=.28){
    a.state=a.p>.59||lastJump>.72*height?'rest':'swing'
    a.start=now
   }
   const t=a.clock=a.state==='swing'?Math.min(3.2,(now-a.start)/1000):a.state==='rest'?3.2:0
   if(t>=3.2)a.state='rest'
   const envelope=(1-t/3.2)**3*(1+3*t/3.2)
   const theta=a.theta=a.state==='rest'?0:-.62*envelope*Math.cos(t*Math.PI*2/1.46)
   positionBob(theta)
   if(a.state==='swing')queue()
 },()=>{
   length=pend.clientWidth*.345
   // The first compositor frame of a jump can precede the scroll callback.
   // Park the rod and bob together, even while this chapter is offscreen.
   if(!quiet)positionBob(swing.state==='rest'?0:(swing.theta??-.62))
 })
 const swing=acts.at(-1)
 // The two original masks still share one cut. Each inscription contracts
 // into its own half before the cut reaches it. The transcript is never masked.
 const plates=all('.projection>span'),inscriptions=all('.projection i')
 scene(16,(_,p,x,h)=>{
  const u=mix(ease(p,.294,.713),1-x,h)
  plates.forEach((panel,i)=>{
    const width=i?u:1-u
    panel.style.clipPath=i?'inset(0 0 0 '+(100-100*u)+'%)':'inset(0 '+(100*u)+'% 0 0)'
    const shift=(i?1:-1)*(1-width)*50
    put(inscriptions[i],at(shift,0,0,Math.sin(width*1.52)*.45+width*.55))
    fade(inscriptions[i],ease(width,.19,.42))
  })
 })
 const receipt=$('.receipt'),ins=receipt.querySelector('ins')
 add(receipt,p=>{
   receipt.style.setProperty('--strike',ease(p,.16,.48))
   const f=ease(p,.36,.65)
   put(ins,at(-20*(1-f),-46*(1-f),-8*(1-f)));fade(ins,.7+.3*f)
 })
 const quietLine=$('.silence')
 add(quietLine,p=>{
  const u=ease(p,.18,.63)
  put(quietLine.children[0],at(0,-38*u));fade(quietLine.children[0],1-.19*u)
  put(quietLine.children[1],at(0,-55*u));fade(quietLine.children[1],1-.19*u)
  put(quietLine.lastChild,at(0,-43*u,0,.88+.12*u))
 })
 const lovers=all('.couple>span'),pairs=lovers.map(row=>all('b',row)),limits=[0,0]
 add($('.couple'),p=>lovers.forEach((row,i)=>{
  const u=ease(p,.052+.115*i,.533+.115*i),d=1-u
  put(row,'translate('+((i?1:-1)*limits[i]*d)+'px,'+((i?1:-1)*20*d)+'%)')
  pairs[i].forEach((word,j)=>put(word,at(0,(i===j?1:-1)*d*32,0,.8+.2*u)))
 }),()=>lovers.forEach((row,i)=>limits[i]=Math.max(0,Math.min(row.offsetWidth*.27,(row.parentElement.clientWidth-row.offsetWidth)*.5-6))))
 const shutter=$('.shutter')
 add(shutter,p=>{
   const u=ease(p,.29,.702)
   shutter.style.setProperty('--shut',u)
   for(let i=0;i<3;i++)fade(shutter.children[i],1-.20*ease(p,.30+i*.045,.52+i*.045))
   put(shutter.lastChild,at(0,-20*u,0,.87+.13*u))
 })
 const ruler=all('.ruler span')
 let narrow
 add($('.ruler'),p=>{
   const u=ease(p,.26,.74)
   const offset=narrow?1-(1-Math.sin(Math.PI*u))**3:Math.sin(Math.PI*u)
   ruler.forEach((row,i)=>{
    const side=i?1:-1
    const scale=1-(narrow?.08:.52)*offset
    put(row,at(side*(narrow?25:27)*offset,-side*100*u,0,scale))
   })
   ruler[0].parentNode.style.setProperty('--ticks',1-offset)
 },()=>{narrow=innerWidth<=600})
 for(const sel of ['.relabel','.faith']){
  const group=$(sel),words=all('b',group)
  for(const word of words){
   const letters=document.createElement('em')
   letters.append(...word.childNodes)
   word.append(letters)
  }
  add(group,p=>words.forEach((el,i)=>{
   const u=ease(p,.105+.077*i,.385+.077*i)
   el.style.setProperty('--censor',1-u)
   put(el,at(0,21*(1-u)))
  }))
 }
 const votes=all('.votes i')
 add($('.majority'),p=>votes.forEach((el,i)=>{
   const u=ease(p,.12+i*.008,.32+i*.008)
   put(el,at(0,58*(1-u),0,.35+.65*u));fade(el,.55+.45*u)
   if(i<40)el.style.setProperty('--fill',u)
 }))
 const free=all('.unbound b')
 add($('.unbound'),p=>free.forEach((el,i)=>{
   const u=ease(p,.23+i*.036,.625+i*.036)
   put(el,at((i-1.5)*14*u,Math.sin(i*87)*19*u,Math.cos(i*79)*16*u))
 }))
 const love=all('.love b')
 add($('.love'),p=>love.forEach((v,i)=>{
   const u=ease(p,.08+i*.046,.392+i*.046)
   put(v,at(0,(i%2?-1:1)*54*(1-u),0,.82+.18*u))
 }))
 for(const line of all('.answer')){
  const reply=line.querySelector('b')
  add(line,p=>{
   const u=ease(p,.11,.46)
   reply.style.setProperty('--extent',u)
   put(reply,at(0,14*(1-u)));fade(reply,.81+.19*u)
  })
 }
 sizes()
 return sizes
}

let resize,prev=0,lastSheet,height,range,lastY=NaN,measureFrame=0
function queue(){if(!document.hidden&&!ticker)ticker=requestAnimationFrame(paint)}
// Exact solution of a critically damped spring. Retarget without resetting velocity.
function follow(a,key,target,dt,omega,wake=queue){
 const velocity=key+'V',d=a[key]-target,v=a[velocity]||0
 if(!d&&!v)return
 const k=v+omega*d,decay=Math.exp(-omega*dt)
 const next=target+(d+k*dt)*decay,speed=(v-k*omega*dt)*decay
 if(Math.abs(next-target)<.00012&&Math.abs(speed)<.003){
  a[key]=target;a[velocity]=0
 }else{
  a[key]=clamp(next);a[velocity]=speed;wake()
 }
}
function resetAct(a){
 a.time=0;a.active=a.hot=false;a.aim=a.x=.5
 a.blend=a.blendV=a.xV=a.pV=0
}
const bar=$('header')
let head=59
let lastJump=0
function paint(now){
 ticker=0
 const dt=prev?Math.min(.05,(now-prev)/1000):1/60
 const y=scrollY,h=height
 lastJump=Number.isFinite(lastY)?Math.abs(y-lastY):0
 if(y!==lastY){
  lastY=y
  let cur=sheets[0]
  for(const sheet of sheets){if(sheet.y>y+head+1)break;cur=sheet}
  put(track,'scaleX('+clamp(y/range)+')')
  if(cur!==lastSheet){
   lastSheet=cur
   const title=cur.querySelector('h2')
   $('.sub').textContent=title?title.textContent.replace(/[A-Z ]+/g,''):cur.id==='end'?'讀者回執':'THE ARCHITECTURE OF REALITY'
   $('#toc span').textContent=title?cur.id.slice(2)+' 目錄':'目錄'
   bar.style.setProperty('--bg',cur.classList.contains('ink')?'var(--ink)':cur.classList.contains('rust')?'#b82419':'var(--paper)')
   bar.style.setProperty('--fg',cur.matches('.ink,.rust')?'var(--paper)':'var(--ink)')
  }
 }
 if(!quiet)for(const a of acts){
  if(y+h<a.top-24||y>a.top+a.height+24){
   if(a.active){if(a.state==='swing'){a.state='rest';a.draw(a.p,a.x,a.blend,now,a)}resetAct(a)}
   continue
  }
  const raw=clamp(a.cover?(y-a.top)/Math.max(1,a.height):(y+h-a.top)/Math.max(1,h+a.height))
  const p=a.p,x=a.x,blend=a.blend
  a.p=raw
  a.raw=raw
  follow(a,'x',a.aim,dt,24)
  follow(a,'blend',a.hot?1:0,dt,19)
  if(a.state==="swing"||!a.active||a.dirty||a.notes||p!==a.p||x!==a.x||blend!==a.blend)a.draw(a.p,a.x,a.blend,now,a)
  a.dirty=false
  a.active=true
 }
 prev=ticker?now:0
 const cur=lastSheet
 if(cur.id==='end'&&Math.sign(distance)!==direction){
  direction=Math.sign(distance)
  $('#trace').textContent='本頁記下的，是你最近一次移動頁面的方向。 '+(direction===0?'尚無紀錄':direction>0?'向下。':'向上。')+' 至於你贊不贊成，紀錄裡沒有這一欄。'
 }
}
let sy=scrollY,direction=null,automatic=null,bookmark=null
const dialog=$('#catalog'),track=$('.track'),interactive='.smear,.dust,.erode,.xray'
const controls=all(interactive).map(el=>el.closest('p'))
const markers=all('#cover,h2,.prose,footer')
function mark(){
 if(scrollY<1)return null
 const axis=innerHeight*.4
 let l=0,r=markers.length
 while(l+1<r){
  const i=(l+r)>>1
  if(markers[i].getBoundingClientRect().top<=axis)l=i
  else r=i
 }
 const node=markers[l],box=node.getBoundingClientRect()
 const group=node.querySelector('.semantic')
 if(group){
  const rect=group.getBoundingClientRect()
  if(rect.top<axis+innerHeight*.12&&rect.bottom>axis-innerHeight*.12)
   return {node,group,dy:rect.top+rect.height*.5,axis}
 }
 const range=caret(node,axis)
 return {node,range,dy:range?range.getBoundingClientRect().top:box.top,frac:clamp((axis-box.top)/Math.max(1,box.height)),inBox:box.bottom>axis,axis}
}
function caret(node,y){
 if(dialog.open)return
 const x=innerWidth*.43
 const cp=document.caretPositionFromPoint?.(x,y)
 const hit=cp?.offsetNode?cp.offsetNode:document.caretRangeFromPoint?.(x,y)?.startContainer
 if(!hit||hit.nodeType!==3||!node.contains(hit)||hit.parentElement.closest('[aria-hidden=true]'))return
 const offset=cp?.offset??document.caretRangeFromPoint(x,y).startOffset
 const r=document.createRange()
 r.setStart(hit,Math.min(offset,hit.length-1));r.setEnd(hit,r.startOffset+1)
 return r
}
function restore(m){
 if(!m||!m.node.isConnected)return
 const box=m.node.getBoundingClientRect(),rc=m.range?.getBoundingClientRect()
 const center=m.group?.getBoundingClientRect()
 let adjust=center?center.top+center.height*.5-Math.min(m.dy,innerHeight*.62):rc?.height?rc.top-Math.max(head+5,m.axis>innerHeight*.4+1?Math.min(m.dy,innerHeight*.4):m.dy):
   box.top+(m.inBox?box.height*m.frac-Math.min(m.axis,innerHeight*.4):-m.dy)
 if(Math.abs(adjust)>.75){scrollBy(0,adjust);automatic=sy=scrollY}
}
let idle
function remember(){
 clearTimeout(idle)
 idle=setTimeout(()=>{if(!dialog.open&&!document.hidden){bookmark=mark();savePosition(bookmark)}},110)
}
addEventListener('scroll',()=>{
 if(sy!==scrollY&&automatic!==scrollY&&width===innerWidth&&height===innerHeight)distance=scrollY-sy
 sy=scrollY;automatic=null;queue();remember()
},{passive:true})
let width=innerWidth,documentSize=0,measureInput=false
for(const event of ['touchmove','wheel','pointerdown','keydown'])addEventListener(event,()=>{
 if(measureFrame)measureInput=true
},{passive:true})
function measureSoon(){
 if(!measureFrame)measureFrame=requestAnimationFrame(()=>{
  measureFrame=0
  const reflow=width!==innerWidth||documentSize!==document.documentElement.scrollHeight&&height===innerHeight
  width=innerWidth;documentSize=document.documentElement.scrollHeight;resize()
  if(reflow&&bookmark&&!dialog.open&&!measureInput)restore(bookmark)
  measureInput=false;remember()
 })
}
// Reusing a physical text anchor avoids selecting the preceding paragraph
// when the condensed layout places a gap under the sampling line.
let lastMode
function mode(value,keep=true){
 const same=lastMode&&lastMode.w===innerWidth&&lastMode.h===innerHeight&&Math.abs(lastMode.y-scrollY)<1
 const m=keep?(same?lastMode.m:mark()):null
 quiet=value
 document.body.classList.toggle('quiet',quiet)
 $('#read').textContent=quiet?'動態':'靜讀'
 $('#read').setAttribute('aria-pressed',String(quiet))
 for(const el of controls){
  if(quiet){el.removeAttribute('tabindex');el.removeAttribute('aria-keyshortcuts')}
  else{el.tabIndex=0;el.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight')}
 }
 if(keep){
  finishCurtain()
  for(const a of acts){
   resetAct(a)
   if(a.state==='swing')a.state='rest'
   if(quiet)for(const n of [a.node,...all('[style]',a.node)]){
    for(const key of ['transform','opacity','--extent','--strike','--fill','--ticks','--shut','--weight','--censor','--proof'])n.style.removeProperty(key)
   }
  }
  if(quiet)all('#m2 svg:not(:last-child)').forEach((el,i)=>put(el,'rotate('+((i%2?1:-1)*i*49)+'deg)'))
  resize();documentSize=document.documentElement.scrollHeight;restore(m)
  lastMode={m,y:scrollY,w:innerWidth,h:innerHeight}
  bookmark=mark();remember()
 }
}
$('#read').onclick=()=>mode(!quiet)
reduce.addEventListener('change',e=>mode(e.matches))
const toc=$('#toc'),links=all('#links a')
toc.setAttribute('aria-controls','catalog')
toc.setAttribute('aria-expanded','false')
// Keep the clipping geometry independent of native dialog animation state.
// Keep a single modal during reversal. Release native focus and lock on rest.
const curtain={goal:0,open:0,openV:0,frame:0,time:0}
function finishCurtain(){
 cancelAnimationFrame(curtain.frame)
 curtain.frame=curtain.time=curtain.openV=0
 curtain.open=curtain.goal
 if(!curtain.goal&&dialog.open)dialog.close()
 dialog.style.removeProperty('clip-path')
}
function scheduleCurtain(){
 if(!curtain.frame)curtain.frame=requestAnimationFrame(drawCurtain)
}
function drawCurtain(now){
 curtain.frame=0
 const dt=Math.max(0,(now-curtain.time)/1000)
 curtain.time=now
 if(dt>.24){finishCurtain();return}
 follow(curtain,'open',curtain.goal,dt,32,scheduleCurtain)
 if(!curtain.frame){finishCurtain();return}
 dialog.style.clipPath='inset(0 0 '+(100-100*curtain.open)+'%)'
}
function moveCurtain(goal){
 curtain.goal=goal
 toc.setAttribute('aria-expanded',String(!!goal))
 if(quiet||reduce.matches){finishCurtain();return}
 if(!curtain.frame)curtain.time=performance.now()
 dialog.style.clipPath='inset(0 0 '+(100-100*curtain.open)+'%)'
 scheduleCurtain()
}
toc.onclick=()=>{
 const current=sheets.filter(a=>a.y<=scrollY+head+1).pop()||sheets[0]
 links.forEach(link=>link.removeAttribute('aria-current'))
 const link=links.find(l=>l.hash==='#'+current.id)||links.at(current.id==='end'?-1:0)
 link.setAttribute('aria-current','location')
 if(!dialog.open)dialog.showModal()
 if(!curtain.frame)link.scrollIntoView({block:'nearest'})
 moveCurtain(1)
}
function closeMenu(jump=false){
 if(!dialog.open)return
 moveCurtain(0)
 if(jump||!curtain.open)finishCurtain()
}
dialog.oncancel=e=>{e.preventDefault();closeMenu()}
$('#shut').onclick=()=>curtain.goal?closeMenu():moveCurtain(1)
$('#links').onclick=e=>{
 const a=e.target.closest('a');if(!a)return
 e.preventDefault();closeMenu(true)
 const target=document.getElementById(a.hash.slice(1))
 if(location.hash!==a.hash)history.pushState(null,'',a.hash)
 target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView()
}
const line=$('#line'),original=line.textContent,lead=$('#firstline'),signature=lead.textContent
let signed=original
function accept(value,message){
 signed=value
 const changed=signed!==original
 lead.textContent=changed?'更正　／　本人'+(signed.trim()||'＿＿'):signature
 lead.classList.toggle('new',changed)
 $('h1').classList.toggle('errata',changed)
 $('#status').textContent=message
 measureSoon()
}
line.oninput=()=>{$('#status').textContent='';measureSoon()}
line.onkeydown=e=>{
 if(e.isComposing)return
 if(e.key==='Enter'){e.preventDefault();accept(line.innerText,'已更正');line.blur()}
 if(e.key==='Escape'){e.preventDefault();line.textContent=signed;$('#status').textContent='已取消';line.blur()}
}
$('#actions').hidden=false
$('#commit').onclick=()=>accept(line.innerText,'已更正')
$('#undo').onclick=()=>{line.textContent=signed;$('#status').textContent='已取消'}
$('#reset').onclick=()=>{line.textContent=original;accept(original,'已還原')}
$('.colophon a').onclick=()=>{if(line.innerText!==signed)accept(line.innerText,'已更正')}
for(const btn of all('button,a')){
 let origin,dragged=false
 btn.addEventListener('click',e=>{if(dragged&&e.detail){e.preventDefault();e.stopImmediatePropagation()}dragged=false},true)
 const clear=()=>{btn.classList.remove('down');origin=null}
 btn.addEventListener('pointerdown',e=>{if(e.isPrimary){dragged=false;origin=[e.clientX,e.clientY];btn.classList.add('down')}})
 btn.addEventListener('pointermove',e=>{if(origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>8){dragged=true;clear()}})
 for(const name of ['pointerup','pointerleave','pointercancel','blur'])btn.addEventListener(name,clear)
}
mode(quiet,false)
resize=install()
addEventListener('resize',measureSoon)
if('ResizeObserver' in window)new ResizeObserver(measureSoon).observe($('#start'))
document.fonts.ready.then(measureSoon)
addEventListener('pageshow',measureSoon)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  finishCurtain()
  cancelAnimationFrame(ticker);ticker=prev=0
  for(const a of acts){resetAct(a);if(a.state==='swing')a.state='rest'}
 }else measureSoon()
})
// Record the reading anchor only in this history entry, never the reply.
function savePosition(m=mark()){
 if(dialog.open)return
 if(!m){if(history.state?.folio)history.replaceState({...history.state,folio:null},"");return}
 const ref=m.node.id?m.node:m.node.closest('section')
 if(!ref?.id)return
 try{
  history.replaceState({...history.state,folio:{id:ref.id,top:ref.getBoundingClientRect().top,quiet}},'')
 }catch{}
}
addEventListener('pagehide',()=>savePosition())
if(performance.getEntriesByType('navigation')[0]?.type==='reload'&&history.state?.folio){
 const saved=history.state.folio
 let ok=true
 const stop=()=>{ok=false}
 for(const event of ['touchstart','keydown','wheel','pointerdown'])addEventListener(event,stop,{once:true,passive:true})
 addEventListener('pageshow',()=>requestAnimationFrame(()=>{
  if(!ok)return
  const node=document.getElementById(saved.id)
  if(!node)return
  if(saved.quiet&&!quiet)mode(true)
  scrollBy(0,node.getBoundingClientRect().top-saved.top)
  sy=automatic=scrollY;remember()
 }),{once:true})
}
