// One fictional Saturday. Pipes separate the two authoring languages.
const edition=[
['smile','表情|The pose','THE PORTRAIT','06','紅框圈住笑容，衣領下是合照的隊伍。|A red frame around a smile. Below it, a class poses for a photograph.',[
['校刊封面　／　週六返校日|SCHOOL JOURNAL   /   SATURDAY','我很/樂意。|Glad to/be here.','攝影師說，再笑一下就可以走了。|The photographer said we could go after one more smile.'],
['同一張照片　／　退後三步|SAME PRINT   /   THREE STEPS BACK','我有/照做。|I did/as told.','這句話可以和上一句同時成立。|Both sentences could be true.']]],
['roll','點名|Roll call','THE ROLL','15','密集的傘陣中有一把紅傘。|One red umbrella in a sea of umbrellas.',[
['週一校刊　／　待核稿|MONDAY   /   UNVERIFIED COPY','92.5%','全班有這麼多人，自願回來。|This many came back willingly.'],
['原始資料　／　點名簿|SOURCE   /   ATTENDANCE','37 / 40','三十七個名字旁邊有勾。點名的人只問了「在不在」。|Thirty-seven ticks. The only question was “Are you here?”'],
['比對意願單　／　同一班|CROSS-CHECK   /   SAME CLASS','9','九個勾選「不願意」的人，那天也來了。|Nine people who marked “no” came too.']]],
['vote','空白|The blanks','THE DENOMINATOR','08','兩名居民在分層的會場隔桌相望。|Two residents face each other across a layered assembly.',[
['意願單　／　四十份|SURVEY   /   40 FORMS','50%','二十人願意，十人不願意，十人沒填。|Twenty said yes. Ten said no. Ten left it blank.'],
['排除空白　／　三十份|EXCLUDE BLANKS   /   30 REPLIES','66.7%','沒有一個人改變心意。編輯只拿走了十張紙。|Nobody changed their mind. The editor just took ten sheets away.'],
['把空白放回來　／　四十份|RESTORE BLANKS   /   ALL 40','20 / 40','如果問的是全班，沒填的人該放在哪裡？|If we mean the whole class, where do the silences go?']]],
['voice','回音|Echo','THE CHORUS','20','車站的長椅兩端各有一人。|Two people at opposite ends of a station bench.',[
['班級群組　／　週五 21:03|CLASS CHAT   /   FRI 21:03','大家都會來。|Everyone’s going.','第一個人說，聽說的。|The first person said they’d heard it somewhere.'],
['同一句話　／　轉傳十二次|SAME MESSAGE   /   12 FORWARDS','大家都會來。|Everyone’s going.','十二個帳號，只有一個出處。|Twelve accounts. One source.'],
['回到第一封訊息|BACK TO THE FIRST MESSAGE','聽說。|I heard.','也有人因為收到轉傳，才知道集合時間。|For some, the forward was how they found out when to meet.']]],
['road','路程|The journey','THE OPEN DOOR','17','拱橋兩側的階梯與自行車繞行的紅線。|Stairs over a bridge and a red bicycle detour.',[
['同一張通知　／　08:00 集合|ONE NOTICE   /   MEET AT 08:00','門開著。|It’s open.','七點半出門。過橋十五分鐘，走平路繞行四十五分鐘。|Leave at 7:30. Fifteen minutes over the steps, forty-five by the level route.'],
['七號的路　／　推著推車|NO. 07   /   PUSHING A CART','08:15','七號走平路，遲到十五分鐘。點名簿已經收走。|No. 07 took the level route, fifteen minutes late. The register was gone.'],
['另一種安排　／　推遲點名|ALTERNATIVE   /   LATER ROLL CALL','08:20','七號趕得上了。八點十分就得去上班的人呢？|No. 07 makes the roll. What about the person due at work by 8:10?']]],
['clock','時間|Borrowed time','THE CLOCK','10','鬧鐘裡有人縫衣、勞動、照料家人。|People sew, work and care for family inside a clock.',[
['週六　／　原定 08:00 – 10:00|SATURDAY   /   08:00 – 10:00','兩小時。|Two hours.','班上每個人都獻出了兩小時。這句話也寫在校刊裡。|“Everyone gave two hours.” Another line from the journal.'],
['七號的便條　／　07:30 – 10:45|NO. 07’S NOTE   /   07:30 – 10:45','三小時/十五分。|Three hours,/fifteen.','來回各四十五分，在場一小時四十五分。|Forty-five minutes each way. One hour and forty-five minutes there.'],
['便條背面　／　代班|ON THE BACK   /   COVER','還有她。|And her.','「姊，謝謝妳替我顧店。下週換我。」|“Thanks for covering the shop, sis. I’ll take next week.”']]],
['merit','評價|Merit','THE MEASURE','07','一把紅色量尺橫跨兩支長短不同的鉛筆。|A red rule spans two pencils of different lengths.',[
['志工推薦　／　按時報到優先|VOLUNTEER NOMINATION   /   PUNCTUALITY','準時|On time','有人在八點打開了門。沒有人準時到，整班就得在外面等。|Someone opened the door at eight. Without them, the whole class would wait.'],
['同一份記錄　／　以搬運量排序|SAME RECORD   /   SORT BY LOAD','搬運|Loads','七號帶來推車。一趟能搬四箱。|No. 07 brought the cart. Four boxes a trip.'],
['兩種工作　／　一個名額|TWO JOBS   /   ONE PLACE','誰第一？|Who wins?','為什麼我們只準備了一張獎狀？|Why did we print just one certificate?']]],
['aid','善意|The gift','THE GIFT','24','天平兩端分別承載社群和一個家庭。|A community and a household occupy opposite pans.',[
['募集公告　／　紙箱二十四只|COLLECTION   /   24 BOXES','收到了。|Delivered.','捐贈名單上有每一位出資人的名字。公開帳目讓人知道東西送到了哪裡。|Every donor appears in the ledger. The trail shows where the boxes went.'],
['收件人來信　／　第二段|RECIPIENT’S LETTER   /   § 2','收到了。|Delivered.','「東西都收到了。可以把我家的照片拿下來嗎？」|“Everything arrived. Could you take down the picture of our house?”'],
['修訂稿　／　地址與照片撤下|REVISION   /   ADDRESS AND IMAGE WITHHELD','仍可查帳。|Still on file.','留下數量與簽收紀錄。誰可以打開那份有名字的原件？|Keep the count and the receipt. Who gets to see the signed original?']]],
['history','沿用|Precedent','THE ARCHIVE','03','戴眼鏡的人執筆，筆下延伸著樓梯。|A writer’s pen trails down a staircase.',[
['舊會議紀錄　／　節錄|MINUTES   /   EXCERPT','八點點名。|Roll at eight.','今年的班長照抄了去年的第一行。|This year’s class rep copied the first line of last year’s minutes.'],
['展開摺痕　／　下一行|OPEN THE FOLD   /   NEXT LINE','校車八點/零五分開。|Bus departs/at 8:05.','那年得清點乘客。今年，活動就在校內。|They needed a head count for the bus. This year the event was on campus.'],
['班長的鉛筆字　／　尚未表決|IN PENCIL   /   NOT YET VOTED ON','改成簽退？|Sign out?','要是有人提早走，明年的七號又會是誰？|If someone leaves early, who becomes next year’s No. 07?']]],
['proof','回看|Proof','THE SECOND PRINT','06','封面再現，紅框仍然停在嘴邊。|The cover returns. The red frame still surrounds the smile.',[
['本刊勘誤　／　返校日|CORRECTION   /   SATURDAY','37 人/點名時在場。|37 present/at roll call.','七號來晚了，沒有被算進去。另兩位缺席者後來有沒有來，資料沒有說。|No. 07 came late and wasn’t counted. The record is silent about the other two.'],
['這件作品　／　也剪了一次|THIS WORK   /   ANOTHER CUT','我先讓你/看了笑容。|I showed you/the smile first.','我又挑出九位說不卻到場的人。還有十八位說願意，也準時來了。|I singled out nine who said no but came. Eighteen said yes and were there too.'],
['再看一次　／　同一個人|LOOK AGAIN   /   SAME PERSON','我很/樂意。|Glad to/be here.','照片裡的我，沒有告訴你我勾了哪一格。|I never told you which box I ticked.']]]]

const versos=[
['14','相片背面|On the print','「照片可以用。那句話是誰寫的？」|“Use the photograph. Who wrote the caption?”'],
['13','校刊編輯|Desk editor','我拿到的時候，檔名就叫「自願參加名單」。|When I got it, the file was already called “Volunteers”.'],
['08','空白表格|The form','表上只有「願意」和「不願意」。沒有「我還不知道」。|The form offered yes and no. No space for “I don’t know yet”.'],
['19','訊息撤回之前|Before the recall','「大家都會來嗎？」轉到我這裡的時候，問號已經掉了。|“Is everyone coming?” By the time it got to me, the question mark was gone.'],
['09','七號的路|No. 07’s route','「要是有人在橋那頭借我一台車，我就不用推過來了。」|“Lend me a cart on the other side and I can take the steps.”'],
['18','店裡的時鐘|Shop clock','「沒關係，今天本來就沒有打算出門。」|“It’s all right. I wasn’t planning to go out today.”'],
['16','值班記錄|Duty log','十一號開門。二十三號指路。七號搬箱。每個人都在別人的工作裡。|No. 11 unlocked the door. No. 23 gave directions. No. 07 moved boxes. Each job made room for another.'],
['21','便條|A note','「我想親自道謝。地址只給送貨的人就好。」|“I’d like to thank them in person. Only the driver needs my address.”'],
['02','前任班長|Last year’s rep','「我也抄了上一屆的。他們搭不搭車，我不清楚。」|“I copied the year before. I don’t know if they took a bus.”'],
['23','校刊最後一頁|The last page','她允許刊登照片。她沒有看過封面。|She agreed to the photograph. She never saw the cover.']]

