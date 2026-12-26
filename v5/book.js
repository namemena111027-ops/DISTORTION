// Original adaptation. Each | separates two readings of a line.
const $=s=>document.querySelector(s), all=(s,el=document)=>Array.from(el.querySelectorAll(s))
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let en=new URLSearchParams(location.search).get('lang')==='en', quiet=reduce.matches
const t=s=>s.split('|')[+en]||s.split('|')[0]
const nums=['00','01','02','03','04','05','06','07','08','09']
const names=['本人自願。|Of my own free will.','出生證明|Birth certificate','掌聲採用記名制|Applause, by name','親愛的，請簽收|Darling, sign here','善意的版權|Copyright on kindness','勤奮的遺產|Inherited diligence','遲到的正義|Justice, fashionably late','自由的帳單|The price of leaving','上帝的校樣|God’s proof copy','證人改口|The witness recants']
const anchor=['cover','birth','roll','dear','gift','effort','justice','exit','proof','witness']
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const letters=s=>Array.from(t(s),c=>'<b>'+(c===' '?'&nbsp;':c)+'</b>').join('')
function book(){
const part=(n,slug,style='')=>`<section id="${anchor[n]}" class="${style}"><h2><small>${nums[n]}　/　${slug}</small><span>${t(names[n])}</span></h2>`
const words=(...rows)=>'<div class="text">'+rows.map(r=>'<p>'+t(r)+'</p>').join('')+'</div>'
const cue=(n,name,label,content,tip='')=>`<div id="m${n}" class="device ${name}" role="group" aria-label="${t(label)}" ${tip?'tabindex="0"':''}><div class="lens"><div class="type" aria-hidden="true">${content}</div>${tip?'<small class="tip">'+t(tip)+'</small>':''}</div><p class="plain">${t(label)}</p></div>`
const aside=(who,s)=>'<aside><small>'+t(who)+'</small><p>'+t(s)+'</p></aside>'
const pile=(list)=>list.map(x=>'<b>'+t(x)+'</b>').join('')
const feel='左右劃過字面　↔　或用方向鍵|Trace across the type　↔　or use arrow keys'
return `
<section id="cover">
<div class="poster">
<div class="mast">
<small><span>※</span>　${t('文明社會　／　入會聲明|CIVIL SOCIETY　/　DECLARATION')}</small>
<h1 id="m5" aria-label="${t(names[0])}"><span>${letters('本人|I HEREBY')}</span><span>${letters('自願|AGREE')}<em>。</em></span></h1>
</div>
<div id="m2" class="whorl" aria-hidden="true"></div>
</div>
<div class="lead"><span id="firstline">${t('我出生那天，父親替我簽了名。|The day I was born, my father signed for me.')}</span><a href="#birth">${t('往下閱讀|SCROLL')}　↓</a></div>
</section>
<div class="chorus" aria-label="${t('歡迎來到文明社會。怪物替我熨平衣領，說是為我好。|Welcome to civil society. The monster pressed my collar flat. For my own good.')}">
<div aria-hidden="true">${seq(8,i=>'<span>'+t(['聽話　懂事　別讓我失望　|BE GOOD　DON’T LET ME DOWN　','為你好　為你好　為你好　|FOR YOUR OWN GOOD　','要感恩　要上進　要合群　|BE GRATEFUL　FIT IN　','微笑　再笑一下　微笑　|SMILE　ONCE MORE　'][i%4]).repeat(7)+'</span>')}</div>
<p>${t('夢裡的怪物追著我跑。<br>醒來，牠替我熨平衣領。|In my sleep the monster chased me.<br>In the morning it pressed my collar flat.')}<strong>${t('歡迎來到文明社會。|Welcome to civil society.')}</strong></p></div>
${part(1,'THE CONTRACT')}
${words('我第一次拿到出生證明，才知道自己當年也在場。|The first time I saw my birth certificate, I learned I had been there.',
'母親說我哭得很大聲。醫生相當滿意，在「呼吸」那欄打了個勾。至於我對這件事本身有什麼意見，表格上倒是沒留地方。|Mother said I screamed. The doctor, quite satisfied, ticked the box marked “breathing”. There was no box for my opinion of the proceedings.')}
${cue(6,'heap','懂事、努力、成功，老了別添麻煩。|Behave. Work. Succeed. In old age, be no trouble.',pile(['懂事|BE GOOD','努力|WORK','成功|WIN','別添麻煩|NO BURDEN']))}
${aside('戶政事務所　／　多年後|REGISTRY　/　YEARS LATER','「『本人願意』，能不能添個『不』？」<br>「很抱歉，這要本人親自來。」|“Could we change ‘willing’ to ‘unwilling’?”<br>“Sorry. The person concerned must come in person.”')}
${words('原來我已經長到足以替嬰兒負責，卻還小得不能替他反悔。|Apparently I was old enough to be held responsible for the infant, and still too young to change his mind.')}
</section>
${part(2,'THE ROLL','ink')}
${words('老師教會我一個很好用的字。<strong>為什麼。</strong>|My teacher gave me a wonderful word. <strong>Why.</strong>',
'用它對付一道算術題，我得了一顆星。用它對付星期六的返校通知，母親接到一通電話。|I tried it on an equation and got a star. I tried it on the Saturday attendance notice and my mother got a call.')}
${cue(3,'press','獨立思考，請勿超出作答範圍。|Think freely. Stay inside the box.','<div>'+letters('獨立思考|THINK')+'</div><small>'+t('請勿超出作答範圍|STAY INSIDE THE BOX')+'</small>')}
${words('星期六，學校過生日。我的好朋友特地早起替我留了位置。我很高興見到她。這是校刊編輯到目前為止唯一寫對的事。|On Saturday the school had a birthday. A friend got up early to save me a seat. I was glad to see her. So far that is the only thing the school paper has got right.')}
${cue(9,'drum','我們到場。我們自願到場。我們一致認同。|We came. We came willingly. We all agreed.','<span>'+t('我們|We')+'</span><div>'+pile(['到場|came','自願到場|came willingly','一致認同|all agreed'])+'</div>'+t('。|.'))}
${aside('校刊　／　更正啟事|SCHOOL PAPER　/　CORRECTION','上期誤將點名簿當成了民意調查。<br>所幸，兩者需要的人數完全相同。|We mistook the roll for a poll.<br>Fortunately, both required exactly the same number of people.')}
${cue(12,'poll','一個句號。一張贊成票。誰替沉默填了顏色？|One full stop. One vote in favour. Who coloured in the silence?',seq(35,i=>'<b>。</b>'))}
${words('空白的格子填滿以後，沉默也投了贊成票。還有一格沒填，排版說那是印刷瑕疵。|Once we filled the blanks, even silence voted yes. Typesetting called the one empty circle a printing defect.',
'我把更正啟事轉給她。她轉給全班。隔天我讀到三份相互印證的報導，連我打錯的那個字也得到了三方證實。|I forwarded the correction to her. She sent it to the class. By morning I had three independent sources. All three corroborated my typo.')}
${cue(10,'echo','我轉發，故我在。|I repost, therefore I am.',seq(9,i=>'<b>'+t('我轉發，故我在。|I REPOST.')+'</b>'))}
</section>
${part(3,'SIGNED FOR','paper')}
${words('後來她說喜歡我。我原本也有這個意思，偏偏那天口齒不清，只說了前兩個字。|Later she told me she liked me. I meant to say the feeling was mutual. I only got the first two words out.')}
${cue(4,'smear','我也。那晚兩個字，後來被拉長成一整份行程表。|Me too. Two words stretched into a complete itinerary.',seq(32,i=>'<b style="clip-path:inset('+i*3.125+'% 0 '+(31-i)*3.125+'% 0)">'+t('我也。|Me too.')+'</b>'),feel)}
${aside('23 : 48　／　已讀|23 : 48　/　READ','到了嗎？<br>跟誰？<br>你明明拿著手機。|Home yet?<br>With whom?<br>You’re holding your phone.')}
${words('我的行蹤突然有了讀者。最初我很得意，活了這麼久，總算有人肯逐字閱讀我搭過的每一班公車。|My whereabouts had found an audience. I was flattered. At last someone cared to read, line by line, every bus I took.',
'有天我關了定位，在公園坐了一個下午。|One afternoon I switched off location sharing and sat in the park.')}
<div class="alone">${t('我。|I.')}</div>
${words('一位老先生問，這裡有人坐嗎？|An old man asked if the seat was taken.',
'我說我想一個人坐。他點點頭，把另一頭的報紙拿走了。|I said I wanted to sit alone. He nodded and took his newspaper off the far end.',
'這是我當天收到最準確的一次關心。|It was the most accurate act of kindness I received that day.')}
</section>
${part(4,'THE PUBLIC GOOD','ink')}
${words('再見到她，是在救濟站。她遞給我一盒飯，問能不能拍張照。我說可以。|The next time I saw her was at the relief kitchen. She handed me dinner and asked if she could take a picture. I said yes.',
'我很懂禮貌。尤其當晚餐還握在別人手裡。|I have excellent manners. Especially when somebody else is still holding my dinner.')}
${cue(11,'frame','紅框裡的我在笑。紅框外的我在等她鬆手。|I’m smiling inside the red frame. Outside it I’m waiting for her to let go.','<div class="photo"><img alt="" src="../v2/plates/06.webp"></div><b>'+t('我很樂意|GLADLY')+'</b>',feel)}
${words('照片下方寫著「謝謝你讓我懂得知足」。我認得我的牙齒。那句話我比較陌生。|“Thank you for teaching me gratitude,” read the caption. I recognised my teeth. The sentence was less familiar.')}
${cue(8,'dust','我不在乎。她隔一分鐘就去看，有多少人看見她不在乎。|I don’t care. Every minute she checked how many people had seen her not caring.','<b>'+t('我不在乎|I don’t care')+'</b>'+seq(52,i=>'<i>讚</i>'),feel)}
${words('她嘴上說不在乎，每隔一分鐘卻要看一次，有多少人看見了她的不在乎。至少，我在專欄裡是這樣寫的。|She checked every minute to see how many people had seen her not caring. At least that’s how I wrote it in my column.',
'我挖苦她拿我的晚餐換掌聲。那篇文章替我換來一個專欄獎。|I wrote a vicious column about her trading my dinner for applause. The column won me an award.',
'領獎時我笑得相當自然。那天沒有人叫我笑。|My smile in the award photo looks entirely natural. Nobody had to ask.')}
</section>
${part(5,'THE MERIT LIST','rust')}
${words('報社要我寫一篇白手起家的故事。我交了初稿，編輯說，起家的部分寫得不錯，白手的部分還得再努力。|The paper wanted a self-made success story. My editor liked the success. The self-made part still needed work.')}
${cue(7,'stack','父親的空房、母親的晚班、朋友的引薦。白手起家。|A spare room. Mother’s night shifts. A friend’s referral. Self-made.','<strong>'+t('白手<br>起家|SELF<br>MADE')+'</strong>'+pile(['父親的空房|A spare room','母親的晚班|Mum’s night shift','朋友的引薦|A friend’s referral']))}
${words('我確實熬了很多夜。母親也熬了很多夜。按照傳記的篇幅，她約莫只醒了半行。|I did put in long nights. So did my mother. If you go by my biography, she was awake for half a line.',
'升主編以後，我把牆上那句「不肯加班的人不適合這裡」撕了下來。|When I became editor I tore down the notice saying “If you won’t work late, you don’t belong here.”',
'我吃過這種苦。從此，面試時我只問應徵者有沒有一樣東西。|I knew what it felt like. At interviews I asked for just one thing.')}
${cue(1,'burst','我只問新人有沒有熱情。週末、凌晨、病假、晚餐，逐一讓位。|I only asked if new hires had passion. Weekends, nights, sick leave and dinners made way.','<b>'+t('熱情|PASSION')+'</b>'+pile(['週末|WEEKENDS','病假|SICK LEAVE','晚餐|DINNER','睡眠|SLEEP','房租|RENT','末班車|LAST BUS','明天|TOMORROW','家人|FAMILY']))}
${aside('人事部　／　離職面談|PERSONNEL　/　EXIT INTERVIEW','「主編，你把那句話撕掉以後，<br>我們連指給你看都沒辦法了。」|“Since you took that notice down, we can’t even point to it.”')}
</section>
${part(6,'IN DUE COURSE','paper')}
${words('那位辭職的新人留給我一份採訪。有人在一場清場行動中失去了家。桌上擺著兩份公文，一份准許拆除，另一份終於承認拆錯了。|The reporter left me an interview. Someone had lost a home in a clearance. Two documents lay on the table. One authorised demolition. The other finally admitted a mistake.',
'兩份都蓋了章。一枚蓋下去只花了一秒，另一枚蓋下去，孩子已經念完了小學。|Both bore a seal. One took a second. By the time the other came down, his child had finished primary school.')}
${cue(14,'tear','正義抵達。原址已改建為停車場。|Justice arrives. The address is now a car park.','<b>'+t('正義抵達|JUSTICE')+'</b><div>'+t('原址已改建為停車場|THE ADDRESS IS NOW A CAR PARK')+'</div>')}
${words('他抱著那本我譏笑過的法典，指給我看，正是其中一條讓他有辦法把拆他房子的人告上法院。|He opened the very code of law I’d ridiculed. One article, he showed me, had let him take the people who tore down his home to court.',
'「那您現在有什麼希望？」我問。|“And what do you hope for now?” I asked.',
'<strong>「昨天。」</strong>|<strong>“Yesterday.”</strong>')}
${aside('晚報　／　版面有限|EVENING EDITION　/　SPACE IS LIMITED','我把他的回答刪了。標題用了「重建有望」。|I cut his answer. We ran “Hope for Reconstruction”.')}
${words('隔壁版的戰地記者也在改字。她把「附帶損失」改成了那幾個人的名字。照規定超出兩行。|At the next desk the war correspondent replaced “collateral damage” with people’s names. She was two lines over.',
'我批了兩行。那是我第一次覺得權力很好用。|I gave her the lines. For the first time I was glad to have the power.')}
</section>
${part(7,'OPEN DOORS','ink')}
${words('董事長約我喝咖啡。他讀過我每一篇談自由的社論，甚至背得出最後一句。|The chairman invited me for coffee. He’d read every editorial I wrote about freedom. He could even recite the last line.')}
${cue(15,'fare','你可以離開。房租、照護、收入、醫療、年資和押金，哪一筆肯留在原地？|You can leave. Rent, care, income, treatment, seniority and the deposit. Which of them will stay behind?','<b>'+t('你可以離開|You can leave')+'</b>'+pile(['房租|RENT','照護|CARE','收入|WAGES','醫療|HEALTH','年資|TENURE','押金|DEPOSIT']))}
${words('他替我開著門。很有耐性。光是想起母親下個月的看護費，我就讓他舉著手白等了好一陣子。|He held the door. Patiently. Thinking about next month’s care bill for Mother alone kept his arm in the air quite some time.',
'我坐回去。他終於可以把手放下來，在會議紀錄上寫，<strong>本人自願留任。</strong>|I sat down. At last he could lower his hand and enter in the minutes, <strong>stayed of his own free will.</strong>')}
${cue(13,'erode','自由。門把上沒有鎖，帳單上也沒有門把。|Freedom. No lock on the door. No handle on the bill.','<b>'+t('自由|FREE')+'</b><div></div>',feel)}
${words('過了幾天，辭職的新人問我要不要一起辦報。她拿出了房東同意分租的信，和一張輪班表。|A few days later the reporter asked me to start a paper with her. She brought a landlord’s consent to sublet and a rota.',
'那扇門的寬度，居然可以用兩張紙改變。|It turns out two sheets of paper can change the width of a door.')}
</section>
${part(8,'PROOF COPY','paper')}
${words('新報紙的第一封讀者來信，署名上帝。|The first letter to our new paper was signed God.')}
<blockquote>${t('「貴報昨日刊登本人的旨意，煩請寄來本人簽字的那份。」|“You printed my wishes yesterday. Kindly send me the copy I signed.”')}</blockquote>
${words('我回信請祂提出身分證明。對方寄來一本書。很不巧，那本書也是我們印的。|I asked for identification. He sent a book. Unfortunately we had printed that too.',
'校對員問祂可不可以自己寫一段。我說，當然。|The proofreader asked if He could write His own paragraph. Of course, I said.')}
<div class="prohibit">${letters('請勿自行發揮|STICK TO THE SCRIPT')}</div>
${words('我這才認出老師的筆跡。她的字這些年越來越像我的。|I recognised my teacher’s handwriting. Over the years it had come to look remarkably like mine.',
'我年輕時的初戀是薩特。別人送花，我把他藏在桌下，遇到討厭的同事便偷偷翻兩頁。那時我對別人的凝視很有研究，對自己這雙眼睛就疏忽多了。|My first love was Sartre. Other people sent flowers. I kept him under my desk and read a page when a colleague got on my nerves. I was an expert on other people’s gaze. I paid rather less attention to my own.')}
<div class="pend"><span>${t('痛苦|Pain')}</span><b>${t('明天|Tomorrow')}</b><span>${t('無聊|Boredom')}</span></div>
${words('至於叔本華，我一直嫌他樂觀。我的鐘擺從痛苦擺到無聊，半路還得停下來，替明天寫一篇充滿希望的社論。|Schopenhauer always struck me as an optimist. Halfway between pain and boredom my pendulum has to stop and write a hopeful editorial for tomorrow.',
'那晚我寫到一半，門鈴響了。|That night, halfway through the editorial, the bell rang.')}
</section>
${part(9,'ERRATUM','ink')}
${words('是她。還是那家救濟站的飯盒。她說照片的事很抱歉，問我母親還吃不吃蔥。|It was her. Same kitchen, same dinner box. She apologised for the photograph and asked if Mother still ate spring onions.',
'這次她把飯放在門口，走了。|This time she left the meal at the door and went home.')}
${cue(16,'xray','她拍照，我寫她愛慕虛榮。她沒拍照，我寫她更擅長偽裝。我先寫好了結論。|She took a picture. Vanity. She didn’t. Better acting. I had written the verdict first.','<div>'+t('她拍照<br>她沒拍照|A photo<br>No photo')+'</div><div>'+t('虛榮<br>更會演|Vanity<br>Better acting')+'</div>',feel)}
${words('她拍照，我寫她虛榮。她不拍照，我寫她更會演。|A picture proved her vanity. No picture proved she was a better actress.',
'我的文章比她的攝影機高明得多。無論她站在哪裡，都能把她拍成我想要的樣子。|My column was a far better camera than hers. Wherever she stood I could get exactly the picture I wanted.',
'母親打開飯盒。<strong>「她還記得。」</strong>|Mother opened the box. <strong>“She remembered.”</strong>',
'我知道那張照片未經我同意便配上了一句話。我不知道她那天在想什麼。這兩句話，竟然花了我這麼多年才學會分開寫。|I know I never approved the caption. I don’t know what she was thinking that day. It took me years to write those two sentences separately.')}
<div class="correction">
<small>${t('本刊最後一次擅自配字　／　讀者回執|ONE LAST UNAUTHORISED CAPTION　/　RECEIPT')}</small>
<div class="receipt"><span>${t('你已經|You have')}</span> <s>${t('同意|agreed')}</s><ins>${t('捲動|scrolled')}</ins></div>
<p id="trace"></p>
<p>${t('我替她寫了動機，又差點替你簽了名。|I wrote her motives for her. I nearly signed for you, too.')}</p>
</div>
</section>
<footer id="end"><small>${t('更正欄　／　留給本人|ERRATA　/　IN YOUR OWN HAND')}</small>
<div class="amend"><span>${t('本人|I')}</span> <span role="textbox" aria-label="${t('可改寫結語|Rewrite the ending')}" contenteditable="plaintext-only" id="line" spellcheck="false">${t('尚未同意|have yet to agree')}</span> <em>${t('。|.')}</em></div>
<p>${t('直接改寫底線上的字。回到封面看更正。重新整理後清除。|Write on the line. Return to the cover to see your change. Reload to clear.')}</p>
<div class="colophon"><a href="#start">The End <em>?</em>　↑</a><small>${t('依原作改編　／　虛構紀事　　ORDO|FICTION　/　ADAPTED FROM THE ESSAYS　　ORDO')}</small></div></footer>`
}
