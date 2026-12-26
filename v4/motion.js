const $=q=>document.querySelector(q), main=$('main'),menu=$('#menu'),box=$('dialog'),lang=$('#lang')
let held=null,pending=0
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let en=new URLSearchParams(location.search).get('lang')==='en',still=reduce.matches,frames=[],raf=0
const tr=s=>s.split('|')[+en]||s.split('|')[0], pad=i=>String(i).padStart(2,'0')
const cap=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x),step=(p,a,b)=>ease(cap((p-a)/(b-a)))
const image=(s,i)=>'<img alt="'+tr(s[4])+'" '+(i>1?'loading="lazy"':'fetchpriority="high"')+' src="../v2/plates/'+s[3]+'.webp">'
const seats=Array.from({length:40},(_,j)=>({id:j+1,choice:[2,5,10,15,20,24,26,31,34,39].includes(j+1)?2:[1,4,9,12,14,17,23,25,32,36].includes(j+1)?1:0})).sort((a,b)=>a.choice-b.choice)
function extra(i){
 if(i===2)return '<div class="roster"><div class="fraction"></div>'+seats.map(({id,choice:c})=>'<span class="'+['yes','no','blank'][c]+'"><small>'+pad(id)+'</small><strong>'+['+','−','?'][c]+'</strong></span>').join('')+'<output>'+tr('＋ 願意　 − 不願意　 ? 空白|+ Yes　 − No　 ? Blank')+'</output></div>'
 if(i===3)return '<div class="echo">'+Array.from({length:12},(_,j)=>'<i style="left:'+((j*29)%85-5)+'%;top:'+((j%2===0?6:46)+(j%6)*1.7)+'%">'+tr('大家都會來。|Everyone’s going.')+'</i>').join('')+'</div>'
 if(i===6)return '<div class="rank">'+[['11','07:50',1],['23','07:58',2],['07','08:15',4]].map(([n,t,k])=>'<div><span>№ '+n+'</span><small>'+t+'</small><small>'+k+tr(' 箱／趟| per trip')+'</small></div>').join('')+'</div>'
 return ''
}
function headline(s){
 return '<div>'+tr(s).split(/[/](?! )/).map((x,i)=>'<b>'+Array.from(x).map(c=>c==='。'?'<i><em>。</em></i>':'<i>'+c+'</i>').join('')+'</b>').join('')+'</div>'
}
function back(i){
 const [n,by,text]=versos[i]
 return '<div class="verso"><img loading="lazy" alt="" src="../v2/plates/'+n+'.webp"><div><small>'+tr(by)+'</small>'+tr(text)+'</div></div>'
}
function render(){
 document.documentElement.lang=en?'en':'zh-Hant-TW'
 document.documentElement.classList.toggle('still',still)
 lang.textContent=en?'繁中':'EN';menu.textContent=tr('目錄|Index')
 document.title=tr('我很樂意。|Glad to be here.')+' — DISTORTION IV'
 box.innerHTML='<div><span>D / IV　　'+tr('目錄|INDEX')+'</span><button id="close">'+tr('關閉|Close')+' ×</button></div>'+edition.map(([id,n,title],i)=>'<a href="#'+id+'"><span>'+pad(i+1)+'</span>'+tr(n)+'<span>'+title+'</span></a>').join('')+'<div><span>'+tr('按住圖文或 V 鍵看背面|Hold the print or V for the reverse')+'</span></div><div><button id="toggle">'+tr(still?'切換成捲動版|Motion edition':'切換成靜讀版|Text edition')+'</button><a href="#notes">'+tr('資料註記|Sources')+' ↘</a></div>'
 main.innerHTML='<div id="stage" aria-hidden="true">'+edition.map((s,i)=>{
 const shots=s[5]
 return '<div hidden class="scene n'+i+([1,4,6,8].includes(i)?' light':i===7?' wine':'')+'"><figure>'+image(s,i)+'</figure>'+extra(i)+'<div class="copy"><div class="labels">'+shots.map(v=>'<div class="label">'+tr(v[0])+'</div>').join('')+'</div><div class="headlines">'+shots.map(v=>headline(v[1])).join('')+'</div><div class="bodies">'+shots.map(v=>'<p>'+tr(v[2])+'</p>').join('')+'</div></div><figcaption>'+pad(i+1)+'　/　'+s[2]+'</figcaption>'+back(i)+'</div>'
 }).join('')+'</div><aside aria-hidden="true"></aside><div id="track">'+edition.map((s,i)=>'<section class="place" id="'+s[0]+'"><article class="reading"><h2>'+pad(i+1)+'　'+tr(s[1])+'</h2>'+image(s,i)+s[5].map(v=>'<p><small>'+tr(v[0])+'</small><br><strong>'+tr(v[1]).replace(/[/](?! )/,en?' ':'')+'</strong>　'+tr(v[2])+'</p>').join('')+(i===6?'<p>№11　07:50　×1<br>№23　07:58　×2<br>№07　08:15　×4</p>':'')+back(i)+'</article></section>').join('')+'<div class="tail"></div></div><footer id="notes"><small>DISTORTION　／　IV　　　'+tr('虛構紀事　・　資料註記|FICTION   /   NOTES')+'</small><h2>'+tr('哪一行該留在校刊裡？|What should go to print?')+'</h2><p>'+tr('本篇是虛構的校刊改稿。沿用第三版四十人的模擬資料。出席的三十七人中，十八人勾願意，九人勾不願意，十人留白。沒點到的三人中，兩人勾願意，一人勾不願意。意願單只記一次，沒問改變心意的原因。|This fictional school journal reuses the simulated class from Edition III. Of the 37 present, 18 said yes, 9 said no and 10 left blanks. Of the three missing at roll call, two said yes and one said no. Nobody was asked twice or asked why.')+'</p><p>'+tr('推車、家書、轉傳與會議紀錄是本篇新增的情節。開場那張笑臉出自第二版插畫。把她放在這組數字旁邊，是編輯的決定。|The cart, letters, forwards and meeting minutes were written for this story. The smile is an illustration from Edition II. Placing it next to these figures was an editorial choice.')+'</p><div><a href="#smile">'+tr('重看封面|Cover')+' ↑</a><a href="#roll">'+tr('核對點名|Check the roll')+'</a><a href="../v3/">'+tr('第三版實驗|Edition III')+' ↗</a><a href="studies.html">'+tr('動態字研究|Type studies')+' ↗</a></div></footer>'
 frames=Array.from(document.querySelectorAll('.scene'),(el,i)=>({el,i,place:$('#'+edition[i][0]),art:el.querySelector('figure img'),groups:['.labels','.headlines','.bodies'].map(c=>Array.from(el.querySelector(c).children)),parts:el.querySelectorAll('.roster .blank,.echo i,.rank>div')}))
 if(!still)document.querySelectorAll('.reading').forEach(a=>{a.style.cssText='display:block;position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'})
 paint()
}
function show(f,p){
 const {el,i,groups,art,parts}=f, last=groups[0].length-1
 const t=step(p,.18,.82),u=step(p,1.18,1.82)
 // Text stays still at each stop. Every pose is an absolute function of scroll.
 groups.forEach((set,g)=>set.forEach((node,k)=>{
 const between=Math.min(last,Math.max(p,0)),from=Math.min(last-1,Math.floor(between))
 const local=between-from, out=k===from
 const isHeader=g===1, rolling=isHeader&&i===0&&!en
 const heldWord=isHeader&&i===3&&from===0
 // Copy changes at a cut. Keep whole lines legible even when scrolling stops.
 if(!isHeader){
   const cut=g===0?.44:.57
   const shown=k===from+(local>=cut?1:0)
   node.style.opacity=shown?1:0
   node.style.transform='translateY('+(out?-1:1)*12*(1-step(Math.abs(local-cut),0,.19))+'%)'
   return
 }
 if(heldWord){
   node.style.opacity=out?1:0
   node.style.transform='none'
   if(out)node.querySelectorAll('i').forEach(n=>{n.style.transform='none';n.style.opacity=1})
   return
 }
 if(rolling){
   // The speaker stays put while the editor replaces the predicate.
   node.style.opacity=1
   node.querySelectorAll('i').forEach((n,j)=>{
     if(j===0||j===4){n.style.opacity=out?1:0;return}
     const a=step(local,.19+.08*(j-1),.65+.08*(j-1)),z=out?-a:1-a
     n.style.opacity=1-step(Math.abs(z),.68,1)
     n.style.transform='translateY('+(z*110)+'%)'
   })
   return
 }
 if(k!==from&&k!==from+1){node.style.opacity=0;return}
 const phase=step(local,.23,.77),d=out?phase:1-phase
 node.style.opacity=1-step(d,.45,.55)
 node.style.transform='translateY('+(out?-1:1)*d*32+'%)'
 node.querySelectorAll('i').forEach((letter,j,all)=>{
   const z=step(d,0,.64+.34*j/all.length)
   letter.style.transform=i===1||i===2?'perspective(480px) rotateX('+(out?-1:1)*z*86+'deg)':'translateY('+(out?-1:1)*z*33+'%) scaleY('+(1-z*.38)+')'
 })
 }))
 const photo=art.style,mask=art.parentElement.style
 if(i===0||i===9){
 let w=i===0?1-t:u
 photo.transformOrigin='50% 27%';photo.transform='scale('+(1.045+w*.27)+')'
 photo.objectPosition='50% '+(3+88*(1-w))+'%'
 mask.clipPath='inset(0 '+(i===9?12*(1-u):0)+'% 0 '+(i===9?12*(1-u):0)+'%)'
 }else if(i===1){
 photo.transform='scale('+(1.04+u*.7)+') translateX('+u*6+'%)'
 mask.clipPath='inset(0 0 0 '+(1-t)*22+'%)'
 }else if(i===2){
 let count=seats.length
 parts.forEach((n,j)=>{let d=step(p,.13+j*.036,.66+j*.036)-step(p,1.18+(9-j)*.03,1.68+(9-j)*.03)
 d=Math.round(d*10000)/10000
 if(d>=.5)count--
 n.style.transform='translateY('+(d*97)+'%) rotate('+(d*(j%2?28:-24))+'deg)';n.style.opacity=1-d})
 const fraction=el.querySelector('.fraction')
 const ratio=2000/count
 const current=tr('願意|Yes')+' 20  /  '+tr('計入|Counted')+' '+count+'   ·   '+tr('空白|Blank')+' '+(count-30)
 if(fraction.textContent!==current)fraction.textContent=current
 // The intermediate totals reflect only the blank papers still in the frame.
 const moving=count!==40&&count!==30
 if(moving){
   groups[1].forEach((n,k)=>{n.style.opacity=k===0?1:0})
   const n=groups[1][0]
   n.style.transform='none'
   groups[2].forEach(n=>n.style.opacity=0)
   groups[0].forEach(n=>n.style.opacity=0)
 }
 el.classList.toggle('counting',moving)
 groups[1][0].firstChild.style.display=moving?'none':''
 if(moving){
   const value=Number(ratio.toFixed(1))+'%'
   groups[1][0].dataset.now=value
   el.querySelector('.copy').dataset.note=tr('空白票的去留|Which blanks count?')
 }
 }else if(i===3){
 parts.forEach((n,j)=>{let d=step(p,.15+j*.06,.5+j*.06)-step(p,1.14+(11-j)*.04,1.46+(11-j)*.04)
 n.style.transform='translateY('+(1-d)*65+'%) scale('+(1.1-d*.1)+')';n.style.opacity=d})
 photo.transform='translateY('+(-4*u)+'%) scale(1.08)'
 }else if(i===4){
 photo.transform='scale('+(1+.44*t-.44*u)+') translate('+(-8*(t-u))+'%,'+(-11*(t-u))+'%)'
 mask.clipPath='inset(0 0 '+(1-t)*43+'% 0)'
 }else if(i===5){
 photo.transform='scale('+(1+1.02*(t-u))+') translateY('+(-8*(t-u))+'%)'
 mask.clipPath='circle('+(74-42*t+42*u)+'% at 50% 50%)'
 }else if(i===6){
 parts.forEach((n,j)=>{n.style.transform='translate('+((j-1)*14*Math.sin(t*Math.PI))+'%,'+((j*(1-t)+(2-j)*t)*111)+'%)';n.style.zIndex=j===2?2:1
 n.querySelectorAll('small').forEach((a,k)=>a.style.opacity=.45+.55*(u+(1-u)*(k?t:1-t)))})
 }else if(i===7){
 photo.transform='scale('+(1+.35*t)+') translateX('+(15-30*t)+'%)'
 mask.clipPath='inset(0 '+u*46+'% 0 0)'
 }else if(i===8){
 mask.clipPath='inset(0 0 '+(48*(1-t))+'% 0)'
 photo.transform='scale('+(1.13-.13*t+.42*u)+') translateY('+(-14*u)+'%)'
 }
}
function paint(){
 raf=0;if(still)return
 const positions=frames.map(f=>f.place.getBoundingClientRect()),near=positions.findLastIndex(r=>r.top<=.5),idx=Math.max(0,near)
 const r=positions[idx],p=cap(-r.top/r.height)*(idx===0?2.1:3),swap=step(p,idx===0?1.35:2.25,idx===0?2.1:3)
 frames.forEach((f,i)=>{
 const next=i===idx+1&&swap>0,visible=i===idx||next
 if(!visible)f.el.classList.remove('turn');if(f.el.hidden===visible)f.el.hidden=!visible
 if(!visible)return
 for(const m of [f,frames[i+1]]){
  if(!m||m.primed)continue
  m.primed=true
  m.el.querySelectorAll('img').forEach(img=>img.loading='eager')
 }
 const st=f.el.style
 st.clipPath=next?'inset('+(1-swap)*100+'% 0 0)':'none'
 st.transform=next?'translateY('+(1-swap)*6+'%)':'translateY('+(-8*(idx===frames.length-1?0:swap))+'%)'
 show(f,next?0:p)
 })
 $('aside').textContent=idx===0&&p<.36?tr('虛構紀事　↓ 捲動　按住翻面|FICTION  ↓ SCROLL  /  HOLD'):pad(idx+1)+ ' / 10　'+tr('按住翻面|HOLD TO TURN')
 $('aside').hidden=positions.at(-1).bottom<=0
}
function schedule(){if(!raf)raf=requestAnimationFrame(paint)}
function change(fn){
 const old=frames.findLast(f=>f.place.getBoundingClientRect().top<5)||frames[0],r=old.place.getBoundingClientRect(),wasStill=still,atEnd=$('footer').getBoundingClientRect().top<innerHeight*.5
 release();fn();render();const target=frames[old.i].place
 scrollTo(0,atEnd?$('footer').offsetTop:target.offsetTop+(wasStill===still?cap(-r.top/r.height)*target.offsetHeight:0));paint()
}
menu.onclick=e=>{e.preventDefault();box.showModal()}
box.onclick=e=>{
 if(e.target.closest('a,button'))box.close()
 if(e.target.id==='toggle')change(()=>still=!still)
}
lang.onclick=()=>change(()=>en=!en)
reduce.addEventListener('change',()=>change(()=>still=reduce.matches))
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule)
addEventListener('keydown',e=>{
 if(box.open||e.altKey||e.metaKey||e.ctrlKey)return
 const v=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
 if(v){e.preventDefault();let k=frames.findLastIndex(f=>f.place.getBoundingClientRect().top<=1)
 location.hash=edition[Math.max(0,k+v)]?.[0]||'notes'}
})
main.addEventListener('error',e=>{
 if(e.target.tagName==='IMG'){
 e.target.hidden=true
 e.target.style.display='none'
 if(e.target.alt&&e.target.closest('figure')){
 let marker=document.createElement('span')
 marker.textContent=e.target.alt
 marker.style.cssText="display:block;padding:15%;font-size:16px"
 e.target.parentElement.append(marker)
 }
 }
},true)
render()
if(location.hash&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView()


function release(){clearTimeout(pending);held?.classList.remove('turn');held=null}
function turn(el){release();if(el&&!still&&!box.open){held=el;el.classList.add('turn')}}
main.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return
 const sheet=e.target.closest('.scene')
 release()
 if(!sheet)return
 if(e.pointerType==='touch')pending=setTimeout(()=>turn(sheet),185)
 else turn(sheet)})
for(const ev of ['pointerup','pointercancel','blur','scroll','pagehide'])addEventListener(ev,release,{passive:true})
addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='v'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$('aside').hidden)turn($('.scene:not([hidden])'))})
addEventListener('keyup',e=>{if(e.key.toLowerCase()==='v')release()})
