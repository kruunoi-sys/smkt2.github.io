const el=(id)=>document.getElementById(id)
function readEco(key,fallback){try{return JSON.parse(localStorage.getItem('eco.'+key))??fallback}catch{return fallback}}
function storeEco(key,v){try{localStorage.setItem('eco.'+key,JSON.stringify(v));return true}catch{return false}}
let points=readEco('points',0)
const badges=[[5,'🥉','นักคัดแยก'],[15,'🥈','ผู้พิทักษ์ป่า'],[30,'🥇','ฮีโร่รักษ์โลก']]
function reward(n,game){
 points=readEco('points',points)+n
 const saved=storeEco('points',points)
 const toast=document.createElement('div')
 toast.className='ecoToast'
 toast.setAttribute('role','status')
 toast.textContent=game+' +'+n+' ★ รวม '+points+' คะแนน'+(saved?'':' · บันทึกไม่ได้')
 document.body.append(toast)
 setTimeout(()=>toast.remove(),3100)
 if(p===10)showAwards()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const bar=document.createElement('div')
bar.className='plusBar'
bar.innerHTML=`<div class="wrap">${link(10,'🏆 เกมและรางวัล')}${link(11,'📖 ห้องหนังสือ')}<button id="settings">⚙ ค้นหาและปรับการอ่าน</button></div>`
select('.welcome').after(bar)
const facts=['ลอกสติกเกอร์ออกจากเปลือกผลไม้ก่อนนำไปหมัก','กล่องกระดาษควรแห้งและสะอาดก่อนส่งรีไซเคิล','ถ่านไฟฉายใช้แล้วต้องแยกจากขยะทั่วไป','การพกแก้วส่วนตัวช่วยลดแก้วใช้ครั้งเดียว','สัญลักษณ์บนพลาสติกบอกชนิดวัสดุ แต่จุดรับอาจรับเพียงบางชนิด']
const chapters=[
['🌱','ขยะเริ่มที่การเลือกซื้อ','ก่อนออกจากบ้าน ลองเช็กว่ามีขวดน้ำ กล่องข้าว และถุงผ้าในกระเป๋าแล้วหรือยัง การใช้ของที่มีอยู่ช่วยลดบรรจุภัณฑ์ใหม่','วันนี้เราปฏิเสธของใช้ครั้งเดียวอะไรได้บ้าง?'],
['🍉','หลังมื้อกลางวัน','แยกเปลือกผลไม้ออกจากถุงและสติกเกอร์ นำเศษผลไม้ไปยังถังอินทรีย์หรือจุดทำปุ๋ยของโรงเรียน','ทำไมจึงต้องแยกสติกเกอร์ออกก่อน?'],
['📦','ให้กระดาษมีรอบที่สอง','ใช้หน้าว่างของสมุดเก่าจดรายการของที่ต้องซื้อ เมื่อใช้ครบแล้ว คัดกระดาษสะอาดและแห้งส่งจุดรีไซเคิล','ส่วนไหนของกล่องพิซซ่าที่ไม่เปื้อนน้ำมัน?'],
['🔋','ถ่านก้อนเล็กต้องแยก','อย่าแกะหรือทุบถ่านไฟฉายเก่า ให้ผู้ใหญ่ช่วยนำไปยังจุดรับขยะอันตรายของชุมชน','โรงเรียนของเรามีจุดรับถ่านที่ไหน?'],
['🌊','จากโรงเรียนถึงทะเล','ฝนพาพลาสติกจากถนนลงคลองและไหลต่อไปยังทะเลได้ ชิ้นพลาสติกอาจแตกเล็กลงแต่ยังคงอยู่ในสิ่งแวดล้อม','ลองวางแผนลดขยะสักหนึ่งอย่างในสัปดาห์นี้']]
const timeline=[['กระดาษเช็ดมือ','2–4 สัปดาห์'],['หนังสือพิมพ์','6 สัปดาห์'],['แกนแอปเปิลและกล่องกระดาษ','2 เดือน'],['ถุงมือผ้าฝ้าย','1–5 เดือน'],['กระป๋องเหล็กเคลือบดีบุก','50 ปี'],['ขวดพลาสติก','450 ปี']]
if(p===11){
 el('reader').innerHTML=`<section class="volume"><div id="sheet"></div><div class="bookNav"><button id="prev">← ย้อนกลับ</button><b id="pageNo"></b><button id="next">ถัดไป →</button></div></section><section class="lesson"><h2>ขยะในทะเลใช้เวลาย่อยสลายนานแค่ไหน?</h2><p>เวลาโดยประมาณขึ้นอยู่กับวัสดุ แสง และสภาพแวดล้อม พลาสติกอาจแตกตัวเป็นไมโครพลาสติกโดยไม่หายไปทั้งหมด</p><table><thead><tr><th>วัสดุ</th><th>เวลาโดยประมาณ</th></tr></thead><tbody>${timeline.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table><a href="https://www.glo.texas.gov/sites/default/files/2025-10/the-texas-general-final-report.pdf#page=11" target="_blank" rel="noopener">Texas General Land Office · Marine Debris Timeline ↗</a></section>`
 let i=0
 function turn(d){
  i=Math.max(0,Math.min(chapters.length-1,i+d))
  const [icon,title,body,q]=chapters[i]
  el('sheet').innerHTML=`<div>${icon}</div><h2>${title}</h2><p>${body}</p><b>${q}</b>`
  if(d&&!reduced)el('sheet').animate([{transform:'rotateY('+(-88*d)+'deg)',opacity:.2},{transform:'rotateY(0)',opacity:1}],{duration:480,easing:'ease-out'})
  el('pageNo').textContent=(i+1)+' / '+chapters.length
  el('prev').disabled=!i
  el('next').disabled=i===chapters.length-1
 }
 el('prev').onclick=()=>turn(-1)
 el('next').onclick=()=>turn(1)
 turn(0)
}
function showAwards(){
 el('awards').innerHTML=`<h2>สะสมแล้ว ${points} ★</h2><div class="medals">${badges.map(([n,icon,name])=>`<div class="${points<n?'locked':''}">${icon} ${name}<br>${points<n?'อีก '+(n-points)+' คะแนน':'ได้รับแล้ว'}</div>`).join('')}</div>ตอบถูกหรือจับคู่สำเร็จได้ 1 คะแนนต่อข้อ ระบบบันทึกเมื่อจบแต่ละเกมในเบราว์เซอร์นี้`
 el('cert').hidden=points<5
 el('unlock').hidden=points>=5
}
function downloadCert(){
 const name=el('student').value.trim()
 if(!name){el('student').focus();return}
 const c=document.createElement('canvas')
 c.width=1800;c.height=1272
 const g=c.getContext('2d')
 g.fillStyle='#fffbee';g.fillRect(0,0,1800,1272)
 for(const [pad,color,w] of [[24,'#074d42',48],[80,'#c09b46',5],[96,'#c09b46',2]]){
  g.strokeStyle=color;g.lineWidth=w;g.strokeRect(pad,pad,1800-pad*2,1272-pad*2)
 }
 g.textAlign='center'
 function line(t,y,size,color='#094c40'){
  g.font='bold '+size+'px Kanit, Tahoma, sans-serif';g.fillStyle=color;g.fillText(t,900,y,1500)
 }
 line('✦   EcoKids   ✦',205,60,'#97732a')
 line('เกียรติบัตรกิจกรรมรักษ์โลก',370,100)
 line('มอบให้แก่',493,48)
 line(name,645,100,'#9c6d15')
 line('ร่วมเรียนรู้เรื่องสิ่งแวดล้อมและการจัดการขยะ',790,57)
 line('สะสมได้ '+points+' คะแนน  •  '+badges.filter(b=>points>=b[0]).at(-1)[2],900,54)
 line('โรงเรียนวัดสามัคคีธรรม',1030,48)
 line(new Date().toLocaleDateString('th-TH',{dateStyle:'long'}),1110,40)
 const a=document.createElement('a');a.download='EcoKids.png';a.href=c.toDataURL();a.click()
}
if(p===10){
 el('clubPanel').innerHTML=`<section class="work"><div id="awards"></div><p id="unlock">สะสม 5 คะแนนเพื่อดาวน์โหลดเกียรติบัตรกิจกรรม</p><div id="cert" hidden><label>ชื่อบนเกียรติบัตร<input id="student" maxlength="70" placeholder="ชื่อและนามสกุล"></label><button class="btn" id="download">ดาวน์โหลดเกียรติบัตร PNG</button></div></section><div class="gameTabs"><button id="memory">จับคู่ขยะ</button><button id="speed">แข่ง 60 วินาที</button>${link(3,'ลากขยะและตอบคำถาม')}</div><section class="work" id="arena"></section>`
 el('download').onclick=downloadCert
 showAwards()
 let busy=false
 const arena=el('arena')
 function lock(v){busy=v;el('memory').disabled=el('speed').disabled=v}
 function end(n,label){
  lock(false);reward(n,label)
  arena.innerHTML=`<h2>${label} · ได้ ${n} คะแนน</h2>เลือกเกมด้านบนเพื่อเล่นอีกครั้ง`
 }
 el('memory').onclick=()=>{
  if(busy)return
  const list=['🍌 เปลือกกล้วย','🥫 กระป๋อง','🔋 ถ่านไฟฉาย','📰 หนังสือพิมพ์','🍂 ใบไม้','💡 หลอดไฟ']
  const deck=list.concat(list)
  for(let i=11;i;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  let first=null,count=0,waiting=false
  arena.innerHTML='<h2>เปิดป้ายหาคู่ที่เหมือนกัน</h2><div id="pairCount">0 / 6 คู่</div><div class="memory">'+deck.map((_,i)=>'<button aria-label="ป้าย '+(i+1)+'">?</button>').join('')+'</div>'
  arena.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
   if(waiting||b.disabled||first===b)return
   b.textContent=deck[i];b.setAttribute('aria-label',deck[i])
   if(!first){first=b;return}
   const a=first;first=null
   if(a.textContent===b.textContent){
    a.disabled=b.disabled=true
    el('pairCount').textContent=++count+' / 6 คู่'
    if(count===6)end(count,'จับคู่ขยะ')
   }else{
    waiting=true
    setTimeout(()=>{for(const x of [a,b]){x.textContent='?';x.setAttribute('aria-label','เปิดป้าย')}waiting=false},850)
   }
  })
 }
 el('speed').onclick=()=>{
  if(busy)return
  arena.innerHTML='<h2>แยกให้ทันใน 60 วินาที</h2><p>เลือกถังให้ตรงกับขยะที่ปรากฏ ตอบถูกได้ 1 คะแนน ตอบผิดดูเฉลยแล้วไปต่อได้เลย</p><button class="btn">เริ่มจับเวลา</button>'
  arena.querySelector('button').onclick=()=>{
   lock(true)
   const pool=waste.flatMap((s,i)=>s.split('|').map(t=>[t,i]))
   let n=0,current,until=Date.now()+60000
   arena.innerHTML='<div id="clock"></div><h2 id="itemName"></h2><div class="race">'+bins.map((b,i)=>`<button class="c${i}">${b} · ${colors[i]}</button>`).join('')+'</div><div id="verdict" role="status"></div>'
   function pick(){const other=pool.filter(x=>x!==current);current=other[Math.floor(Math.random()*other.length)];el('itemName').textContent=current[0]}
   function tick(){
    const left=Math.ceil((until-Date.now())/1000)
    if(left<=0){clearInterval(timer);end(n,'แยกขยะ 60 วินาที');return false}
    el('clock').textContent='⏱ '+left+' วินาที　★ '+n+' คะแนน';return true
   }
   const timer=setInterval(tick,200)
   pick();tick()
   arena.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    if(!tick())return
    const correct=current[1]===i
    if(correct)n++
    el('verdict').textContent=(correct?'ถูกต้อง! ':'เฉลย ')+current[0]+' → '+bins[current[1]]
    pick();tick()
   })
  }
 }
 el('memory').click()
}
const options=document.createElement('dialog')
options.className='options'
options.innerHTML=`<button id="dismiss">ปิด ×</button><h2>เครื่องมืออ่าน</h2><input type="search" id="lookup" placeholder="ค้นหาทั้งเว็บไซต์" aria-label="ค้นหาทั้งเว็บไซต์"><div id="hits"></div><div class="controls"><button id="smaller">ก−</button><output id="scale"></output><button id="larger">ก+</button><button id="speakPage">อ่านหน้านี้</button></div><div id="voiceStatus" role="status"></div><div class="controls">${['เขียวป่า','มหาสมุทร','ลาเวนเดอร์'].map((v,i)=>`<button data-palette="${i}">${v}</button>`).join('')}</div>`
document.body.append(options)
el('settings').onclick=()=>{options.showModal();el('lookup').focus()}
el('dismiss').onclick=()=>options.close()
const indexText=pages.map((_,i)=>{
 const div=document.createElement('div')
 div.innerHTML=content[i]+extra[i]
 return labels[i]+' '+div.textContent+' '+({
  0:'ภารกิจ ต้นไม้ สาระน่ารู้',3:'เกมลากขยะ แบบทดสอบ',6:waste.join(' '),10:'จับคู่ เหรียญ แข่งเวลา 60 วินาที เกียรติบัตร คะแนน',11:'หนังสือ ระยะเวลาย่อยสลาย '+chapters.flat().join(' ')+timeline.flat().join(' ')
 }[i]||'')
})
el('lookup').oninput=()=>{
 const q=el('lookup').value.trim().toLowerCase()
 el('hits').innerHTML=q?indexText.map((v,i)=>v.toLowerCase().includes(q)?link(i):'').join('')||'ไม่พบ ลองใช้คำสั้นลง':''
}
let scale=readEco('scale',100)
function changeScale(d){
 scale=Math.max(90,Math.min(140,scale+d))
 document.body.style.zoom=scale+'%'
 el('scale').textContent=scale+'%'
 storeEco('scale',scale)
}
changeScale(0)
el('smaller').onclick=()=>changeScale(-10)
el('larger').onclick=()=>changeScale(10)
function palette(v){
 document.body.dataset.palette=v
 options.querySelectorAll('[data-palette]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.palette===String(v)))
 storeEco('palette',v)
}
options.querySelectorAll('[data-palette]').forEach(b=>b.onclick=()=>palette(b.dataset.palette))
palette(readEco('palette',0))
let narrating=false,sequence=0
function stopReading(){
 sequence++;narrating=false
 window.speechSynthesis?.cancel()
 el('speakPage').textContent='อ่านหน้านี้'
}
el('speakPage').onclick=()=>{
 if(narrating){stopReading();return}
 if(!window.speechSynthesis){el('voiceStatus').textContent='เบราว์เซอร์นี้ไม่รองรับเสียง';return}
 const queue=select('main').innerText.match(/[^\n]{1,140}/gu)||[]
 speechSynthesis.cancel()
 const id=++sequence
 narrating=true
 el('speakPage').textContent='หยุดอ่าน'
 el('voiceStatus').textContent=''
 function moreSpeech(){
  if(id!==sequence)return
  if(!queue.length){stopReading();return}
  const u=new SpeechSynthesisUtterance(queue.shift())
  u.lang='th-TH';u.onend=moreSpeech
  u.onerror=()=>{if(id===sequence){stopReading();el('voiceStatus').textContent='เสียงไม่พร้อม โปรดตรวจเสียงภาษาไทยในอุปกรณ์'}}
  speechSynthesis.speak(u)
 }
 moreSpeech()
}
window.addEventListener('pagehide',stopReading)
if(p===0){
 const explore=document.createElement('section')
 explore.className='dailyPlus'
 explore.innerHTML=`<div><h2>รู้ไหมเอ่ย?</h2><p id="fact"></p><button class="btn">สุ่มอีกเรื่อง ↻</button></div><div class="numbers">${[[4,'เกม',10],[5,'บทอ่าน',11],[points,'คะแนนสะสม',10]].map(([n,t,i])=>link(i,`<strong data-n="${n}">${n}</strong>${t}`)).join('')}</div>`
 select('.garden').after(explore)
 let f=Math.floor(Date.now()/86400000)%facts.length
 el('fact').textContent=facts[f]
 explore.querySelector('button').onclick=()=>{f=(f+1+Math.floor(Math.random()*(facts.length-1)))%facts.length;el('fact').textContent=facts[f]}
 const globe=select('.split img')
 globe.insertAdjacentHTML('beforebegin','<div class="sky"><div class="cloud">☁</div><div class="fly">🦋</div></div>')
 const sky=select('.sky')
 sky.append(globe)
 if(!reduced){
  sky.onpointermove=e=>{
   const r=sky.getBoundingClientRect()
   globe.style.transform='perspective(850px) rotateY('+((e.clientX-r.left)/r.width-.5)*40+'deg) rotateX('+(0.5-(e.clientY-r.top)/r.height)*26+'deg)'
  }
  sky.onpointerleave=()=>globe.style.transform=''
 }
}
if(!reduced&&'IntersectionObserver'in window){
 const watcher=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  watcher.unobserve(e.target)
  e.target.animate([{opacity:.3,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:490,easing:'ease-out'})
  e.target.querySelectorAll('[data-n]').forEach(node=>{
   const start=performance.now()
   function step(t){node.textContent=Math.round(node.dataset.n*Math.min(1,Math.max(0,(t-start)/850)));if(t-start<850)requestAnimationFrame(step)}
   requestAnimationFrame(step)
  })
 }),{threshold:.04})
 document.querySelectorAll('main>article,main>.lesson,.portals,.dailyPlus,.garden,.shelf a,.hub').forEach(n=>watcher.observe(n))
}


// Orthographic projection of a stylized globe, with latitude and longitude in degrees.
if(p===0){
 const earth=document.createElement('canvas')
 earth.width=earth.height=380
 earth.className='miniPlanet'
 earth.setAttribute('aria-label','ลูกโลกจำลอง ลากหรือใช้ลูกศรเพื่อหมุน')
 earth.tabIndex=0
 select('.dailyPlus').prepend(earth)
 const ctx=earth.getContext('2d')
 const rad=Math.PI/180
 let yaw=100,pitch=12
 const land=[
 [[-168,66],[-118,72],[-60,55],[-82,25],[-79,8],[-105,19],[-130,50]],
 [[-80,11],[-52,7],[-35,-10],[-68,-56],[-78,-14]],
 [[-18,35],[12,37],[35,30],[51,10],[34,-25],[18,-35],[8,-4],[-16,7]],
 [[-10,36],[6,57],[25,70],[94,76],[174,66],[142,46],[115,22],[105,3],[98,18],[79,7],[64,27],[38,13],[26,41]],
 [[112,-22],[133,-12],[143,-16],[154,-29],[141,-39],[130,-31],[115,-35]],
 [[95,4],[117,2],[135,-5],[146,-9],[111,-8]],[[130,31],[145,45],[139,33]],
 [[-50,60],[-72,79],[-24,82],[-19,70]]]
 const dots=[]
 for(let lat=-87;lat<90;lat+=3){
  for(let lon=-180;lon<180;lon+=3/Math.cos(lat*rad)){
   if(lat<-72||land.some(poly=>{
    let inside=false
    poly.forEach(([x,y],i)=>{
     const [u,v]=poly[(i+1)%poly.length]
     if((y>lat)!==(v>lat)&&lon<(u-x)*(lat-y)/(v-y)+x)inside=!inside
    })
    return inside
   }))dots.push([lon,Math.sin(lat*rad),Math.cos(lat*rad)])
  }
 }
 function renderPlanet(){
  ctx.clearRect(0,0,380,380)
  const shade=ctx.createRadialGradient(123,87,4,178,180,195)
  shade.addColorStop(0,'#70f4ff');shade.addColorStop(.64,'#058cb9');shade.addColorStop(1,'#062e65')
  ctx.fillStyle=shade;ctx.beginPath();ctx.arc(190,190,178,0,7);ctx.fill()
  const a=Math.cos(pitch*rad),b=Math.sin(pitch*rad)
  for(const [lon,y,r] of dots){
   const t=(lon-yaw)*rad,z=r*Math.cos(t),depth=z*a+y*b
   if(depth<=0)continue
   ctx.fillStyle=depth>.5?'#c2ff96':'#60edaf'
   ctx.beginPath();ctx.arc(190+177*r*Math.sin(t),190-177*(y*a-z*b),2+depth*2,0,7);ctx.fill()
  }
 }
 function move(e){
  const rect=earth.getBoundingClientRect()
  yaw=100+360*((e.clientX-rect.left)/rect.width-.5)
  pitch=70*(.5-(e.clientY-rect.top)/rect.height)
  renderPlanet()
 }
 earth.onpointermove=e=>{if(!reduced||e.buttons)move(e)}
 earth.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-15:15;renderPlanet()}
 }
 renderPlanet()
}

async function visitPanel(){
 const panel=p===0?document.createElement('section'):null
 if(panel){
  panel.id='visits';if(location.hash==='#visits')requestAnimationFrame(()=>panel.scrollIntoView())
  panel.className='visits'
  select('.portals').after(panel)
 }
 select('.trail').insertAdjacentHTML('beforeend','<a href="index.html#visits">สถิติการเข้าชม</a>')
 const key='views2'
 function dateKey(date){
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')
 }
 const now=new Date()
 const today=dateKey(now)
 const fmt=n=>Number(n).toLocaleString('th-TH')
 let remote=false
 function draw(data,scope){
  if(!panel)return
  const days=Array.from({length:7},(_,j)=>{
   const date=new Date(data.today+'T12:00:00')
   date.setDate(date.getDate()+j-6)
   return [date,data.days[dateKey(date)]||0]
  })
  const peak=Math.max(1,...days.map(d=>d[1]))
  const popular=pages.map((id,i)=>[i,data.views[id]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3)
  const metrics=[['ยอดรวม',data.total],['วันนี้',days[6][1]],['รวม 7 วัน',days.reduce((s,d)=>s+d[1],0)]]
  const expanded=panel.querySelector("details")?.open;panel.innerHTML=`<div class="title"><h2>สถิติการเข้าชม</h2><div class="scope">${scope}</div></div>
  <div class="metrics">${metrics.map(([label,n],j)=>`<div>${label}<strong>${fmt(n)}</strong>ครั้ง</div>`).join('')}</div>
  <details ${expanded?"open":""}><summary>กราฟและอันดับ</summary><div class="insights"><section><h3>ยอดเปิดรายวัน</h3><div class="week">${days.map(([date,n],i)=>`<div title="${date.toLocaleDateString('th-TH')} · ${fmt(n)} ครั้ง"><b>${fmt(n)}</b><div style="height:${n?Math.max(5,55*n/peak):0}px"></div>${i===6?'วันนี้':date.getDate()+'/'+(date.getMonth()+1)}</div>`).join('')}</div></section>
  <section><h3>หน้าที่เปิดบ่อยที่สุด</h3>${popular.map(([i,n],j)=>link(i,`<b>0${j+1}</b> ${labels[i]} <span>${fmt(n)} ครั้ง</span>`,'ranking')).join('')}</section></div>
  <div class="countHint">นับทุกครั้งที่โหลดหน้าหรือรีเฟรช รวมการเปิดซ้ำของคนเดิม · ${remote?'เวลาประเทศไทย':'ข้อมูลเฉพาะเบราว์เซอร์นี้'}</div></details>`
 }
 if(location.protocol.startsWith('http')){
  try{
   const r=await fetch('/eco-views',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:pages[p]}),signal:AbortSignal.timeout(3500)})
   if(!r.ok)throw Error()
   const data=await r.json()
   if(data.version!==1)throw Error()
   remote=true
   draw(data,'ทุกอุปกรณ์บนเซิร์ฟเวอร์นี้')
  }catch{}
 }
 if(remote){
  if(panel)window.addEventListener('pageshow',async e=>{
   if(e.persisted)try{draw(await (await fetch('/eco-views')).json(),'ทุกอุปกรณ์บนเซิร์ฟเวอร์นี้')}catch{}
  })
  return
 }
 function increment(){
  const data=readEco(key,{total:0,days:{},views:{}})
  data.today=today
  data.total++
  data.days[today]=(data.days[today]||0)+1
  data.views[pages[p]]=(data.views[pages[p]]||0)+1
  Object.keys(data.days).sort().slice(0,-7).forEach(d=>delete data.days[d])
  draw(data,storeEco(key,data)?'เบราว์เซอร์นี้':'บันทึกไม่ได้ · เฉพาะครั้งนี้')
 }
 if(navigator.locks)await navigator.locks.request('eco-visits',increment).catch(increment)
 else increment()
 if(panel){
  const refresh=()=>{const data=readEco(key,null);if(data)draw({...data,today:dateKey(new Date())},'เบราว์เซอร์นี้')}
  window.addEventListener('storage',e=>{if(e.key==='eco.'+key)refresh()})
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()})
 }
}
visitPanel()


