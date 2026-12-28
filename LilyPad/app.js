(function(){
'use strict';
document.documentElement.dir='rtl';document.documentElement.lang='he';

var DEV_KEY='luchot-device-v1', LOCAL_KEY='luchot-v3';
var $=function(s,r){return (r||document).querySelector(s)};
var uid=function(){return Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var each=function(list,fn){Array.prototype.forEach.call(list,fn)};
var COLORS=[['yellow','אנשים'],['green','פעולות'],['orange','חפצים'],['blue','תיאורים'],['pink','חברתי'],['purple','שאלות'],['red','עצירה ושלילה'],['gray','אחר']];
var COLORKEYS=COLORS.map(function(c){return c[0]});

var EMOJIS=('🙋 אני|👉 אתה הצבעה|👩 אמא אישה|👨 אבא גבר|👵 סבתא|👴 סבא|👧 ילדה|👦 ילד|👶 תינוק|🧑‍🏫 מורה גננת|👫 חברים|🤲 רוצה|🚫 לא אסור|✅ כן|✋ עצור די|🆘 עזרה|🙏 בבקשה|💛 תודה|👋 שלום להתראות|❤️ אוהב לב|🚶 הולך ללכת|🏃 רץ לרוץ|🧸 משחק לשחק|📖 ספר לקרוא|🎵 שיר מוזיקה|📺 טלוויזיה|📱 טלפון|🎨 לצייר ציור|🚿 מקלחת|🚽 שירותים|🪥 לצחצח שיניים|👕 חולצה בגד|👟 נעליים|🛏️ מיטה לישון|🧼 לשטוף ידיים סבון|😊 שמח|😢 עצוב בוכה|😠 כועס|😨 מפחד|😴 עייף ישן|🤕 כואב|😐 משעמם|🤩 מתרגש|😋 טעים|🥳 מסיבה חגיגה|😍 אוהב|🤒 חולה חום|🤗 חיבוק|🍎 תפוח|🍌 בננה|🍇 ענבים|🍓 תות|🍊 תפוז|🍉 אבטיח|🥕 גזר|🥒 מלפפון|🍅 עגבנייה|🥔 תפוח אדמה|🍞 לחם|🧀 גבינה|🥚 ביצה|🍕 פיצה|🍔 המבורגר|🍟 צ׳יפס|🍝 פסטה|🍚 אורז|🍲 מרק|🥣 דגנים קערה|🍪 עוגייה|🍫 שוקולד|🍦 גלידה|🍰 עוגה|🥛 חלב|💧 מים|🥤 משקה|🧃 מיץ|☕ קפה|🍽️ לאכול צלחת|🥄 כף|🍴 סכין מזלג|🏠 בית|🏫 בית ספר|🌳 גן פארק|🛒 חנות קניות|🏥 רופא בית חולים|🚗 מכונית|🚌 אוטובוס|🌞 שמש|🌧️ גשם|🌙 לילה|🐶 כלב|🐱 חתול|🐟 דג|🐦 ציפור|🐴 סוס|⏰ שעון זמן|➕ עוד|➖ פחות|❓ שאלה מה|⭐ כוכב|🎂 יום הולדת|🎁 מתנה|⚽ כדור').split('|').map(function(s){var i=s.indexOf(' ');return [s.slice(0,i),s.slice(i+1)]});

/* ---------- templates ---------- */
var TPL={
  main:{name:'ראשי',cols:4,c:[['אני','🙋','yellow'],['אתה','👉','yellow'],['רוצה','🤲','green'],['לא','🚫','red'],['כן','✅','pink'],['עוד','➕','blue'],['עזרה','🆘','red'],['די','✋','red'],['בבקשה','🙏','pink'],['תודה','💛','pink'],['שלום','👋','pink'],['אוהב','❤️','green'],['ללכת','🚶','green'],['לשחק','🧸','green'],['לאכול','🍽️','green'],['לשתות','🥤','green'],['אוכל','🍎','orange','@food'],['רגשות','😊','blue','@feel'],['מקומות','🏠','orange','@places'],['אנשים','👫','yellow','@people']]},
  food:{name:'אוכל ושתייה',cols:4,c:[['מים','💧','orange'],['חלב','🥛','orange'],['מיץ','🧃','orange'],['לחם','🍞','orange'],['תפוח','🍎','orange'],['בננה','🍌','orange'],['פיצה','🍕','orange'],['פסטה','🍝','orange'],['אורז','🍚','orange'],['מרק','🍲','orange'],['ביצה','🥚','orange'],['גבינה','🧀','orange'],['עוגייה','🍪','orange'],['שוקולד','🍫','orange'],['גלידה','🍦','orange'],['עוגה','🍰','orange']]},
  feel:{name:'רגשות',cols:3,c:[['שמח','😊','blue'],['עצוב','😢','blue'],['כועס','😠','blue'],['מפחד','😨','blue'],['עייף','😴','blue'],['כואב לי','🤕','red'],['משעמם לי','😐','blue'],['מתרגש','🤩','blue'],['חולה','🤒','red']]},
  places:{name:'מקומות',cols:3,c:[['בית','🏠','orange'],['גן','🌳','orange'],['בית ספר','🏫','orange'],['חנות','🛒','orange'],['שירותים','🚽','orange'],['רופא','🏥','orange'],['מקלחת','🚿','orange'],['חדר שינה','🛏️','orange'],['מכונית','🚗','orange']]},
  people:{name:'אנשים',cols:3,c:[['אמא','👩','yellow'],['אבא','👨','yellow'],['סבתא','👵','yellow'],['סבא','👴','yellow'],['אחות','👧','yellow'],['אח','👦','yellow'],['מורה','🧑‍🏫','yellow'],['חברים','👫','yellow'],['תינוק','👶','yellow']]}
};
TPL.daily={name:'שגרת יום',cols:3,c:[['לקום','⏰','green'],['לצחצח שיניים','🪥','green'],['להתלבש','👕','green'],['ארוחת בוקר','🥣','orange'],['לגן או לבית ספר','🏫','orange'],['לשחק','🧸','green'],['ארוחת צהריים','🍽️','orange'],['מקלחת','🚿','green'],['ארוחת ערב','🍲','orange'],['ללכת לישון','🛏️','green']]};
TPL.clothes={name:'בגדים',cols:3,c:[['חולצה','👕','orange'],['מכנסיים','👖','orange'],['שמלה','👗','orange'],['נעליים','👟','orange'],['גרביים','🧦','orange'],['כובע','🧢','orange'],['מעיל','🧥','orange'],['משקפיים','👓','orange'],['בגד ים','🩱','orange']]};
TPL.body={name:'גוף',cols:3,c:[['ראש','🧑','yellow'],['עיניים','👁️','yellow'],['אוזניים','👂','yellow'],['אף','👃','yellow'],['פה','👄','yellow'],['שיניים','🦷','yellow'],['יד','✋','yellow'],['רגל','🦶','yellow']]};
TPL.play={name:'משחקים',cols:3,c:[['כדור','⚽','orange'],['מכונית','🚗','orange'],['קוביות','🧱','orange'],['פאזל','🧩','orange'],['בלון','🎈','orange'],['לצייר','🎨','green'],['לשיר','🎵','green'],['לקרוא ספר','📖','green'],['טאבלט','📱','orange']]};
TPL.a_pets={name:'חיות בית',cols:4,c:[['כלב','🐶','orange'],['חתול','🐱','orange'],['ארנב','🐰','orange'],['אוגר','🐹','orange'],['עכבר','🐭','orange'],['דג זהב','🐠','orange'],['תוכי','🦜','orange'],['צב','🐢','orange'],['גור כלבים','🐕','orange'],['חתלתול','🐈','orange']]};
TPL.a_farm={name:'חיות משק',cols:4,c:[['פרה','🐄','orange'],['סוס','🐴','orange'],['חמור','🫏','orange'],['כבשה','🐑','orange'],['עז','🐐','orange'],['חזיר','🐖','orange'],['תרנגול','🐓','orange'],['תרנגולת','🐔','orange'],['אפרוח','🐥','orange'],['ברווז','🦆','orange'],['הודו','🦃','orange'],['ביצה','🥚','orange']]};
TPL.a_wild={name:'ספארי וג׳ונגל',cols:4,c:[['אריה','🦁','orange'],['נמר','🐯','orange'],['פיל','🐘','orange'],['ג׳ירפה','🦒','orange'],['זברה','🦓','orange'],['קוף','🐵','orange'],['גורילה','🦍','orange'],['היפופוטם','🦛','orange'],['קרנף','🦏','orange'],['תנין','🐊','orange'],['גמל','🐪','orange'],['קנגורו','🦘','orange']]};
TPL.a_forest={name:'יער',cols:4,c:[['דוב','🐻','orange'],['שועל','🦊','orange'],['זאב','🐺','orange'],['צבי','🦌','orange'],['קיפוד','🦔','orange'],['סנאי','🐿️','orange'],['בונה','🦫','orange'],['עטלף','🦇','orange'],['ינשוף','🦉','orange'],['פנדה','🐼','orange'],['דביבון','🦝','orange'],['בואש','🦨','orange']]};
TPL.a_sea={name:'חיות ים',cols:4,c:[['דג','🐟','orange'],['כריש','🦈','orange'],['לווייתן','🐳','orange'],['דולפין','🐬','orange'],['תמנון','🐙','orange'],['סרטן','🦀','orange'],['מדוזה','🪼','orange'],['כלב ים','🦭','orange'],['פינגווין','🐧','orange'],['שרימפס','🦐','orange'],['צדפה','🐚','orange'],['צפרדע','🐸','orange']]};
TPL.a_birds={name:'ציפורים',cols:4,c:[['ציפור','🐦','orange'],['יונה','🕊️','orange'],['תוכי','🦜','orange'],['ינשוף','🦉','orange'],['נשר','🦅','orange'],['טווס','🦚','orange'],['פלמינגו','🦩','orange'],['ברבור','🦢','orange'],['פינגווין','🐧','orange'],['אפרוח','🐥','orange'],['ברווז','🦆','orange'],['קן','🪺','orange']]};
TPL.a_bugs={name:'חרקים וזוחלים',cols:4,c:[['פרפר','🦋','orange'],['דבורה','🐝','orange'],['נמלה','🐜','orange'],['חיפושית','🪲','orange'],['פרת משה רבנו','🐞','orange'],['זבוב','🪰','orange'],['יתוש','🦟','orange'],['עכביש','🕷️','orange'],['שבלול','🐌','orange'],['תולעת','🪱','orange'],['נחש','🐍','orange'],['לטאה','🦎','orange']]};
TPL.a_dino={name:'דינוזאורים',cols:4,c:[['דינוזאור','🦖','orange'],['טירנוזאורוס','🦖','orange'],['ברכיוזאורוס','🦕','orange'],['ביצת דינוזאור','🥚','orange'],['עצם','🦴','orange'],['הר געש','🌋','orange']]};
TPL.animals={name:'חיות',cols:4,sub:['a_pets','a_farm','a_wild','a_forest','a_sea','a_birds','a_bugs','a_dino'],c:[['חיות בית','🏠','orange','@a_pets'],['חיות משק','🚜','orange','@a_farm'],['ספארי וג׳ונגל','🌴','orange','@a_wild'],['יער','🌲','orange','@a_forest'],['חיות ים','🌊','orange','@a_sea'],['ציפורים','🐦','orange','@a_birds'],['חרקים וזוחלים','🐞','orange','@a_bugs'],['דינוזאורים','🦖','orange','@a_dino']]};
TPL.colors={name:'צבעים',cols:3,c:[['אדום','🔴','red'],['כחול','🔵','blue'],['צהוב','🟡','yellow'],['ירוק','🟢','green'],['כתום','🟠','orange'],['סגול','🟣','purple'],['חום','🟤','gray'],['שחור','⚫','gray'],['לבן','⚪','gray']]};
TPL.numbers={name:'מספרים',cols:5,c:[['אחד','1️⃣','blue'],['שניים','2️⃣','blue'],['שלושה','3️⃣','blue'],['ארבעה','4️⃣','blue'],['חמישה','5️⃣','blue'],['שישה','6️⃣','blue'],['שבעה','7️⃣','blue'],['שמונה','8️⃣','blue'],['תשעה','9️⃣','blue'],['עשרה','🔟','blue']]};
TPL.questions={name:'שאלות',cols:3,c:[['מה','❓','purple'],['איפה','📍','purple'],['מי','👤','purple'],['מתי','⏰','purple'],['למה','🤔','purple'],['כמה','🔢','purple'],['אפשר','🙏','purple'],['איך','❔','purple']]};
TPL.social={name:'ביטויים חברתיים',cols:3,c:[['שלום','👋','pink'],['להתראות','👋','pink'],['תודה','💛','pink'],['בבקשה','🙏','pink'],['סליחה','😔','pink'],['מה שלומך','🙂','pink'],['לא הבנתי','🤷','red'],['תחזור שוב','🔁','purple'],['חכה רגע','✋','red']]};
TPL.session={name:'בחדר הטיפולים',cols:4,c:[['רוצה','🤲','green'],['עוד','➕','blue'],['די','✋','red'],['סיימתי','✅','pink'],['הפסקה','⏸️','gray'],['עזרה','🆘','red'],['לשבת','🪑','green'],['לשחק','🧸','green']]};
TPL.meal={name:'ארוחה',cols:4,c:[['רעב','🤤','green'],['צמא','💧','green'],['עוד','➕','blue'],['די','✋','red'],['טעים','😋','pink'],['לא טעים','🤢','red'],['חם','♨️','blue'],['קר','🧊','blue'],['כף','🥄','orange'],['מזלג','🍴','orange'],['כוס','🥤','orange'],['צלחת','🍽️','orange'],['מפית','🧻','orange'],['סיימתי','✅','pink']]};
TPL.morning={name:'התארגנות בוקר',cols:3,c:[['לקום','⏰','green'],['שירותים','🚽','green'],['לצחצח שיניים','🪥','green'],['לשטוף פנים','🚿','green'],['להתלבש','👕','green'],['לסרק שיער','💇','green'],['ארוחת בוקר','🥣','orange'],['ילקוט','🎒','orange'],['נעליים','👟','orange'],['מעיל','🧥','orange'],['לצאת','🚪','green']]};
var EXTRA=['meal','morning','play','animals'];
var EXTRA_LINK={meal:['🍽️','orange'],morning:['🌅','green'],play:['🧸','green'],animals:['🐶','orange']};
var KIT=['main','food','feel','places','people'];
var LIBRARY=['meal','morning','session','social','questions','daily','play','clothes','body','animals','colors','numbers','food','feel','places','people','main'];

/* ---------- state ---------- */
var data={children:{},boards:{},images:{}};
var ui={mode:'use',kid:null,cur:null,stack:[],sentence:[],loading:true,slow:false,auth:'local',offline:false};
var cloud={on:false,fs:null,auth:null,user:null,unsubs:[],fromCache:{},gen:0,kidSubs:{},seen:{},kidP:{}};
var dev=(function(){var d={rate:0.9,voice:'',speakOnTap:true,lockEdit:false,labelScale:1,infl:true,remoteSpeak:true,pin:'',role:'',hand:true};try{var r=JSON.parse(localStorage.getItem(DEV_KEY)||'null');if(r&&typeof r==='object')for(var k in d)if(k in r)d[k]=r[k]}catch(e){}return d})();
/* תפקיד המכשיר: 'adult' שותף שיח, 'child' הדובר, ריק כשעוד לא נבחר (מתנהג כמכשיר של ילד) */
function isAdult(){return dev.role==='adult'}
function roleName(){return dev.role==='adult'?'שותף שיח':dev.role==='child'?'דובר':''}
function setRole(r){dev.role=r;saveDev();ui.model=false;render();if(r==='adult'&&!cloud.on)toast('עבודה בכמה מכשירים דורשת חיבור לחשבון')}
function openRolePick(){
  modal('<h2>של מי המכשיר הזה?</h2><p class="help">הבחירה נשמרת במכשיר הזה. הלחיצות נרשמות בסטטיסטיקה לפי מי שלחץ: לחיצות במכשיר של שותף שיח נספרות כדוגמה, ולא כלחיצות של הדובר.</p>'+
    '<div class="rolepick" id="rpk"><button data-r="child" aria-pressed="'+(dev.role==='child')+'"><b>🗣️</b>דובר<small>הדמות הראשית, שמשתמשת בלוח כדי לדבר</small></button><button data-r="adult" aria-pressed="'+(dev.role==='adult')+'"><b>🤝</b>שותף שיח<small>מדגים, שואל ומשוחח עם הדובר</small></button></div>',
  function(el,close){$('#rpk',el).onclick=function(e){var t=e.target.closest('[data-r]');if(!t)return;setRole(t.dataset.r);close();toast('המכשיר הזה: '+roleName())}});
}
function saveDev(){try{localStorage.setItem(DEV_KEY,JSON.stringify(dev))}catch(e){}}

var clampCols=function(n){return Math.min(10,Math.max(2,Math.round(n)||4))};
function safeImg(s){s=String(s||'');return (/^img:[a-z0-9]+$/.test(s)||/^data:image\/(png|jpeg|gif|webp);base64,/.test(s))?s:''}
function imgSrc(s){if(!s)return '';if(s.indexOf('img:')===0){var r=data.images[s.slice(4)];return r?r.data:''}return s}
/* r: מיקום אזור בלוח סצנה, באחוזים: ימין-שמאל, למעלה, רוחב, גובה */
function normR(r){return Array.isArray(r)&&r.length===4&&r.every(function(v){return typeof v==='number'&&isFinite(v)})?r.map(function(v){return Math.max(0,Math.min(100,Math.round(v*10)/10))}):null}
function normCell(x,i){x=x||{};return {id:String(x.id||'c'+i),label:String(x.label||''),say:String(x.say||''),emoji:String(x.emoji||''),img:safeImg(x.img),color:COLORKEYS.indexOf(x.color)>=0?x.color:'gray',link:String(x.link||''),sf:x.sf?1:0,f:String(x.f||''),fs:String(x.fs||''),pm:String(x.pm||''),pf:String(x.pf||''),hid:x.hid?1:0,r:normR(x.r),aud:/^img:[a-z0-9]+$/.test(String(x.aud||''))?String(x.aud):''}}
var KINDS=['','schedule','firstthen','scene'];
function normBoard(id,d){d=d||{};return {id:id,childId:String(d.childId||''),name:String(d.name||'ללא שם'),cols:clampCols(+d.cols||4),order:+d.order||0,kind:KINDS.indexOf(d.kind)>=0?d.kind:'',bg:safeImg(d.bg),ret:d.ret?1:0,keep:d.keep===0?0:1,sl:d.sl===0?0:1,cells:(Array.isArray(d.cells)?d.cells:[]).map(normCell)}}
function normKid(id,d){d=d||{};return {id:id,name:String(d.name||'ללא שם'),home:String(d.home||''),order:+d.order||0,gender:d.gender==='f'||d.gender==='m'?d.gender:'',ownerUid:String(d.ownerUid||''),members:Array.isArray(d.members)?d.members.map(function(m){return String(m).trim().toLowerCase()}).filter(Boolean):[],viewers:Array.isArray(d.viewers)?d.viewers.map(function(m){return String(m).trim().toLowerCase()}).filter(Boolean):[],
  core:(Array.isArray(d.core)?d.core:[]).slice(0,16).map(normCell),coreCols:d.coreCols?Math.min(10,Math.max(2,Math.round(+d.coreCols)||6)):0,corePos:d.corePos==='bottom'?'bottom':'top',log:d.log===false?false:true,cs:d.cs==='border'?'border':'fill'}}
function normImage(id,d){d=d||{};var s=String(d.data||'');return {id:id,data:(/^data:image\/(png|jpeg|gif|webp);base64,/.test(s)||/^data:audio\/[a-z0-9.+-]+(;[^,;]+)*;base64,/i.test(s))?s:'',source:String(d.source||''),pid:String(d.pid||''),childId:String(d.childId||'')}}
var NORM={children:normKid,boards:normBoard,images:normImage};

var kidList=function(){return Object.keys(data.children).map(function(k){return data.children[k]}).sort(function(a,b){return a.order-b.order})};
var kidBoards=function(cid){return Object.keys(data.boards).map(function(k){return data.boards[k]}).filter(function(b){return b.childId===cid}).sort(function(a,b){return a.order-b.order})};
var board=function(){return ui.cur?data.boards[ui.cur]:null};
var kid=function(){return ui.kid?data.children[ui.kid]:null};
/* מי ששותף איתו ילד בהרשאת צפייה בלבד */
function myMail(){return cloud.on&&cloud.user&&cloud.user.email?cloud.user.email.toLowerCase():''}
function readOnly(k){return !!(cloud.on&&k&&k.ownerUid&&k.ownerUid!==cloud.user.uid&&(k.viewers||[]).indexOf(myMail())>=0)}
var edit=function(){return ui.mode==='edit'&&!!board()&&!readOnly(kid())};

/* מספר הגרסה: מוצג בתחתית ההגדרות. עולה בכל עדכון, יחד עם השם של המטמון בקובץ שירות הרקע */
var APP_VERSION=25;

/* ---------- persistence ---------- */
var timers={},lsT=0,warned=false;
function lsSave(){clearTimeout(lsT);lsT=setTimeout(function(){try{localStorage.setItem(LOCAL_KEY,JSON.stringify(data))}catch(e){if(!warned){warned=true;toast('אין מקום לשמור בדפדפן. השינויים יאבדו בסגירה.')}}},200)}
function docRef(coll,id){
  var db=cloud.fs;
  if(coll==='children')return db.collection('kids').doc(id);
  var o=data[coll][id],cid=o&&o.childId;
  return cid?db.collection('kids').doc(cid).collection(coll).doc(id):null;
}
/* מסמכי לוחות ותמונות מותרים בכללי האבטחה רק אחרי שמסמך הילד קיים, לכן כותבים אותו קודם */
function ensureKid(cid){
  if(cloud.seen[cid]||cloud.kidP[cid])return cloud.kidP[cid]||Promise.resolve();
  var k=data.children[cid];if(!k)return Promise.resolve();
  if(!k.ownerUid)k.ownerUid=cloud.user.uid;
  return cloud.kidP[cid]=cloud.fs.collection('kids').doc(cid).set(JSON.parse(JSON.stringify(k)));
}
function persist(coll,id){
  if(!cloud.on){lsSave();return}
  var k=coll+'/'+id;clearTimeout(timers[k]);
  timers[k]=setTimeout(function(){
    var obj=data[coll][id];if(!obj)return;
    if(readOnly(coll==='children'?obj:data.children[obj.childId]))return;
    if(coll==='children'&&!obj.ownerUid)obj.ownerUid=cloud.user.uid;
    var ref=docRef(coll,id);if(!ref)return;
    var go=function(){return ref.set(JSON.parse(JSON.stringify(obj)))};
    var p=coll==='children'?go():ensureKid(obj.childId).then(go);
    p.catch(function(){toast('השמירה בענן נכשלה')});
  },300);
}
function removeDoc(coll,id){
  var o0=data[coll][id];
  if(o0&&readOnly(coll==='children'?o0:data.children[o0.childId])){toast('יש לך הרשאת צפייה בלבד');return}
  var ref=cloud.on?docRef(coll,id):null;
  delete data[coll][id];
  if(!cloud.on){lsSave();return}
  clearTimeout(timers[coll+'/'+id]);
  if(ref)ref.delete().catch(function(){toast('המחיקה נכשלה')});
}
/* תמונות שייכות לילד אחד: כך אפשר לשתף ילד בלי לחשוף תמונות של אחרים */
function remapImg(images,ref,toKid,onNew){
  if(!ref||ref.indexOf('img:')!==0)return ref;
  var id=ref.slice(4),im=images[id];if(!im)return ref;
  if(im.childId===toKid)return ref;
  if(!im.childId){im.childId=toKid;onNew&&onNew(id);return ref}
  var ex=Object.keys(images).filter(function(k){var o=images[k];return o.childId===toKid&&o.data===im.data})[0];
  if(ex)return 'img:'+ex;
  var nid=uid();images[nid]={id:nid,data:im.data,source:im.source,pid:im.pid,childId:toKid};onNew&&onNew(nid);return 'img:'+nid;
}
var saveBoard=function(){var b=board();if(b)persist('boards',b.id)};
var saveKid=function(){var k=kid();if(k)persist('children',k.id)};

/* ---------- toast ---------- */
var t0=0;
function toast(msg){var t=$('#toast');t.innerHTML='<div>'+esc(msg)+'</div>';clearTimeout(t0);t0=setTimeout(function(){t.innerHTML=''},3200)}

/* ---------- speech ---------- */
var voices=[];
function loadVoices(){if('speechSynthesis' in window){voices=speechSynthesis.getVoices().filter(function(v){return /^(he|iw)/i.test(v.lang)})}}
loadVoices();
if('speechSynthesis' in window)speechSynthesis.onvoiceschanged=loadVoices;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__installEv=e});
/* תעתיק מאותיות לטיניות לעברית עם ניקוד, כדי שהקול העברי יקרא את ההגייה שנכתבה */
var L2H=(function(){
  var C=[['tch','צ׳'],['sh','שׁ'],['ts','צ'],['tz','צ'],['ch','ח'],['kh','ח'],['zh','ז׳'],['b','בּ'],['v','ב'],['g','ג'],['d','ד'],['h','ה'],['z','ז'],['t','ת'],['y','י'],['k','כּ'],['l','ל'],['m','מ'],['n','נ'],['s','ס'],['p','פּ'],['f','פ'],['r','ר'],['q','ק'],['c','כּ'],['j','ג׳'],['x','קס'],['w','ו']];
  var V={a:'\u05B7',e:'\u05B6',i:'\u05B4',o:'\u05B9'};
  function vowel(w,i){
    var v=w.charAt(i),out='';i++;
    if(v==='u'||(v==='o'&&w.charAt(i)==='o')){if(w.charAt(i)==='o'||w.charAt(i)==='u')i++;return [ 'ו\u05BC',i]}
    if(w.charAt(i)==='i'&&v!=='i'){i++;return [V[v]+(v==='o'?'ו':'')+'י',i]}
    if(w.charAt(i)===v)i++;
    out=V[v];if(v==='i'&&w.charAt(i)==='i')i++;
    return [out,i];
  }
  function word(w){
    w=w.toLowerCase().replace(/([bcdfghjklmnpqrstvwxyz])\1+/g,'$1');var i=0,out='';
    while(i<w.length){
      var ch=w.charAt(i),hit=null;
      for(var k=0;k<C.length;k++){if(w.substr(i,C[k][0].length)===C[k][0]){hit=C[k];break}}
      if(hit){out+=hit[1];i+=hit[0].length;if('aeiou'.indexOf(w.charAt(i))>=0&&i<w.length){var r=vowel(w,i);out+=r[0];i=r[1]}}
      else if('aeiou'.indexOf(ch)>=0){out+='א';var r2=vowel(w,i);out+=r2[0];i=r2[1]}
      else i++;
    }
    if(out.length>1){
      var last=out.charAt(out.length-1);
      if(last===V.e)out+='ה';
      else if(last===V.a)out=out.slice(0,-1)+'\u05B8ה';
      else if(last===V.i)out+='י';
      else if(/[כמנפצ]$/.test(out))out=out.slice(0,-1)+{'כ':'ך','מ':'ם','נ':'ן','פ':'ף','צ':'ץ'}[last];
    }
    return out;
  }
  return function(t){return String(t).replace(/[A-Za-z]+/g,word)};
})();
function latinToHeb(t){return L2H(t)}
function speak(text,done){
  var fin=function(){var f=done;done=null;f&&f()};
  if(!text){fin();return}text=latinToHeb(text);
  if(curAudio){try{curAudio.pause()}catch(e){}curAudio=null}
  if(!('speechSynthesis' in window)){toast('הדפדפן הזה לא תומך בהקראה');fin();return}
  try{
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text);u.lang='he-IL';
    var v=voices.filter(function(x){return x.voiceURI===dev.voice})[0]||voices[0];
    if(v)u.voice=v;u.rate=dev.rate;
    if(done){u.onend=fin;u.onerror=fin}
    speechSynthesis.speak(u);
  }catch(e){toast('ההקראה נכשלה');fin()}
}
/* הקלטות קול: תא עם הקלטה מנגן אותה במקום ההקראה של המכשיר */
var curAudio=null;
function audSrc(c){return c&&c.aud?imgSrc(c.aud):''}
function playAud(src,done){
  var fin=function(){var f=done;done=null;f&&f()};
  try{
    if(curAudio){try{curAudio.pause()}catch(e){}}
    if('speechSynthesis' in window)speechSynthesis.cancel();
    var a=new Audio(src);curAudio=a;
    a.onended=function(){if(curAudio===a)curAudio=null;fin()};
    a.onerror=function(){if(curAudio===a)curAudio=null;toast('ההקלטה לא מתנגנת במכשיר הזה');fin()};
    var p=a.play();if(p&&p.catch)p.catch(function(){toast('ההקלטה לא מתנגנת במכשיר הזה');fin()});
  }catch(e){fin()}
}
function sayCell(c){var s=audSrc(c);if(s)playAud(s);else speak(sayOf(c))}
function saySentence(cells){
  if(!cells.some(function(c){return audSrc(c)})){speak(cells.map(sayOf).join(' '));return}
  var i=0;(function next(){if(i>=cells.length)return;var c=cells[i++],s=audSrc(c);if(s)playAud(s,next);else speak(sayOf(c),next)})();
}
var FEM={'אתה':'את','אוהב':'אוהבת','שמח':'שמחה','עצוב':'עצובה','כועס':'כועסת','מפחד':'מפחדת','עייף':'עייפה','מתרגש':'מתרגשת','רעב':'רעבה','צמא':'צמאה','תחזור שוב':'תחזרי שוב','חכה רגע':'חכי רגע','מוכן':'מוכנה','לבד':'לבד'};
/* נטיות: [נקבה, רבים, רבות, הגייה בזכר, הגייה בנקבה]. ההגייה עם ניקוד רק כשהכתיב זהה ונשמע אחרת */
var INFL=(function(){var o={},s='רוצה:רוצה,רוצים,רוצות,רוֹצֶה,רוֹצָה|אוהב:אוהבת,אוהבים,אוהבות|הולך:הולכת,הולכים,הולכות|רץ:רצה,רצים,רצות,,רָצָה|משחק:משחקת,משחקים,משחקות,מְשַׂחֵק,מְשַׂחֶקֶת|שותה:שותה,שותים,שותות,שׁוֹתֶה,שׁוֹתָה|רואה:רואה,רואים,רואות,רוֹאֶה,רוֹאָה|עושה:עושה,עושים,עושות,עוֹשֶׂה,עוֹשָׂה|בונה:בונה,בונים,בונות,בּוֹנֶה,בּוֹנָה|בוכה:בוכה,בוכים,בוכות,בּוֹכֶה,בּוֹכָה|צריך:צריכה,צריכים,צריכות|יכול:יכולה,יכולים,יכולות|מחפש:מחפשת,מחפשים,מחפשות|יושב:יושבת,יושבים,יושבות|עומד:עומדת,עומדים,עומדות|ישן:ישנה,ישנים,ישנות,,יְשֵׁנָה|צוחק:צוחקת,צוחקים,צוחקות|מצייר:מציירת,מציירים,מציירות|שר:שרה,שרים,שרות,,שָׁרָה|קורא:קוראת,קוראים,קוראות|אוכל:אוכלת,אוכלים,אוכלות|מוכן:מוכנה,מוכנים,מוכנות|שמח:שמחה,שמחים,שמחות|עצוב:עצובה,עצובים,עצובות|כועס:כועסת,כועסים,כועסות|מפחד:מפחדת,מפחדים,מפחדות|עייף:עייפה,עייפים,עייפות|רעב:רעבה,רעבים,רעבות|צמא:צמאה,צמאים,צמאות|מתרגש:מתרגשת,מתרגשים,מתרגשות|חולה:חולה,חולים,חולות,חוֹלֶה,חוֹלָה|גדול:גדולה,גדולים,גדולות|קטן:קטנה,קטנים,קטנות|יפה:יפה,יפים,יפות,יָפֶה,יָפָה|טוב:טובה,טובים,טובות|חם:חמה,חמים,חמות|קר:קרה,קרים,קרות|חדש:חדשה,חדשים,חדשות|רטוב:רטובה,רטובים,רטובות|מלוכלך:מלוכלכת,מלוכלכים,מלוכלכות|נקי:נקייה,נקיים,נקיות|אתה:את,אתם,אתן|הוא:היא,הם,הן|ילד:ילדה,ילדים,ילדות|חבר:חברה,חברים,חברות';
  s.split('|').forEach(function(x){var p=x.split(':');o[p[0]]=p[1].split(',')});return o})();
/* אוכל בתור שם עצם (מזון) לא מקבל נטייה: רק כשהוא פועל בצבע ירוק */
function inflOf(c){var d=INFL[c.label];if(!d)return null;if(c.label==='אוכל'&&c.color!=='green')return null;return d}
function isFem(){var k=ui.kid&&data.children[ui.kid];return !!(k&&k.gender==='f')}
function femOf(c){var d=inflOf(c);return c.f||FEM[c.label]||(d&&d[0]!==c.label?d[0]:'')}
var lblOf=function(c){if(c.fx)return c.label;return isFem()&&femOf(c)?femOf(c):c.label};
var sayOf=function(c){if(c.fx)return c.say||c.label;var d=inflOf(c);return isFem()?(c.fs||(d&&d[4])||femOf(c)||c.say||c.label):(c.say||c.label)};
function formsOf(c){
  var d=inflOf(c)||[],f=c.f||d[0]||FEM[c.label]||'',pm=c.pm||d[1]||'',pf=c.pf||d[2]||'',out=[];
  if(!pm&&!pf&&!(f&&f!==c.label)&&!(c.fs||d[4]))return out;
  out.push({l:c.label,s:c.say||d[3]||'',t:'זכר'});
  if((f&&f!==c.label)||c.fs||d[4])out.push({l:f||c.label,s:c.fs||d[4]||'',t:'נקבה'});
  if(pm)out.push({l:pm,s:'',t:'רבים'});
  if(pf)out.push({l:pf,s:'',t:'רבות'});
  return out;
}

/* ---------- icons ---------- */
var ICON={
  folder:'<svg class="tab" viewBox="0 0 24 24" fill="currentColor"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.6l2 2.2h8.4A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>',
  pen:'<span class="pen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></span>'
};

/* ---------- render ---------- */
function symHTML(c){
  var s=imgSrc(c.img);
  if(s)return '<img src="'+esc(s)+'" alt="">';
  if(c.emoji)return esc(c.emoji);
  return '<span class="none">אין תמונה</span>';
}
function heatOf(key){
  if(!ui.heat)return '';
  var n=ui.heat.cells[key]||0,a=ui.heat.max?n/ui.heat.max:0;
  return '<span class="heatv" style="--ha:'+(n?(0.18+a*0.62).toFixed(2):0)+'">'+(n||'')+'</span>';
}
function cellHTML(c,core){
  var link=c.link&&data.boards[c.link],ed=edit();
  if(c.hid&&!ed){var b0=board();return (core||!b0||b0.keep!==0)?'<div class="cw"><div class="cell ghost" aria-hidden="true"></div></div>':''}
  var key=(core?'core':ui.cur)+'~'+c.id;
  return '<div class="cw"><button class="cell c-'+esc(c.color)+(c.hid?' hid':'')+'" '+(core?'data-core':'data-id')+'="'+esc(c.id)+'"'+(ed&&!core?' draggable="true"':'')+' aria-label="'+esc(lblOf(c))+(link?' (תיקייה)':'')+'">'+
    '<span class="sym">'+symHTML(c)+'</span><span class="lbl">'+esc(lblOf(c))+'</span>'+(link?ICON.folder:'')+(ed?(c.hid?'<span class="hidb" aria-label="מוסתר">🙈</span>':'')+(ui.hideMode&&!core?'':ICON.pen):'')+heatOf(key)+'</button></div>';
}
function kidCS(){var k=kid();return k&&k.cs==='border'?' cs-border':''}
function renderCore(){
  var k=kid(),b=board(),top=$('#coreTop'),bot=$('#coreBot');
  top.hidden=true;bot.hidden=true;top.innerHTML='';bot.innerHTML='';
  if(!k)return;
  var core=k.core||[],ed=edit();
  if(b&&!ed&&(b.kind==='schedule'||b.kind==='firstthen'))return;
  if(!core.length&&!ed)return;
  var el=k.corePos==='bottom'?bot:top;
  el.className='core grid'+kidCS();
  if(!core.length){el.hidden=false;el.style.setProperty('--cols',1);el.innerHTML='<button class="btn coreadd" data-coresetup="1">＋ הוספת שורת ליבה: מילים שמופיעות בכל הלוחות באותו מקום בדיוק</button>';return}
  var cols=k.coreCols||Math.min(8,Math.max(4,core.length));
  el.style.setProperty('--cols',cols);
  /* מעט מילים בשורה: התאים בגודל של תאי הלוח, ולא מתמתחים לכל הרוחב */
  var bc=b&&b.kind!=='scene'?b.cols:0;
  el.style.maxWidth='';el.style.marginInline='';
  if(bc&&cols<bc){var gw=$('#grid').clientWidth||el.parentNode.clientWidth;el.style.maxWidth=Math.round(gw*cols/bc+16)+'px';el.style.marginInline='0 auto'}
  var h=(ed?'<div class="corehead"><span>שורת ליבה: מופיעה בכל הלוחות של '+esc(k.name)+' באותו מקום</span><button class="btn" data-coresetup="1">הגדרות שורת ליבה</button></div>':'')+core.map(function(c){return cellHTML(c,true)}).join('');
  if(ed&&core.length<16)h+='<div class="cw"><button class="cell add" data-coreadd="1" aria-label="הוסף מילה לשורת הליבה"><span class="sym">+</span><span class="lbl">הוסף</span></button></div>';
  el.innerHTML=h;el.hidden=false;
}
function renderGrid(){
  var b=board(),g=$('#grid');
  renderCore();
  g.className='grid'+kidCS()+(ui.heat?' heatmode':'')+(ui.model?' modeling':'');
  if(!b){
    g.style.setProperty('--cols',1);
    g.innerHTML='<div class="emptyboard"><p>לילד הזה אין עדיין לוחות.</p><div class="row" style="justify-content:center;display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-kit="1">הוסף ערכה בסיסית</button><button class="btn" data-newboard="1">צור לוח ריק</button></div></div>';
    return;
  }
  var pre=heatBar(b)+(ui.hideMode&&edit()?'<div class="infobar">מצב הסתרה: לחיצה על תא מסתירה אותו או מחזירה אותו. התאים המוסתרים שומרים על המקום שלהם בלוח.<button class="btn" data-hidedone="1">סיום</button></div>':'');
  if(b.kind==='scene'){g.style.setProperty('--cols',1);g.innerHTML=pre+sceneHTML(b);return}
  if(!edit()&&(b.kind==='schedule'||b.kind==='firstthen')){g.style.setProperty('--cols',b.kind==='firstthen'?1:b.cols);g.innerHTML=schedHTML(b);return}
  g.style.setProperty('--cols',b.cols);
  var h=b.cells.map(function(c){return cellHTML(c)}).join('');
  if(edit()&&!ui.hideMode)h+='<div class="cw"><button class="cell add" data-add="1" aria-label="הוסף תא"><span class="sym">+</span><span class="lbl">הוסף תא</span></button></div>';
  else if(!b.cells.length)h='<div class="emptyboard">הלוח ריק. עבור למצב עריכה כדי להוסיף תאים.</div>';
  g.innerHTML=pre+h;
  reping();
}
/* אם הלוח מצטייר מחדש באמצע הבהוב של דוגמה, ממשיכים את ההבהוב מאותה נקודה */
var pingOn=null;
function reping(){
  var p=pingOn;if(!p||Date.now()>p.end||p.b!==ui.cur)return;
  var el=document.querySelector('#grid [data-id="'+CSS.escape(p.c)+'"]');if(!el||el.classList.contains(p.cls))return;
  el.style.animationDelay='-'+(Date.now()-p.start)+'ms';el.classList.add(p.cls);
  setTimeout(function(){el.classList.remove(p.cls);el.style.animationDelay=''},p.end-Date.now());
}
function renderSentence(){
  var s=$('#sentence');
  s.innerHTML=ui.sentence.length?ui.sentence.map(function(c){
    var im=imgSrc(c.img);
    return '<span class="chip">'+(im?'<img src="'+esc(im)+'" alt="">':(c.emoji?'<span class="e">'+esc(c.emoji)+'</span>':''))+esc(lblOf(c))+'</span>';
  }).join(''):'<span class="hint">הקש על תמונות כדי לבנות משפט</span>';
  s.scrollLeft=0;
  var empty=!ui.sentence.length;
  $('#btnSpeak').disabled=empty;$('#btnDel').disabled=empty;$('#btnClear').disabled=empty;
}
function syncLine(){
  if(!cloud.on)return '<div class="syncline"><span class="dot off"></span>מצב מקומי: הנתונים נשמרים בדפדפן הזה בלבד</div>';
  return '<div class="syncline"><span class="dot'+(ui.offline?' off':'')+'"></span>'+(ui.offline?'אין חיבור כרגע. השינויים נשמרים במכשיר ויסונכרנו כשהחיבור יחזור':'הנתונים נשמרים בענן ומסונכרנים בין מכשירים')+'</div>'+
    (cloud.user&&cloud.user.email?'<div class="syncline">מחובר בתור <bdi dir="ltr">'+esc(cloud.user.email)+'</bdi></div>':'');
}
/* מייל לא מאומת, ואין ילדים בבעלות המשתמש: כנראה משפחה ששיתפו איתה ילד */
function needVerify(){
  if(!cloud.on||!cloud.user||!cloud.user.email||cloud.user.emailVerified)return false;
  return !kidList().some(function(k){return k.ownerUid===cloud.user.uid});
}
function sendVerify(btn){
  var u=cloud.auth&&cloud.auth.currentUser;if(!u)return;if(btn)btn.disabled=true;
  u.sendEmailVerification({url:location.origin+location.pathname}).then(function(){
    if(btn){btn.disabled=false;btn.textContent='נשלח! אפשר לשלוח שוב'}toast('נשלח מייל אישור ל־'+u.email+'. כדאי לבדוק גם בספאם');
  },function(err){if(btn)btn.disabled=false;toast(err&&err.code==='auth/too-many-requests'?'כבר נשלח מייל. בדקו את תיבת הדואר, גם בספאם':'השליחה נכשלה. בדקו חיבור לאינטרנט')});
}
function checkVerify(quiet){
  var u=cloud.auth&&cloud.auth.currentUser;if(!u)return Promise.resolve(false);
  return u.reload().then(function(){
    var cu=cloud.auth.currentUser;
    if(cu&&cu.emailVerified){return cu.getIdToken(true).then(function(){stopVerifyPoll();closers.slice().forEach(function(c){c()});toast('המייל אושר. הלוחות נטענים');stopCloud();startCloud(cu);return true})}
    if(!quiet)toast('המייל עדיין לא אושר. פתחו את הקישור שנשלח למייל, ואז נסו שוב');
    return false;
  },function(){if(!quiet)toast('הבדיקה נכשלה. בדקו חיבור לאינטרנט');return false});
}
var vPoll=0;
function startVerifyPoll(){if(vPoll)return;vPoll=setInterval(function(){if(!needVerify()){stopVerifyPoll();return}if(document.visibilityState==='visible')checkVerify(true)},8000)}
function stopVerifyPoll(){clearInterval(vPoll);vPoll=0}
function openVerify(){
  if(!needVerify())return;
  var m=cloud.user.email;
  modal('<h2>צריך לאשר את כתובת המייל</h2>'+
    '<p>כדי לראות את הלוחות של הילד שלכם, צריך לאשר פעם אחת שהמייל <bdi dir="ltr"><b>'+esc(m)+'</b></bdi> שייך לכם.</p>'+
    '<ol class="steps"><li>לחצו על "שלחו לי מייל אישור".</li><li>פתחו את המייל שיגיע (אם הוא לא מופיע, בדקו בתיקיית הספאם) ולחצו על הקישור שבו.</li><li>חזרו לכאן. הלוחות ייטענו מעצמם תוך כמה שניות.</li></ol>'+
    '<p class="help">דרך קצרה יותר: להתנתק ולהיכנס שוב עם "קישור כניסה למייל" או עם חשבון גוגל של אותו מייל. ככה המייל מאושר מעצמו.</p>'+
    '<div class="actions"><button class="btn" id="vfOut">להתנתק ולהיכנס אחרת</button><button class="btn" id="vfChk">אישרתי</button><button class="btn primary grow" id="vfSend">שלחו לי מייל אישור</button></div>',
  function(el,close){
    $('#vfSend',el).onclick=function(){sendVerify(this)};
    $('#vfChk',el).onclick=function(){checkVerify(false)};
    $('#vfOut',el).onclick=function(){close();cloud.auth.signOut()};
  });
}
function renderKids(){
  var el=$('#kids');
  if(ui.loading){el.innerHTML='<div class="emptyboard">'+(ui.slow?'ההתחברות לנתונים לוקחת זמן. בודק חיבור לאינטרנט...':'טוען...')+'</div>';return}
  var ks=kidList(),h='';
  /* מי שנכנס עם סיסמה ולא אימת את המייל לא רואה ילדים ששותפו איתו (כך נקבע בכללי האבטחה) */
  if(needVerify()){
    if(!ui.verifyAsked){ui.verifyAsked=true;setTimeout(openVerify,250)}
    startVerifyPoll();
    h+='<div class="verifybox" role="status"><b>כדי לראות את הלוחות של הילד שלכם, צריך לאשר את כתובת המייל.</b>'+
      '<p>לחצו על "שלחו לי מייל אישור", פתחו את המייל (בדקו גם בספאם) ולחצו על הקישור. אחרי זה הלוחות ייטענו כאן מעצמם.</p>'+
      '<div class="row"><button class="btn primary" data-verify="send">שלחו לי מייל אישור</button><button class="btn" data-verify="check">אישרתי</button><button class="btn" data-verify="out">התנתקות</button></div></div>';
  }
  h+='<div class="kidgrid">'+ks.map(function(k){
    var n=kidBoards(k.id).length,ci=COLORKEYS[(k.name.charCodeAt(0)||0)%COLORKEYS.length];
    return '<div class="kidwrap"><button class="kid" data-open="'+esc(k.id)+'"><span class="av c-'+ci+'">'+esc(Array.from(k.name)[0]||'?')+'</span><span class="nm">'+esc(k.name)+'</span><span class="ct">'+n+(n===1?' לוח':' לוחות')+(cloud.on&&((k.ownerUid&&k.ownerUid!==cloud.user.uid)||k.members.length)?(readOnly(k)?' · צפייה':' · משותף'):'')+'</span></button>'+
      '<button class="btn icon kmore" data-more="'+esc(k.id)+'" aria-label="אפשרויות של '+esc(k.name)+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button></div>';
  }).join('')+'<button class="kid addkid" data-newkid="1"><span class="av plus">+</span><span class="nm">ילד חדש</span></button></div>';
  if(!ks.length)h+='<p class="help center">הוסף את הילד הראשון כדי להתחיל. מומלץ להשתמש בשם פרטי או בראשי תיבות בלבד.</p>';
  h+=syncLine();
  el.innerHTML=h;
}
function renderLogin(msg){
  var el=$('#login');
  var linkMode=!!(cloud.auth&&cloud.auth.isSignInWithEmailLink&&cloud.auth.isSignInWithEmailLink(location.href));
  if(linkMode){
    el.innerHTML='<h1>ליליפד</h1><form class="box" id="linkForm"><p class="help">כמעט שם. אשר את כתובת המייל שאליה נשלח הקישור.</p>'+
      '<label for="lkMail">כתובת מייל</label><input type="email" id="lkMail" autocomplete="username" inputmode="email" dir="ltr" required>'+
      '<p class="err" id="lkErr" role="alert">'+esc(msg||'')+'</p><button class="btn primary" type="submit" id="lkGo">כניסה</button></form>';
    var done=function(){try{history.replaceState(null,'',location.pathname)}catch(e){}};
    var go=function(mail){
      var b=$('#lkGo');b.disabled=true;
      cloud.auth.signInWithEmailLink(mail,location.href).then(function(){try{localStorage.removeItem('luchot-mail')}catch(e){}done()},function(err){
        b.disabled=false;$('#lkErr').textContent=(err&&err.code==='auth/invalid-action-code')?'הקישור פג תוקף או כבר נוצל. בקש קישור חדש.':'הכניסה נכשלה. בדוק שהמייל נכון.';
      });
    };
    var saved='';try{saved=localStorage.getItem('luchot-mail')||''}catch(e){}
    $('#lkMail').value=saved;
    $('#linkForm').onsubmit=function(e){e.preventDefault();go($('#lkMail').value.trim())};
    if(saved)go(saved);
    return;
  }
  el.innerHTML='<h1>ליליפד</h1><form class="box" id="loginForm" autocomplete="on">'+
    '<label for="lgMail">כתובת מייל</label><input type="email" id="lgMail" name="email" autocomplete="username" inputmode="email" dir="ltr" required>'+
    '<label for="lgPass">סיסמה</label><input type="password" id="lgPass" name="password" autocomplete="current-password" dir="ltr">'+
    '<p class="err" id="lgErr" role="alert">'+esc(msg||'')+'</p>'+
    '<button class="btn primary" type="submit" id="lgGo">כניסה עם סיסמה</button>'+
    '<button class="btn" type="button" id="lgForgot" style="border:0;background:none;color:var(--accent);min-height:36px;align-self:flex-start;padding:0">שכחתי את הסיסמה</button>'+
    '<p class="help" style="margin:14px 0 6px">אין סיסמה? אפשר להיכנס בלי:</p>'+
    '<button class="btn" type="button" id="lgLink">שלח לי קישור כניסה למייל</button>'+
    '<button class="btn" type="button" id="lgGoogle" style="margin-top:8px">כניסה עם חשבון גוגל</button>'+
    '<p class="help" style="margin-top:10px">מספיק להיכנס פעם אחת בכל מכשיר. אחר כך המכשיר נשאר מחובר עד שלוחצים על "התנתק" בהגדרות.</p></form>';
  var errBox=function(t){$('#lgErr').textContent=t};
  $('#loginForm').onsubmit=function(e){
    e.preventDefault();
    if(!$('#lgPass').value){errBox('כתוב סיסמה, או בחר כניסה בקישור או עם גוגל.');return}
    var b=$('#lgGo');b.disabled=true;errBox('');
    cloud.auth.signInWithEmailAndPassword($('#lgMail').value.trim(),$('#lgPass').value).catch(function(err){
      b.disabled=false;var c=err&&err.code||'';
      errBox(c==='auth/network-request-failed'?'אין חיבור לאינטרנט. כניסה ראשונה דורשת חיבור.':
        (c==='auth/too-many-requests'?'יותר מדי ניסיונות. נסה שוב בעוד כמה דקות.':'המייל או הסיסמה שגויים.'));
    });
  };
  $('#lgLink').onclick=function(){
    var mail=$('#lgMail').value.trim();
    if(!mail||mail.indexOf('@')<1){errBox('כתוב קודם את כתובת המייל שלך.');$('#lgMail').focus();return}
    var b=$('#lgLink');b.disabled=true;errBox('');
    cloud.auth.sendSignInLinkToEmail(mail,{url:location.origin+location.pathname,handleCodeInApp:true}).then(function(){
      try{localStorage.setItem('luchot-mail',mail)}catch(e){}
      errBox('');$('#lgErr').style.color='var(--ok,#1a7f37)';errBox('נשלח קישור למייל. פתח אותו במכשיר הזה כדי להיכנס. כדאי לבדוק גם בספאם.');b.disabled=false;
    },function(err){
      b.disabled=false;var c=err&&err.code||'';
      errBox(c==='auth/operation-not-allowed'?'כניסה בקישור עדיין לא מופעלת בפיירבייס.':c==='auth/unauthorized-continue-uri'?'הכתובת הזאת לא מאושרת בפיירבייס (Authorized domains).':c==='auth/network-request-failed'?'אין חיבור לאינטרנט.':'שליחת הקישור נכשלה.');
    });
  };
  $('#lgForgot').onclick=function(){
    var mail=$('#lgMail').value.trim();
    if(!mail||mail.indexOf('@')<1){errBox('כתוב קודם את כתובת המייל שלך, ואז לחץ שוב על "שכחתי את הסיסמה".');$('#lgMail').focus();return}
    var b=$('#lgForgot');b.disabled=true;errBox('');
    cloud.auth.sendPasswordResetEmail(mail,{url:location.origin+location.pathname}).then(function(){
      b.disabled=false;$('#lgErr').style.color='var(--ok,#1a7f37)';errBox('אם יש חשבון עם המייל הזה, נשלח אליו קישור לבחירת סיסמה חדשה. כדאי לבדוק גם בספאם.');
    },function(err){
      b.disabled=false;var c=err&&err.code||'';
      errBox(c==='auth/invalid-email'?'כתובת המייל לא תקינה.':c==='auth/network-request-failed'?'אין חיבור לאינטרנט.':c==='auth/too-many-requests'?'יותר מדי ניסיונות. נסה שוב בעוד כמה דקות.':'שליחת הקישור נכשלה.');
    });
  };
  $('#lgGoogle').onclick=function(){
    var pr=new firebase.auth.GoogleAuthProvider();errBox('');
    cloud.auth.signInWithPopup(pr).catch(function(err){
      var c=err&&err.code||'';
      if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'){cloud.auth.signInWithRedirect(pr);return}
      if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return;
      errBox(c==='auth/operation-not-allowed'?'כניסה עם גוגל עדיין לא מופעלת בפיירבייס.':c==='auth/unauthorized-domain'?'הכתובת הזאת לא מאושרת בפיירבייס (Authorized domains).':'הכניסה עם גוגל נכשלה.');
    });
  };
}
function isClean(){return !!ui.clean&&!!kid()&&!edit()}
function renderChrome(){
  var inKids=!kid(),cl=isClean();
  document.body.classList.toggle('clean',cl);
  $('#btnClean').hidden=inKids||edit();$('#cleanOut').hidden=!cl;
  $('#kids').hidden=!inKids;$('#grid').hidden=inKids;
  $('#appTitle').hidden=!inKids;
  $('#btnBoards').hidden=inKids;$('#seg').hidden=inKids;$('#btnKids').hidden=inKids;
  var b=board();
  var sched=!!(b&&(b.kind==='schedule'||b.kind==='firstthen'));
  $('#strip').hidden=inKids||edit()||sched;
  $('#editbar').hidden=inKids||!edit();
  $('#btnTimer').hidden=inKids;
  $('#btnModel').setAttribute('aria-pressed',String(!!ui.model));
  $('#btnModel').hidden=isAdult();
  $('#modelbar').hidden=inKids||!ui.model||edit()||isAdult();
  var rb=$('#btnRole');rb.hidden=inKids;rb.className='btn rolebadge r-'+(dev.role||'none');
  rb.innerHTML=(dev.role==='adult'?'🤝':dev.role==='child'?'🗣️':'❔')+'<span class="rt"> '+(roleName()||'של מי?')+'</span>';
  rb.setAttribute('aria-label','המכשיר הזה: '+(roleName()||'לא נבחר')+'. לחץ לשינוי');
  $('#btnHide').setAttribute('aria-pressed',String(!!ui.hideMode));
  $('#btnHeat').setAttribute('aria-pressed',String(!!ui.heat));
  var k=kid();
  $('#kidName').textContent=k?k.name:'';
  $('#boardTitle').textContent=b?b.name:'אין לוחות';
  $('#btnBack').hidden=inKids||!(ui.stack.length||(b&&k&&k.home&&b.id!==k.home));
  $('#cleanBack').hidden=!cl||$('#btnBack').hidden;
  $('#modeUse').setAttribute('aria-pressed',String(!edit()));
  $('#modeEdit').setAttribute('aria-pressed',String(edit()));
  $('#modeEdit').hidden=readOnly(k);
  if(edit()){
    var n=$('#bName');if(document.activeElement!==n)n.value=b.name;
    $('#colsVal').textContent=b.cols;
    $('#colsDec').disabled=b.cols<=2;$('#colsInc').disabled=b.cols>=10;
    var isHome=k.home===b.id;
    $('#btnHome').textContent=isHome?'לוח ראשי של הילד':'הגדר כלוח ראשי';$('#btnHome').disabled=isHome;
    var d=$('#btnDelBoard');d.classList.remove('armed');d.textContent='מחק לוח';
  }
}
function render(){
  document.documentElement.style.setProperty('--ls',dev.labelScale||1);
  var login=ui.auth==='login';
  $('#login').hidden=!login;$('#chrome').hidden=login;if(login){document.body.classList.remove('clean');$('#cleanOut').hidden=true;$('#cleanBack').hidden=true}
  if(login){$('#kids').hidden=true;$('#grid').hidden=true;$('#coreTop').hidden=true;$('#coreBot').hidden=true;return}
  if(!kid()){$('#coreTop').hidden=true;$('#coreBot').hidden=true}
  renderChrome();
  if(!kid())renderKids();else{renderSentence();renderGrid()}
}
function reconcile(){
  if(ui.kid&&!data.children[ui.kid]){ui.kid=null;ui.cur=null;ui.stack=[]}
  if(ui.kid){
    var k=kid();
    if(!ui.cur||!data.boards[ui.cur]||data.boards[ui.cur].childId!==ui.kid){
      var bs=kidBoards(ui.kid);ui.cur=(k.home&&data.boards[k.home]&&k.home)||(bs[0]&&bs[0].id)||null;ui.stack=[];
    }
    ui.stack=ui.stack.filter(function(x){return data.boards[x]});
  }
}

/* ---------- navigation ---------- */
function openKid(id){
  if(!data.children[id])return;
  ui.kid=id;ui.cur=null;ui.stack=[];ui.sentence=[];ui.mode='use';ui.heat=null;ui.model=false;ui.hideMode=false;ui.clean=false;reconcile();render();window.scrollTo(0,0);
  liveSub(id);
  /* פעם ראשונה במכשיר: לבחור אם הוא של הדובר או של שותף שיח */
  if(!dev.role)setTimeout(function(){if(kid()&&!dev.role&&!document.querySelector('.scrim'))openRolePick()},300);
}
function leaveKid(){flushLogs();liveSub(null);ui.kid=null;ui.cur=null;ui.stack=[];ui.sentence=[];ui.mode='use';ui.heat=null;ui.model=false;ui.hideMode=false;setClean(false);render()}
function go(id){if(!data.boards[id])return;ui.stack.push(ui.cur);ui.cur=id;render();window.scrollTo(0,0)}
function back(){var k=kid();ui.cur=ui.stack.length?ui.stack.pop():(k&&k.home);reconcile();render()}
function pick(id){ui.stack=[];ui.cur=id;render()}
function setMode(m){
  if(m==='edit'&&readOnly(kid())){toast('יש לך הרשאת צפייה בלבד');return}
  if(m==='use'){ui.hideMode=false;ui.unlock=0}else{ui.model=false}
  ui.mode=m;render();
}

/* ---------- grid interaction ---------- */
var suppress=0,lpFired=false,lpCancel=function(){};
function cellFrom(el){
  var k=kid();if(!el)return null;
  if(el.dataset.core!=null){var c=(k&&k.core||[]).filter(function(x){return x.id===el.dataset.core})[0];return c?{c:c,core:true}:null}
  var b=board();if(!b)return null;
  var c2=b.cells.filter(function(x){return x.id===el.dataset.id})[0];return c2?{c:c2,core:false}:null;
}
var CHOSEN_MS=1400;
function pulse(el,cls){
  if(!el)return;cls=cls||'chosen';
  if(cls==='chosen')each(document.querySelectorAll('.chosen'),function(x){x.classList.remove('chosen');x.style.animationDelay=''});
  if(cls==='chosen'){
    /* תא בקצה המסך זז מעט פנימה כשהוא גדל, כדי שלא ייחתך */
    var r=el.getBoundingClientRect(),ch=$('#chrome'),top=ch.offsetParent!==null||ch.offsetHeight?ch.getBoundingClientRect().bottom:0,px=r.width*.07+14,py=r.height*.07+14,vw=document.documentElement.clientWidth;
    el.style.setProperty('--dx',Math.round(Math.max(0,px-r.left)-Math.max(0,r.right+px-vw))+'px');
    el.style.setProperty('--dy',Math.round(r.top>=top-2?Math.max(0,top+py-r.top):0)+'px');
  }
  el.classList.remove(cls);el.style.animationDelay='';void el.offsetWidth;el.classList.add(cls);
  clearTimeout(el['_t'+cls]);el['_t'+cls]=setTimeout(function(){el.classList.remove(cls)},cls==='chosen'?CHOSEN_MS:2600);
}
function tapCell(c,el,core){
  var b=board();
  if(edit()){
    if(ui.hideMode&&!core){c.hid=c.hid?0:1;saveBoard();renderGrid();return}
    openEditor(c.id,{core:core});return;
  }
  if(ui.heat){var n=ui.heat.cells[(core?'core':ui.cur)+'~'+c.id]||0;toast(lblOf(c)+': '+n+' לחיצות ב־'+ui.heat.days+' הימים האחרונים');return}
  if(b&&!core&&(b.kind==='schedule'||b.kind==='firstthen')){schedTap(b,c);return}
  pulse(el);if(!core)pingOn={b:ui.cur,c:c.id,cls:'chosen',start:Date.now(),end:Date.now()+CHOSEN_MS};
  if(ui.model||isAdult()||kidBroadcast())sendPing(c,core);
  if(c.link&&data.boards[c.link]){if(c.sf){if(!isClean()){ui.sentence.push(c);renderSentence()}if(dev.speakOnTap||isClean())sayCell(c);logTap(c,core)}go(c.link);return}
  /* במצב רק סמלים שורת המשפט מוסתרת, ולכן לא נבנה משפט וכל לחיצה נשמעת */
  if(!isClean()){ui.sentence.push(c);ui.uttLogged=false;renderSentence()}
  if(dev.speakOnTap||isClean())sayCell(c);
  logTap(c,core);
  var k=kid();
  if(b&&b.ret&&!core&&(ui.stack.length||(k&&k.home&&b.id!==k.home))){var at=ui.cur;setTimeout(function(){if(ui.cur===at&&!edit())back()},1400)}
}
function onCellClick(e){
  if(Date.now()-suppress<500)return;
  if(lpFired){lpFired=false;return}
  if(e.target.closest('[data-kit],[data-newboard]')&&readOnly(kid())){toast('יש לך הרשאת צפייה בלבד');return}
  if(e.target.closest('[data-kit]')){addKit(ui.kid,true);return}
  if(e.target.closest('[data-newboard]')){openBoards();return}
  if(e.target.closest('[data-heatoff]')){ui.heat=null;render();return}
  if(e.target.closest('[data-hidedone]')){ui.hideMode=false;render();return}
  if(e.target.closest('[data-coresetup]')){if(readOnly(kid())){toast('יש לך הרשאת צפייה בלבד');return}openCoreSetup();return}
  if(e.target.closest('[data-coreadd]')&&edit()){openEditor(null,{core:true});return}
  if(e.target.closest('[data-schedreset]')){schedReset(board());return}
  if(e.target.closest('[data-timer]')){openTimer();return}
  if(e.target.closest('[data-scenebg]')){pickSceneBg(e.target.closest('[data-scenebg]').dataset.scenebg==='cam');return}
  var add=e.target.closest('[data-add]');
  if(add&&edit()){openEditor(null);return}
  var el=e.target.closest('[data-id],[data-core]');
  var hit=cellFrom(el);if(!hit)return;
  tapCell(hit.c,el,hit.core);
}
['#grid','#coreTop','#coreBot'].forEach(function(s){$(s).addEventListener('click',onCellClick)});
var rzT=0;window.addEventListener('resize',function(){clearTimeout(rzT);rzT=setTimeout(function(){if(kid())renderCore()},150)});
/* לחיצה ארוכה במצב שימוש: חלון נטיות (זכר, נקבה, רבים, רבות) */
(function(){
  var tm=0,sx=0,sy=0;
  lpCancel=function(){clearTimeout(tm);tm=0};
  function down(e){
    if(e.isPrimary===false){lpCancel();return}
    lpFired=false;clearTimeout(tm);
    if(edit()||ui.heat||!dev.infl)return;
    var el=e.target.closest('[data-id],[data-core]');var hit=cellFrom(el);if(!hit)return;
    var b=board();if(!hit.core&&b&&b.kind&&b.kind!=='scene')return;
    if(formsOf(hit.c).length<2)return;
    sx=e.clientX;sy=e.clientY;
    tm=setTimeout(function(){lpFired=true;try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}openForms(hit.c,hit.core)},520);
  }
  function move(e){if(tm&&(Math.abs(e.clientX-sx)>10||Math.abs(e.clientY-sy)>10))clearTimeout(tm)}
  function up(){clearTimeout(tm);tm=0}
  ['#grid','#coreTop','#coreBot'].forEach(function(s){
    var n=$(s);n.addEventListener('pointerdown',down);n.addEventListener('pointermove',move);
    n.addEventListener('pointerup',up);n.addEventListener('pointercancel',up);
    n.addEventListener('contextmenu',function(e){if(!edit()&&e.target.closest('[data-id],[data-core]'))e.preventDefault()});
  });
})();
/* ---------- לחיצה בכמה אצבעות או בכל היד ----------
   הדפדפן שולח לחיצה רק כשיש אצבע אחת. כאן נספרות כל האצבעות שנוחתות על תאים:
   התא שהכי הרבה אצבעות עליו נבחר, ובתיקו התא של האצבע הגבוהה ביותר. בחירה אחת בלבד עד שהיד מתרוממת. */
(function(){
  var SEL='#grid [data-id],.core [data-core]',WAIT=90,NEAR=26,SLOP=28;
  var con={},n=0,fired=false,moved=false,tm=0,coolUntil=0;
  function on(){return dev.hand!==false&&!!kid()&&!edit()&&!document.querySelector('.scrim')}
  function keyOf(el){return el?(el.dataset.core!=null?'c~'+el.dataset.core:'g~'+el.dataset.id):''}
  function elOf(key){var v=CSS.escape(key.slice(2));return document.querySelector(key[0]==='c'?'.core [data-core="'+v+'"]':'#grid [data-id="'+v+'"]')}
  /* נגיעה ברווח שבין תאים נחשבת לתא הקרוב */
  function cellAt(t){
    var tg=t.target;if(!tg||!tg.closest)return null;
    var d=tg.closest(SEL);if(d)return d;
    if(tg.closest('button,a,input,select,textarea,.chrome'))return null;
    var best=null,bd=NEAR;
    each(document.querySelectorAll(SEL),function(x){var r=x.getBoundingClientRect(),dx=Math.max(r.left-t.clientX,0,t.clientX-r.right),dy=Math.max(r.top-t.clientY,0,t.clientY-r.bottom),q=Math.sqrt(dx*dx+dy*dy);if(q<bd){bd=q;best=x}});
    return best;
  }
  function choose(){
    var by={},win='';
    Object.keys(con).forEach(function(i){var c=con[i],o=by[c.key]||(by[c.key]={n:0,y:1e9});o.n++;o.y=Math.min(o.y,c.y)});
    Object.keys(by).forEach(function(k){if(!win||by[k].n>by[win].n||(by[k].n===by[win].n&&by[k].y<by[win].y))win=k});
    return win;
  }
  function fire(key){
    clearTimeout(tm);tm=0;if(fired||!key)return;fired=true;lpCancel();suppress=Date.now();
    var el=elOf(key),hit=cellFrom(el);if(hit)tapCell(hit.c,el,hit.core);
  }
  function prune(list){var live={};each(list,function(t){live[t.identifier]=1});Object.keys(con).forEach(function(i){if(!live[i])delete con[i]})}
  document.addEventListener('touchstart',function(e){
    if(!on()){con={};fired=false;clearTimeout(tm);return}
    var ids={};each(e.changedTouches,function(t){ids[t.identifier]=1});
    prune(e.touches);
    var had=Object.keys(con).filter(function(i){return !ids[i]}).length;
    if(!had){con={};n=0;fired=Date.now()<coolUntil;moved=false;clearTimeout(tm);tm=0}
    var late=had&&!tm&&!fired&&!moved?con[Object.keys(con)[0]].key:'';
    each(e.changedTouches,function(t){var el=cellAt(t);if(el){con[t.identifier]={key:keyOf(el),x:t.clientX,y:t.clientY};n++}});
    if(!Object.keys(con).length)return;
    if(e.touches.length>1&&e.cancelable)e.preventDefault(); /* בלי זום ובלי גלילה כשכל היד על הלוח */
    if(fired)return;
    if(late&&n>1){fire(late);return} /* אצבע אחת כבר נחה על תא, והשאר הצטרפו אחריה */
    if(!had)tm=setTimeout(function(){tm=0;if(!moved&&Object.keys(con).length>1)fire(choose())},WAIT);
  },{passive:false});
  document.addEventListener('touchmove',function(e){
    each(e.changedTouches,function(t){var c=con[t.identifier];if(c&&(Math.abs(t.clientX-c.x)>SLOP||Math.abs(t.clientY-c.y)>SLOP)&&n<2)moved=true});
  },{passive:true});
  function end(e){
    var mine=false;each(e.changedTouches,function(t){if(con[t.identifier])mine=true});
    if(!mine)return;
    /* הרמה לפני שנגמרה ההמתנה, או לחיצה איטית של אצבע אחת. ביטול בלי תזוזה: אנדרואיד מבטל לפעמים מגע של כף יד */
    var ok=on()&&!fired&&!moved&&!lpFired;
    if(ok)fire(choose());
    if(fired||lpFired){suppress=Date.now();if(e.cancelable)e.preventDefault()}
    each(e.changedTouches,function(t){delete con[t.identifier]});
    if(!Object.keys(con).length&&n>1)coolUntil=Date.now()+200;
  }
  document.addEventListener('touchend',end,{passive:false});
  document.addEventListener('touchcancel',end,{passive:false});
})();

/* ---------- רק סמלים: מסתיר את כל מה שמעל הלוח ---------- */
var cleanFs=false;
function fsEl(){return document.fullscreenElement||document.webkitFullscreenElement}
function setClean(v){
  v=!!v;if(v===!!ui.clean)return;ui.clean=v;
  try{
    var r=document.documentElement,f=r.requestFullscreen||r.webkitRequestFullscreen;
    if(v&&f&&!fsEl()){cleanFs=true;var p=f.call(r);if(p&&p.catch)p.catch(function(){cleanFs=false})}
    else if(!v&&cleanFs){cleanFs=false;if(fsEl()){var q=(document.exitFullscreen||document.webkitExitFullscreen).call(document);if(q&&q.catch)q.catch(function(){})}}
  }catch(e){}
}
$('#btnClean').onclick=function(){setClean(true);render();window.scrollTo(0,0);toast('כדי להחזיר את השורה: להחזיק שנייה את הכפתור למטה בצד')};
$('#cleanBack').onclick=back;
(function(){
  var b=$('#cleanOut'),tm=0,held=false;
  function stop(){clearTimeout(tm);tm=0;b.classList.remove('holding')}
  b.addEventListener('pointerdown',function(){held=false;stop();b.classList.add('holding');tm=setTimeout(function(){held=true;stop();guard(function(){setClean(false);render()})},1000)});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){b.addEventListener(ev,stop)});
  b.addEventListener('contextmenu',function(e){e.preventDefault()});
  b.addEventListener('click',function(e){if(held){held=false;return}if(e.detail===0){guard(function(){setClean(false);render()});return}toast('להחזיק שנייה כדי להחזיר את השורה')});
})();
function openForms(c,core){
  var fs=formsOf(c);
  modal('<h2>איזו צורה?</h2><div class="forms" id="frm">'+fs.map(function(f,i){
    return '<div class="cw"><button class="cell c-'+esc(c.color)+'" data-f="'+i+'"><span class="sym">'+symHTML(c)+'</span><span class="lbl">'+esc(f.l)+'</span><span class="ftag">'+esc(f.t)+'</span></button></div>';
  }).join('')+'</div><div class="actions"><button class="btn grow" id="frX">סגור</button></div>',
  function(el,close){
    $('#frX',el).onclick=close;
    $('#frm',el).onclick=function(e){
      var t=e.target.closest('[data-f]');if(!t)return;var f=fs[+t.dataset.f];
      var cc=Object.assign({},c,{label:f.l,say:f.s,f:'',fs:'',aud:f.t==='זכר'?c.aud:'',fx:1});
      if(ui.model||isAdult()||kidBroadcast())sendPing(c,core);
      if(!isClean()){ui.sentence.push(cc);ui.uttLogged=false;renderSentence()}speak(sayOf(cc));logTap(cc,core,c.id);close();
    };
  });
}
$('#btnSpeak').onclick=function(){saySentence(ui.sentence);logUtt()};
$('#btnDel').onclick=function(){ui.sentence.pop();renderSentence()};
$('#btnClear').onclick=function(){logUtt();ui.sentence=[];if('speechSynthesis' in window)speechSynthesis.cancel();renderSentence()};
$('#btnBack').onclick=back;
$('#btnKids').onclick=function(){guard(leaveKid)};
$('#modeUse').onclick=function(){setMode('use')};
(function(){
  var b=$('#modeEdit'),tm=0,held=false;
  b.addEventListener('pointerdown',function(){held=false;clearTimeout(tm);if(dev.lockEdit&&!dev.pin&&!edit())tm=setTimeout(function(){held=true;setMode('edit')},1200)});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){b.addEventListener(ev,function(){clearTimeout(tm)})});
  b.addEventListener('click',function(){
    if(held){held=false;return}
    if(edit())return;
    if(dev.pin){guard(function(){setMode('edit')});return}
    if(dev.lockEdit){toast('העריכה נעולה. החזק את הכפתור שנייה וחצי');return}
    setMode('edit');
  });
})();
$('#btnBoards').onclick=function(){guard(openBoards)};
$('#btnSettings').onclick=function(){guard(openSettings)};
$('#btnRole').onclick=function(){guard(openRolePick)};
$('#btnTimer').onclick=function(){openTimer()};
function setModel(on){ui.model=!!on;if(on&&!cloud.on)toast('מצב דוגמה: הלחיצות לא נרשמות ביומן');render()}
$('#btnModel').onclick=function(){setModel(!ui.model)};
$('#btnModelOff').onclick=function(){setModel(false)};
$('#btnHide').onclick=function(){ui.hideMode=!ui.hideMode;render()};
$('#btnHeat').onclick=function(){if(ui.heat){ui.heat=null;render()}else showHeat(30)};
$('#btnCore').onclick=function(){openCoreSetup()};
$('#btnAutoColor').onclick=function(){openAutoColor()};
$('#btnBoardSet').onclick=function(){openBoardSettings()};
$('#btnFs').hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
$('#btnFs').onclick=function(){
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
    else{var r=document.documentElement,f=r.requestFullscreen||r.webkitRequestFullscreen;var p=f.call(r);if(p&&p.catch)p.catch(function(){toast('מסך מלא לא זמין כאן')})}
  }catch(e){toast('מסך מלא לא זמין כאן')}
};
var wl=null;
function keepAwake(){try{if(navigator.wakeLock&&!wl)navigator.wakeLock.request('screen').then(function(l){wl=l;l.addEventListener('release',function(){wl=null})},function(){})}catch(e){}}
document.addEventListener('pointerdown',keepAwake,{once:true});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){wl=null;keepAwake()}});

/* ================= שדרוגים: גרסה 17 ================= */
var pad2=function(n){return String(n).padStart(2,'0')};
function dayKey(t){var d=t?new Date(t):new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())}
var DEVID=(function(){var v='';try{v=localStorage.getItem('lp-dev-id')||''}catch(e){}if(!v){v=uid();try{localStorage.setItem('lp-dev-id',v)}catch(e){}}return v})();

/* ---------- נעילה בקוד ---------- */
function guard(fn){
  if(!dev.pin||(ui.unlock&&ui.unlock>Date.now())){fn();return}
  pinPad(function(){ui.unlock=Date.now()+3*60*1000;fn()});
}
function pinPad(ok){
  modal('<h2>קוד נעילה</h2><p class="help">כתוב את הקוד כדי להמשיך.</p><div class="pindots" id="pd"><i></i><i></i><i></i><i></i></div>'+
    '<div class="pinpad" id="pp">'+[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(function(n){return n===''?'<span></span>':'<button class="btn" type="button" data-n="'+n+'">'+n+'</button>'}).join('')+'</div>'+
    '<div class="actions"><button class="btn" id="pForgot">שכחתי את הקוד</button><button class="btn grow" id="pX">ביטול</button></div>',
  function(el,close){
    var v='';
    $('#pForgot',el).onclick=function(){
      if(cloud.on){
        var f=$('#pForgot',el);
        if(!f.classList.contains('armed')){f.classList.add('armed');f.textContent='הקוד יבוטל ותצטרך להתחבר מחדש. לחץ שוב';return}
        dev.pin='';saveDev();close();cloud.auth.signOut();toast('הקוד בוטל. התחבר מחדש כדי להמשיך');
      }else toast('במצב מקומי אי אפשר לאפס את הקוד');
    };
    function draw(){each(el.querySelectorAll('#pd i'),function(x,i){x.classList.toggle('on',i<v.length)})}
    $('#pX',el).onclick=close;
    $('#pp',el).onclick=function(e){
      var t=e.target.closest('[data-n]');if(!t)return;
      if(t.dataset.n==='⌫'){v=v.slice(0,-1);draw();return}
      v+=t.dataset.n;draw();
      if(v.length>=4){
        if(v===dev.pin){close();ok()}
        else{var d=$('#pd',el);d.classList.add('bad');setTimeout(function(){d.classList.remove('bad');v='';draw()},450)}
      }
    };
  });
}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){ui.unlock=0;flushLogs()}});
window.addEventListener('pagehide',function(){flushLogs()});

/* ---------- סדר יום וקודם-אחר כך ---------- */
var SKEY='lp-sched';
function schedAll(){try{return JSON.parse(localStorage.getItem(SKEY)||'{}')||{}}catch(e){return {}}}
function schedDone(b){var s=schedAll()[b.id];return s&&s.d===dayKey()&&Array.isArray(s.done)?s.done:[]}
function schedSet(b,done){var a=schedAll();a[b.id]={d:dayKey(),done:done};try{localStorage.setItem(SKEY,JSON.stringify(a))}catch(e){}}
function schedSteps(b){return b.cells.filter(function(c){return !c.hid})}
function schedHTML(b){
  var steps=schedSteps(b),done=schedDone(b),left=steps.filter(function(c){return done.indexOf(c.id)<0});
  var now=left[0],next=left[1];
  var bar='<div class="schedbar"><span class="prog"><b>'+(steps.length-left.length)+'</b> מתוך '+steps.length+'</span><span class="pbar"><i style="width:'+(steps.length?Math.round((steps.length-left.length)/steps.length*100):0)+'%"></i></span>'+
    '<button class="btn" data-timer="1">⏱ טיימר</button><button class="btn" data-schedreset="1">↺ מההתחלה</button></div>';
  if(!steps.length)return bar+'<div class="emptyboard">אין עדיין שלבים. עבור למצב עריכה כדי להוסיף.</div>';
  if(!now)return bar+'<div class="welldone"><div class="big">🎉</div><div class="t">כל הכבוד! סיימנו</div><button class="btn primary" data-schedreset="1">להתחיל שוב</button></div>';
  if(b.kind==='firstthen'){
    var panel=function(c,t,cls){return '<div class="ftp '+cls+'"><div class="ftt">'+t+'</div>'+(c?'<div class="cw"><button class="cell c-'+esc(c.color)+'" data-id="'+esc(c.id)+'" aria-label="'+t+': '+esc(lblOf(c))+'"><span class="sym">'+symHTML(c)+'</span><span class="lbl">'+esc(lblOf(c))+'</span></button></div>':'<div class="ftend">🏁<br>זהו</div>')+'</div>'};
    return bar+'<div class="ft">'+panel(now,'קודם','now')+'<div class="ftarrow" aria-hidden="true">←</div>'+panel(next,'אחר כך','next')+'</div><p class="help center">לחיצה על "קודם" מסמנת שסיימנו ומקדמת לשלב הבא.</p>';
  }
  return bar+steps.map(function(c,i){
    var d=done.indexOf(c.id)>=0,isNow=c===now;
    return '<div class="cw"><button class="cell c-'+esc(c.color)+(d?' done':'')+(isNow?' now':'')+'" data-id="'+esc(c.id)+'" aria-label="שלב '+(i+1)+': '+esc(lblOf(c))+(d?' (בוצע)':isNow?' (עכשיו)':'')+'"><span class="num">'+(i+1)+'</span>'+(isNow?'<span class="nowtag">עכשיו</span>':'')+
      '<span class="sym">'+symHTML(c)+'</span><span class="lbl">'+esc(lblOf(c))+'</span>'+(d?'<span class="check">✓</span>':'')+'</button></div>';
  }).join('');
}
function schedTap(b,c){
  var steps=schedSteps(b),done=schedDone(b).slice(),i=done.indexOf(c.id);
  var left=steps.filter(function(x){return done.indexOf(x.id)<0});
  if(i>=0){done.splice(i,1);schedSet(b,done);renderGrid();sayCell(c);return}
  if(left[0]&&left[0].id===c.id){
    done.push(c.id);schedSet(b,done);renderGrid();
    if(left.length===1){speak('כל הכבוד! סיימנו');chime([660,880,1320])}
    else{var nx=left[1];speak('סיימנו '+sayOf(c)+'. עכשיו: '+sayOf(nx))}
    return;
  }
  sayCell(c);
}
function schedReset(b){if(!b)return;schedSet(b,[]);renderGrid()}

/* ---------- טיימר חזותי ---------- */
var actx=null;
function chime(freqs){
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    freqs.forEach(function(f,i){
      var o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+i*0.22;
      o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.35,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.5);
      o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+0.55);
    });
  }catch(e){}
}
function openTimer(){
  modal('<h2>טיימר</h2><div id="tmPick"><p class="help">כמה זמן?</p><div class="tmchoices">'+[1,2,3,5,10,15,20,30].map(function(m){return '<button class="btn" data-m="'+m+'">'+m+(m===1?' דקה':' דקות')+'</button>'}).join('')+'</div>'+
    '<div class="row"><input type="number" id="tmSec" min="5" max="3600" placeholder="או מספר שניות" inputmode="numeric" style="flex:1 1 140px;width:auto;min-height:46px;border:1px solid var(--line);border-radius:10px;padding:0 12px;background:var(--bg)"><button class="btn" id="tmSecGo">התחל</button></div></div>'+
    '<div id="tmRun" hidden><div class="tmface"><svg viewBox="0 0 200 200" class="tmsvg" aria-hidden="true"><circle cx="100" cy="100" r="92" class="tmbg"/><path id="tmPie" class="tmpie" d=""/></svg><div class="tmtxt" id="tmTxt" aria-live="off"></div></div>'+
    '<div class="row" style="justify-content:center"><button class="btn" id="tmPause">השהה</button><button class="btn" id="tmAgain">טיימר אחר</button></div></div>'+
    '<div class="actions"><button class="btn grow" id="tmX">סגור</button></div>',
  function(el,close){
    var total=0,left=0,end=0,iv=0,paused=false;
    function arc(frac){
      if(frac<=0)return '';if(frac>=1)frac=0.99999;
      var a=frac*2*Math.PI,x=100-92*Math.sin(a),y=100-92*Math.cos(a);
      return 'M100,100 L100,8 A92,92 0 '+(frac>0.5?1:0)+',0 '+x.toFixed(2)+','+y.toFixed(2)+' Z';
    }
    function tick(){
      if(!paused)left=Math.max(0,end-Date.now());
      var s=Math.ceil(left/1000);
      $('#tmPie',el).setAttribute('d',arc(total?left/total:0));
      $('#tmTxt',el).textContent=Math.floor(s/60)+':'+pad2(s%60);
      if(left<=0&&iv){clearInterval(iv);iv=0;chime([880,660,880,660]);speak('הזמן נגמר');$('#tmTxt',el).textContent='הזמן נגמר';el.querySelector('.tmface').classList.add('fin');try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
    }
    function start(sec){total=sec*1000;left=total;end=Date.now()+total;paused=false;$('#tmPick',el).hidden=true;$('#tmRun',el).hidden=false;el.querySelector('.tmface').classList.remove('fin');$('#tmPause',el).textContent='השהה';clearInterval(iv);iv=setInterval(tick,200);tick();chime([523])}
    el.querySelector('.tmchoices').onclick=function(e){var t=e.target.closest('[data-m]');if(t)start(+t.dataset.m*60)};
    $('#tmSecGo',el).onclick=function(){var s=Math.round(+$('#tmSec',el).value);if(s>=5&&s<=3600)start(s);else toast('בין 5 ל־3600 שניות')};
    $('#tmPause',el).onclick=function(){if(!iv)return;paused=!paused;if(!paused)end=Date.now()+left;this.textContent=paused?'המשך':'השהה'};
    $('#tmAgain',el).onclick=function(){clearInterval(iv);iv=0;$('#tmPick',el).hidden=false;$('#tmRun',el).hidden=true};
    var c0=close;close=function(){clearInterval(iv);c0()};
    $('#tmX',el).onclick=close;
  });
}

/* ---------- יומן שימוש ---------- */
var logBuf={},logT=0,LKEY='lp-logs';
function logEntry(kidId){var k=kidId+'|'+dayKey();return logBuf[k]||(logBuf[k]={kid:kidId,d:dayKey(),taps:0,w:{},c:{},u:{},ta:0,wa:{},r:0,rs:0,rt:0})}
function bump(o,key,n){o[key]=(o[key]||0)+(n||1)}
function cleanKey(s){s=String(s).replace(/^__|__$/g,'_').slice(0,60);return s||'_'}
function logTap(c,core,baseId){
  if(ui.model||edit())return;var k=kid();if(!k||k.log===false)return;
  var e=logEntry(k.id);
  /* לחיצה במכשיר של שותף שיח: נרשמת בנפרד, כדוגמה */
  if(isAdult()){e.ta++;bump(e.wa,cleanKey(lblOf(c)));clearTimeout(logT);logT=setTimeout(flushLogs,8000);return}
  /* תגובה של הדובר לדוגמה שהגיעה ממכשיר של שותף שיח ב־20 השניות האחרונות */
  var la=live.lastA;if(la&&!la.done&&Date.now()-la.t<20000){la.done=true;e.r++;e.rt+=Math.round((Date.now()-la.t)/100)/10;if(la.l===lblOf(c))e.rs++}
  e.taps++;bump(e.w,cleanKey(lblOf(c)));bump(e.c,cleanKey((core?'core':ui.cur)+'~'+(baseId||c.id)));
  clearTimeout(logT);logT=setTimeout(flushLogs,8000);
}
function logUtt(){
  if(ui.uttLogged||ui.model||isAdult()||!ui.sentence.length)return;var k=kid();if(!k||k.log===false)return;
  ui.uttLogged=true;var e=logEntry(k.id);bump(e.u,String(Math.min(ui.sentence.length,8)));
  clearTimeout(logT);logT=setTimeout(flushLogs,8000);
}
function flushLogs(){
  clearTimeout(logT);var keys=Object.keys(logBuf);if(!keys.length)return;
  var batch=logBuf;logBuf={};
  keys.forEach(function(key){
    var e=batch[key];
    if(cloud.on&&cloud.fs){
      var inc=function(m){var o={};Object.keys(m).forEach(function(x){o[x]=firebase.firestore.FieldValue.increment(m[x])});return o};
      var FV=firebase.firestore.FieldValue,doc={d:e.d,taps:FV.increment(e.taps),w:inc(e.w),c:inc(e.c),u:inc(e.u)};
      ['ta','r','rs','rt'].forEach(function(f){if(e[f])doc[f]=FV.increment(e[f])});if(Object.keys(e.wa).length)doc.wa=inc(e.wa);
      try{cloud.fs.collection('kids').doc(e.kid).collection('logs').doc(e.d).set(doc,{merge:true}).catch(function(){})}catch(x){}
    }else{
      var all={};try{all=JSON.parse(localStorage.getItem(LKEY)||'{}')||{}}catch(x){}
      var k=all[e.kid]=all[e.kid]||{},o=k[e.d]=k[e.d]||{d:e.d,taps:0,w:{},c:{},u:{}};
      o.taps+=e.taps;o.wa=o.wa||{};['ta','r','rs','rt'].forEach(function(f){o[f]=(+o[f]||0)+(e[f]||0)});
      ['w','c','u','wa'].forEach(function(f){Object.keys(e[f]).forEach(function(x){bump(o[f],x,e[f][x])})});
      try{localStorage.setItem(LKEY,JSON.stringify(all))}catch(x){}
    }
  });
}
function loadLogs(kidId,days){
  flushLogs();
  var start=dayKey(Date.now()-(days-1)*864e5);
  if(cloud.on){
    return cloud.fs.collection('kids').doc(kidId).collection('logs').where('d','>=',start).get().then(function(sn){var a=[];sn.forEach(function(d){a.push(d.data())});return a});
  }
  var all={};try{all=JSON.parse(localStorage.getItem(LKEY)||'{}')||{}}catch(x){}
  var k=all[kidId]||{};return Promise.resolve(Object.keys(k).filter(function(d){return d>=start}).map(function(d){return k[d]}));
}
function aggregate(list,days){
  var A={taps:0,w:{},c:{},u:{},wa:{},ta:0,r:0,rs:0,rt:0,byDay:{},active:0};
  list.forEach(function(o){
    var t=+o.taps||0;A.taps+=t;A.byDay[o.d]=(A.byDay[o.d]||0)+t;if(t)A.active++;
    ['ta','r','rs','rt'].forEach(function(f){A[f]+=+o[f]||0});
    ['w','c','u','wa'].forEach(function(f){var m=o[f]||{};Object.keys(m).forEach(function(x){bump(A[f],x,+m[x]||0)})});
  });
  var un=0,uw=0;Object.keys(A.u).forEach(function(n){un+=A.u[n];uw+=A.u[n]*(+n)});
  A.utt=un;A.mlu=un?uw/un:0;A.distinct=Object.keys(A.w).length;
  A.days=[];for(var i=days-1;i>=0;i--){var d=dayKey(Date.now()-i*864e5);A.days.push([d,A.byDay[d]||0])}
  return A;
}
function heatBar(b){
  if(!ui.heat)return '';
  var tot=0,pre=b.id+'~';Object.keys(ui.heat.cells).forEach(function(x){if(x.indexOf(pre)===0)tot+=ui.heat.cells[x]});
  return '<div class="infobar heatbar"><span>מפת חום: '+ui.heat.days+' הימים האחרונים. '+tot+' לחיצות על הלוח הזה. ככל שהתא אדום יותר, לחצו עליו יותר.</span><button class="btn" data-heatoff="1">סגור</button></div>';
}
function showHeat(days){
  var k=kid();if(!k)return;
  loadLogs(k.id,days).then(function(list){
    var A=aggregate(list,days),max=0;Object.keys(A.c).forEach(function(x){if(A.c[x]>max)max=A.c[x]});
    ui.heat={days:days,cells:A.c,max:max};if(edit())ui.mode='use';render();
    if(!A.taps)toast('עדיין אין לחיצות רשומות בתקופה הזאת');
  },function(){toast('לא הצלחתי לטעון את הנתונים')});
}
function openStats(kidId){
  var k=data.children[kidId];if(!k)return;
  var canEdit=!readOnly(k),owner=!cloud.on||!k.ownerUid||k.ownerUid===cloud.user.uid;
  modal('<h2>נתוני שימוש: '+esc(k.name)+'</h2>'+
    '<div class="seg" id="stRange" role="group" style="align-self:flex-start"><button data-d="7">שבוע</button><button data-d="30" aria-pressed="true">חודש</button><button data-d="90">3 חודשים</button></div>'+
    '<div id="stBody"><p class="help">טוען...</p></div>'+
    (canEdit?'<label class="switch"><span>רישום שימוש לילד הזה <span class="help">(נרשם רק מה נלחץ ומתי, בלי הקלטה. לחיצות ממכשיר של שותף שיח נרשמות בנפרד)</span></span><input type="checkbox" id="stOn"></label>':'')+
    '<div class="actions">'+(owner?'<button class="btn danger" id="stWipe">מחק את כל הנתונים</button>':'')+'<button class="btn" id="stPrint">הדפס דוח</button><button class="btn" id="stHeat">הצג על הלוח</button><button class="btn primary grow" id="stX">סגור</button></div>',
  function(el,close){
    var days=30,A=null;
    function draw(){
      $('#stBody',el).innerHTML='<p class="help">טוען...</p>';
      loadLogs(kidId,days).then(function(list){
        A=aggregate(list,days);
        var top=Object.keys(A.w).sort(function(a,b){return A.w[b]-A.w[a]}).slice(0,15),tmax=top.length?A.w[top[0]]:1;
        var dmax=Math.max.apply(null,A.days.map(function(x){return x[1]}).concat([1]));
        var umax=Math.max.apply(null,[1,2,3,4,5,6,7,8].map(function(n){return A.u[n]||0}).concat([1]));
        var step=days>30?7:days>7?5:1;
        $('#stBody',el).innerHTML=!A.taps&&!A.utt&&!A.ta?'<p class="help">אין עדיין לחיצות רשומות בתקופה הזאת. הנתונים נאספים מכל מכשיר שפתוח על '+esc(k.name)+' במצב שימוש.</p>':
          '<div class="tiles"><div class="tile"><b>'+A.taps+'</b><span>לחיצות</span></div><div class="tile"><b>'+A.distinct+'</b><span>מילים שונות</span></div><div class="tile"><b>'+(A.mlu?A.mlu.toFixed(1):'—')+'</b><span>מילים במשפט (ממוצע)</span></div><div class="tile"><b>'+A.active+'</b><span>ימי שימוש</span></div></div>'+
          '<span class="fl">לחיצות בכל יום</span><div class="bars" role="img" aria-label="לחיצות לפי יום">'+A.days.map(function(x,i){return '<div class="bcol" title="'+x[0]+': '+x[1]+'"><i style="height:'+Math.round(x[1]/dmax*100)+'%"></i><small>'+(i%step===0||i===A.days.length-1?+x[0].slice(8)+'/'+(+x[0].slice(5,7)):'')+'</small></div>'}).join('')+'</div>'+
          '<span class="fl">המילים הכי נפוצות</span><div class="hbars">'+top.map(function(w){return '<div class="hb"><span class="hw">'+esc(w)+'</span><span class="ht"><i style="width:'+Math.max(4,Math.round(A.w[w]/tmax*100))+'%"></i></span><b>'+A.w[w]+'</b></div>'}).join('')+'</div>'+
          '<span class="fl">אורך המשפטים שהוקראו ('+A.utt+' משפטים)</span><div class="hbars">'+[1,2,3,4,5,6,7,8].filter(function(n){return A.u[n]}).map(function(n){return '<div class="hb"><span class="hw">'+(n===8?'8 ומעלה':n===1?'מילה אחת':n+' מילים')+'</span><span class="ht"><i style="width:'+Math.max(4,Math.round(A.u[n]/umax*100))+'%"></i></span><b>'+A.u[n]+'</b></div>'}).join('')+'</div>'+pairHTML(A);
      },function(){$('#stBody',el).innerHTML='<p class="help">לא הצלחתי לטעון את הנתונים. בדוק חיבור לאינטרנט.</p>'});
    }
    $('#stRange',el).onclick=function(e){var t=e.target.closest('[data-d]');if(!t)return;days=+t.dataset.d;each(this.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x===t))});draw()};
    if($('#stOn',el)){$('#stOn',el).checked=k.log!==false;$('#stOn',el).onchange=function(e){k=data.children[kidId]||k;k.log=e.target.checked;persist('children',kidId);toast(k.log?'הרישום פעיל':'הרישום כבוי')}}
    $('#stX',el).onclick=close;
    $('#stHeat',el).onclick=function(){close();if(ui.kid!==kidId)openKid(kidId);showHeat(days)};
    $('#stPrint',el).onclick=function(){if(!A)return;printReport(k,A,days)};
    var w=$('#stWipe',el);
    if(w)w.onclick=function(){
      if(!w.classList.contains('armed')){w.classList.add('armed');w.textContent='לחץ שוב למחיקה סופית';return}
      logBuf={};
      if(cloud.on){cloud.fs.collection('kids').doc(kidId).collection('logs').get().then(function(sn){sn.forEach(function(d){d.ref.delete()})}).then(function(){toast('הנתונים נמחקו');draw()},function(){toast('המחיקה נכשלה')})}
      else{try{var all=JSON.parse(localStorage.getItem(LKEY)||'{}');delete all[kidId];localStorage.setItem(LKEY,JSON.stringify(all))}catch(e){}toast('הנתונים נמחקו');draw()}
      w.classList.remove('armed');w.textContent='מחק את כל הנתונים';
    };
    draw();
  });
}
function pairHTML(A){
  if(!A.ta&&!A.r)return '';
  var top=Object.keys(A.wa).sort(function(a,b){return A.wa[b]-A.wa[a]}).slice(0,10),mx=top.length?A.wa[top[0]]:1;
  return '<span class="fl">דובר ושותפי שיח</span><p class="help">לחיצות במכשירים של שותפי שיח, ומה הדובר לחץ אצלו בתוך 20 שניות אחרי כל דוגמה.</p>'+
    '<div class="tiles"><div class="tile"><b>'+A.ta+'</b><span>לחיצות של שותפי שיח</span></div><div class="tile"><b>'+A.r+'</b><span>תגובות של הדובר</span></div><div class="tile"><b>'+A.rs+'</b><span>תגובות באותה מילה</span></div><div class="tile"><b>'+(A.r?(A.rt/A.r).toFixed(1):'—')+'</b><span>שניות עד תגובה (ממוצע)</span></div></div>'+
    (top.length?'<span class="fl">המילים ששותפי השיח הדגימו הכי הרבה</span><div class="hbars">'+top.map(function(w){return '<div class="hb"><span class="hw">'+esc(w)+'</span><span class="ht"><i style="width:'+Math.max(4,Math.round(A.wa[w]/mx*100))+'%"></i></span><b>'+A.wa[w]+'</b></div>'}).join('')+'</div>':'');
}
function printReport(k,A,days){
  var top=Object.keys(A.w).sort(function(a,b){return A.w[b]-A.w[a]}).slice(0,30);
  var html='<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>דוח שימוש</title><style>body{font-family:Heebo,Arial,sans-serif;margin:24px;color:#111}h1{font-size:20px;margin:0 0 4px}p{margin:0 0 14px;color:#555}table{border-collapse:collapse;width:100%;margin-bottom:18px}td,th{border:1px solid #ccc;padding:5px 8px;text-align:right;font-size:13px}th{background:#f0f0f0}.k{display:flex;gap:12px;margin-bottom:16px}.k div{border:1px solid #ccc;border-radius:8px;padding:8px 12px}.k b{display:block;font-size:20px}</style></head><body>'+
    '<h1>דוח שימוש בלוחות התקשורת: '+esc(k.name)+'</h1><p>'+days+' הימים האחרונים, עד '+dayKey()+'. הופק מליליפד, מרכז סקויה.</p>'+
    '<div class="k"><div><b>'+A.taps+'</b>לחיצות</div><div><b>'+A.distinct+'</b>מילים שונות</div><div><b>'+(A.mlu?A.mlu.toFixed(1):'—')+'</b>מילים במשפט בממוצע</div><div><b>'+A.active+'</b>ימי שימוש</div></div>'+
    (A.ta||A.r?'<p>דובר ושותפי שיח: '+A.ta+' לחיצות של שותפי שיח, '+A.r+' תגובות של הדובר ('+A.rs+' באותה מילה)'+(A.r?', זמן תגובה ממוצע '+(A.rt/A.r).toFixed(1)+' שניות':'')+'.</p>':'')+
    '<table><tr><th>מילה</th><th>מספר לחיצות</th></tr>'+top.map(function(w){return '<tr><td>'+esc(w)+'</td><td>'+A.w[w]+'</td></tr>'}).join('')+'</table>'+
    '<table><tr><th>תאריך</th><th>לחיצות</th></tr>'+A.days.filter(function(x){return x[1]}).map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>'}).join('')+'</table></body></html>';
  var f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;left:-9999px';document.body.appendChild(f);
  var d=f.contentWindow.document;d.open();d.write(html);d.close();
  setTimeout(function(){try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('ההדפסה לא זמינה כאן')}setTimeout(function(){f.remove()},60000)},300);
}

/* ---------- מצב דוגמה מרחוק ---------- */
var live={unsub:null,kid:null,seen:{},adultAt:0,lastA:null},pingT=0;
/* מכשיר של הדובר משדר את הלחיצות שלו רק כשמכשיר של שותף שיח פעיל על אותו ילד ב־10 הדקות האחרונות */
function kidBroadcast(){return !isAdult()&&!!live.adultAt&&Date.now()-live.adultAt<600000}
function sendPing(c,core){
  if(!cloud.on||!ui.kid)return;
  /* לכל מכשיר מסמך משלו, כדי שלחיצות מכמה מכשירים באותו רגע לא ידרסו זו את זו */
  try{cloud.fs.collection('kids').doc(ui.kid).collection('live').doc('p_'+DEVID).set({b:core?'core':ui.cur,c:c.id,l:lblOf(c),dev:DEVID,r:isAdult()?'a':ui.model?'':'c',t:Date.now(),n:uid()}).catch(function(){})}catch(e){}
}
function liveSub(kidId){
  if(live.unsub){try{live.unsub()}catch(e){}live.unsub=null}
  live.kid=kidId;live.seen={};live.adultAt=0;live.lastA=null;
  if(!kidId||!cloud.on)return;
  var first=true;
  try{
    /* מאזינים לכל המכשירים הפתוחים על הילד הזה, בלי הגבלה על מספרם */
    live.unsub=cloud.fs.collection('kids').doc(kidId).collection('live').onSnapshot(function(snap){
      snap.docChanges().forEach(function(ch){
        if(ch.type==='removed')return;
        var d=ch.doc.data()||{},id=ch.doc.id;
        if(first){live.seen[id]=d.n||'';return}
        if(ch.doc.metadata.hasPendingWrites||d.dev===DEVID||!d.n||d.n===live.seen[id])return;
        live.seen[id]=d.n;if(Math.abs(Date.now()-(+d.t||0))>120000)return;
        showPing(d);
      });
      first=false;
    },function(){});
  }catch(e){}
}
function showPing(d){
  if(ui.kid!==live.kid||!kid())return;
  var k=kid(),c=null,el=null;
  if(d.b==='core'){c=(k.core||[]).filter(function(x){return x.id===d.c})[0];el=document.querySelector('[data-core="'+CSS.escape(d.c)+'"]')}
  else{var b=data.boards[d.b];c=b&&b.cells.filter(function(x){return x.id===d.c})[0];if(d.b===ui.cur)el=document.querySelector('#grid [data-id="'+CSS.escape(d.c)+'"]')}
  var cls=d.r==='c'?'pingkid':'ping';
  if(d.r==='a'){live.adultAt=Date.now();live.lastA={l:c?lblOf(c):d.l,t:Date.now()}}
  if(el){pulse(el,cls);if(d.b!=='core')pingOn={b:d.b,c:d.c,cls:cls,start:Date.now(),end:Date.now()+2600}}
  else{
    var pc=$('#pingcard');
    pc.innerHTML='<span class="sym">'+(c?symHTML(c):'')+'</span><span>'+esc(c?lblOf(c):d.l)+'</span>';
    pc.classList.toggle('kid',d.r==='c');
    pc.hidden=false;pc.classList.remove('show');void pc.offsetWidth;pc.classList.add('show');
    clearTimeout(pingT);pingT=setTimeout(function(){pc.hidden=true},3200);
  }
  /* עם מכשיר של שותף שיח, הקול נשמע רק במכשיר שבו לחצו */
  if(d.r)return;
  if(dev.remoteSpeak!==false&&!edit()){if(c)sayCell(c);else speak(d.l)}
}

/* ---------- שורת ליבה במקום קבוע ---------- */
var CORE_SUG=[['אני','🙋','yellow'],['אתה','👉','yellow'],['רוצה','🤲','green'],['עוד','➕','blue'],['לא','🚫','red'],['כן','✅','pink'],['די','✋','red'],['עזרה','🆘','red'],
  ['ללכת','🚶','green'],['לשחק','🧸','green'],['לאכול','🍽️','green'],['לשתות','🥤','green'],['לעשות','🛠️','green'],['לפתוח','📦','green'],['סיימתי','🏁','pink'],['זה','👇','blue'],
  ['מה','❓','purple'],['איפה','📍','purple'],['גדול','🐘','blue'],['קטן','🐜','blue'],['טוב','👍','blue'],['לא טוב','👎','blue'],['בבקשה','🙏','pink'],['תודה','💛','pink']];
function openCoreSetup(){
  var k=kid();if(!k)return;
  if(readOnly(k)){toast('יש לך הרשאת צפייה בלבד');return}
  var has=(k.core||[]).length,have={};(k.core||[]).forEach(function(c){have[c.label]=1});
  modal('<h2>שורת ליבה: '+esc(k.name)+'</h2>'+
    '<p class="help">מילים בסיסיות שמופיעות בכל הלוחות של הילד, תמיד באותו מקום בדיוק. כך היד לומדת איפה כל מילה נמצאת, בלי לחפש. אחרי היצירה אפשר לערוך כל מילה (תמונה, הקלטה, צבע) במצב עריכה.</p>'+
    '<span class="fl">אילו מילים?</span><div class="corepick" id="cpk">'+CORE_SUG.map(function(s,i){var on=has?!!have[s[0]]:i<8;return '<label class="cpi c-'+s[2]+'"><input type="checkbox" data-i="'+i+'"'+(on?' checked':'')+'><span>'+s[1]+'</span>'+esc(s[0])+'</label>'}).join('')+'</div>'+
    (has?'<p class="help">מילים שהוספת בעצמך לשורה נשארות. מילה מהרשימה שתבטל תוסר.</p>':'')+
    '<div class="row"><div class="col" style="flex:1"><label for="cpPos">מיקום</label><select id="cpPos"><option value="top">מעל הלוח</option><option value="bottom">מתחת ללוח</option></select></div>'+
    '<div class="col" style="flex:1"><label for="cpCols">מילים בשורה</label><select id="cpCols"><option value="0">אוטומטי</option>'+[2,3,4,5,6,7,8,9,10].map(function(n){return '<option value="'+n+'">'+n+'</option>'}).join('')+'</select></div></div>'+
    '<label class="switch"><span>להחליף לסימבולים מארסאאק <span class="help">(דורש אינטרנט)</span></span><input type="checkbox" id="cpAr" checked></label>'+
    '<label class="switch"><span>להסתיר את המילים האלה בתוך הלוחות עצמם <span class="help">(כדי שיופיעו רק במקום הקבוע. אפשר להחזיר בכל רגע)</span></span><input type="checkbox" id="cpHide"></label>'+
    '<div class="actions">'+(has?'<button class="btn danger" id="cpDel">הסר את שורת הליבה</button>':'')+'<button class="btn" id="cpX">ביטול</button><button class="btn primary grow" id="cpGo">שמור</button></div>',
  function(el,close){
    $('#cpPos',el).value=k.corePos||'top';$('#cpCols',el).value=String(k.coreCols||0);
    $('#cpX',el).onclick=close;
    if($('#cpDel',el))$('#cpDel',el).onclick=function(){var d=$('#cpDel',el);if(!d.classList.contains('armed')){d.classList.add('armed');d.textContent='לחץ שוב להסרה';return}k.core=[];persist('children',k.id);close();render();toast('שורת הליבה הוסרה')};
    $('#cpGo',el).onclick=function(){
      var picked={};each(el.querySelectorAll('#cpk input'),function(x){if(x.checked)picked[CORE_SUG[+x.dataset.i][0]]=CORE_SUG[+x.dataset.i]});
      var sugNames={};CORE_SUG.forEach(function(s){sugNames[s[0]]=1});
      var cur=(k.core||[]).filter(function(c){return picked[c.label]||!sugNames[c.label]});
      var names={};cur.forEach(function(c){names[c.label]=1});
      var added=[];
      CORE_SUG.forEach(function(s){if(picked[s[0]]&&!names[s[0]]){var c={id:uid(),label:s[0],say:'',emoji:s[1],img:'',color:s[2],link:'',f:'',fs:'',pm:'',pf:'',hid:0,r:null,aud:''};cur.push(c);added.push(c)}});
      if(!cur.length){toast('בחר לפחות מילה אחת');return}
      /* כמו במקלדת: הסדר של הרשימה נשמר, כדי שהמיקום יהיה קבוע */
      var order={};CORE_SUG.forEach(function(s,i){order[s[0]]=i});
      cur.sort(function(a,b){return (order[a.label]!=null?order[a.label]:99)-(order[b.label]!=null?order[b.label]:99)});
      k.core=cur.slice(0,16);k.corePos=$('#cpPos',el).value;k.coreCols=+$('#cpCols',el).value||0;
      persist('children',k.id);
      if($('#cpHide',el).checked){
        var lab={};k.core.forEach(function(c){lab[c.label]=1});var n=0;
        kidBoards(k.id).forEach(function(b){var ch=false;if(b.kind)return;b.cells.forEach(function(c){if(lab[c.label]&&!c.link&&!c.hid){c.hid=1;ch=true;n++}});if(ch)persist('boards',b.id)});
        if(n)toast('הוסתרו '+n+' תאים כפולים בלוחות');
      }
      close();render();
      if($('#cpAr',el).checked&&added.length){
        var kid0=k.id;
        added.reduce(function(p,c){return p.then(function(){return arFind(c.label).then(function(pid){if(!pid)return;return arImage(pid,kid0).then(function(ref){c.img=ref;c.emoji=''})}).catch(function(){})})},Promise.resolve())
          .then(function(){persist('children',kid0);renderGrid()});
      }
    };
  });
}

/* ---------- צבע לפי סוג מילה (מפתח פיצג׳רלד) ---------- */
var WT={
  yellow:'אני אתה את הוא היא אנחנו אתם אתן הם הן אמא אבא סבא סבתא אח אחות אחי אחותי מורה גננת חבר חברה חברים תינוק ילד ילדה ילדים משפחה דוד דודה רופא רופאה מטפל מטפלת',
  purple:'מה מי איפה מתי למה כמה איך אפשר איזה איזו האם',
  red:'לא די עצור אסור עזרה כואב כואב_לי לא_רוצה מספיק חכה רגע_חכה הפסקה סכנה',
  pink:'שלום להתראות ביי תודה בבקשה סליחה כן בוקר_טוב לילה_טוב ערב_טוב מה_שלומך יופי כל_הכבוד אוהב_אותך נעים_מאוד היי סיימתי גמרתי',
  blue:'עוד גדול קטן חם קר שמח עצוב כועס מפחד עייף רעב צמא מתרגש חולה יפה טוב רע טעים לא_טעים מהר לאט הרבה מעט קצת יותר פחות כאן פה שם למעלה למטה בפנים בחוץ ליד על מתחת עכשיו אחר_כך אחרי לפני היום מחר אתמול רטוב נקי מלוכלך חדש ישן רך קשה כבד קל רועש שקט משעמם משעמם_לי זה אדום כחול צהוב ירוק כתום סגול חום שחור לבן ורוד אפור אחד שניים שלושה ארבעה חמישה גם',
  green:'רוצה אוהב הולך רץ משחק שותה רואה עושה בונה בוכה צריך יכול מחפש יושב עומד ישן צוחק מצייר שר קורא לוקח נותן פותח סוגר'
};
var NOT_VERB='לחם לימון לגו לוח לביבה לילה ליצן לב לוטוס לטאה לבנה לחמניה לחמנייה לווייתן לביא';
var WTMAP=(function(){var m={};Object.keys(WT).forEach(function(c){WT[c].split(' ').forEach(function(w){m[w.replace(/_/g,' ')]=c})});return m})();
function classify(label){
  var w=String(label||'').trim().replace(/[?!.,]/g,'');if(!w)return '';
  if(WTMAP[w])return WTMAP[w];
  var first=w.split(/\s+/)[0];
  if(w.indexOf('אני רוצה')===0||w.indexOf('רוצה ')===0)return 'green';
  if(WTMAP[first]&&first!=='זה'&&first!=='שם')return WTMAP[first];
  if(/^ל[א-ת]{2,}/.test(first)&&NOT_VERB.split(' ').indexOf(first)<0)return 'green';
  return 'orange';
}
var lastColor=null;
function openAutoColor(){
  var k=kid(),b=board();if(!k||!b)return;
  modal('<h2>צבע לפי סוג מילה</h2>'+
    '<p class="help">כל תא יקבל צבע לפי סוג המילה, לפי שיטת פיצג׳רלד. הצבעים קבועים בכל הלוחות, ולכן הילד לומד לחפש פעולות בירוק, אנשים בצהוב וכן הלאה.</p>'+
    '<div class="legend">'+COLORS.map(function(c){return '<span class="lg c-'+c[0]+'"><i></i>'+esc(c[1])+'</span>'}).join('')+'</div>'+
    '<div class="col"><label for="acScope">איפה</label><select id="acScope"><option value="board">בלוח הנוכחי ('+esc(b.name)+')</option><option value="kid">בכל הלוחות של '+esc(k.name)+', כולל שורת הליבה</option></select></div>'+
    '<label class="switch"><span>לא לשנות תאים שפותחים לוח אחר</span><input type="checkbox" id="acLinks" checked></label>'+
    '<div class="col"><span class="fl">סגנון הצבע אצל '+esc(k.name)+'</span><div class="seg" id="acStyle" role="group" style="align-self:flex-start"><button data-s="fill">מילוי מלא</button><button data-s="border">מסגרת צבעונית ורקע לבן</button></div></div>'+
    '<p class="help" id="acMsg"></p>'+
    '<div class="actions"><button class="btn" id="acX">סגור</button><button class="btn" id="acUndo" hidden>בטל</button><button class="btn primary grow" id="acGo">צבע</button></div>',
  function(el,close){
    function st(){each($('#acStyle',el).querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x.dataset.s===(k.cs||'fill')))})}st();
    $('#acStyle',el).onclick=function(e){var t=e.target.closest('[data-s]');if(!t)return;k.cs=t.dataset.s;persist('children',k.id);st();renderGrid()};
    $('#acX',el).onclick=close;
    $('#acGo',el).onclick=function(){
      var scope=$('#acScope',el).value,skipL=$('#acLinks',el).checked,undo=[],n=0;
      var targets=scope==='board'?[b]:kidBoards(k.id);
      targets.forEach(function(bd){var ch=false;bd.cells.forEach(function(c){if(skipL&&c.link)return;var col=classify(c.label);if(col&&col!==c.color){undo.push({b:bd.id,c:c.id,col:c.color});c.color=col;ch=true;n++}});if(ch)persist('boards',bd.id)});
      if(scope==='kid'){var chk=false;(k.core||[]).forEach(function(c){var col=classify(c.label);if(col&&col!==c.color){undo.push({b:'core',c:c.id,col:c.color});c.color=col;chk=true;n++}});if(chk)persist('children',k.id)}
      lastColor=undo;renderGrid();
      $('#acMsg',el).textContent=n?'שונו '+n+' תאים. אם משהו יצא לא נכון, אפשר לשנות צבע של תא בודד בעריכת התא.':'כל התאים כבר בצבע הנכון.';
      $('#acUndo',el).hidden=!n;
    };
    $('#acUndo',el).onclick=function(){
      (lastColor||[]).forEach(function(x){var arr=x.b==='core'?(k.core||[]):(data.boards[x.b]||{cells:[]}).cells;var c=arr.filter(function(y){return y.id===x.c})[0];if(c)c.color=x.col});
      var bs={};(lastColor||[]).forEach(function(x){bs[x.b]=1});Object.keys(bs).forEach(function(id){if(id==='core')persist('children',k.id);else persist('boards',id)});
      lastColor=null;$('#acUndo',el).hidden=true;$('#acMsg',el).textContent='הצבעים הוחזרו.';renderGrid();
    };
  });
}

/* ---------- הגדרות לוח ---------- */
function openBoardSettings(){
  var b=board(),k=kid();if(!b)return;
  modal('<h2>הגדרות הלוח "'+esc(b.name)+'"</h2>'+
    '<div class="col"><span class="fl">סוג הלוח</span><div class="kinds" id="bsKind">'+
      [['','🔲','לוח רגיל','תאים במשבצות, בונים משפט'],['schedule','📋','סדר יום','שלבים לפי הסדר, עם וי על מה שהסתיים'],['firstthen','➡️','קודם ואחר כך','רק שני השלבים הקרובים, גדול וברור'],['scene','🖼️','לוח סצנה','תמונה אמיתית עם אזורים שמדברים']].map(function(x){return '<button type="button" class="kindb" data-k="'+x[0]+'"><span class="ki">'+x[1]+'</span><b>'+x[2]+'</b><small>'+x[3]+'</small></button>'}).join('')+'</div></div>'+
    '<label class="switch"><span>לחזור ללוח הקודם אחרי בחירת מילה <span class="help">(מתאים ללוחות קטגוריה: בוחרים "תפוח" וחוזרים לבניית המשפט)</span></span><input type="checkbox" id="bsRet"></label>'+
    '<label class="switch"><span>תא מוסתר שומר על המקום שלו <span class="help">(כדי שהתאים האחרים לא יזוזו)</span></span><input type="checkbox" id="bsKeep"></label>'+
    '<label class="switch" id="bsSlRow"><span>להציג כיתוב על האזורים בלוח סצנה</span><input type="checkbox" id="bsSl"></label>'+
    '<div class="actions"><button class="btn primary grow" id="bsX">סגור</button></div>',
  function(el,close){
    function draw(){each($('#bsKind',el).querySelectorAll('.kindb'),function(x){x.setAttribute('aria-pressed',String(x.dataset.k===b.kind))});$('#bsSlRow',el).hidden=b.kind!=='scene'}
    $('#bsRet',el).checked=!!b.ret;$('#bsKeep',el).checked=b.keep!==0;$('#bsSl',el).checked=b.sl!==0;draw();
    $('#bsKind',el).onclick=function(e){
      var t=e.target.closest('[data-k]');if(!t)return;b.kind=t.dataset.k;
      if(b.kind==='scene'){
        /* תאים קיימים מקבלים מקום התחלתי על התמונה, אפשר לגרור אותם אחר כך */
        var i=0;b.cells.forEach(function(c){if(!c.r){var col=i%4,row=Math.floor(i/4);c.r=[4+col*24,4+row*22,18,16];i++}});
      }
      if(b.kind==='schedule'||b.kind==='firstthen')schedReset(b);
      saveBoard();draw();render();
    };
    $('#bsRet',el).onchange=function(e){b.ret=e.target.checked?1:0;saveBoard()};
    $('#bsKeep',el).onchange=function(e){b.keep=e.target.checked?1:0;saveBoard();renderGrid()};
    $('#bsSl',el).onchange=function(e){b.sl=e.target.checked?1:0;saveBoard();renderGrid()};
    $('#bsX',el).onclick=close;
  });
}

/* ---------- לוח סצנה ---------- */
function sceneHTML(b){
  var ed=edit();
  if(!b.bg){
    return ed?'<div class="emptyboard"><p>זה לוח סצנה. מעלים תמונה אמיתית (החדר, המדף, המטבח) ומסמנים עליה אזורים שמדברים.</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn primary" data-scenebg="file">העלה תמונה</button><button class="btn" data-scenebg="cam">צלם</button></div></div>':
      '<div class="emptyboard">ללוח הסצנה אין עדיין תמונה. עבור למצב עריכה כדי להוסיף.</div>';
  }
  var src=imgSrc(b.bg);
  var hots=b.cells.filter(function(c){return c.r&&(ed||!c.hid)}).map(function(c){
    var r=c.r;
    return '<button class="hot c-'+esc(c.color)+(c.hid?' hid':'')+'" data-id="'+esc(c.id)+'" style="left:'+r[0]+'%;top:'+r[1]+'%;width:'+r[2]+'%;height:'+r[3]+'%" aria-label="'+esc(lblOf(c))+'" draggable="false">'+
      (b.sl!==0||ed?'<span class="hl">'+esc(lblOf(c)||'ללא שם')+'</span>':'')+heatOf(ui.cur+'~'+c.id)+'</button>';
  }).join('');
  return '<div class="scene'+(ed?' editing':'')+'" id="scene"><img src="'+esc(src)+'" alt="" draggable="false">'+hots+'<div class="draw" id="draw" hidden></div></div>'+
    (ed?'<div class="scenetools"><p class="help">גרור על התמונה כדי לסמן אזור חדש. לחיצה על אזור פותחת עריכה, וגרירה שלו מזיזה אותו. גרירה מהפינה התחתונה משנה את הגודל.</p><button class="btn" data-scenebg="file">החלף תמונה</button><button class="btn" data-scenebg="cam">צלם מחדש</button></div>':'');
}
function pickSceneBg(cam){
  var b=board();if(!b)return;
  var inp=document.createElement('input');inp.type='file';inp.accept='image/*';if(cam)inp.setAttribute('capture','environment');
  inp.onchange=function(){
    var f=inp.files[0];if(!f)return;
    blobToDataURL(f,function(src){shrink(src,function(u){storeImage(u,{source:'scene'},function(ref){b.bg=ref;saveBoard();renderGrid();toast('התמונה נוספה. עכשיו גרור עליה כדי לסמן אזורים')})},function(){toast('לא ניתן לקרוא את התמונה')},{max:1280,jpeg:true})});
  };
  inp.click();
}
(function(){
  var g=$('#grid'),st=null;
  function pct(e,box){return [(e.clientX-box.left)/box.width*100,(e.clientY-box.top)/box.height*100]}
  g.addEventListener('pointerdown',function(e){
    var sc=e.target.closest('.scene.editing');if(!sc||!edit())return;
    var box=sc.getBoundingClientRect(),p=pct(e,box),hot=e.target.closest('.hot');
    if(hot){
      var c=board().cells.filter(function(x){return x.id===hot.dataset.id})[0];if(!c||!c.r)return;
      var hb=hot.getBoundingClientRect(),corner=(e.clientX>hb.right-26||e.clientX<hb.left+26)&&e.clientY>hb.bottom-26;
      st={mode:corner?'size':'move',c:c,el:hot,box:box,p0:p,r0:c.r.slice(),moved:false};
    }else{
      st={mode:'draw',box:box,p0:p,el:$('#draw'),moved:false};
    }
    try{sc.setPointerCapture(e.pointerId)}catch(x){}
    e.preventDefault();
  });
  g.addEventListener('pointermove',function(e){
    if(!st)return;var p=pct(e,st.box),dx=p[0]-st.p0[0],dy=p[1]-st.p0[1];
    if(!st.moved&&Math.abs(dx)<1.5&&Math.abs(dy)<1.5)return;st.moved=true;
    var cl=function(v,a,b){return Math.max(a,Math.min(b,v))};
    if(st.mode==='draw'){
      var x=cl(Math.min(p[0],st.p0[0]),0,100),y=cl(Math.min(p[1],st.p0[1]),0,100),w=Math.min(Math.abs(dx),100-x),h=Math.min(Math.abs(dy),100-y);
      st.r=[x,y,w,h];var d=st.el;d.hidden=false;d.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
    }else if(st.mode==='move'){
      var r=st.r0;st.r=[cl(r[0]+dx,0,100-r[2]),cl(r[1]+dy,0,100-r[3]),r[2],r[3]];
    }else{
      var r2=st.r0;st.r=[r2[0],r2[1],cl(r2[2]+dx,4,100-r2[0]),cl(r2[3]+dy,4,100-r2[1])];
    }
    if(st.mode!=='draw'){var s=st.el.style;s.left=st.r[0]+'%';s.top=st.r[1]+'%';s.width=st.r[2]+'%';s.height=st.r[3]+'%'}
  });
  function end(){
    if(!st)return;var s=st;st=null;
    suppress=Date.now();
    if(!s.moved){if(s.c)openEditor(s.c.id);return}
    if(s.mode==='draw'){
      $('#draw').hidden=true;
      if(s.r&&s.r[2]>=3&&s.r[3]>=3)openEditor(null,{r:s.r});
      return;
    }
    s.c.r=normR(s.r);saveBoard();renderGrid();
  }
  g.addEventListener('pointerup',end);g.addEventListener('pointercancel',function(){if(st&&st.mode==='draw')$('#draw').hidden=true;st=null;renderGrid()});
})();

/* ---------- kids list ---------- */
$('#kids').addEventListener('click',function(e){
  var vf=e.target.closest('[data-verify]');
  if(vf){
    var u=cloud.auth&&cloud.auth.currentUser;if(!u)return;var act=vf.dataset.verify;
    if(act==='out'){cloud.auth.signOut();return}
    if(act==='send'){sendVerify(vf);return}
    checkVerify(false);return;
  }
  var t;
  if((t=e.target.closest('[data-open]'))){openKid(t.dataset.open);return}
  if((t=e.target.closest('[data-more]'))){openKidMenu(t.dataset.more);return}
  if(e.target.closest('[data-newkid]')){openNewKid();return}
});
function addKid(name,withKit){
  var id=uid(),k={id:id,name:name||'ילד חדש',home:'',order:Date.now(),ownerUid:cloud.on?cloud.user.uid:'',members:[],viewers:[]};
  data.children[id]=k;
  if(withKit){var map=makeKit(id);k.home=map.main}
  persist('children',id);return id;
}
function openNewKid(){
  modal('<h2>ילד חדש</h2>'+
    '<div class="col"><label for="nkName">שם</label><input type="text" id="nkName" maxlength="40" autofocus placeholder="שם פרטי או ראשי תיבות"></div>'+
    '<div class="col"><label for="nkGender">פנייה בלשון</label><select id="nkGender"><option value="">לא הוגדר (לשון זכר)</option><option value="m">זכר (ילד)</option><option value="f">נקבה (ילדה)</option></select></div>'+
    '<label class="switch"><span>להוסיף ערכה בסיסית <span class="help">(חמישה לוחות מקושרים: ראשי, אוכל, רגשות, מקומות, אנשים)</span></span><input type="checkbox" id="nkKit" checked></label>'+
    '<label class="switch"><span>להוסיף גם: ארוחה, התארגנות בוקר, משחקים, חיות <span class="help">(ויופיעו כתאים בלוח הראשי)</span></span><input type="checkbox" id="nkExtra" checked></label>'+
    '<div class="actions"><button class="btn" id="nkCancel">ביטול</button><button class="btn primary grow" id="nkSave">צור והתחל</button></div>',
  function(el,close){
    function go2(){var n=$('#nkName',el).value.trim();if(!n){toast('כתוב שם');$('#nkName',el).focus();return}var id=addKid(n,$('#nkKit',el).checked);data.children[id].gender=$('#nkGender',el).value;persist('children',id);if($('#nkExtra',el).checked)addExtras(id,true);close();openKid(id)}
    $('#nkSave',el).onclick=go2;$('#nkCancel',el).onclick=close;
    $('#nkName',el).addEventListener('keydown',function(e){if(e.key==='Enter')go2()});
  });
}
function openKidMenu(id){
  var k=data.children[id];if(!k)return;
  modal('<h2>'+esc(k.name)+'</h2>'+
    '<div class="col"><label for="kmName">שם</label><input type="text" id="kmName" maxlength="40"></div>'+
    '<div class="col"><label for="kmGender">פנייה בלשון</label><select id="kmGender"><option value="">לא הוגדר (לשון זכר)</option><option value="m">זכר (ילד)</option><option value="f">נקבה (ילדה)</option></select></div>'+
    (cloud.on?'<div class="col" id="kmShare"><span class="fl">שיתוף עם משפחה</span><p class="help" id="kmShareHelp"></p><div id="kmMembers"></div><div class="row" id="kmAddRow"><input type="email" id="kmMail" dir="ltr" inputmode="email" placeholder="מייל של ההורה" style="flex:1 1 180px;width:auto"><select id="kmRole" style="width:auto"><option value="edit">עריכה</option><option value="view">צפייה בלבד</option></select><button class="btn" id="kmAdd" type="button">שתף</button></div></div>':'')+
    '<div class="row"><button class="btn" id="kmStats" type="button">📊 נתוני שימוש</button>'+(readOnly(k)?'':'<button class="btn" id="kmCore" type="button">שורת ליבה</button>')+'</div>'+
    '<div class="actions"><button class="btn danger" id="kmDel">מחק את הילד וכל הלוחות שלו</button><button class="btn" id="kmCancel">סגור</button><button class="btn primary grow" id="kmSave">שמור שם</button></div>',
  function(el,close){
    $('#kmName',el).value=k.name;$('#kmGender',el).value=k.gender||'';
    $('#kmCancel',el).onclick=close;
    $('#kmStats',el).onclick=function(){close();openStats(id)};
    if($('#kmCore',el))$('#kmCore',el).onclick=function(){close();openKid(id);ui.mode='edit';render();openCoreSetup()};
    if(cloud.on){
      var owner=!k.ownerUid||k.ownerUid===cloud.user.uid;
      var drawMembers=function(){
        k=data.children[id]||k;
        $('#kmMembers',el).innerHTML=(k.members||[]).map(function(m,i){
          var v=(k.viewers||[]).indexOf(m)>=0;
          return '<div class="row" style="align-items:center;justify-content:space-between;gap:8px"><span dir="ltr" style="flex:1 1 140px;overflow-wrap:anywhere">'+esc(m)+'</span>'+
            '<select data-role="'+i+'" style="width:auto" aria-label="הרשאה של '+esc(m)+'"><option value="edit"'+(v?'':' selected')+'>עריכה</option><option value="view"'+(v?' selected':'')+'>צפייה בלבד</option></select>'+
            '<button class="btn" type="button" data-rm="'+i+'">הסר</button></div>';
        }).join('')||'<p class="help">עדיין לא שותף עם אף אחד.</p>';
      };
      var setRole=function(m,role){k.viewers=(k.viewers||[]).filter(function(x){return x!==m});if(role==='view')k.viewers.push(m)};
      if(owner){
        $('#kmShareHelp',el).textContent='כל מי שתוסיף כאן רואה רק את הילד הזה, אחרי כניסה עם אותו מייל בדיוק (בקישור שנשלח למייל, או בחשבון גוגל). "עריכה": יכול לשנות לוחות, ושינויים מופיעים אצל כולם. "צפייה בלבד": משתמש בלוחות ורואה כל עדכון שלך, אבל לא יכול לשנות כלום. הסרה חותכת את הגישה.';
        drawMembers();
        $('#kmMembers',el).onclick=function(e){var t=e.target.closest('[data-rm]');if(!t)return;k=data.children[id]||k;var m=k.members[+t.dataset.rm];k.members.splice(+t.dataset.rm,1);setRole(m,'');persist('children',id);drawMembers();render();toast('הגישה של '+m+' הוסרה')};
        $('#kmMembers',el).onchange=function(e){var t=e.target.closest('[data-role]');if(!t)return;k=data.children[id]||k;var m=k.members[+t.dataset.role];setRole(m,t.value);persist('children',id);render();toast(t.value==='view'?m+': צפייה בלבד':m+': עריכה')};
        $('#kmAdd',el).onclick=function(){
          k=data.children[id]||k;
          var m=$('#kmMail',el).value.trim().toLowerCase();
          if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){toast('כתוב כתובת מייל תקינה');return}
          if(k.members.indexOf(m)>=0){toast('המייל הזה כבר ברשימה');return}
          var role=$('#kmRole',el).value;
          k.members.push(m);setRole(m,role);persist('children',id);$('#kmMail',el).value='';$('#kmRole',el).value='edit';drawMembers();render();toast('שותף עם '+m+(role==='view'?' (צפייה בלבד)':' (עריכה)'));
        };
      }else{
        var ro=readOnly(k);
        $('#kmShareHelp',el).textContent=ro?'הילד הזה משותף איתך לצפייה בלבד. אפשר להשתמש בלוחות, ועדכונים מופיעים אצלך אוטומטית, אבל אי אפשר לשנות אותם.':'הילד הזה משותף איתך לעריכה. שינויים שלך מופיעים אצל כולם. רק מי ששיתף אותו יכול לשנות את השיתוף או למחוק אותו.';
        $('#kmMembers',el).hidden=true;$('#kmAddRow',el).hidden=true;$('#kmDel',el).hidden=true;
        if(ro){$('#kmName',el).disabled=true;$('#kmGender',el).disabled=true;$('#kmSave',el).hidden=true}
      }
    }
    $('#kmSave',el).onclick=function(){k=data.children[id]||k;var n=$('#kmName',el).value.trim();if(!n){toast('כתוב שם');return}k.name=n;k.gender=$('#kmGender',el).value;persist('children',id);close();render()};
    var d=$('#kmDel',el);
    d.onclick=function(){
      if(!d.classList.contains('armed')){d.classList.add('armed');d.textContent='לחץ שוב למחיקה סופית';return}
      kidBoards(id).forEach(function(b){removeDoc('boards',b.id)});Object.keys(data.images).filter(function(x){return data.images[x].childId===id}).forEach(function(x){removeDoc('images',x)});removeDoc('children',id);close();render();toast('נמחק');
    };
  });
}

/* ---------- boards: create, copy, delete ---------- */
function instantiate(key,childId,map,order){
  var t=TPL[key];
  return {id:map[key]||uid(),childId:childId,name:t.name,cols:t.cols,order:order,cells:t.c.map(function(r){
    var l=(r[3]&&r[3].charAt(0)==='@'&&map[r[3].slice(1)])||'';
    return {id:uid(),label:r[0],say:'',emoji:r[1],img:'',color:r[2],link:l};
  })};
}
function makeKit(childId){
  var map={},base=Date.now();KIT.forEach(function(k){map[k]=uid()});
  KIT.forEach(function(k,i){var b=instantiate(k,childId,map,base+i);data.boards[b.id]=b;persist('boards',b.id)});
  return map;
}
function addKit(childId,open){
  var map=makeKit(childId),k=data.children[childId];
  if(k&&!k.home){k.home=map.main;persist('children',childId)}
  if(open){ui.cur=map.main;ui.stack=[]}
  reconcile();render();toast('נוספה ערכה בסיסית');
}
function addExtras(childId,linkHome){
  var k=data.children[childId];if(!k)return 0;
  var have={};kidBoards(childId).forEach(function(b){have[b.name]=b});
  var made=[],base=Date.now();
  EXTRA.forEach(function(key,i){
    if(have[TPL[key].name])return;
    var b=instTree(key,childId,base+i*20);
    data.boards[b.id]=b;persist('boards',b.id);made.push({key:key,b:b});
  });
  if(!k.home||!data.boards[k.home]){
    var mid=addTemplate('main',childId),mb=data.boards[mid];
    mb.cells=mb.cells.filter(function(c){return ['אוכל','רגשות','מקומות','אנשים'].indexOf(c.label)<0});persist('boards',mid);
  }
  var home=data.boards[k.home];
  if(linkHome&&home){
    var added=false;
    made.forEach(function(m){
      if(m.b.id===home.id)return;
      if(home.cells.some(function(c){return c.link===m.b.id}))return;
      var l=EXTRA_LINK[m.key];
      home.cells.push({id:uid(),label:m.b.name,say:'',emoji:l[0],img:'',color:l[1],link:m.b.id});added=true;
    });
    if(added)persist('boards',home.id);
  }
  return made.length;
}
/* לוח עם תת-לוחות (למשל חיות לפי קטגוריות): יוצרים קודם את התת-לוחות ומקשרים אליהם */
function subMap(key,childId,base){
  var map={},t=TPL[key];
  (t.sub||[]).forEach(function(s,i){var sb=instantiate(s,childId,{},base+1+i);data.boards[sb.id]=sb;persist('boards',sb.id);map[s]=sb.id});
  return map;
}
function instTree(key,childId,order){
  var map=subMap(key,childId,order),b=instantiate(key,childId,map,order);
  b.cells.forEach(function(c){if(!c.link||!data.boards[c.link])c.link=''});return b;
}
function addTemplate(key,childId){
  var b=instTree(key,childId,Date.now());
  data.boards[b.id]=b;persist('boards',b.id);
  var k=data.children[childId];if(k&&!k.home){k.home=b.id;persist('children',childId)}
  return b.id;
}
function copyBoardTo(boardId,toKid){
  var src=data.boards[boardId];if(!src)return;
  var hadLinks=src.cells.some(function(c){return c.link});
  var b={id:uid(),childId:toKid,name:src.name,cols:src.cols,order:Date.now(),kind:src.kind||'',ret:src.ret||0,keep:src.keep===0?0:1,sl:src.sl===0?0:1,bg:remapImg(data.images,src.bg||'',toKid,function(i){persist('images',i)}),cells:src.cells.map(function(c){return {id:uid(),label:c.label,say:c.say,emoji:c.emoji,img:c.img,color:c.color,link:'',f:c.f||'',fs:c.fs||'',pm:c.pm||'',pf:c.pf||'',hid:c.hid||0,r:c.r||null,aud:c.aud||''}})};
  b.cells.forEach(function(c){c.img=remapImg(data.images,c.img,toKid,function(i){persist('images',i)});c.aud=remapImg(data.images,c.aud,toKid,function(i){persist('images',i)})});
  data.boards[b.id]=b;persist('boards',b.id);
  var k=data.children[toKid];if(k&&!k.home){k.home=b.id;persist('children',toKid)}
  toast('הלוח הועתק אל '+(k?k.name:'')+(hadLinks?'. קישורים לתיקיות לא הועתקו.':''));
}
function deleteBoard(id){
  var b=data.boards[id];if(!b)return;
  var cid=b.childId,k=data.children[cid];
  removeDoc('boards',id);
  Object.keys(data.boards).forEach(function(x){var o=data.boards[x],ch=false;o.cells.forEach(function(c){if(c.link===id){c.link='';ch=true}});if(ch)persist('boards',x)});
  if(k&&k.home===id){var rest=kidBoards(cid);k.home=rest[0]?rest[0].id:'';persist('children',cid)}
  ui.stack=ui.stack.filter(function(x){return x!==id});
  if(ui.cur===id)ui.cur=ui.stack.pop()||null;
  reconcile();render();toast('הלוח "'+b.name+'" נמחק');
}

/* edit bar */
$('#bName').addEventListener('input',function(e){var b=board();if(!b)return;b.name=e.target.value.trim()||'ללא שם';$('#boardTitle').textContent=b.name;saveBoard()});
function setCols(d){var b=board();b.cols=clampCols(b.cols+d);saveBoard();renderChrome();renderGrid()}
$('#colsDec').onclick=function(){setCols(-1)};
$('#colsInc').onclick=function(){setCols(1)};
$('#btnHome').onclick=function(){var k=kid();k.home=ui.cur;saveKid();renderChrome();toast('הלוח הוגדר כלוח הראשי של '+k.name)};
$('#btnPrint').onclick=function(){printBoard()};
$('#btnSymbols').onclick=function(){openBulkSymbols()};
$('#btnPasteList').onclick=function(){openPasteList()};
var armTimer=0;
$('#btnDelBoard').onclick=function(){
  var d=$('#btnDelBoard');
  if(!d.classList.contains('armed')){d.classList.add('armed');d.textContent='לחץ שוב למחיקה';clearTimeout(armTimer);armTimer=setTimeout(function(){d.classList.remove('armed');d.textContent='מחק לוח'},3500);return}
  deleteBoard(ui.cur);
};

/* ---------- drag to reorder ---------- */
var dragId=null;
$('#grid').addEventListener('dragstart',function(e){var el=e.target.closest('[data-id]');if(!el)return;dragId=el.dataset.id;try{e.dataTransfer.setData('text/plain',dragId);e.dataTransfer.effectAllowed='move'}catch(x){}});
$('#grid').addEventListener('dragover',function(e){if(!dragId)return;var el=e.target.closest('[data-id]');if(el){e.preventDefault();each(document.querySelectorAll('.dragover'),function(n){n.classList.remove('dragover')});el.classList.add('dragover')}});
$('#grid').addEventListener('dragend',function(){dragId=null;each(document.querySelectorAll('.dragover'),function(n){n.classList.remove('dragover')})});
$('#grid').addEventListener('drop',function(e){
  var el=e.target.closest('[data-id]');if(!dragId||!el)return;e.preventDefault();
  reorder(dragId,el.dataset.id);dragId=null;
});
function reorder(fromId,toId){
  var cells=board().cells,from=cells.findIndex(function(c){return c.id===fromId}),to=cells.findIndex(function(c){return c.id===toId});
  if(from<0||to<0||from===to)return;
  cells.splice(to,0,cells.splice(from,1)[0]);saveBoard();renderGrid();
}
(function(){
  var g=$('#grid'),timer=0,active=null,startX=0,startY=0,over=null;
  function clear(){clearTimeout(timer);timer=0;if(active)active.classList.remove('lift');each(g.querySelectorAll('.dragover'),function(n){n.classList.remove('dragover')});active=null;over=null}
  g.addEventListener('touchstart',function(e){
    if(!edit()||e.target.closest('.scene'))return;var el=e.target.closest('[data-id]');if(!el)return;
    var t=e.touches[0];startX=t.clientX;startY=t.clientY;
    timer=setTimeout(function(){active=el;el.classList.add('lift');try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}},380);
  },{passive:true});
  g.addEventListener('touchmove',function(e){
    var t=e.touches[0];
    if(!active){if(Math.abs(t.clientX-startX)>8||Math.abs(t.clientY-startY)>8)clearTimeout(timer);return}
    e.preventDefault();
    var n=document.elementFromPoint(t.clientX,t.clientY),tgt=n&&n.closest?n.closest('[data-id]'):null;
    each(g.querySelectorAll('.dragover'),function(x){x.classList.remove('dragover')});
    over=tgt&&tgt!==active?tgt:null;if(over)over.classList.add('dragover');
  },{passive:false});
  function end(e){
    var wasActive=!!active;
    if(active&&over&&e.type==='touchend'){var a=active.dataset.id,o=over.dataset.id;clear();reorder(a,o);suppress=Date.now();return}
    clear();if(wasActive)suppress=Date.now();
  }
  g.addEventListener('touchend',end);g.addEventListener('touchcancel',end);
  g.addEventListener('contextmenu',function(e){if(edit())e.preventDefault()});
})();

/* ---------- modal helper ---------- */
var closers=[];
function modal(html,mount){
  var root=$('#modalRoot');
  var scrim=document.createElement('div');scrim.className='scrim';
  scrim.innerHTML='<div class="sheet" role="dialog" aria-modal="true" dir="rtl" lang="he">'+html+'</div>';
  root.appendChild(scrim);
  var prev=document.activeElement;
  function close(){scrim.remove();closers=closers.filter(function(f){return f!==close});if(prev&&prev.focus)try{prev.focus()}catch(e){}}
  closers.push(close);
  scrim.addEventListener('mousedown',function(e){if(e.target===scrim)close()});
  mount(scrim.firstChild,close);
  var f=scrim.querySelector('[autofocus]');if(f)f.focus();
  return close;
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&closers.length)closers[closers.length-1]()});

/* ---------- boards drawer ---------- */
function openBoards(){
  var k=kid();if(!k)return;
  var others=kidList().filter(function(x){return x.id!==k.id});
  modal('<h2>הלוחות של '+esc(k.name)+'</h2><div class="list" id="bl"></div>'+
    '<div class="col"><label for="newName">לוח ריק חדש</label><div class="row"><input type="text" id="newName" placeholder="למשל: בגן" maxlength="40" style="flex:1 1 160px;width:auto"><button class="btn primary" id="newBtn">צור</button></div></div>'+
    '<div class="col"><span class="fl">הוספה בלחיצה אחת</span><div class="row"><button class="btn primary" data-tpl="kit">ערכה בסיסית (5 לוחות)</button><button class="btn primary" data-tpl="extra">ארוחה, התארגנות בוקר, משחקים, חיות</button></div><p class="help">הלוחות מקושרים כתאים בלוח הראשי. לוח שכבר קיים לא יתווסף שוב.</p></div>'+
    '<div class="col"><span class="fl">הוסף לוח מוכן אחד</span><div class="row" id="tpls">'+
      LIBRARY.map(function(x){return '<button class="btn" data-tpl="'+x+'">'+esc(TPL[x].name)+'</button>'}).join('')+'</div></div>'+
    (others.length&&board()?'<div class="col"><label for="cpTo">העתק את "'+esc(board().name)+'" לילד אחר</label><div class="row"><select id="cpTo" style="flex:1 1 160px;width:auto">'+others.map(function(o){return '<option value="'+esc(o.id)+'">'+esc(o.name)+'</option>'}).join('')+'</select><button class="btn" id="cpBtn">העתק</button></div></div>':'')+
    '<div class="actions"><button class="btn" id="bStats">📊 נתוני שימוש</button><button class="btn grow" id="x">סגור</button></div>',
  function(el,close){
    $('#bStats',el).onclick=function(){close();openStats(k.id)};
    if(readOnly(k))Array.prototype.forEach.call(el.querySelectorAll('.col'),function(c){c.hidden=true});
    function list(){
      var bs=kidBoards(k.id);
      $('#bl',el).innerHTML=bs.length?bs.map(function(b,i){
        var main='<button class="btn" style="flex:1 1 0;min-width:0;width:auto" data-b="'+esc(b.id)+'"'+(b.id===ui.cur?' aria-current="true"':'')+'><span>'+esc(b.name)+'</span>'+(b.id===k.home?'<span class="badge">ראשי</span>':'<span style="color:var(--muted);font-weight:500">'+({schedule:'סדר יום · ',firstthen:'קודם ואחר כך · ',scene:'סצנה · '}[b.kind]||'')+b.cells.length+(b.kind==='scene'?' אזורים':' תאים')+'</span>')+'</button>';
        var mv='<button class="btn" type="button" data-mvb="'+esc(b.id)+'" data-dir="-1" aria-label="להעלות את '+esc(b.name)+'" title="למעלה" style="flex:0 0 auto;width:auto;min-width:44px;padding:0 8px"'+(i===0?' disabled':'')+'>▲</button><button class="btn" type="button" data-mvb="'+esc(b.id)+'" data-dir="1" aria-label="להוריד את '+esc(b.name)+'" title="למטה" style="flex:0 0 auto;width:auto;min-width:44px;padding:0 8px"'+(i===bs.length-1?' disabled':'')+'>▼</button>';
        return readOnly(k)?main:'<div style="display:flex;gap:6px;align-items:stretch">'+main+mv+'<button class="btn danger" type="button" data-delb="'+esc(b.id)+'" aria-label="מחק את הלוח '+esc(b.name)+'" title="מחק לוח" style="flex:0 0 auto;width:auto;min-width:52px;padding:0 12px">🗑</button></div>';
      }).join(''):'<p class="help">אין עדיין לוחות.</p>';
    }
    list();
    el.addEventListener('click',function(e){
      var mvb=e.target.closest('[data-mvb]');
      if(mvb){
        var bs=kidBoards(k.id),i=bs.findIndex(function(x){return x.id===mvb.dataset.mvb}),j=i+(+mvb.dataset.dir);
        if(i<0||j<0||j>=bs.length)return;
        var t=bs[i];bs[i]=bs[j];bs[j]=t;
        var base=Date.now();bs.forEach(function(x,n){var o=base+n;if(x.order!==o){x.order=o;persist('boards',x.id)}});
        list();var f=el.querySelector('[data-mvb="'+CSS.escape(mvb.dataset.mvb)+'"][data-dir="'+mvb.dataset.dir+'"]');if(f&&!f.disabled)f.focus();
        return;
      }
      var db=e.target.closest('[data-delb]');
      if(db){
        var bb=data.boards[db.dataset.delb];if(!bb)return;
        if(!db.classList.contains('armed')){
          Array.prototype.forEach.call(el.querySelectorAll('[data-delb].armed'),function(x){x.classList.remove('armed');x.textContent='🗑'});
          db.classList.add('armed');db.textContent='לחץ שוב למחיקה';return;
        }
        deleteBoard(bb.id);list();return;
      }
      var b=e.target.closest('[data-b]');if(b){pick(b.dataset.b);close();return}
      var t=e.target.closest('[data-tpl]');
      if(t){
        if(t.dataset.tpl==='kit'){addKit(k.id,true);close();return}
        if(t.dataset.tpl==='extra'){var n=addExtras(k.id,true);reconcile();render();close();toast(n?'נוספו '+n+' לוחות':'הלוחות האלה כבר קיימים');return}
        var id=addTemplate(t.dataset.tpl,k.id);pick(id);close();toast('הלוח נוסף');
      }
    });
    $('#x',el).onclick=close;
    function create(){
      var name=$('#newName',el).value.trim()||'לוח חדש';
      var id=uid();data.boards[id]={id:id,childId:k.id,name:name,cols:3,order:Date.now(),cells:[]};persist('boards',id);
      if(!k.home){k.home=id;persist('children',k.id)}
      ui.cur=id;ui.stack=[];ui.mode='edit';render();close();
    }
    $('#newBtn',el).onclick=create;
    $('#newName',el).addEventListener('keydown',function(e){if(e.key==='Enter')create()});
    if($('#cpBtn',el))$('#cpBtn',el).onclick=function(){copyBoardTo(ui.cur,$('#cpTo',el).value);close()};
  });
}

/* ---------- images ---------- */
function blobToDataURL(blob,cb){var fr=new FileReader();fr.onload=function(){cb(fr.result)};fr.readAsDataURL(blob)}
function storeImage(dataUrl,meta,cb){
  var cid=(meta&&meta.childId)||(board()&&board().childId)||ui.kid||'';
  if(meta&&meta.pid){var ex=Object.keys(data.images).filter(function(k){var o=data.images[k];return o.pid===meta.pid&&o.source==='arasaac'&&o.childId===cid})[0];if(ex){cb('img:'+ex);return}}
  var id=uid();
  data.images[id]=normImage(id,{data:dataUrl,source:meta&&meta.source,pid:meta&&meta.pid,childId:cid});
  persist('images',id);cb('img:'+id);
}
function shrink(src,cb,fail,opt){
  opt=opt||{};
  var im=new Image();
  im.onload=function(){
    var max=opt.max||240,k=Math.min(1,max/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k));
    var cv=document.createElement('canvas');cv.width=w;cv.height=h;var cx=cv.getContext('2d');if(opt.jpeg){cx.fillStyle='#fff';cx.fillRect(0,0,w,h)}cx.drawImage(im,0,0,w,h);
    try{cb(opt.jpeg?cv.toDataURL('image/jpeg',0.82):cv.toDataURL('image/png'))}catch(e){fail&&fail()}
  };
  im.onerror=function(){fail&&fail()};
  im.src=src;
}

/* ---------- עורך תמונה: חיתוך, סיבוב, בהירות, ניגודיות, חדות ---------- */
function clamp255(v){return v<0?0:v>255?255:v}
function adjustPixels(cx,w,h,o){
  if(!w||!h)return;
  var id=cx.getImageData(0,0,w,h),p=id.data,n=p.length,i;
  var br=o.br*2.55,ct=(100+o.ct)/100,lo=o.lo||0,hi=o.hi||255,lv=255/Math.max(1,hi-lo);
  if(br||o.ct||lo||hi!==255){
    var lut=new Uint8ClampedArray(256);
    for(i=0;i<256;i++){var v=(i-lo)*lv;v=(v-128)*ct+128+br;lut[i]=clamp255(v)}
    for(i=0;i<n;i+=4){p[i]=lut[p[i]];p[i+1]=lut[p[i+1]];p[i+2]=lut[p[i+2]]}
  }
  if(o.sh>0){
    /* מסכת חידוד: מקור + כמות × (מקור − טשטוש) */
    var amt=o.sh/100*1.6,src=new Uint8ClampedArray(p),x,y,c,k;
    for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){
      k=(y*w+x)*4;
      for(c=0;c<3;c++){
        var b=(src[k-w*4-4+c]+src[k-w*4+c]+src[k-w*4+4+c]+src[k-4+c]+src[k+c]+src[k+4+c]+src[k+w*4-4+c]+src[k+w*4+c]+src[k+w*4+4+c])/9;
        p[k+c]=clamp255(src[k+c]+amt*(src[k+c]-b));
      }
    }
  }
  cx.putImageData(id,0,0);
}
function autoLevels(cv){
  var w=cv.width,h=cv.height,p=cv.getContext('2d').getImageData(0,0,w,h).data,hist=new Uint32Array(256),n=0,i;
  for(i=0;i<p.length;i+=16){hist[(p[i]*299+p[i+1]*587+p[i+2]*114)/1000|0]++;n++}
  var lo=0,hi=255,acc=0;
  for(i=0;i<256;i++){acc+=hist[i];if(acc>n*0.01){lo=i;break}}
  acc=0;for(i=255;i>=0;i--){acc+=hist[i];if(acc>n*0.01){hi=i;break}}
  if(hi-lo<40){lo=0;hi=255}
  return {lo:lo,hi:hi};
}
function openPhotoEditor(src,onDone){
  var im=new Image();
  im.onload=function(){
    var MAX=1600,k=Math.min(1,MAX/Math.max(im.width,im.height));
    var work=document.createElement('canvas');work.width=Math.round(im.width*k);work.height=Math.round(im.height*k);
    var wx=work.getContext('2d');wx.fillStyle='#fff';wx.fillRect(0,0,work.width,work.height);wx.drawImage(im,0,0,work.width,work.height);
    var o={br:0,ct:0,sh:0,lo:0,hi:255},crop={x:0,y:0,w:1,h:1},square=false;
    modal(
      '<h2>עריכת תמונה</h2>'+
      '<p class="help">גרור את המסגרת או את העיגולים בפינות כדי לחתוך.</p>'+
      '<div class="pe-stage" id="peStage"><canvas id="peCv"></canvas><div class="pe-crop" id="peCrop"><span class="pe-h" data-h="nw"></span><span class="pe-h" data-h="ne"></span><span class="pe-h" data-h="sw"></span><span class="pe-h" data-h="se"></span></div></div>'+
      '<div class="row"><button class="btn" type="button" id="peRot">↻ סובב</button><button class="btn" type="button" id="peSq" aria-pressed="false">חיתוך ריבועי</button><button class="btn" type="button" id="peFull">בלי חיתוך</button><button class="btn" type="button" id="peAuto">✨ שיפור אוטומטי</button></div>'+
      '<div class="pe-sl"><label for="peSh">חדות</label><input type="range" id="peSh" min="0" max="100" value="0"></div>'+
      '<div class="pe-sl"><label for="peBr">בהירות</label><input type="range" id="peBr" min="-50" max="50" value="0"></div>'+
      '<div class="pe-sl"><label for="peCt">ניגודיות</label><input type="range" id="peCt" min="-50" max="60" value="0"></div>'+
      '<div class="actions"><button class="btn" type="button" id="peReset">איפוס</button><button class="btn" type="button" id="peCancel">ביטול</button><button class="btn primary grow" type="button" id="peOk">השתמש בתמונה</button></div>',
    function(el,close){
      var q=function(x){return $(x,el)},cv=q('#peCv'),box=q('#peCrop'),raf=0;
      function draw(){
        raf=0;
        var DW=720,kk=Math.min(1,DW/Math.max(work.width,work.height));
        cv.width=Math.round(work.width*kk);cv.height=Math.round(work.height*kk);
        var cx=cv.getContext('2d');cx.drawImage(work,0,0,cv.width,cv.height);
        adjustPixels(cx,cv.width,cv.height,{br:o.br,ct:o.ct,sh:o.sh*0.6,lo:o.lo,hi:o.hi});
        placeBox();
      }
      function redraw(){if(!raf)raf=requestAnimationFrame(draw)}
      function placeBox(){box.style.left=(crop.x*100)+'%';box.style.top=(crop.y*100)+'%';box.style.width=(crop.w*100)+'%';box.style.height=(crop.h*100)+'%'}
      function ratio(){return work.width/work.height}
      function fixSquare(){
        if(!square)return;
        var r=ratio(),side=Math.min(crop.w*r,crop.h);/* בצלעות של גובה */
        var nw=side/r,nh=side,cxm=crop.x+crop.w/2,cym=crop.y+crop.h/2;
        crop.w=nw;crop.h=nh;crop.x=Math.min(Math.max(0,cxm-nw/2),1-nw);crop.y=Math.min(Math.max(0,cym-nh/2),1-nh);
      }
      /* גרירה */
      var drag=null;
      function pt(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
      box.addEventListener('pointerdown',function(e){
        e.preventDefault();var h=e.target.dataset&&e.target.dataset.h;
        drag={h:h||'move',p:pt(e),c:{x:crop.x,y:crop.y,w:crop.w,h:crop.h}};
        try{box.setPointerCapture(e.pointerId)}catch(_){}
      });
      box.addEventListener('pointermove',function(e){
        if(!drag)return;e.preventDefault();
        var p=pt(e),dx=p.x-drag.p.x,dy=p.y-drag.p.y,c=drag.c,MIN=0.08,x1=c.x,y1=c.y,x2=c.x+c.w,y2=c.y+c.h;
        if(drag.h==='move'){
          crop.x=Math.min(Math.max(0,c.x+dx),1-c.w);crop.y=Math.min(Math.max(0,c.y+dy),1-c.h);placeBox();return;
        }
        if(drag.h.indexOf('w')>=0)x1=Math.min(Math.max(0,c.x+dx),x2-MIN);
        if(drag.h.indexOf('e')>=0)x2=Math.max(Math.min(1,x2+dx),x1+MIN);
        if(drag.h.indexOf('n')>=0)y1=Math.min(Math.max(0,c.y+dy),y2-MIN);
        if(drag.h.indexOf('s')>=0)y2=Math.max(Math.min(1,y2+dy),y1+MIN);
        if(square){
          var r=ratio(),side=Math.min((x2-x1)*r,y2-y1);
          if(drag.h.indexOf('w')>=0)x1=x2-side/r;else x2=x1+side/r;
          if(drag.h.indexOf('n')>=0)y1=y2-side;else y2=y1+side;
        }
        crop.x=x1;crop.y=y1;crop.w=x2-x1;crop.h=y2-y1;placeBox();
      });
      var end=function(){drag=null};box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end);
      q('#peRot').onclick=function(){
        var t=document.createElement('canvas');t.width=work.height;t.height=work.width;
        var tx=t.getContext('2d');tx.translate(t.width,0);tx.rotate(Math.PI/2);tx.drawImage(work,0,0);
        work=t;crop={x:0,y:0,w:1,h:1};fixSquare();redraw();
      };
      q('#peSq').onclick=function(){square=!square;q('#peSq').setAttribute('aria-pressed',String(square));if(square)fixSquare();placeBox()};
      q('#peFull').onclick=function(){square=false;q('#peSq').setAttribute('aria-pressed','false');crop={x:0,y:0,w:1,h:1};placeBox()};
      function sync(){q('#peSh').value=o.sh;q('#peBr').value=o.br;q('#peCt').value=o.ct}
      ['Sh','Br','Ct'].forEach(function(n){q('#pe'+n).addEventListener('input',function(e){o[n.toLowerCase()]=+e.target.value;redraw()})});
      q('#peAuto').onclick=function(){var l=autoLevels(work);o.lo=l.lo;o.hi=l.hi;o.sh=Math.max(o.sh,45);o.ct=Math.max(o.ct,8);sync();redraw();toast('שופר אוטומטית. אפשר לכוונן עם הסרגלים')};
      q('#peReset').onclick=function(){o={br:0,ct:0,sh:0,lo:0,hi:255};sync();redraw()};
      q('#peCancel').onclick=close;
      q('#peOk').onclick=function(){
        var sx=Math.round(crop.x*work.width),sy=Math.round(crop.y*work.height),sw=Math.max(1,Math.round(crop.w*work.width)),sh=Math.max(1,Math.round(crop.h*work.height));
        var OUT=480,kk=Math.min(1,OUT/Math.max(sw,sh)),out=document.createElement('canvas');
        out.width=Math.max(1,Math.round(sw*kk));out.height=Math.max(1,Math.round(sh*kk));
        var ox=out.getContext('2d');ox.imageSmoothingQuality='high';ox.fillStyle='#fff';ox.fillRect(0,0,out.width,out.height);ox.drawImage(work,sx,sy,sw,sh,0,0,out.width,out.height);
        adjustPixels(ox,out.width,out.height,o);
        var u;try{u=out.toDataURL('image/jpeg',0.85)}catch(e){toast('לא ניתן לשמור את התמונה');return}
        close();onDone(u);
      };
      draw();
    });
  };
  im.onerror=function(){toast('לא ניתן לקרוא את התמונה')};
  im.src=src;
}
function resizeFile(file,meta,cb){
  blobToDataURL(file,function(src){shrink(src,function(u){storeImage(u,meta,cb)},function(){toast('לא ניתן לקרוא את התמונה')},{max:420,jpeg:!/png|gif/.test(file.type)})});
}

/* ---------- ARASAAC ---------- */
var AR_API='https://api.arasaac.org/v1/pictograms/he/search/',AR_IMG='https://static.arasaac.org/pictograms/';
function arSearch(q,cb,fail){
  /* כשאין תוצאות, ארסאאק מחזיר שגיאה 404. זו לא בעיית אינטרנט אלא פשוט "לא נמצא" */
  fetch(AR_API+encodeURIComponent(q)).then(function(r){if(r.status===404)return [];if(!r.ok)throw 0;return r.json()}).then(function(j){cb(Array.isArray(j)?j.slice(0,24):[])},function(){fail()});
}
function arTake(pid,cb){
  fetch(AR_IMG+pid+'/'+pid+'_300.png').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){
    blobToDataURL(b,function(src){shrink(src,function(u){storeImage(u,{source:'arasaac',pid:String(pid)},cb)},function(){toast('לא ניתן לעבד את הסימבול')})});
  },function(){toast('לא ניתן להוריד את הסימבול. בדוק חיבור לאינטרנט.')});
}

function arFind(word){
  return fetch(AR_API+encodeURIComponent(word)).then(function(r){if(r.status===404)return [];if(!r.ok)throw 0;return r.json()}).then(function(j){return Array.isArray(j)&&j[0]?String(j[0]._id):''});
}
var arCache={};
function arData(pid){
  if(arCache[pid])return Promise.resolve(arCache[pid]);
  return fetch(AR_IMG+pid+'/'+pid+'_300.png').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(blob){
    return new Promise(function(res,rej){blobToDataURL(blob,function(src){shrink(src,function(u){arCache[pid]=u;res(u)},rej)})});
  });
}
function arImage(pid,childId){
  return arData(pid).then(function(u){return new Promise(function(res){storeImage(u,{source:'arasaac',pid:String(pid),childId:childId},res)})});
}
/* החלפה גורפת לסימבולים מארסאאק */
var lastBulk=null;
function openBulkSymbols(){
  var k=kid(),b=board();if(!k||!b)return;
  modal('<h2>החלפת סמלים בסימבולים מארסאאק</h2>'+
    '<p class="help">לכל תא נחפש בארסאאק לפי הכיתוב שעליו, ונשים את התוצאה הראשונה. לפעמים התוצאה הראשונה לא מתאימה, ולכן בסוף יש רשימה של מה שלא נמצא, וכפתור ביטול שמחזיר את הכול.</p>'+
    '<div class="col"><label for="bkScope">איפה להחליף</label><select id="bkScope"><option value="board">בלוח הנוכחי ('+esc(b.name)+')</option><option value="kid">בכל הלוחות של '+esc(k.name)+'</option><option value="all">בכל הלוחות של כל הילדים</option></select></div>'+
    '<label class="switch"><span>לא לגעת בתמונות שהעליתי בעצמי</span><input type="checkbox" id="bkKeep" checked></label>'+
    '<label class="switch"><span>לדלג על תאים שכבר יש בהם סימבול מארסאאק</span><input type="checkbox" id="bkSkip" checked></label>'+
    '<p class="help" id="bkMsg"></p>'+
    '<div class="actions"><button class="btn" id="bkClose">סגור</button><button class="btn" id="bkUndo" hidden>בטל את ההחלפה</button><button class="btn primary grow" id="bkGo">התחל החלפה</button></div>',
  function(el,close){
    var q=function(s){return $(s,el)},stop=false,running=false;
    function cellsFor(scope){
      var boards=scope==='board'?[b]:scope==='kid'?kidBoards(k.id):Object.keys(data.boards).map(function(x){return data.boards[x]});
      var out=[];boards.forEach(function(bd){bd.cells.forEach(function(c){out.push({b:bd,c:c})})});return out;
    }
    q('#bkClose').onclick=function(){stop=true;close()};
    q('#bkUndo').onclick=function(){
      if(!lastBulk)return;
      lastBulk.forEach(function(x){var bd=data.boards[x.b];if(!bd)return;var c=bd.cells.filter(function(y){return y.id===x.c})[0];if(c){c.img=x.img;c.emoji=x.emoji;persist('boards',bd.id)}});
      lastBulk=null;q('#bkUndo').hidden=true;q('#bkMsg').textContent='הסמלים הוחזרו כמו שהיו.';renderGrid();
    };
    q('#bkGo').onclick=function(){
      if(running){stop=true;return}
      var keep=q('#bkKeep').checked,skip=q('#bkSkip').checked;
      var list=cellsFor(q('#bkScope').value).filter(function(x){
        if(!x.c.label.trim())return false;
        var im=x.c.img&&x.c.img.indexOf('img:')===0?data.images[x.c.img.slice(4)]:null;
        if(keep&&((im&&im.source!=='arasaac')||(x.c.img&&!im&&x.c.img.indexOf('data:')===0)))return false;
        if(skip&&im&&im.source==='arasaac')return false;
        return true;
      });
      if(!list.length){q('#bkMsg').textContent='אין תאים להחלפה.';return}
      var words={};list.forEach(function(x){words[x.c.label.trim()]=1});
      var ws=Object.keys(words),found={},missing=[],done=0,fail=0;
      running=true;stop=false;q('#bkGo').textContent='עצור';q('#bkUndo').hidden=true;
      function prog(t){q('#bkMsg').textContent=t}
      var qi=0;
      function worker(){
        if(stop||qi>=ws.length)return Promise.resolve();
        var w=ws[qi++];
        return arFind(w).then(function(pid){
          if(!pid){missing.push(w);return}
          return arData(pid).then(function(){found[w]=String(pid)});
        }).catch(function(){fail++;missing.push(w)}).then(function(){done++;prog('מעבד '+done+' מתוך '+ws.length+' מילים...');return worker()});
      }
      prog('מתחיל...');
      Promise.all([worker(),worker(),worker()]).then(function(){
        running=false;q('#bkGo').textContent='התחל החלפה';
        if(fail&&fail===done&&!Object.keys(found).length){prog('החיפוש בארסאאק לא זמין כרגע. בדוק חיבור לאינטרנט ונסה שוב.');return}
        var undo=[],touched={},n=0;
        list.forEach(function(x){var pid=found[x.c.label.trim()];if(!pid)return;var ref='';storeImage(arCache[pid],{source:'arasaac',pid:pid,childId:x.b.childId},function(r){ref=r});
          undo.push({b:x.b.id,c:x.c.id,img:x.c.img,emoji:x.c.emoji});x.c.img=ref;x.c.emoji='';touched[x.b.id]=1;n++});
        Object.keys(touched).forEach(function(id){persist('boards',id)});
        lastBulk=undo;renderGrid();
        var uniq=missing.filter(function(w,i){return missing.indexOf(w)===i});
        prog((stop?'נעצר. ':'')+'הוחלפו '+n+' תאים.'+(uniq.length?' לא נמצא סימבול למילים: '+uniq.join(', ')+'. אפשר לחפש להן ידנית בעריכת התא.':''));
        q('#bkUndo').hidden=!n;
      });
    };
  });
}

/* ---------- cell editor ---------- */
function openEditor(cellId,opts){
  opts=opts||{};
  var kk=kid(),isCore=!!opts.core;
  var b=isCore?{id:'core',childId:kk.id,cells:kk.core||(kk.core=[])}:board();
  var saveBoard=isCore?function(){persist('children',kk.id)}:function(){var bb=board();if(bb)persist('boards',bb.id)};
  var orig=cellId?b.cells.filter(function(c){return c.id===cellId})[0]:null;
  var d=orig?Object.assign({},orig):{id:uid(),label:'',say:'',emoji:'',img:'',color:'gray',link:'',f:'',fs:'',pm:'',pf:'',hid:0,r:opts.r||null,aud:''};
  var others=kidBoards(ui.kid).filter(function(x){return x.id!==b.id});
  modal(
    '<h2>'+(orig?'עריכת תא':'תא חדש')+'</h2>'+
    '<div class="preview"><div class="cw" id="pv"></div><div class="col" style="flex:1;min-width:0"><label for="fLabel">מה כתוב על התא</label><input type="text" id="fLabel" maxlength="30" autofocus></div></div>'+
    '<div class="col"><label for="fSay">מה להקריא <span style="color:var(--muted);font-weight:500">(אם שונה מהכיתוב)</span></label><div class="row"><input type="text" id="fSay" maxlength="80" placeholder="למשל: אני רוצה לשתות, או באותיות לטיניות: rotse" style="flex:1 1 160px;width:auto"><button class="btn" id="fHear" type="button">השמע</button></div><p class="help">אם ההגייה לא נכונה, כתוב כאן את המילה כפי שהיא צריכה להישמע. אפשר באותיות עבריות עם ניקוד, או באותיות לטיניות (למשל rotse) והאפליקציה תמיר לעברית עם ניקוד.</p><div class="help" id="fSayPv" hidden></div></div>'+
    '<div class="col"><label for="fFem">בלשון נקבה <span style="color:var(--muted);font-weight:500">(אם שונה, למשל: אוהבת)</span></label><input type="text" id="fFem" maxlength="80" placeholder="'+esc(FEM[d.label]||'ריק = אותו דבר')+'"><p class="help">אצל ילדה (לפי ההגדרה בתפריט הילד) יוצג הנוסח הזה. אם ריק, וקיימת צורה מוכרת, היא תיבחר לבד.</p></div>'+
    '<div class="col"><label for="fFemSay">הגייה בנקבה <span style="color:var(--muted);font-weight:500">(אם שונה, למשל: rotsa)</span></label><div class="row"><input type="text" id="fFemSay" maxlength="80" placeholder="ריק = אותה הגייה" style="flex:1 1 160px;width:auto"><button class="btn" id="fHearF" type="button">השמע בנקבה</button></div><div class="help" id="fFemPv" hidden></div></div>'+
    '<div class="row" style="gap:10px"><div class="col" style="flex:1 1 140px"><label for="fPm">ברבים <span style="color:var(--muted);font-weight:500">(למשל: רוצים)</span></label><input type="text" id="fPm" maxlength="40" placeholder="'+esc((INFL[d.label]||[])[1]||'')+'"></div><div class="col" style="flex:1 1 140px"><label for="fPf">ברבות <span style="color:var(--muted);font-weight:500">(למשל: רוצות)</span></label><input type="text" id="fPf" maxlength="40" placeholder="'+esc((INFL[d.label]||[])[2]||'')+'"></div></div>'+
    '<p class="help" style="margin-top:-8px">לחיצה ארוכה על התא במצב שימוש פותחת את כל הצורות (זכר, נקבה, רבים, רבות). למילים נפוצות הצורות מוכרות מראש.</p>'+
    '<div class="col"><span class="fl">הקלטת קול <span style="color:var(--muted);font-weight:500">(מתנגנת במקום ההקראה, עד 10 שניות)</span></span><div class="row"><button class="btn" id="fRec" type="button">🎙 הקלט</button><button class="btn" id="fPlay" type="button" hidden>▶ השמע</button><button class="btn" id="fNoRec" type="button" hidden>מחק הקלטה</button></div><p class="help" id="fRecSt" aria-live="polite"></p></div>'+
    '<div class="col"><span class="fl">סימבול מארסאאק</span>'+
      '<div class="row"><input type="text" id="fSym" placeholder="מילה לחיפוש" style="flex:1 1 140px;width:auto"><button class="btn" id="fSymGo" type="button">חפש</button></div>'+
      '<div class="symres" id="fSymRes" hidden></div>'+
      '<p class="help">החיפוש שולח את המילה בלבד לאתר ארסאאק. הסימבול נשמר אצלך. הסימבולים מוגנים ברישיון CC BY-NC-SA לשימוש לא מסחרי.</p></div>'+
    '<div class="col"><span class="fl">תמונה אחרת</span>'+
      '<div class="row"><input type="text" id="fEmoji" aria-label="אימוג׳י" placeholder="אימוג׳י" maxlength="8" style="width:96px;font-size:1.4rem;text-align:center">'+
      '<label class="btn" for="fFile" style="cursor:pointer">העלה תמונה</label><input type="file" id="fFile" accept="image/*" hidden>'+
      '<label class="btn" for="fCam" style="cursor:pointer">צלם</label><input type="file" id="fCam" accept="image/*" capture="environment" hidden>'+
      '<button class="btn" id="fEditImg" type="button" hidden>✂ ערוך תמונה</button><button class="btn" id="fNoImg" hidden>הסר תמונה</button></div>'+
      '<div class="paste" id="fPaste" contenteditable="true" role="textbox" aria-label="אזור הדבקת תמונה" inputmode="none" spellcheck="false">הדבק כאן תמונה (Ctrl+V, או לחיצה ארוכה והדבק), או גרור קובץ לכאן</div>'+
      '<input type="text" id="fSearch" placeholder="חפש אימוג׳י: אוכל, שמח, בית..." aria-label="חיפוש אימוג׳י">'+
      '<div class="emojis" id="fEmojis"></div></div>'+
    '<div class="col"><span class="fl">צבע</span><div class="swatches" id="fColors" role="radiogroup" aria-label="צבע"></div></div>'+
    '<div class="col"><span class="fl">סוג התא</span><div class="seg" id="fType" role="group" style="align-self:flex-start"><button data-t="word">מילה</button><button data-t="link">פותח לוח</button></div>'+
      '<div id="fLinkBox" hidden><label for="fLink" class="fl">איזה לוח לפתוח</label><select id="fLink"></select></div></div>'+
    '<label class="switch"><span>מוסתר <span class="help">(התא לא מוצג לילד, אבל שומר על המקום שלו. שימושי לחשיפה הדרגתית של מילים)</span></span><input type="checkbox" id="fHid"></label>'+
    (orig&&!d.r?'<div class="row"><button class="btn" id="mvR">הזז ימינה</button><button class="btn" id="mvL">הזז שמאלה</button></div>':'')+
    '<div class="actions">'+(orig?'<button class="btn danger" id="fDel">מחק תא</button>':'')+'<button class="btn" id="fCancel">ביטול</button><button class="btn primary grow" id="fSave">שמור</button></div>',
  function(el,close){
    var q=function(s){return $(s,el)};
    q('#fLabel').value=d.label;q('#fSay').value=d.say;q('#fFem').value=d.f||'';q('#fFemSay').value=d.fs||'';q('#fEmoji').value=d.emoji;q('#fSym').value=d.label;
    q('#fPm').value=d.pm||'';q('#fPf').value=d.pf||'';q('#fHid').checked=!!d.hid;
    var type=d.link&&data.boards[d.link]?'link':'word';
    q('#fLink').innerHTML=others.length?others.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>'}).join(''):'<option value="">אין לוחות אחרים</option>';
    if(d.link&&data.boards[d.link])q('#fLink').value=d.link;
    function pv(){
      var tmp={label:q('#fLabel').value||'תצוגה',emoji:d.emoji,img:d.img};
      q('#pv').innerHTML='<div class="cell c-'+esc(d.color)+'" style="pointer-events:none"><span class="sym">'+symHTML(tmp)+'</span><span class="lbl">'+esc(tmp.label)+'</span>'+(type==='link'?ICON.folder:'')+'</div>';
      q('#fNoImg').hidden=!d.img;q('#fEditImg').hidden=!d.img;
      each(q('#fType').querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x.dataset.t===type))});
      q('#fLinkBox').hidden=type!=='link';
      each(q('#fColors').querySelectorAll('.sw'),function(x){x.setAttribute('aria-checked',String(x.dataset.c===d.color))});
    }
    q('#fColors').innerHTML=COLORS.map(function(c){return '<button class="sw c-'+c[0]+'" role="radio" data-c="'+c[0]+'" aria-label="'+c[1]+'" title="'+c[1]+'"></button>'}).join('');
    q('#fColors').addEventListener('click',function(e){var s=e.target.closest('.sw');if(s){d.color=s.dataset.c;pv()}});
    q('#fType').addEventListener('click',function(e){var s=e.target.closest('button');if(s){type=s.dataset.t;pv()}});
    q('#fLabel').addEventListener('input',pv);
    q('#fEmoji').addEventListener('input',function(e){d.emoji=e.target.value.trim();if(d.emoji)d.img='';pv()});
    function emojis(){
      var t=q('#fSearch').value.trim(),list=EMOJIS.filter(function(x){return !t||x[1].indexOf(t)>=0||x[0]===t});
      q('#fEmojis').innerHTML=list.length?list.map(function(x){return '<button type="button" data-e="'+x[0]+'" aria-label="'+esc(x[1])+'">'+x[0]+'</button>'}).join(''):'<div class="no">לא נמצא. אפשר להקליד אימוג׳י בשדה למעלה או להעלות תמונה.</div>';
    }
    emojis();
    q('#fSearch').addEventListener('input',emojis);
    q('#fEmojis').addEventListener('click',function(e){var s=e.target.closest('[data-e]');if(!s)return;d.emoji=s.dataset.e;d.img='';q('#fEmoji').value=d.emoji;
      if(!q('#fLabel').value){var hit=EMOJIS.filter(function(x){return x[0]===d.emoji})[0];if(hit){q('#fLabel').value=hit[1].split(' ')[0]}}
      pv()});
    function useEdited(u){storeImage(u,{source:'upload'},function(ref){d.img=ref;d.emoji='';q('#fEmoji').value='';pv();toast('התמונה נוספה')})}
    function takeFile(f){if(f&&/^image\//.test(f.type))blobToDataURL(f,function(src){openPhotoEditor(src,useEdited)});else toast('לא נמצאה תמונה')}
    q('#fFile').addEventListener('change',function(e){takeFile(e.target.files[0]);e.target.value=''});
    q('#fCam').addEventListener('change',function(e){takeFile(e.target.files[0]);e.target.value=''});
    q('#fHear').onclick=function(){speak(q('#fSay').value.trim()||q('#fLabel').value.trim())};
    q('#fHearF').onclick=function(){speak(q('#fFemSay').value.trim()||q('#fFem').value.trim()||q('#fSay').value.trim()||FEM[q('#fLabel').value.trim()]||q('#fLabel').value.trim())};
    function pvSay(inp,box){var v=q(inp).value;var h=/[A-Za-z]/.test(v)?latinToHeb(v):'';q(box).hidden=!h;q(box).textContent=h?'יוקרא כך: '+h:''}
    q('#fSay').addEventListener('input',function(){pvSay('#fSay','#fSayPv')});q('#fFemSay').addEventListener('input',function(){pvSay('#fFemSay','#fFemPv')});pvSay('#fSay','#fSayPv');pvSay('#fFemSay','#fFemPv');
    var pz=q('#fPaste');
    pz.addEventListener('paste',function(e){
      e.preventDefault();var cd=e.clipboardData,f=null;
      if(cd){var it=cd.files&&cd.files[0];if(it)f=it;else if(cd.items)for(var i=0;i<cd.items.length;i++){if(cd.items[i].type.indexOf('image/')===0){f=cd.items[i].getAsFile();break}}}
      takeFile(f);
    });
    pz.addEventListener('beforeinput',function(e){e.preventDefault()});
    pz.addEventListener('dragover',function(e){e.preventDefault();pz.classList.add('over')});
    pz.addEventListener('dragleave',function(){pz.classList.remove('over')});
    pz.addEventListener('drop',function(e){e.preventDefault();pz.classList.remove('over');takeFile(e.dataTransfer&&e.dataTransfer.files[0])});
    q('#fNoImg').onclick=function(){d.img='';pv()};
    q('#fEditImg').onclick=function(){var s0=imgSrc(d.img);if(s0)openPhotoEditor(s0,useEdited)};
    /* ארסאאק */
    function symGo(){
      var w=q('#fSym').value.trim();if(!w){toast('כתוב מילה לחיפוש');return}
      var box=q('#fSymRes');box.hidden=false;box.innerHTML='<div class="no">מחפש...</div>';
      arSearch(w,function(list){
        box.innerHTML=list.length?list.map(function(x){return '<button type="button" data-p="'+esc(x._id)+'" aria-label="סימבול"><img src="'+AR_IMG+esc(x._id)+'/'+esc(x._id)+'_300.png" alt="" loading="lazy"></button>'}).join(''):'<div class="no">לא נמצאו סימבולים. נסה מילה אחרת.</div>';
      },function(){box.innerHTML='<div class="no">החיפוש לא זמין כרגע. בדוק חיבור לאינטרנט.</div>'});
    }
    q('#fSymGo').onclick=symGo;
    q('#fSym').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();symGo()}});
    q('#fSymRes').addEventListener('click',function(e){var s=e.target.closest('[data-p]');if(!s)return;
      arTake(s.dataset.p,function(ref){d.img=ref;d.emoji='';q('#fEmoji').value='';pv();toast('הסימבול נוסף')})});
    /* הקלטה */
    var newAud='',rec=null,recStream=null,recT=0;
    function recUI(){
      var has=!!(newAud||d.aud),on=!!(rec&&rec.state==='recording');
      q('#fRec').textContent=on?'⏹ עצור':(has?'🎙 הקלט מחדש':'🎙 הקלט');
      q('#fPlay').hidden=!has||on;q('#fNoRec').hidden=!has||on;
      if(!on)q('#fRecSt').textContent=has?'יש הקלטה. בלחיצה על התא היא תתנגן במקום ההקראה.':'';
    }
    function recStop(){clearTimeout(recT);if(rec&&rec.state==='recording')rec.stop()}
    q('#fRec').onclick=function(){
      if(rec&&rec.state==='recording'){recStop();return}
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){toast('המכשיר או הדפדפן לא תומכים בהקלטה');return}
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){
        recStream=st;var types=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];
        var mt=types.filter(function(t){return MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t)})[0];
        var opts={audioBitsPerSecond:32000};if(mt)opts.mimeType=mt;
        try{rec=new MediaRecorder(st,opts)}catch(e){rec=new MediaRecorder(st)}
        var chunks=[];
        rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
        rec.onstop=function(){
          st.getTracks().forEach(function(t){t.stop()});recStream=null;
          var blob=new Blob(chunks,{type:(rec.mimeType||mt||'audio/webm').split(';')[0]});
          var fr=new FileReader();
          fr.onload=function(){
            var u=String(fr.result||'');
            if(u.length>800000){toast('ההקלטה ארוכה מדי. נסה הקלטה קצרה יותר');recUI();return}
            if(!/^data:audio\//.test(u)){u=u.replace(/^data:[^;,]*/,'data:'+(blob.type||'audio/webm'))}
            newAud=u;recUI();
          };
          fr.readAsDataURL(blob);
        };
        rec.start();q('#fRecSt').textContent='מקליט... לחץ "עצור" בסיום';recUI();
        recT=setTimeout(recStop,10000);
      },function(){toast('אין גישה למיקרופון. צריך לאשר הקלטה בדפדפן')});
    };
    q('#fPlay').onclick=function(){var s=newAud||imgSrc(d.aud);if(s)playAud(s)};
    q('#fNoRec').onclick=function(){newAud='';d.aud='';recUI()};
    recUI();
    var close0=close;close=function(){recStop();if(recStream)recStream.getTracks().forEach(function(t){t.stop()});close0()};
    q('#fCancel').onclick=close;
    if(orig){
      q('#fDel').onclick=function(){
        var btn=q('#fDel');
        if(!btn.classList.contains('armed')){btn.classList.add('armed');btn.textContent='לחץ שוב למחיקה';return}
        b.cells=b.cells.filter(function(c){return c.id!==orig.id});saveBoard();renderGrid();close();
      };
      var mv=function(dir){var i=b.cells.findIndex(function(c){return c.id===orig.id}),j=i+dir;if(j<0||j>=b.cells.length)return;var t=b.cells[i];b.cells[i]=b.cells[j];b.cells[j]=t;saveBoard();renderGrid()};
      q('#mvR').onclick=function(){mv(-1)};q('#mvL').onclick=function(){mv(1)};
    }
    q('#fSave').onclick=function(){
      var label=q('#fLabel').value.trim();
      if(!label){toast('כתוב מה יופיע על התא');q('#fLabel').focus();return}
      d.label=label;d.say=q('#fSay').value.trim();d.f=q('#fFem').value.trim();d.fs=q('#fFemSay').value.trim();d.emoji=q('#fEmoji').value.trim();
      d.pm=q('#fPm').value.trim();d.pf=q('#fPf').value.trim();d.hid=q('#fHid').checked?1:0;
      d.link=type==='link'?q('#fLink').value:'';
      if(type==='link'&&!d.link){toast('אין עדיין לוח אחר לפתוח. צור לוח נוסף קודם.');return}
      if(newAud)storeImage(newAud,{source:'rec',childId:b.childId},function(ref){d.aud=ref});
      if(orig){var i=b.cells.findIndex(function(c){return c.id===orig.id});if(i>=0)b.cells[i]=d}else b.cells.push(d);
      saveBoard();renderGrid();close();
    };
    pv();
  });
}

/* ---------- paste a list ---------- */
function emojiFor(word){
  var w=word.trim();
  var hit=EMOJIS.filter(function(x){return x[1].split(' ').indexOf(w)>=0})[0];
  return hit?hit[0]:'';
}
function parseList(text,defColor){
  var color=defColor,out=[],lines=String(text).split(/\r?\n/);
  lines.forEach(function(raw){
    var line=raw.trim();if(!line)return;
    var head=null;
    if(line.charAt(0)==='#')head=line.replace(/^#+\s*/,'').replace(/:$/,'').trim();
    else if(/:$/.test(line))head=line.slice(0,-1).trim();
    if(head!==null){
      var m=COLORS.filter(function(c){return c[1]===head||c[0]===head})[0];
      if(m)color=m[0];
      return;
    }
    var parts=line.split('=');
    var label=parts[0].trim().slice(0,30),say=(parts[1]||'').trim().slice(0,80);
    if(!label)return;
    out.push({id:uid(),label:label,say:say,emoji:emojiFor(label),img:'',color:color,link:''});
  });
  return out.slice(0,80);
}
function openPasteList(){
  var b=board();if(!b)return;
  modal('<h2>הדבקת רשימת מילים</h2>'+
    '<p class="help">מילה בכל שורה. אפשר לכתוב "מילה = מה להקריא". שורה שמסתיימת בנקודתיים, למשל "פעולות:", קובעת את הצבע לכל השורות שאחריה. השמות האפשריים: '+COLORS.map(function(c){return esc(c[1])}).join(', ')+'.</p>'+
    '<textarea id="plText" placeholder="אנשים:&#10;אמא&#10;אבא&#10;פעולות:&#10;לשתות&#10;לאכול = אני רוצה לאכול" aria-label="רשימה"></textarea>'+
    '<div class="col"><label for="plColor">צבע לשורות שלפני הכותרת הראשונה</label><select id="plColor">'+COLORS.map(function(c){return '<option value="'+c[0]+'">'+esc(c[1])+'</option>'}).join('')+'</select></div>'+
    '<p class="help" id="plCount"></p>'+
    '<div class="actions"><button class="btn" id="plCancel">ביטול</button><button class="btn primary grow" id="plGo">הוסף לתאים</button></div>',
  function(el,close){
    var q=function(s){return $(s,el)};
    q('#plColor').value='gray';
    function cnt(){var n=parseList(q('#plText').value,q('#plColor').value).length;q('#plCount').textContent=n?'ייווצרו '+n+' תאים (עד 80 בכל הדבקה)':''}
    q('#plText').addEventListener('input',cnt);q('#plColor').onchange=cnt;
    q('#plCancel').onclick=close;
    q('#plGo').onclick=function(){
      var list=parseList(q('#plText').value,q('#plColor').value);
      if(!list.length){toast('לא נמצאו מילים');return}
      list.forEach(function(c){b.cells.push(c)});saveBoard();renderGrid();close();toast('נוספו '+list.length+' תאים');
    };
  });
}

/* ---------- print ---------- */
function fillPrint(){
  var b=board();
  $('#printTitle').textContent=b?((kid()?kid().name+' | ':'')+b.name):'';
  var ar=b&&b.cells.some(function(c){var im=c.img&&c.img.indexOf('img:')===0&&data.images[c.img.slice(4)];return im&&im.source==='arasaac'});
  $('#printCredit').textContent=ar?'סימבולים: ARASAAC (arasaac.org), ממשלת אראגון, יוצר: Sergio Palao. רישיון CC BY-NC-SA.':'';
}
function printBoard(){fillPrint();setTimeout(function(){window.print()},50)}
window.addEventListener('beforeprint',fillPrint);

/* ---------- export / import ---------- */
function exportData(){
  var o={format:'luchot-aac',version:1,exportedAt:new Date().toISOString(),children:data.children,boards:data.boards,images:data.images};
  var blob=new Blob([JSON.stringify(o)],{type:'application/json'});
  var a=document.createElement('a'),d=new Date(),p=function(n){return String(n).padStart(2,'0')};
  a.href=URL.createObjectURL(blob);a.download='luchot-gibui-'+d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'.json';
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);
}
function mergeImport(obj){
  var n=0;
  if(!obj||typeof obj!=='object'||!obj.children||!obj.boards)throw 0;
  var imgs={};
  Object.keys(obj.images||{}).forEach(function(id){var v=normImage(id,obj.images[id]);if(v.data){v.childId='';imgs[id]=v}});
  var kids=[],boards=[],newImgs={};
  Object.keys(obj.children).forEach(function(id){
    var v=normKid(id,obj.children[id]),old=data.children[id];
    if(old){v.ownerUid=old.ownerUid;v.members=old.members;v.viewers=old.viewers}
    else{v.ownerUid=cloud.on?cloud.user.uid:'';v.members=[];v.viewers=[]}
    v.core.forEach(function(c){c.img=remapImg(imgs,c.img,id,function(i){newImgs[i]=1});c.aud=remapImg(imgs,c.aud,id,function(i){newImgs[i]=1})});
    data.children[id]=v;kids.push(id);n++;
  });
  Object.keys(obj.boards).forEach(function(id){
    var v=normBoard(id,obj.boards[id]);
    v.cells.forEach(function(c){c.img=remapImg(imgs,c.img,v.childId,function(i){newImgs[i]=1});c.aud=remapImg(imgs,c.aud,v.childId,function(i){newImgs[i]=1})});
    if(v.bg)v.bg=remapImg(imgs,v.bg,v.childId,function(i){newImgs[i]=1});
    data.boards[id]=v;boards.push(id);n++;
  });
  Object.keys(imgs).forEach(function(i){if(imgs[i].childId){data.images[i]=imgs[i];n++}});
  kids.forEach(function(id){persist('children',id)});
  boards.forEach(function(id){persist('boards',id)});
  Object.keys(imgs).forEach(function(i){if(imgs[i].childId)persist('images',i)});
  return n;
}
function importFile(file){
  var fr=new FileReader();
  fr.onload=function(){
    try{var n=mergeImport(JSON.parse(fr.result));reconcile();render();toast('נוספו '+n+' פריטים')}
    catch(e){toast('הקובץ לא תקין')}
  };
  fr.readAsText(file);
}

/* ---------- settings ---------- */
function openSettings(){
  modal('<h2>הגדרות</h2>'+
    '<div class="col"><span class="fl">של מי המכשיר הזה?</span><div class="seg" id="sRole" role="group" style="align-self:flex-start"><button data-r="child">🗣️ דובר</button><button data-r="adult">🤝 שותף שיח</button></div>'+
      '<p class="help">הדובר הוא הדמות הראשית, שמשתמשת בלוח. כשפותחים את אותו ילד בכמה מכשירים מחוברים, לחיצה במכשיר של שותף שיח נשמעת בו ומהבהבת בצהוב אצל הדובר, והתשובה של הדובר מהבהבת בכחול אצל שותפי השיח. הסטטיסטיקה נשמרת לפי מי שלחץ.</p></div>'+
    '<label class="switch"><span>להקריא מילה בכל לחיצה</span><input type="checkbox" id="sTap"></label>'+
    '<div class="col"><label for="sRate">מהירות דיבור</label><input type="range" id="sRate" min="0.5" max="1.5" step="0.1"></div>'+
    '<div class="col" id="sVoiceBox"><label for="sVoice">קול</label><select id="sVoice"></select><p class="help" id="sVoiceHelp"></p></div>'+
    '<div class="row"><button class="btn" id="sTest">נסה קול</button></div>'+
    '<label class="switch"><span>נעילת עריכה <span class="help">(מונעת שינוי לוחות בטעות. כדי לערוך מחזיקים את כפתור העריכה)</span></span><input type="checkbox" id="sLock"></label>'+
    '<div class="col"><label for="sPin">קוד נעילה <span class="help">(4 ספרות. כשיש קוד, צריך אותו כדי לערוך, לפתוח הגדרות, להחליף לוח מהרשימה או לצאת לרשימת הילדים. הילד נשאר בתוך הלוחות שלו)</span></label><div class="row"><input type="password" id="sPin" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off" placeholder="'+(dev.pin?'יש קוד. כתוב קוד חדש כדי להחליף':'אין קוד')+'" style="flex:1 1 150px;width:auto;min-height:46px;border:1px solid var(--line);border-radius:10px;padding:0 12px;background:var(--bg)"><button class="btn" id="sPinSet" type="button">שמור קוד</button>'+(dev.pin?'<button class="btn danger" id="sPinOff" type="button">בטל קוד</button>':'')+'</div></div>'+
    '<label class="switch"><span>לחיצה ארוכה על מילה פותחת את הצורות שלה <span class="help">(זכר, נקבה, רבים, רבות)</span></span><input type="checkbox" id="sInfl"></label>'+
    '<label class="switch"><span>לחיצה בכמה אצבעות או בכל היד <span class="help">(נבחר תא אחד: זה שרוב האצבעות עליו)</span></span><input type="checkbox" id="sHand"></label>'+
    '<label class="switch"><span>להקריא מילים שמדגימים ממכשיר אחר <span class="help">(רק בכפתור מצב דוגמה. ממכשיר של שותף שיח הקול נשמע תמיד אצל שותף השיח)</span></span><input type="checkbox" id="sRemote"></label>'+
    '<div class="col"><label for="sScale">גודל כיתוב</label><input type="range" id="sScale" min="0.8" max="1.5" step="0.1"></div>'+
    '<p class="help">ההגדרות האלה נשמרות במכשיר הזה בלבד.</p>'+
    '<div class="col"><span class="fl">התקנה כאפליקציה</span><p class="help">כתובת האפליקציה: <b dir="ltr">sakoya-center.com/LilyPad</b></p>'+
      '<p class="help"><b>בטאבלט או בטלפון אנדרואיד (כרום):</b> פותחים את הכתובת, לוחצים על שלוש הנקודות בפינה, ובוחרים "התקן אפליקציה" או "הוסף למסך הבית".<br><b>באייפד או באייפון (ספארי):</b> לוחצים על כפתור השיתוף (ריבוע עם חץ למעלה), ובוחרים "הוסף למסך הבית".<br><b>במחשב (כרום או אדג׳):</b> לוחצים על סמל ההתקנה בצד שורת הכתובת.</p>'+
      '<p class="help">אחרי ההתקנה האפליקציה נפתחת במסך מלא ועובדת גם בלי אינטרנט. הנתונים מסתנכרנים כשיש חיבור.</p>'+
      '<div class="row"><button class="btn" id="sInstall" hidden>התקן עכשיו</button><button class="btn" id="sCopyUrl">העתק כתובת</button></div></div>'+
    '<div class="col"><span class="fl">גיבוי לקובץ</span><p class="help">הקובץ כולל את כל הילדים, הלוחות והתמונות. מומלץ לשמור גיבוי מדי פעם, גם כשהנתונים בענן.</p>'+
      '<div class="row"><button class="btn" id="sExport">שמור גיבוי לקובץ</button><label class="btn" for="sImpFile" style="cursor:pointer">הוסף מקובץ גיבוי</label><input type="file" id="sImpFile" accept=".json,application/json" hidden></div></div>'+
    (cloud.on?'<div class="col"><span class="fl">חשבון</span><p class="help" id="sUser"></p><div class="row"><button class="btn" id="sReset">שלח לי קישור לסיסמה חדשה</button><button class="btn" id="sOut">התנתק</button></div></div>':'')+
    '<p class="credit">סימבולים מ-<a href="https://arasaac.org" target="_blank" rel="noopener">ARASAAC</a> (ממשלת אראגון, יוצר: Sergio Palao) ברישיון CC BY-NC-SA. מותר להשתמש בהם ללא מטרות רווח עם ציון המקור.</p>'+
    '<div class="actions"><button class="btn primary grow" id="sClose">סגור</button></div>'+
    '<p class="help" style="text-align:center;margin-top:10px">גרסה '+APP_VERSION+'</p>',
  function(el,close){
    var q=function(s){return $(s,el)};
    var rb=q('#sRole');function rd(){each(rb.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',String(x.dataset.r===dev.role))})}rd();
    rb.onclick=function(e){var t=e.target.closest('[data-r]');if(!t)return;setRole(t.dataset.r);rd()};
    q('#sTap').checked=!!dev.speakOnTap;
    q('#sTap').onchange=function(e){dev.speakOnTap=e.target.checked;saveDev()};
    q('#sLock').checked=!!dev.lockEdit;
    q('#sLock').onchange=function(e){dev.lockEdit=e.target.checked;saveDev()};
    q('#sInfl').checked=dev.infl!==false;q('#sInfl').onchange=function(e){dev.infl=e.target.checked;saveDev()};
    q('#sHand').checked=dev.hand!==false;q('#sHand').onchange=function(e){dev.hand=e.target.checked;saveDev()};
    q('#sRemote').checked=dev.remoteSpeak!==false;q('#sRemote').onchange=function(e){dev.remoteSpeak=e.target.checked;saveDev()};
    q('#sPinSet').onclick=function(){var v=q('#sPin').value.trim();if(!/^[0-9]{4}$/.test(v)){toast('הקוד צריך להיות 4 ספרות');return}dev.pin=v;saveDev();ui.unlock=Date.now()+3*60*1000;q('#sPin').value='';toast('הקוד נשמר במכשיר הזה. כדאי לזכור אותו')};
    if(q('#sPinOff'))q('#sPinOff').onclick=function(){dev.pin='';saveDev();toast('הקוד בוטל');close()};
    q('#sScale').value=dev.labelScale||1;
    q('#sScale').oninput=function(e){dev.labelScale=+e.target.value;saveDev();document.documentElement.style.setProperty('--ls',dev.labelScale);if(kid())renderGrid()};
    q('#sRate').value=dev.rate;
    q('#sRate').oninput=function(e){dev.rate=+e.target.value;saveDev()};
    loadVoices();
    var sel=q('#sVoice');
    sel.innerHTML='<option value="">אוטומטי</option>'+voices.map(function(v){return '<option value="'+esc(v.voiceURI)+'">'+esc(v.name)+'</option>'}).join('');
    sel.value=dev.voice;
    sel.onchange=function(){dev.voice=sel.value;saveDev()};
    q('#sVoiceHelp').textContent=!('speechSynthesis' in window)?'הדפדפן לא תומך בהקראה.':voices.length?'':'לא נמצא קול בעברית במכשיר. אפשר להוסיף קול עברי בהגדרות המכשיר (דיבור או נגישות).';
    q('#sTest').onclick=function(){speak('שלום, אני מדבר בעברית')};
    q('#sExport').onclick=exportData;
    q('#sCopyUrl').onclick=function(){var u='https://sakoya-center.com/LilyPad/';if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(function(){toast('הכתובת הועתקה')},function(){toast(u)})}else toast(u)};
    if(window.__installEv){var ib=q('#sInstall');ib.hidden=false;ib.onclick=function(){var ev=window.__installEv;window.__installEv=null;ib.hidden=true;ev.prompt()}}
    q('#sImpFile').onchange=function(e){if(e.target.files[0]){importFile(e.target.files[0]);close()}};
    if(cloud.on){
      q('#sUser').textContent='מחובר כ-'+(cloud.user&&cloud.user.email||'');
      q('#sOut').onclick=function(){close();cloud.auth.signOut()};
      q('#sReset').onclick=function(){var m=cloud.user&&cloud.user.email;if(!m)return;cloud.auth.sendPasswordResetEmail(m,{url:location.origin+location.pathname}).then(function(){toast('נשלח קישור ל־'+m+'. כדאי לבדוק גם בספאם')},function(){toast('שליחת הקישור נכשלה')})};
    }
    q('#sClose').onclick=close;
  });
}

/* ---------- start: local or cloud ---------- */
function startLocal(){
  try{
    var raw=JSON.parse(localStorage.getItem(LOCAL_KEY)||'null');
    if(raw&&raw.children&&raw.boards){
      Object.keys(raw.children).forEach(function(id){data.children[id]=normKid(id,raw.children[id])});
      Object.keys(raw.boards).forEach(function(id){data.boards[id]=normBoard(id,raw.boards[id])});
      Object.keys(raw.images||{}).forEach(function(id){data.images[id]=normImage(id,raw.images[id])});
    }
  }catch(e){}
  ui.auth='local';ui.loading=false;render();runPresets();
}
function applySnap(key,snap){
  var changed=false;
  snap.docChanges().forEach(function(ch){
    var id=ch.doc.id;changed=true;
    if(ch.type==='removed'){delete data[key][id];return}
    if(ch.doc.metadata.hasPendingWrites)return;
    data[key][id]=NORM[key](id,ch.doc.data());
  });
  return changed;
}
function stopCloud(){flushLogs();liveSub(null);presetRan=false;cloud.gen++;cloud.unsubs.forEach(function(u){try{u()}catch(e){}});Object.keys(cloud.kidSubs).forEach(function(id){var o=cloud.kidSubs[id];Object.keys(o).forEach(function(k){try{o[k]()}catch(e){}})});cloud.kidSubs={};cloud.seen={};cloud.kidP={};cloud.unsubs=[];cloud.on=false;cloud.fromCache={};data={children:{},boards:{},images:{}};ui.kid=null;ui.cur=null;ui.stack=[];ui.sentence=[];ui.mode='use'}

/* ---------- ילדים ולוחות מוכנים מראש: נוצרים פעם אחת בפתיחה ---------- */
var PRESETS=[{id:'ats-v3',prev:['ats-v1','ats-v2'],kid:'ע"צ',home:'לוח של ע"צ',sub:'אני רוצה',
  btn:['אני רוצה','','🤲','green'],
  cells:[
  ['ספר','','📖','orange',['ספר','ספר ילדים']],
  ['כדור פיטבול','','🏐','orange',['כדור פיטבול','כדור ישיבה','כדור התעמלות','כדור גדול']],
  ['כלי נגינה','','🎸','orange',['כלי נגינה','גיטרה','תוף']],
  ['פופ-איט','פּוֹפּ אִיט','🫧','orange',['פופ איט','פופ-איט','פופיט','בועות']],
  ['לא','','🚫','red',['לא']],
  ['כן','','✅','pink',['כן']],
  ['עוד','','➕','blue',['עוד']],
  ['גדול','','🐘','blue',['גדול']],
  ['קטן','','🐜','blue',['קטן']]
]}];
/* ילדים מוכנים מראש שנשמרו כקובץ גיבוי (עם תמונות) */
var FILE_PRESETS=[{id:'ayin-v2',kid:'ע"ע',file:'presets/ayin.json'}];
var PRESET_KEY='luchot-presets-v1',presetRan=false;
function nm(s){return String(s||'').replace(/[״“”"]/g,'"').trim()}
function presetMarker(cb){
  if(cloud.on){cloud.fs.collection('users').doc(cloud.user.uid).collection('meta').doc('presets').get({source:'server'}).then(function(d){cb(d.exists&&Array.isArray(d.data().done)?d.data().done:[])},function(){cb(null)})}
  else{try{cb(JSON.parse(localStorage.getItem(PRESET_KEY)||'[]'))}catch(e){cb([])}}
}
function saveMarker(done){
  if(cloud.on){cloud.fs.collection('users').doc(cloud.user.uid).collection('meta').doc('presets').set({done:done},{merge:true}).catch(function(){})}
  else{try{localStorage.setItem(PRESET_KEY,JSON.stringify(done))}catch(e){}}
}
function findKidByName(n){var r=null;Object.keys(data.children).forEach(function(i){if(nm(data.children[i].name)===nm(n))r=data.children[i]});return r}
function presetCell(pc){return {id:uid(),label:pc[0],say:pc[1],emoji:pc[2],img:'',color:pc[3],link:'',sf:0}}
function fillPreset(p){
  var k=findKidByName(p.kid);if(!k)return;
  var b=kidBoards(k.id).filter(function(x){return x.name===p.sub})[0];if(!b)return;
  var todo=p.cells.filter(function(pc){var c=b.cells.filter(function(x){return x.label===pc[0]})[0];return c&&!c.img});
  var chain=Promise.resolve();
  todo.forEach(function(pc){
    chain=chain.then(function(){
      var i=0;
      function next(){
        if(i>=pc[4].length)return;
        var q=pc[4][i++];
        return arFind(q).then(function(pid){if(!pid)return next();return arImage(pid,k.id).then(function(ref){
          var c=b.cells.filter(function(x){return x.label===pc[0]})[0];
          if(c&&!c.img){c.img=ref;persist('boards',b.id);renderGrid()}
        })},function(){return next()});
      }
      return next();
    }).catch(function(){});
  });
}
function applyPreset(p,done){
  var had=(p.prev||[]).some(function(x){return done.indexOf(x)>=0}),k=findKidByName(p.kid);
  if(had&&!k)return;
  if(!k){
    k=data.children[addKid(p.kid,false)];
    var sb={id:uid(),childId:k.id,name:p.sub,cols:4,order:Date.now()+1,cells:p.cells.map(presetCell)};
    var hb={id:uid(),childId:k.id,name:p.home,cols:2,order:Date.now(),cells:[presetCell(p.btn)]};
    hb.cells[0].link=sb.id;hb.cells[0].sf=1;
    data.boards[sb.id]=sb;persist('boards',sb.id);data.boards[hb.id]=hb;persist('boards',hb.id);
    k.home=hb.id;persist('children',k.id);return;
  }
  /* ילד קיים מגרסה קודמת: מעבירים את התאים ללוח "אני רוצה" ומשאירים בלוח הראשי כפתור אחד */
  var bs=kidBoards(k.id),hb2=bs.filter(function(x){return x.name===p.home})[0];
  if(!hb2||bs.some(function(x){return x.name===p.sub}))return;
  var sub={id:uid(),childId:k.id,name:p.sub,cols:4,order:Date.now(),cells:hb2.cells.filter(function(c){return !c.link})};
  p.cells.forEach(function(pc){if(!sub.cells.some(function(c){return c.label===pc[0]}))sub.cells.push(presetCell(pc))});
  var btn=presetCell(p.btn);btn.link=sub.id;btn.sf=1;
  data.boards[sub.id]=sub;persist('boards',sub.id);
  hb2.cells=[btn];hb2.cols=2;persist('boards',hb2.id);
  if(!k.home||!data.boards[k.home]){k.home=hb2.id;persist('children',k.id)}
}
function ensureSpeak(p){
  var k=findKidByName(p.kid);if(!k)return;
  kidBoards(k.id).filter(function(x){return x.name===p.home}).forEach(function(b){
    var c=b.cells.filter(function(x){return x.label===p.btn[0]&&x.link})[0];
    if(c&&!c.sf){c.sf=1;persist('boards',b.id)}
  });
}
/* לוח החיות הישן (10 חיות בלי שינויים) מוחלף בלוח החדש לפי קטגוריות */
var OLD_ANIMALS='כלב,חתול,דג,ציפור,סוס,פרה,ארנב,פיל,אריה,קוף';
function upgradeAnimals(){
  Object.keys(data.children).forEach(function(kidId){
    var k=data.children[kidId];if(readOnly(k))return;
    kidBoards(kidId).forEach(function(b){
      if(b.name!=='חיות'||b.kind||b.cells.some(function(c){return c.link||c.img||c.aud}))return;
      if(b.cells.map(function(c){return c.label}).join(',')!==OLD_ANIMALS)return;
      var nb=instTree('animals',kidId,(b.order||Date.now()));
      b.cells=nb.cells;b.cols=nb.cols;persist('boards',b.id);
    });
  });
}
function runPresets(){
  if(presetRan)return;presetRan=true;
  setTimeout(function(){try{upgradeAnimals();reconcile();render()}catch(e){}},1500);
  presetMarker(function(done){
    if(done===null){presetRan=false;return}
    var changed=false;
    PRESETS.forEach(function(p){
      if(done.indexOf(p.id)<0){applyPreset(p,done);done.push(p.id);changed=true}
      ensureSpeak(p);fillPreset(p);
    });
    var waits=FILE_PRESETS.filter(function(fp){return done.indexOf(fp.id)<0});
    if(changed&&!waits.length){saveMarker(done);reconcile();render();return}
    if(changed){reconcile();render()}
    var left=waits.length;if(!left)return;
    waits.forEach(function(fp){
      var fin=function(ok){if(ok)done.push(fp.id);if(--left===0){saveMarker(done);reconcile();render()}};
      var ek=findKidByName(fp.kid);
      fetch(fp.file,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(obj){
        if(ek){
          /* הילד כבר קיים: מוסיפים לו את הלוח עם התמונות והופכים אותו ללוח הראשי */
          var bn=Object.keys(obj.boards).map(function(i){return obj.boards[i]});
          if(bn.some(function(b){return kidBoards(ek.id).some(function(x){return nm(x.name)===nm(b.name)})})){fin(true);return}
          bn.forEach(function(b){b.childId=ek.id});
          mergeImport({children:{},boards:obj.boards,images:obj.images});
          var hb=bn.filter(function(b){return b.id===(obj.children[Object.keys(obj.children)[0]]||{}).home})[0]||bn[0];
          if(hb){ek.home=hb.id;persist('children',ek.id)}
        }else mergeImport(obj);
        fin(true);toast('נוסף הלוח של '+fp.kid);
      }).catch(function(){fin(false)});
    });
  });
}
/* מעבר חד-פעמי: מהמבנה הישן (users/uid) למבנה המשותף (kids/ילד) */
function migrateOld(user,cb){
  var db=cloud.fs,uidv=user.uid,meta=db.collection('users').doc(uidv).collection('meta').doc('migration');
  meta.get({source:'server'}).then(function(d){
    if(d.exists&&d.data().done){cb(true);return}
    var out={children:{},boards:{},images:{}};
    return Promise.all(['children','boards','images'].map(function(k){
      return db.collection('users').doc(uidv).collection(k).get({source:'server'}).then(function(sn){sn.forEach(function(x){out[k][x.id]=NORM[k](x.id,x.data())})});
    })).then(function(){
      var ids=Object.keys(out.children);
      Object.keys(out.boards).forEach(function(id){var b=out.boards[id];b.cells.forEach(function(c){c.img=remapImg(out.images,c.img,b.childId);if(c.aud)c.aud=remapImg(out.images,c.aud,b.childId)});if(b.bg)b.bg=remapImg(out.images,b.bg,b.childId)});
      var kept=Object.keys(out.images).filter(function(i){return out.images[i].childId&&out.children[out.images[i].childId]});
      function chunked(items,fn){
        var p=Promise.resolve();
        for(var i=0;i<items.length;i+=40){(function(part){p=p.then(function(){var bt=db.batch();part.forEach(function(x){fn(bt,x)});return bt.commit()})})(items.slice(i,i+40))}
        return p;
      }
      return chunked(ids,function(bt,id){var k=out.children[id];k.ownerUid=uidv;k.members=[];k.viewers=[];bt.set(db.collection('kids').doc(id),JSON.parse(JSON.stringify(k)))})
        .then(function(){return chunked(Object.keys(out.boards),function(bt,id){var b=out.boards[id];if(!out.children[b.childId])return;bt.set(db.collection('kids').doc(b.childId).collection('boards').doc(id),JSON.parse(JSON.stringify(b)))})})
        .then(function(){return chunked(kept,function(bt,id){var im=out.images[id];bt.set(db.collection('kids').doc(im.childId).collection('images').doc(id),JSON.parse(JSON.stringify(im)))})})
        .then(function(){return meta.set({done:true,at:Date.now()})});
    }).then(function(){cb(true)});
  }).catch(function(err){
    ui.loading=false;ui.slow=false;render();
    toast(err&&err.code==='permission-denied'?'אין הרשאה לנתונים. צריך לפרסם את כללי האבטחה החדשים בפיירבייס.':'המעבר לשיתוף נכשל. בדוק חיבור ונסה שוב.');
    cb(false);
  });
}
function startCloud(user){
  stopCloud();
  cloud.on=true;cloud.user=user;ui.auth='in';ui.loading=true;ui.slow=false;ui.offline=false;render();
  var gen=cloud.gen,db=cloud.fs;
  var slowT=setTimeout(function(){if(ui.loading){ui.slow=true;render()}},10000);
  migrateOld(user,function(ok){if(!ok||gen!==cloud.gen)return;attachCloud(user,gen,slowT)});
}
function attachCloud(user,gen,slowT){
  var db=cloud.fs,src={owned:null,shared:null},kidState={};
  function setCache(key,fc){cloud.fromCache[key]=fc;ui.offline=Object.keys(cloud.fromCache).some(function(k){return cloud.fromCache[k]})}
  function ready(){
    if(!ui.loading||src.owned===null||src.shared===null)return;
    var pend=Object.keys(kidState).some(function(id){return !kidState[id].b||!kidState[id].i});
    if(!pend){ui.loading=false;clearTimeout(slowT)}
  }
  function after(){
    if(gen!==cloud.gen)return;
    ready();reconcile();render();
    if(!ui.loading&&!ui.offline&&window.AAC_OWNER&&user.uid===window.AAC_OWNER)runPresets();
  }
  function purgeKid(id){
    var o=cloud.kidSubs[id]||{};Object.keys(o).forEach(function(k){try{o[k]()}catch(e){}});delete cloud.kidSubs[id];delete kidState[id];
    delete data.children[id];delete cloud.seen[id];delete cloud.kidP[id];
    Object.keys(data.boards).forEach(function(b){if(data.boards[b].childId===id)delete data.boards[b]});
    Object.keys(data.images).forEach(function(i){if(data.images[i].childId===id)delete data.images[i]});
    Object.keys(cloud.fromCache).forEach(function(k){if(k==='b:'+id||k==='i:'+id)delete cloud.fromCache[k]});
  }
  function attachKid(id){
    if(cloud.kidSubs[id])return;
    cloud.kidSubs[id]={};kidState[id]={b:false,i:false};
    [['boards','b'],['images','i']].forEach(function(pair){
      var coll=pair[0],key=pair[1];
      cloud.kidSubs[id][key]=db.collection('kids').doc(id).collection(coll).onSnapshot({includeMetadataChanges:true},function(snap){
        if(gen!==cloud.gen)return;
        applySnap(coll,snap);if(kidState[id])kidState[id][key]=true;setCache(key+':'+id,snap.metadata.fromCache);after();
      },function(err){
        if(gen!==cloud.gen)return;
        if(err&&err.code==='permission-denied'){purgeKid(id)}else{toast('החיבור לנתונים נפסק. טען את הדף מחדש.')}
        after();
      });
    });
  }
  function syncKids(){
    var ids={};['owned','shared'].forEach(function(n){var m=src[n]||{};Object.keys(m).forEach(function(id){ids[id]=m[id]})});
    Object.keys(ids).forEach(function(id){
      cloud.seen[id]=1;
      var d=ids[id];if(!(d.metadata.hasPendingWrites&&data.children[id]))data.children[id]=normKid(id,d.data());
    });
    Object.keys(cloud.seen).forEach(function(id){if(!ids[id])purgeKid(id)});
    Object.keys(ids).forEach(attachKid);
  }
  function onKids(name){
    return function(snap){
      if(gen!==cloud.gen)return;
      var m={};snap.docs.forEach(function(d){m[d.id]=d});
      src[name]=m;setCache('k:'+name,snap.metadata.fromCache);syncKids();after();
    };
  }
  cloud.unsubs.push(db.collection('kids').where('ownerUid','==',user.uid).onSnapshot({includeMetadataChanges:true},onKids('owned'),function(err){
    if(gen!==cloud.gen)return;clearTimeout(slowT);ui.loading=false;
    toast(err&&err.code==='permission-denied'?'אין הרשאה לנתונים. בדוק את כללי האבטחה.':'החיבור לנתונים נפסק. טען את הדף מחדש.');render();
  }));
  if(user.email){
    cloud.unsubs.push(db.collection('kids').where('members','array-contains',user.email.toLowerCase()).onSnapshot({includeMetadataChanges:true},onKids('shared'),function(){
      if(gen!==cloud.gen)return;src.shared={};after();
    }));
  }else{src.shared={};}
}
function startApp(){
  var cfg=window.AAC_FIREBASE;
  if(!cfg){startLocal();return}
  if(typeof firebase==='undefined'){ui.loading=false;ui.auth='local';render();toast('ספריית הענן לא נטענה');return}
  try{
    firebase.initializeApp(cfg);
    cloud.auth=firebase.auth();cloud.fs=firebase.firestore();
    try{cloud.auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function(){})}catch(e){}
    cloud.fs.enablePersistence({synchronizeTabs:true}).catch(function(){});
  }catch(e){startLocal();toast('חיבור הענן נכשל, עובד במצב מקומי');return}
  ui.auth='in';ui.loading=true;render();
  cloud.auth.onAuthStateChanged(function(user){
    if(user){startCloud(user)}
    else{stopCloud();ui.auth='login';renderLogin();render()}
  });
}
render();
startApp();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))
  window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
