const pages=['index','sort','reduce','quiz','about','sources','finder','meter','craft','library','club','book'],labels=['หน้าแรก','แยกขยะ','หลัก 3R','เกมแยกขยะ','ผู้จัดทำ','แหล่งอ้างอิง','ทิ้งถังไหน','เครื่องคำนวณลดขยะ','งานประดิษฐ์รักษ์โลก','แหล่งเรียนรู้ภายนอก','เกมและรางวัล','ห้องหนังสือ'],p=pages.indexOf(document.body.id)
const link=(i,t=labels[i],c='')=>`<a class="${c}" href="${pages[i]}.html">${t}</a>`
const leaf='<svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 28Q10 18 21 12M9 22C1 7 19 9 27 3Q29 28 9 22Z"/></svg>'
const logo=link(0,`<i>${leaf}</i>Eco<span>Kids</span>`,'logo')
const bins=['ขยะอินทรีย์','ขยะรีไซเคิล','ขยะทั่วไป','ขยะอันตราย'],colors=['เขียว','เหลือง','น้ำเงิน','แดง'],examples=['เศษผัก เปลือกผลไม้','ขวดพลาสติก กระป๋อง','ซองขนมเปื้อนอาหาร','ถ่านไฟฉาย หลอดไฟ'],tips=['แยกถุงและช้อนออกก่อน นำเศษผักผลไม้ไปทำปุ๋ยหมักในจุดที่โรงเรียนจัดไว้','เทน้ำออก ล้างคราบและผึ่งให้แห้ง แยกตามวัสดุที่จุดรับรีไซเคิลรับซื้อ','ห่อให้เรียบร้อยก่อนทิ้งลงถังทั่วไป เพื่อไม่ให้คราบอาหารเปื้อนวัสดุที่นำกลับมาใช้ได้','ให้ผู้ใหญ่ช่วยเก็บแยกโดยไม่ทุบหรือแกะ แล้วนำไปส่งจุดรับขยะอันตรายของชุมชน']
const cards=()=>'<div class="grid">'+bins.map((b,i)=>`<a class="bin c${i}" href="sort.html#b${i}"><div class="can">${['☘','♻','▤','!'][i]}</div><strong>${b}</strong>ถังสี${colors[i]} <em>↗</em></a>`).join('')+'</div>'
const row=(icon,title,body,id='')=>`<article id="${id}"><div>${icon}</div><section><h2>${title}</h2>${body}</section></article>`
const game=link(3,'▷　เล่นเกมลากขยะ','btn light')
const content=[
`<div class="hero"><div class="wrap split"><section><small>${leaf} ห้องเรียนรักษ์โลก</small><h1>สิ่งแวดล้อม<br><span>และการจัดการขยะ</span></h1><svg class="stroke" viewBox="0 0 300 16"><path d="M3 12 Q125 -3 296 8" stroke="#ffbe32" fill="none" stroke-width="6" stroke-linecap="round"/></svg><p>เรียนรู้วิธีแยกขยะ ลดการใช้ และนำกลับมาใช้ใหม่<br>เริ่มต้นดูแลโลกของเราจากสิ่งเล็ก ๆ ในทุกวัน</p><div class="actions">${link(1,'เริ่มเรียนรู้　→','btn')}${game}</div></section><img src="earth.png" alt="โลกยิ้มพร้อมต้นไม้และถังขยะสี่สี"></div></div><main class="wrap"><div class="title"><h2>รู้จักถังขยะ <span>4 สี</span></h2>${link(1,'ดูวิธีแยกขยะ →')}</div>${cards()}</main>`,
'อ่านป้ายบนถังก่อนทิ้งเสมอ เพราะแต่ละพื้นที่อาจใช้สีต่างกัน'+bins.map((b,i)=>row(['🍌','🥫','🍬','🔋'][i],b+' · ถังสี'+colors[i],examples[i]+'<br>'+tips[i],'b'+i)).join('')+game,
'ลองทำตามลำดับนี้ตั้งแต่ก่อนซื้อของจนถึงเวลาทิ้ง'+row('🚰','Reduce · ลดการใช้','พกกระบอกน้ำไปโรงเรียนแล้วเติมน้ำที่จุดบริการ ลองนับว่าในหนึ่งสัปดาห์เราลดขวดใช้ครั้งเดียวได้กี่ใบ')+row('🛍️','Reuse · ใช้ซ้ำ','ใช้กระดาษด้านว่างเป็นกระดาษทดเลข ซ่อมกระเป๋าที่สายขาด หรือส่งต่อหนังสือให้รุ่นน้อง')+row('📦','Recycle · แปรรูปใช้ใหม่','แยกกล่องกระดาษที่แห้งและสะอาด พับให้แบนแล้วส่งจุดรับ เพื่อนำเยื่อกระดาษกลับมาผลิตเป็นกล่องใหม่')+link(1,'ฝึกแยกตามประเภท →','btn'),
'<article class="play" aria-live="polite"></article>',
row('🌱','วัตถุประสงค์ในการสร้างเว็บไซต์','เพื่อให้เพื่อน ๆ เข้าใจผลกระทบของขยะต่อสิ่งแวดล้อม ฝึกเลือกถังให้ถูกประเภท และนำหลัก 3R ไปใช้ที่บ้านและโรงเรียน')+row('🎓','ผู้จัดทำ','เด็กชายฐิติโชติ ชาวนา<br>เด็กหญิงขวัญตา ใจหลัก<br>โรงเรียนวัดสามัคคีธรรม')+row('🏫','ครูผู้สอน','ผอ.รัชพล วรกรรณ์')+link(5,'ดูแหล่งอ้างอิง →','btn'),
row('📚','เทศบาลนครแม่สอด','<a href="https://www.nakhonmaesotcity.go.th/th/agencies/3/detail-news/N0004665.html">ถังขยะแต่ละสี ใส่อะไร และวิธีแยกขยะอย่างไรให้ปลอดภัย ↗</a>')+row('📖','สำนักงาน ก.พ.ร.','<a href="https://www.opdc.go.th/wp-content/uploads/2019/01/คู่มือแนวปฏิบัติการลด_และคัดแยกขยะมูลฝอย.pdf#page=16">คู่มือแนวปฏิบัติการลดและคัดแยกขยะมูลฝอยในหน่วยงานภาครัฐ ↗</a>')
]
document.title=labels[p]+' | EcoKids'
const lesson=(title,body)=>`<section class="lesson"><h2>${title}</h2>${body}</section>`
const faq=(q,a)=>`<details><summary>${q}</summary><p>${a}</p></details>`
const impact=lesson('จากสนามโรงเรียนไปถึงทะเล',`<p>ลองนึกถึงถุงขนมที่ปลิวออกจากสนามหลังเลิกเรียน เมื่อฝนตก น้ำอาจพาถุงลงท่อระบายน้ำ ผ่านคลองและแม่น้ำไปถึงทะเล การเก็บถุงตั้งแต่ในสนามจึงช่วยดูแลสัตว์ที่อยู่ไกลจากโรงเรียนได้ด้วย</p>
<div class="steps"><section><h3>01　บนพื้นดิน</h3>ถุงที่ติดอยู่ตามพุ่มไม้ทำให้เก็บยากขึ้น แสงแดดและการเสียดสีอาจทำให้พลาสติกแตกเป็นชิ้นเล็ก ๆ แม้เราจะมองไม่เห็นถุงใบเดิมแล้ว</section><section><h3>02　ในลำคลอง</h3>ขยะที่สะสมตรงตะแกรงกีดขวางทางน้ำ ส่วนชิ้นที่ผ่านไปได้อาจลอยต่อไปตามกระแสน้ำ ลองสังเกตจากที่ปลอดภัยว่าหลังฝนตกมีขยะสะสมตรงไหนบ้าง</section><section><h3>03　ในทะเล</h3>สัตว์ทะเลอาจกินเศษพลาสติกเพราะเข้าใจว่าเป็นอาหาร หรือว่ายไปติดห่วงพลาสติกจนเคลื่อนไหวลำบาก เราช่วยลดความเสี่ยงได้ด้วยการเก็บของให้ครบหลังรับประทานอาหาร</section></div>`)
const extra=[
impact+lesson('อาหารกลางวันหนึ่งมื้อ มีขยะอะไรบ้าง?',`<p>วันนี้มีกล้วยหนึ่งผล น้ำหนึ่งขวด และขนมหนึ่งซอง ลองคิดก่อนเปิดเฉลยว่าแต่ละชิ้นควรไปไหน</p>`+faq('เปลือกกล้วยกับสติกเกอร์บนเปลือก','ลอกสติกเกอร์แยกเป็นขยะทั่วไปก่อน แล้วจึงนำเปลือกใส่ถังอินทรีย์ เพื่อไม่ให้พลาสติกปนเข้าไปในปุ๋ยหมัก')+faq('ขวดน้ำที่ยังมีน้ำเหลือ','ดื่มให้หมดหรือเทน้ำออกก่อน แยกขวดสะอาดไปยังจุดรับรีไซเคิล ตรวจป้ายว่าจุดนั้นให้แยกฝาหรือปิดฝากลับ')+faq('ซองขนมที่มีคราบน้ำมัน','ถ้าไม่มีโครงการรับซองชนิดนี้ ให้ทิ้งเป็นขยะทั่วไป ครั้งหน้าลองแบ่งขนมจากถุงใหญ่ใส่กล่องที่ใช้ซ้ำได้')+link(2,'วางแผนลดขยะมื้อต่อไป →','btn')),
lesson('ของหน้าตาคล้ายกัน ทำไมทิ้งคนละถัง?',faq('กล่องพิซซ่าทั้งใบรีไซเคิลได้ไหม?','ฉีกส่วนที่แห้งและสะอาด เช่น ฝากล่อง ไปจุดรับกระดาษ ส่วนที่ชุ่มน้ำมันให้แยกเป็นขยะทั่วไปถ้าจุดรับไม่รับกระดาษเปื้อน แยกเศษอาหารออกอีกที')+faq('กระดาษทิชชูใช้แล้วใส่รวมกับสมุดได้ไหม?','ทิชชูที่ใช้เช็ดอาหารมีคราบและเส้นใยสั้น ให้ทิ้งเป็นขยะทั่วไป ส่วนสมุดที่ใช้หมดแล้วให้แยกปกพลาสติกออกก่อนส่งหน้ากระดาษสะอาดไปรีไซเคิล')+faq('แก้วพลาสติกมีรูปสามเหลี่ยม แปลว่าจุดรับต้องรับหรือไม่?','ตัวเลขในรูปสามเหลี่ยมบอกชนิดพลาสติก แต่ละจุดรับมีข้อจำกัดต่างกัน อ่านรายการที่รับก่อน หากรับเฉพาะขวดน้ำ อย่าใส่แก้วรวมลงไป')+faq('กล่องนมมีทั้งกระดาษและพลาสติก ทำอย่างไรดี?','มองหาจุดรับกล่องเครื่องดื่มโดยเฉพาะ เพราะกล่องประกอบด้วยวัสดุหลายชั้น ทำตามวิธีล้างและพับของโครงการนั้น แยกจากกองกระดาษธรรมดา')+faq('เจอหลอดไฟแตกข้างถัง ทำอย่างไร?','ถอยออกจากบริเวณนั้น เตือนเพื่อนให้เลี่ยง แล้วแจ้งครูหรือเจ้าหน้าที่ทันที อย่าใช้มือหยิบเศษแก้วหรือเก็บใส่กระเป๋าไปทิ้งเอง')),
lesson('ภารกิจลดขยะ 5 วันในห้องเรียน',`<ol><li><b>จันทร์ · สำรวจ</b> จดจำนวนแก้วใช้ครั้งเดียวที่เพื่อนใช้ช่วงพักเที่ยง โดยนับจากการใช้งาน ไม่ต้องรื้อถังขยะ</li><li><b>อังคาร · หาสาเหตุ</b> ลองถามเพื่อนว่าอะไรทำให้ต้องซื้อแก้วใหม่ เช่น ลืมแก้วหรือหาจุดเติมน้ำไม่เจอ</li><li><b>พุธ · ทดลอง</b> วาดแผนที่จุดเติมน้ำและติดข้อความเตือนให้เตรียมแก้วไว้กับกระเป๋านักเรียนตั้งแต่ตอนเย็น</li><li><b>พฤหัสบดี · ปรับวิธี</b> ถามเพื่อนว่าวิธีไหนช่วยได้จริง แล้วลองเปลี่ยนตำแหน่งป้ายให้มองเห็นก่อนซื้อเครื่องดื่ม</li><li><b>ศุกร์ · วัดผล</b> นับแก้วในเวลาและกลุ่มเดิมอีกครั้ง ถ้าจำนวนคนต่างกัน ให้เทียบจำนวนแก้วต่อคน</li></ol><h3>ลองคำนวณจากข้อมูลตัวอย่าง</h3>ห้องเรียนมีนักเรียนมาเท่ากันทั้งสองวัน วันจันทร์ใช้ 20 ใบ วันศุกร์ใช้ 12 ใบ ลดลงกี่เปอร์เซ็นต์?`+faq('เปิดดูวิธีคิด','ลดลง 20 − 12 = 8 ใบ นำจำนวนที่ลดลงหารด้วยจำนวนเดิมแล้วคูณ 100 จะได้ 8 ÷ 20 × 100 = 40% ลองวัดอีกหนึ่งสัปดาห์เพื่อดูว่าทำได้ต่อเนื่องหรือไม่')),
lesson('ก่อนเลือกถัง ลองถามตัวเอง', 'ของชิ้นนี้มีส่วนที่ต้องให้ผู้ใหญ่ช่วยจัดการไหม? เป็นเศษอาหารหรือเปล่า? ถ้าเป็นบรรจุภัณฑ์ วัสดุสะอาดและจุดรับในพื้นที่รับหรือไม่? เกมนี้ใช้เกณฑ์ถัง 4 สีในบทเรียน มี 12 ข้อ ข้อละ 1 คะแนน'),
lesson('แนวทางใช้เว็บไซต์ในชั้นเรียน','แบ่งกลุ่มละ 3 คน ให้คนแรกยกตัวอย่างของเหลือจากมื้อกลางวัน คนที่สองเลือกถังและอธิบายเหตุผล คนที่สามเสนอวิธีลดขยะชิ้นนั้นในวันถัดไป จากนั้นสลับหน้าที่กันจนครบทุกคน'+faq('หลังจบบทเรียน เราทำอะไรได้บ้าง?','ลองอธิบายเส้นทางขยะจากโรงเรียนสู่แหล่งน้ำ ยกตัวอย่างขยะให้ครบ 4 ประเภท และเลือกวิธีลดขยะหนึ่งอย่างที่วัดผลได้ในสัปดาห์หน้า')),
row('🌊','โครงการสิ่งแวดล้อมแห่งสหประชาชาติ (UNEP)','<a href="https://www.unep.org/en/publications/report/pollution-solution-global-assessment-marine-litter-and-plastic-pollution">From Pollution to Solution (2021) ↗</a><br>รายงานเรื่องขยะทะเลและผลกระทบของพลาสติกต่อระบบนิเวศ ใช้ประกอบบทเรียนจากสนามโรงเรียนไปถึงทะเล')+lesson('ที่มาของกิจกรรม','โจทย์เกมและภารกิจลดขยะเป็นแบบฝึกหัดสำหรับเว็บไซต์นี้ ตัวเลขในกิจกรรมเป็นข้อมูลสมมติสำหรับฝึกคำนวณ โรงเรียนสามารถเก็บข้อมูลจริงมาเปรียบเทียบได้')
]

content[0]=content[0].replace("</main>",extra[0]+"</main>")
const toolsList=[
['M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6','ค้นหาสิ่งของและวิธีทิ้ง'],
['M5 20V11M12 20V4M19 20V8','เปรียบเทียบก่อนและหลัง'],
['M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2M4 3v4M2 5h4','เปลี่ยนของเหลือใช้เป็นของใหม่']]
function tiles(){return toolsList.map(([path,note],j)=>link(j+6,`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg><div><strong>${labels[j+6]}</strong>${note}</div>`,'tile')).join('')}
const more=`<div class="more"><button class="trigger ${[5,6,7,8].includes(p)?'active':''}" aria-controls="choices" aria-expanded="false">สำรวจเพิ่มเติม <span>⌄</span></button><div id="choices" hidden>${tiles()}${link(5,'แหล่งอ้างอิง ↗')}</div></div>`
content[0]=content[0].replace('</main>',`<section class="hub"><h2>ลองทำด้วยตัวเอง</h2><div>${tiles()}</div></section></main>`)
const waste=[
'เปลือกกล้วย|เศษผัก|เปลือกแตงโม|เศษอาหาร|ใบไม้แห้ง',
'ขวดน้ำพลาสติก PET|ขวดแก้ว|กระป๋องน้ำอัดลม|กล่องกระดาษ|หนังสือพิมพ์|สมุด',
'ซองขนมเปื้อนน้ำมัน|ทิชชูใช้แล้ว|สติกเกอร์|กระดาษเปื้อนอาหาร',
'ถ่านไฟฉาย|หลอดไฟ|แบตเตอรี่โทรศัพท์|กระป๋องสเปรย์']
content.push(
`<section class="work"><label for="item">อยากทิ้งอะไร?</label><input id="item" type="search" placeholder="ลองพิมพ์ ขวดน้ำ หรือ ถ่านไฟฉาย"><div id="matches" aria-live="polite"></div></section>`,
`<section class="work"><h2>สัปดาห์นี้ลดขยะได้แค่ไหน?</h2><p>นับของชนิดเดียวกัน เช่น แก้วใช้ครั้งเดียว จากกลุ่มคนเดิมในสองสัปดาห์ ลองเปลี่ยนตัวเลขตัวอย่างด้านล่าง</p><div class="pair"><label>สัปดาห์ก่อน (ชิ้น)<input id="before" type="number" min="0" max="999999" value="50"></label><label>สัปดาห์นี้ (ชิ้น)<input id="after" type="number" min="0" max="999999" value="32"></label></div><div id="result" aria-live="polite"></div></section>`,
`<p>เลือกของสะอาดและแห้งที่มีอยู่แล้วที่บ้าน ลองทำหนึ่งชิ้นแล้วดูว่าใช้แทนของที่ตั้งใจจะซื้อได้หรือไม่</p>`+
row('✏️','กล่องดินสอจากกล่องชา','เตรียมกล่องชากระดาษเปล่า กระดาษสีเหลือใช้ และกาวแท่ง<ol><li>พับฝาเปิดทั้งสี่ด้านเข้าด้านในเพื่อเสริมขอบ</li><li>หุ้มกล่องด้วยกระดาษสีแล้วเขียนชื่อเจ้าของ</li><li>ติดกล่องสองใบเข้าด้วยกันเพื่อแยกดินสอกับปากกา</li></ol>')+
row('📒','สมุดจดจากกระดาษหน้าเดียว','เลือกกระดาษที่ไม่มีข้อมูลส่วนตัว คลิปหนีบ และกระดาษแข็งจากกล่องขนม<ol><li>เรียงกระดาษให้ด้านว่างหงายขึ้นทุกแผ่น</li><li>ใช้กระดาษแข็งรองหลัง แล้วหนีบขอบบนด้วยคลิป</li><li>ใช้จดการบ้าน เมื่อใช้ครบสองหน้าแล้วให้เก็บคลิปไว้ทำเล่มต่อไป</li></ol>')+
row('🪴','กระถางเพาะเมล็ดจากแกนกระดาษ','เตรียมแกนกระดาษสีน้ำตาล ถาดรอง ดิน และถั่วเขียว<ol><li>ตั้งแกนกระดาษเรียงชิดกันในถาดเพื่อไม่ให้ล้ม</li><li>เติมดินเกือบเต็ม วางเมล็ดแล้วกลบดินบาง ๆ</li><li>พรมน้ำให้ดินชื้น วางในที่สว่างและจดวันที่ต้นอ่อนโผล่</li></ol>'))
extra.push('อ่านป้ายจุดรับในพื้นที่ก่อนทิ้งทุกครั้ง',link(2,'ลองภารกิจลดขยะ 5 วัน →','btn'),link(6,'ค้นหาวิธีทิ้งวัสดุที่เหลือ →','btn'))
const reading=[
['คู่มือ','แยกขยะให้ถูกถัง','เทศบาลนครแม่สอด','ดูสัญลักษณ์ของถังทั้ง 4 สี แล้วลองเทียบกับป้ายบนถังที่โรงเรียน','https://www.nakhonmaesotcity.go.th/th/agencies/3/detail-news/N0004665.html'],
['โครงการชุมชน','บ้านนี้ไม่เทรวม','กรุงเทพมหานคร · Greener Bangkok','ดูวิธีแยกเศษอาหารและขยะรีไซเคิลในบ้าน พร้อมตัวอย่างการจัดเก็บขยะของกรุงเทพฯ','https://greener.bangkok.go.th/baan-nee-mai-te-ruam/'],
['บทเรียนออนไลน์','เริ่มต้นลดขยะที่ต้นทาง','กรมการเปลี่ยนแปลงสภาพภูมิอากาศและสิ่งแวดล้อม','ค้นคำว่า “ขยะเหลือศูนย์” ในหน้ารวมหลักสูตร แล้วเลือกวิธีลดขยะที่ทำได้ในห้องเรียน','https://e-learning.dcce.go.th/lrs_deqp/coursesall'],
['รายงาน · ภาษาอังกฤษ','พลาสติกเดินทางสู่ทะเลได้อย่างไร','โครงการสิ่งแวดล้อมแห่งสหประชาชาติ (UNEP)','อ่านบทสรุปผลกระทบของขยะทะเลต่อสัตว์และระบบนิเวศ เพื่อใช้ประกอบรายงาน','https://www.unep.org/en/publications/report/pollution-solution-global-assessment-marine-litter-and-plastic-pollution']
]
content[9]='<p>เลือกเรื่องที่อยากค้นคว้า แต่ละลิงก์จะเปิดเว็บไซต์ของหน่วยงานในแท็บใหม่</p><div class="shelf">'+reading.map(([kind,title,org,desc,url],i)=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><div class="tag c${i}">${kind}</div><h2>${title}</h2><b>${org}</b><p>${desc}</p><div class="visit">${new URL(url).hostname.replace('www.','')} <span>↗</span></div></a>`).join('')+'</div>'
extra[9]=lesson('นำข้อมูลไปทำรายงานอย่างไร?','จดชื่อหน่วยงาน ชื่อบทความ ลิงก์ และวันที่อ่าน สรุปด้วยคำของตัวเอง แล้วลองเปรียบเทียบกับอีกแหล่งหนึ่ง โดยเฉพาะสีถังและวิธีเก็บขยะที่อาจต่างกันในแต่ละพื้นที่')
const libraryLink=link(9,'แหล่งเรียนรู้ภายนอก →','btn')
extra[5]+=libraryLink
const portalArt=[
'<path fill="#fff" d="M12 31 40 13l28 18v5H12zM15 59h50v6H15z"/><path stroke="#fff" stroke-width="7" d="M22 39v17m12-17v17m12-17v17m12-17v17"/><circle cx="40" cy="26" r="4" fill="#448aff"/>',
'<path fill="#fff" d="M15 61V29h12v32zm16 0V17h14v44zm18 0V34h13v27z"/><path stroke="#16ae83" stroke-width="4" stroke-dasharray="4 5" d="M21 34v23m17-34v34"/><path fill="#caff78" d="M36 60Q30 35 71 31q0 39-35 29"/><path stroke="#078060" stroke-width="3" d="M31 67l28-25"/>',
'<path fill="#fff" d="M10 21q14-3 28 6v39Q25 57 10 60zm60 0q-14-3-28 6v39q13-9 28-6z"/><path stroke="#b57918" stroke-width="3" d="M16 33l16 4m-16 6 16 4m16 0 16-4"/><path fill="#fff699" d="M55 8l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>',
'<g fill="none" stroke="white" stroke-width="3.5"><circle cx="40" cy="40" r="27"/><ellipse cx="40" cy="40" rx="12" ry="27"/><path d="M14 40h52M18 25q22 10 44 0M18 55q22-10 44 0"/></g><path fill="#8fffe8" d="M9 54q9-8 18 0t18 0 18 0l8 2v8q-9-8-18 0t-18 0-18 0l-8-2z"/>'
]
const portals=`<section class="portals" aria-label="ทางลัดไปยังหน่วยงานภายนอก"><div class="title"><h2>แหล่งเรียนรู้<span>ภายนอก</span></h2>${link(9,'ดูทั้งหมด →')}</div><div class="shortcuts">${reading.map(([kind,title,org,desc,url],i)=>`<a href="${url}" target="_blank" rel="noopener noreferrer" title="${org} · เปิดในแท็บใหม่"><svg viewBox="0 0 80 80" aria-hidden="true">${portalArt[i]}</svg><strong>${['เทศบาลนครแม่สอด','Greener Bangkok','DCCE Learning','UNEP'][i]}</strong>${['คู่มือแยกขยะ 4 สี','บ้านนี้ไม่เทรวม','บทเรียนขยะเหลือศูนย์','พลาสติกในทะเล'][i]}<span aria-hidden="true">↗</span></a>`).join('')}</div><div class="hint">เลือกไอคอนเพื่อเปิดเว็บไซต์ของหน่วยงานในแท็บใหม่</div></section>`
content[0]=content[0].replace('</main>',portals+'</main>')
if(p>=6 && p<9)extra[p]+=`<div class="hub"><h2>สำรวจเพิ่มเติม</h2><div>${tiles()}</div></div>`
const greeting='ยินดีต้อนรับทุกท่านที่มาเยี่ยมชมเว็บไซต์ EcoKids'
const line=`<b>${greeting}</b>　✦　สิ่งแวดล้อมและการจัดการขยะ　✦　โรงเรียนวัดสามัคคีธรรม`
const welcome=`<aside class="welcome" aria-label="ข้อความต้อนรับ"><div class="wrap"><div class="hello">${leaf} ยินดีต้อนรับ</div><div class="window"><div class="ticker"><div>${line}</div><div aria-hidden="true">${line}</div></div></div><button type="button" aria-label="หยุดข้อความวิ่ง" title="หยุดข้อความวิ่ง">Ⅱ</button></div></aside>`
content[10]='<div id="clubPanel"></div>'
content[11]='<div id="reader"></div>'
extra[10]=extra[11]=''
document.body.innerHTML=`<header id="top"><div class="wrap">${logo}<button aria-expanded="false" aria-label="เมนู">☰</button><nav>${[0,1,2,9,4].map(i=>link(i,i===9?"แหล่งเรียนรู้":labels[i],i===p?'active':'')).join('')}${more}</nav>${link(3,'▷ เล่นเกม','btn')}</div></header>${welcome}`+(p?`<div class="hero sub"><h1>${['','แยกขยะให้ถูกถัง','ลดขยะด้วยหลัก 3R','เกมแยกขยะ','เกี่ยวกับผู้จัดทำ','แหล่งอ้างอิง'][p]||labels[p]}</h1></div><main class="wrap narrow">${content[p]}${extra[p]}</main>`:content[p])+`<footer class="forest">
<svg class="hills" viewBox="0 0 1440 112" preserveAspectRatio="none" aria-hidden="true">
<path fill="#dcf7e8" d="M0 20Q220 128 540 56T1020 54T1440 8V112H0Z"/>
<path fill="#81dbb2" d="M0 60Q210 4 470 74T980 70T1440 38V112H0Z"/>
<path fill="#189474" d="M0 32Q210 110 570 76T1030 72T1440 24V112H0Z"/>
<path fill="#083d35" d="M0 57Q240 114 600 83T1070 81T1440 51V112H0Z"/>
</svg>
<svg class="grove" viewBox="0 0 260 105" aria-hidden="true">
<defs><g id="pine"><path d="M0 0L-15 28H-9L-22 49H-14L-28 70H28L14 49H22L9 28H15Z"/><path d="M0 60V88" stroke="currentColor" stroke-width="6"/></g></defs>
<g fill="currentColor"><use href="#pine" transform="translate(62 53) scale(.55)"/><use href="#pine" transform="translate(104 23) scale(.86)"/><use href="#pine" transform="translate(154 3)"/><use href="#pine" transform="translate(196 34) scale(.65)"/></g>
<path d="M4 30q9 -3 16 5q3 -10 13 -11M40 11q7 -1 11 5q3 -7 10 -8" stroke="currentColor" fill="none" stroke-width="3" stroke-linecap="round"/></svg>
<div class="wrap canopy">
<section>${logo}<h3>โรงเรียนวัดสามัคคีธรรม</h3><div>เรียนรู้เรื่องสิ่งแวดล้อมและการจัดการขยะ<br>เริ่มรักษ์โลกได้ทุกวัน ที่บ้านและโรงเรียน</div></section>
<section><h4>สำรวจเว็บไซต์</h4><div class="trail">${labels.map((t,i)=>link(i,t)).join('')}</div></section>
<section><h4>ติดต่อเรา</h4>
<a class="contact" href="tel:0815144041"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2A17 17 0 0 1 3 6q0-3 2-3Z"/></svg>081 514 4041</a>
<a class="contact" href="mailto:smkt@gmail.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="m3 6 9 7 9-7"/></svg>smkt@gmail.com</a></section>
</div>
<div class="wrap roots"><div>© EcoKids · โรงเรียนวัดสามัคคีธรรม</div><a href="#top">กลับด้านบน <b>↑</b></a></div>
</footer>`
document.querySelector('header button').onclick=function(){this.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))}
if(p===3){
let n=0,s=0,box=document.querySelector('.play'),qs=[['🍉 เปลือกแตงโม',0],['🔦 ถ่านไฟฉายเก่า',3],['📰 หนังสือพิมพ์แห้ง',1],['🍟 ซองขนมเปื้อนน้ำมัน',2],['🍶 ขวดน้ำ PET สะอาด',1],['🥬 เศษใบผัก',0],['💡 หลอดฟลูออเรสเซนต์หมดอายุ',3],['🧻 ทิชชูเช็ดคราบอาหาร',2],['🥫 กระป๋องเครื่องดื่มสะอาด',1],['🥭 เปลือกมะม่วง',0],['🏷️ สติกเกอร์พลาสติกใช้แล้ว',2],['🔋 แบตเตอรี่โทรศัพท์เก่า',3]]
function draw(){
if(n===qs.length){reward(s,"แบบทดสอบ");box.innerHTML=`<h2>ได้ ${s} / ${qs.length} คะแนน</h2>`+link(3,'เล่นอีกครั้ง','btn');return}
let [q,k]=qs[n]
box.innerHTML=`ข้อ ${n+1} / ${qs.length} · ${s} คะแนน<h2>${q} ทิ้งถังไหน?</h2>`+bins.map((b,i)=>`<button class="c${i}">${b} · สี${colors[i]}</button>`).join('')
box.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{if(i===k)s++
box.innerHTML=`<h2>${i===k?'ถูกต้อง!':'เฉลย'} ${bins[k]}</h2>${tips[k]}<br><button class="btn">${++n===qs.length?'ดูคะแนน':'ข้อต่อไป'} →</button>`
box.querySelector('button').onclick=draw})
}draw()}





const select=q=>document.querySelector(q)
const toggleMore=open=>{
 select('#choices').hidden=!open
 select('.trigger').setAttribute('aria-expanded',open)
}
select('.trigger').onclick=()=>toggleMore(select('#choices').hidden)
document.addEventListener('click',e=>{if(!e.target.closest('.more'))toggleMore(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleMore(false);select('.trigger').focus()}})
if(p===6){
 const search=()=>{
 const q=select('#item').value.trim().toLowerCase()
 select('#matches').innerHTML=waste.map((list,i)=>{
 const found=list.split('|').filter(t=>t.toLowerCase().includes(q))
 return found.length?`<section class="c${i}"><strong>ถังสี${colors[i]} · ${bins[i]}</strong>${found.join(' • ')}<div>${tips[i]}</div></section>`:''
 }).join('')||'ยังไม่พบ ลองใช้คำสั้น ๆ เช่น ขวด หรือ กระดาษ'
 }
 select('#item').oninput=search
 search()
}
if(p===7){
 const calculate=()=>{
 const [a,b]=['#before','#after'].map(k=>select(k).valueAsNumber)
 const d=a-b
 select('#result').innerHTML=[a,b].every(x=>Number.isInteger(x)&&x>=0&&x<=999999)?
 `<strong>${d>0?'ลดลง':d<0?'เพิ่มขึ้น':'เท่าเดิม'} ${d?Math.abs(d)+' ชิ้น':''} ${a?' · '+Number((100*Math.abs(d)/a).toFixed(2))+'%':' (ฐานเดิมเป็นศูนย์ จึงไม่คิดเปอร์เซ็นต์)'}</strong>`+[a,b].map((v,i)=>`<div>${i?'สัปดาห์นี้':'สัปดาห์ก่อน'} · ${v} ชิ้น</div><div class="track"><div style="width:${v*100/Math.max(a,b,1)}%"></div></div>`).join(''):'กรอกจำนวนเต็มตั้งแต่ 0 ถึง 999999 ทั้งสองช่อง'
 }
 select('.work').oninput=calculate
 calculate()
}



select('.welcome button').onclick=function(){
 const paused=select('.welcome').classList.toggle('paused')
 this.textContent=paused?'▶':'Ⅱ'
 this.title=paused?'เล่นข้อความต่อ':'หยุดข้อความวิ่ง'
 this.setAttribute('aria-label',this.title)
}

function showWelcomeScreen(){
 const screen=document.createElement('dialog')
 if(!screen.showModal)return
 screen.className='eco-intro'
 screen.setAttribute('aria-label','กำลังเปิดหน้าแรก EcoKids')
 screen.innerHTML=`<div class="intro-core">
 <div class="orbit" aria-hidden="true"><img src="earth.png" alt=""><div></div><div></div></div>
 <div class="intro-name">Eco<span>Kids</span></div>
 <div role="status">กำลังพาคุณเข้าสู่ห้องเรียนรักษ์โลก</div>
 <div class="energy" aria-hidden="true"></div>
 <button type="button">เข้าสู่เว็บไซต์　→</button></div>`
 document.body.append(screen)
 screen.showModal()
 let closed=false
 function finish(){
  if(closed)return
  closed=true
  screen.classList.add('depart')
  setTimeout(()=>{screen.close();screen.remove()},350)
 }
 screen.querySelector('button').onclick=finish
 screen.oncancel=e=>{e.preventDefault();finish()}
 setTimeout(finish,4000)
 const hero=document.querySelector('.split img')
 Promise.all([new Promise(resolve=>setTimeout(resolve,1650)),hero.decode?.().catch(()=>{})]).then(finish)
}
if(p===0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)showWelcomeScreen()

function dailyGarden(){
 const tasks=['พกขวดน้ำหรือแก้วส่วนตัว','ใช้ของเดิมซ้ำอีกครั้ง','แยกขยะให้ถูกถังก่อนทิ้ง']
 const garden=document.createElement('section')
 garden.className='garden'
 garden.innerHTML=`<div class="meadow">
 <svg viewBox="0 0 400 300" aria-hidden="true">
 <circle cx="310" cy="62" r="43" fill="#fff9bb"/><circle cx="310" cy="62" r="33" fill="#ffdb64"/>
 <path fill="#fff" d="M27 87a17 17 0 0 1 20-18 28 28 0 0 1 53-1 20 20 0 0 1 25 19Z"/>
 <path fill="#a6e598" d="M0 193Q95 126 230 208T400 151V300H0Z"/>
 <path fill="#61cb8b" d="M0 215Q162 251 400 173V300H0Z"/>
 <path fill="#b8ec77" d="M0 293Q150 188 400 265V300H0Z"/>
 <ellipse cx="200" cy="238" rx="78" ry="11" fill="#20876155"/>
 <g class="sapling">
 <path d="M200 238V115m0 70-45-43m45 27 45-55" stroke="#97562f" stroke-width="17" stroke-linecap="round"/>
 <g fill="#068654"><circle cx="151" cy="122" r="50"/><circle cx="244" cy="115" r="55"/><circle cx="197" cy="87" r="64"/></g>
 <g fill="#39c963"><circle cx="146" cy="109" r="45"/><circle cx="242" cy="95" r="48"/><circle cx="193" cy="77" r="60"/></g>
 <path d="M137 90Q150 16 215 27Q165 35 137 90" fill="#beff85"/>
 <g fill="#103e35"><circle cx="177" cy="105" r="5"/><circle cx="219" cy="105" r="5"/></g>
 <path d="M189 116q9 13 18 0" stroke="#103e35" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="fruit" fill="#ffcf42" stroke="#ff913c" stroke-width="3"><circle cx="144" cy="128" r="12"/><circle cx="205" cy="54" r="12"/><circle cx="257" cy="103" r="12"/></g></g></svg>
 <div class="sparkles" aria-hidden="true"></div></div>
 <div class="missions"><h2>ปลูกต้นไม้<span>ด้วยกัน</span></h2>
 <div role="status"></div>
 ${tasks.map(t=>`<label><input type="checkbox">${t}</label>`).join('')}
 <div class="save-note"></div></div>`
 select('#index main .grid').after(garden)
 const boxes=[...garden.querySelectorAll('input')]
 const key='ecokids.daily.v1'
 const today=()=>new Date().toLocaleDateString('sv-SE')
 let day=today()
 function paint(celebrate){
  const n=boxes.filter(b=>b.checked).length
  garden.style.setProperty('--size',.34+n*.22)
  garden.classList.toggle('grown',n===3)
  garden.querySelector('[role=status]').textContent='★'.repeat(n)+'☆'.repeat(3-n)+'　'+(n===3?'ทำครบแล้ว! ต้นไม้ออกผลแล้ว':'ภารกิจวันนี้ '+n+' / 3')
  const fx=garden.querySelector('.sparkles')
  fx.innerHTML=celebrate&&n===3?Array.from({length:18},(_,i)=>`<span style="left:${5+i*5}%;animation-delay:${i%5*.09}s;color:${['#ffac24','#fff','#ff7483'][i%3]}">✦</span>`).join(''):''
  try{
   localStorage.setItem(key,JSON.stringify({day,done:boxes.map(b=>b.checked)}))
   garden.querySelector('.save-note').textContent='บันทึกในเบราว์เซอร์นี้ • เริ่มใหม่ทุกวัน'
  }catch{garden.querySelector('.save-note').textContent='บันทึกได้เฉพาะตอนเปิดหน้านี้ • เริ่มใหม่ทุกวัน'}
 }
 function loadDay(){
  day=today()
  let saved
  try{saved=JSON.parse(localStorage.getItem(key))}catch{}
  boxes.forEach((b,i)=>b.checked=saved?.day===day&&saved.done?.[i]===true)
  paint(false)
 }
 garden.onchange=e=>{
  if(day!==today()){const checked=e.target.checked;loadDay();e.target.checked=checked}
  paint(e.target.checked)
 }
 loadDay()
 setInterval(()=>{if(day!==today())loadDay()},30000)
 window.addEventListener('pageshow',loadDay)
}
if(p===0)dailyGarden()

function preferences(){
 const bar=select('.welcome .wrap')
 const toggle=document.createElement('button')
 const leaves=document.createElement('button')
 bar.append(leaves,toggle)
 function option(btn,key,initial,icon,on,off,apply){
  let state=initial
  try{state=JSON.parse(localStorage.getItem(key))??initial}catch{}
  function render(){
   btn.textContent=icon[Number(state)]
   btn.title=state?on:off
   btn.setAttribute('aria-label',btn.title)
   btn.setAttribute('aria-pressed',state)
   apply(state)
  }
  btn.onclick=()=>{
   state=!state
   try{localStorage.setItem(key,JSON.stringify(state))}catch{}
   render()
  }
  render()
 }
 option(toggle,'eco.dark',false,['☾','☀'],'เปิดโหมดกลางวัน','เปิดโหมดกลางคืน',v=>document.documentElement.classList.toggle('night',v))
 let enabled=false,last=0
 option(leaves,'eco.leaves',true,['○','🍃'],'ปิดใบไม้ตามเมาส์','เปิดใบไม้ตามเมาส์',v=>enabled=v)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 document.addEventListener('pointermove',e=>{
  if(!enabled||motion.matches||e.pointerType!=='mouse'||e.buttons||e.timeStamp-last<105)return
  last=e.timeStamp
  const l=document.createElement('div')
  l.className='leaflet'
  l.style.left=e.clientX+'px'
  l.style.top=e.clientY+'px'
  l.style.setProperty('--drift',(Math.random()*70-35)+'px')
  document.body.append(l)
  setTimeout(()=>l.remove(),950)
 })
}
function earthFriend(){
 const panel=document.createElement('div')
 panel.className='friend'
 panel.innerHTML=`<button type="button" aria-expanded="false">🌍 คุยกับน้องโลก</button><div hidden><b>น้องโลก</b><p aria-live="polite"></p><button>ฟังเสียง</button><button>คำแนะนำถัดไป</button><button aria-label="ปิดน้องโลก">×</button></div>`
 document.body.append(panel)
 const [open,say,next,close]=panel.querySelectorAll('button')
 const bubble=panel.querySelector('div'),message=panel.querySelector('p')
 const lines=['สวัสดีครับ ผมน้องโลก ยินดีต้อนรับสู่ห้องเรียนรักษ์โลก วันนี้เรามาช่วยกันลดขยะนะครับ','ก่อนออกจากบ้าน อย่าลืมพกกระบอกน้ำไปโรงเรียนด้วยนะครับ','กล่องกระดาษสะอาด พับให้แบนก่อนส่งรีไซเคิล จะช่วยประหยัดที่เก็บครับ','ลองเล่นเกมลากขยะลงถัง แล้วดูว่าเราแยกถูกกี่ชิ้นนะครับ']
 let i=0,voice
 message.textContent=lines[i]
 function stop(){
  if(voice){voice.onend=voice.onerror=null;window.speechSynthesis.cancel();voice=null}
  say.textContent='ฟังเสียง'
 }
 function speak(){
  if(voice){stop();return}
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){say.textContent='เครื่องนี้ไม่รองรับเสียง';return}
  voice=new SpeechSynthesisUtterance(lines[i])
  voice.lang='th-TH'
  voice.rate=.95
  voice.onend=()=>{voice=null;say.textContent='ฟังเสียง'}
  voice.onerror=()=>{voice=null;say.textContent='เสียงไม่พร้อม ลองอีกครั้ง'}
  say.textContent='หยุดเสียง'
  speechSynthesis.speak(voice)
 }
 open.onclick=()=>{
  bubble.hidden=!bubble.hidden
  open.setAttribute('aria-expanded',!bubble.hidden)
  if(bubble.hidden)stop()
  else if(i===0)speak()
 }
 say.onclick=speak
 next.onclick=()=>{stop();i=(i+1)%lines.length;message.textContent=lines[i]}
 close.onclick=()=>{open.click();open.focus()}
 window.addEventListener('pagehide',stop)
}
function sortingGame(){
 const game=document.createElement('section')
 game.className='sorting'
 select('.play').before(game)
 const items=[['🍌','เปลือกกล้วย',0],['🥫','กระป๋องสะอาด',1],['🔋','ถ่านไฟฉายเก่า',3],['🍬','ซองขนมเปื้อน',2],['🍂','ใบไม้แห้ง',0],['📰','หนังสือพิมพ์',1],['💡','หลอดไฟเก่า',3],['🧻','ทิชชูใช้แล้ว',2]]
 let round,score,deck
 function start(){
  round=score=0
  deck=items.slice()
  for(let i=deck.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[deck[i],deck[j]]=[deck[j],deck[i]]
  }
  game.innerHTML=`<div class="title"><h2>ลากขยะลงถัง</h2><a href="#questions">แบบทดสอบ ↓</a></div><div class="points"></div><button class="piece"></button><div class="targets">${bins.map((name,i)=>`<button class="c${i}"><span class="can" aria-hidden="true">${['☘','♻','▤','!'][i]}</span>${name}<br>สี${colors[i]}</button>`).join('')}</div><div class="feedback" role="status"></div><button class="advance btn" hidden></button>`
  const piece=game.querySelector('.piece'),note=game.querySelector('.feedback'),advance=game.querySelector('.advance')
  const targets=[...game.querySelectorAll('.targets button')]
  let drag=null,answered=false
  function draw(){
   answered=false
   advance.hidden=true
   targets.forEach(t=>{t.disabled=false;t.classList.remove('correct','miss')})
   game.querySelector('.points').textContent='ชิ้นที่ '+(round+1)+' / '+deck.length+'　★ '+score+' คะแนน'
   piece.disabled=false
   piece.textContent=deck[round][0]+' '+deck[round][1]
   note.textContent='ลากชิ้นนี้ลงถัง หรือกดเลือกถังที่ถูกต้อง'
  }
  function answer(k){
   if(answered||drag)return
   answered=true
   const right=deck[round][2]
   if(k===right)score++
   else targets[k].classList.add('miss')
   targets[right].classList.add('correct')
   targets.forEach(t=>t.disabled=true)
   piece.disabled=true
   game.querySelector('.points').textContent='ชิ้นที่ '+(round+1)+' / '+deck.length+'　★ '+score+' คะแนน'
   note.textContent=(k===right?'ถูกต้อง! ':'คำตอบคือ ')+bins[right]+' · '+tips[right]
   advance.hidden=false
   advance.textContent=round===deck.length-1?'ดูคะแนน':'ชิ้นต่อไป →'
   advance.focus({preventScroll:true})
  }
  targets.forEach((t,k)=>t.onclick=()=>answer(k))
  piece.onpointerdown=e=>{
   if(answered||drag||e.button!==0)return
   drag={id:e.pointerId,x:e.clientX,y:e.clientY}
   piece.setPointerCapture(e.pointerId)
   piece.classList.add('moving')
  }
  const hit=e=>targets.findIndex(t=>t.contains(document.elementFromPoint(e.clientX,e.clientY)))
  piece.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return
   piece.style.transform='translate('+(e.clientX-drag.x)+'px,'+(e.clientY-drag.y)+'px)'
   const k=hit(e)
   targets.forEach((t,i)=>t.classList.toggle('over',i===k))
  }
  piece.onpointerup=piece.onpointercancel=piece.onlostpointercapture=e=>{
   if(drag?.id!==e.pointerId)return
   const k=e.type==='pointerup'?hit(e):-1
   drag=null
   piece.classList.remove('moving')
   piece.style.transform=''
   targets.forEach(t=>t.classList.remove('over'))
   if(k>=0)answer(k)
  }
  advance.onclick=()=>{
   if(++round<deck.length){draw();targets[0].focus({preventScroll:true});return}
   reward(score,"ลากขยะ");game.innerHTML=`<h2>แยกถูก ${score} จาก ${deck.length} ชิ้น</h2><p>${score===deck.length?'ยอดเยี่ยม! แยกถูกทุกชิ้น':'ลองอีกครั้งเพื่อทำคะแนนให้ดีขึ้น'}</p><button class="btn">เล่นอีกครั้ง ↻</button>`
   game.querySelector('button').onclick=start
  }
  draw()
 }
 select('.play').id='questions'
 select('.play').insertAdjacentHTML('beforebegin','<h2>แบบทดสอบ 12 ข้อ</h2>')
 start()
}
preferences()
earthFriend()
if(p===3)sortingGame()



