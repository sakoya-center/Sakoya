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
TPL.animals={name:'חיות',cols:3,c:[['כלב','🐶','orange'],['חתול','🐱','orange'],['דג','🐟','orange'],['ציפור','🐦','orange'],['סוס','🐴','orange'],['פרה','🐄','orange'],['ארנב','🐰','orange'],['פיל','🐘','orange'],['אריה','🦁','orange'],['קוף','🐵','orange']]};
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
var dev=(function(){var d={rate:0.9,voice:'',speakOnTap:true,lockEdit:false,labelScale:1};try{var r=JSON.parse(localStorage.getItem(DEV_KEY)||'null');if(r&&typeof r==='object')for(var k in d)if(k in r)d[k]=r[k]}catch(e){}return d})();
function saveDev(){try{localStorage.setItem(DEV_KEY,JSON.stringify(dev))}catch(e){}}

var clampCols=function(n){return Math.min(10,Math.max(2,Math.round(n)||4))};
function safeImg(s){s=String(s||'');return (/^img:[a-z0-9]+$/.test(s)||/^data:image\/(png|jpeg|gif|webp);base64,/.test(s))?s:''}
function imgSrc(s){if(!s)return '';if(s.indexOf('img:')===0){var r=data.images[s.slice(4)];return r?r.data:''}return s}
function normCell(x,i){x=x||{};return {id:String(x.id||'c'+i),label:String(x.label||''),say:String(x.say||''),emoji:String(x.emoji||''),img:safeImg(x.img),color:COLORKEYS.indexOf(x.color)>=0?x.color:'gray',link:String(x.link||''),sf:x.sf?1:0,f:String(x.f||''),fs:String(x.fs||''),aud:/^img:[a-z0-9]+$/.test(String(x.aud||''))?String(x.aud):''}}
function normBoard(id,d){d=d||{};return {id:id,childId:String(d.childId||''),name:String(d.name||'ללא שם'),cols:clampCols(+d.cols||4),order:+d.order||0,cells:(Array.isArray(d.cells)?d.cells:[]).map(normCell)}}
function normKid(id,d){d=d||{};return {id:id,name:String(d.name||'ללא שם'),home:String(d.home||''),order:+d.order||0,gender:d.gender==='f'||d.gender==='m'?d.gender:'',ownerUid:String(d.ownerUid||''),members:Array.isArray(d.members)?d.members.map(function(m){return String(m).trim().toLowerCase()}).filter(Boolean):[],viewers:Array.isArray(d.viewers)?d.viewers.map(function(m){return String(m).trim().toLowerCase()}).filter(Boolean):[]}}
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
var APP_VERSION=16;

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
function isFem(){var k=ui.kid&&data.children[ui.kid];return !!(k&&k.gender==='f')}
function femOf(c){return c.f||FEM[c.label]||''}
var lblOf=function(c){return isFem()&&femOf(c)?femOf(c):c.label};
var sayOf=function(c){return isFem()?(c.fs||femOf(c)||c.say||c.label):(c.say||c.label)};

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
function cellHTML(c){
  var link=c.link&&data.boards[c.link];
  return '<div class="cw"><button class="cell c-'+esc(c.color)+'" data-id="'+esc(c.id)+'"'+(edit()?' draggable="true"':'')+' aria-label="'+esc(lblOf(c))+(link?' (תיקייה)':'')+'">'+
    '<span class="sym">'+symHTML(c)+'</span><span class="lbl">'+esc(lblOf(c))+'</span>'+(link?ICON.folder:'')+(edit()?ICON.pen:'')+'</button></div>';
}
function renderGrid(){
  var b=board(),g=$('#grid');
  if(!b){
    g.style.setProperty('--cols',1);
    g.innerHTML='<div class="emptyboard"><p>לילד הזה אין עדיין לוחות.</p><div class="row" style="justify-content:center;display:flex;gap:8px;flex-wrap:wrap"><button class="btn primary" data-kit="1">הוסף ערכה בסיסית</button><button class="btn" data-newboard="1">צור לוח ריק</button></div></div>';
    return;
  }
  g.style.setProperty('--cols',b.cols);
  var h=b.cells.map(cellHTML).join('');
  if(edit())h+='<div class="cw"><button class="cell add" data-add="1" aria-label="הוסף תא"><span class="sym">+</span><span class="lbl">הוסף תא</span></button></div>';
  else if(!b.cells.length)h='<div class="emptyboard">הלוח ריק. עבור למצב עריכה כדי להוסיף תאים.</div>';
  g.innerHTML=h;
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
  return '<div class="syncline"><span class="dot'+(ui.offline?' off':'')+'"></span>'+(ui.offline?'אין חיבור כרגע. השינויים נשמרים במכשיר ויסונכרנו כשהחיבור יחזור':'הנתונים נשמרים בענן ומסונכרנים בין מכשירים')+'</div>';
}
function renderKids(){
  var el=$('#kids');
  if(ui.loading){el.innerHTML='<div class="emptyboard">'+(ui.slow?'ההתחברות לנתונים לוקחת זמן. בודק חיבור לאינטרנט...':'טוען...')+'</div>';return}
  var ks=kidList(),h='';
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
function renderChrome(){
  var inKids=!kid();
  $('#kids').hidden=!inKids;$('#grid').hidden=inKids;
  $('#appTitle').hidden=!inKids;
  $('#btnBoards').hidden=inKids;$('#seg').hidden=inKids;$('#btnKids').hidden=inKids;
  var b=board();
  $('#strip').hidden=inKids||edit();
  $('#editbar').hidden=inKids||!edit();
  var k=kid();
  $('#kidName').textContent=k?k.name:'';
  $('#boardTitle').textContent=b?b.name:'אין לוחות';
  $('#btnBack').hidden=inKids||!(ui.stack.length||(b&&k&&k.home&&b.id!==k.home));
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
  $('#login').hidden=!login;$('#chrome').hidden=login;
  if(login){$('#kids').hidden=true;$('#grid').hidden=true;return}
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
  ui.kid=id;ui.cur=null;ui.stack=[];ui.sentence=[];ui.mode='use';reconcile();render();window.scrollTo(0,0);
}
function go(id){if(!data.boards[id])return;ui.stack.push(ui.cur);ui.cur=id;render();window.scrollTo(0,0)}
function back(){var k=kid();ui.cur=ui.stack.length?ui.stack.pop():(k&&k.home);reconcile();render()}
function pick(id){ui.stack=[];ui.cur=id;render()}
function setMode(m){if(m==='edit'&&readOnly(kid())){toast('יש לך הרשאת צפייה בלבד');return}ui.mode=m;render()}

/* ---------- grid interaction ---------- */
var suppress=0;
$('#grid').addEventListener('click',function(e){
  if(Date.now()-suppress<500)return;
  if(e.target.closest('[data-kit],[data-newboard]')&&readOnly(kid())){toast('יש לך הרשאת צפייה בלבד');return}
  if(e.target.closest('[data-kit]')){addKit(ui.kid,true);return}
  if(e.target.closest('[data-newboard]')){openBoards();return}
  var add=e.target.closest('[data-add]');
  if(add&&edit()){openEditor(null);return}
  var el=e.target.closest('[data-id]');if(!el||!board())return;
  var c=board().cells.filter(function(x){return x.id===el.dataset.id})[0];if(!c)return;
  if(edit()){openEditor(c.id);return}
  if(c.link&&data.boards[c.link]){if(c.sf){ui.sentence.push(c);renderSentence();if(dev.speakOnTap)sayCell(c)}go(c.link);return}
  ui.sentence.push(c);renderSentence();
  if(dev.speakOnTap)sayCell(c);
});
$('#btnSpeak').onclick=function(){saySentence(ui.sentence)};
$('#btnDel').onclick=function(){ui.sentence.pop();renderSentence()};
$('#btnClear').onclick=function(){ui.sentence=[];if('speechSynthesis' in window)speechSynthesis.cancel();renderSentence()};
$('#btnBack').onclick=back;
$('#btnKids').onclick=function(){ui.kid=null;ui.cur=null;ui.stack=[];ui.sentence=[];ui.mode='use';render()};
$('#modeUse').onclick=function(){setMode('use')};
(function(){
  var b=$('#modeEdit'),tm=0,held=false;
  b.addEventListener('pointerdown',function(){held=false;clearTimeout(tm);if(dev.lockEdit&&!edit())tm=setTimeout(function(){held=true;setMode('edit')},1200)});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){b.addEventListener(ev,function(){clearTimeout(tm)})});
  b.addEventListener('click',function(){
    if(held){held=false;return}
    if(edit())return;
    if(dev.lockEdit){toast('העריכה נעולה. החזק את הכפתור שנייה וחצי');return}
    setMode('edit');
  });
})();
$('#btnBoards').onclick=openBoards;
$('#btnSettings').onclick=openSettings;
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

/* ---------- kids list ---------- */
$('#kids').addEventListener('click',function(e){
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
    '<div class="actions"><button class="btn danger" id="kmDel">מחק את הילד וכל הלוחות שלו</button><button class="btn" id="kmCancel">סגור</button><button class="btn primary grow" id="kmSave">שמור שם</button></div>',
  function(el,close){
    $('#kmName',el).value=k.name;$('#kmGender',el).value=k.gender||'';
    $('#kmCancel',el).onclick=close;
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
    var b=instantiate(key,childId,{},base+i);b.cells.forEach(function(c){c.link=''});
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
function addTemplate(key,childId){
  var b=instantiate(key,childId,{},Date.now());b.cells.forEach(function(c){c.link=''});
  data.boards[b.id]=b;persist('boards',b.id);
  var k=data.children[childId];if(k&&!k.home){k.home=b.id;persist('children',childId)}
  return b.id;
}
function copyBoardTo(boardId,toKid){
  var src=data.boards[boardId];if(!src)return;
  var hadLinks=src.cells.some(function(c){return c.link});
  var b={id:uid(),childId:toKid,name:src.name,cols:src.cols,order:Date.now(),cells:src.cells.map(function(c){return {id:uid(),label:c.label,say:c.say,emoji:c.emoji,img:c.img,color:c.color,link:'',f:c.f||'',fs:c.fs||''}})};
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
    if(!edit())return;var el=e.target.closest('[data-id]');if(!el)return;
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
    '<div class="actions"><button class="btn grow" id="x">סגור</button></div>',
  function(el,close){
    if(readOnly(k))Array.prototype.forEach.call(el.querySelectorAll('.col'),function(c){c.hidden=true});
    function list(){
      var bs=kidBoards(k.id);
      $('#bl',el).innerHTML=bs.length?bs.map(function(b){
        var main='<button class="btn" style="flex:1 1 0;min-width:0;width:auto" data-b="'+esc(b.id)+'"'+(b.id===ui.cur?' aria-current="true"':'')+'><span>'+esc(b.name)+'</span>'+(b.id===k.home?'<span class="badge">ראשי</span>':'<span style="color:var(--muted);font-weight:500">'+b.cells.length+' תאים</span>')+'</button>';
        return readOnly(k)?main:'<div style="display:flex;gap:6px;align-items:stretch">'+main+'<button class="btn danger" type="button" data-delb="'+esc(b.id)+'" aria-label="מחק את הלוח '+esc(b.name)+'" title="מחק לוח" style="flex:0 0 auto;width:auto;min-width:52px;padding:0 12px">🗑</button></div>';
      }).join(''):'<p class="help">אין עדיין לוחות.</p>';
    }
    list();
    el.addEventListener('click',function(e){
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
function resizeFile(file,meta,cb){
  blobToDataURL(file,function(src){shrink(src,function(u){storeImage(u,meta,cb)},function(){toast('לא ניתן לקרוא את התמונה')},{max:420,jpeg:!/png|gif/.test(file.type)})});
}

/* ---------- ARASAAC ---------- */
var AR_API='https://api.arasaac.org/v1/pictograms/he/search/',AR_IMG='https://static.arasaac.org/pictograms/';
function arSearch(q,cb,fail){
  fetch(AR_API+encodeURIComponent(q)).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){cb(Array.isArray(j)?j.slice(0,24):[])},function(){fail()});
}
function arTake(pid,cb){
  fetch(AR_IMG+pid+'/'+pid+'_300.png').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){
    blobToDataURL(b,function(src){shrink(src,function(u){storeImage(u,{source:'arasaac',pid:String(pid)},cb)},function(){toast('לא ניתן לעבד את הסימבול')})});
  },function(){toast('לא ניתן להוריד את הסימבול. בדוק חיבור לאינטרנט.')});
}

function arFind(word){
  return fetch(AR_API+encodeURIComponent(word)).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return Array.isArray(j)&&j[0]?String(j[0]._id):''});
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
function openEditor(cellId){
  var b=board();
  var orig=cellId?b.cells.filter(function(c){return c.id===cellId})[0]:null;
  var d=orig?Object.assign({},orig):{id:uid(),label:'',say:'',emoji:'',img:'',color:'gray',link:''};
  var others=kidBoards(ui.kid).filter(function(x){return x.id!==b.id});
  modal(
    '<h2>'+(orig?'עריכת תא':'תא חדש')+'</h2>'+
    '<div class="preview"><div class="cw" id="pv"></div><div class="col" style="flex:1;min-width:0"><label for="fLabel">מה כתוב על התא</label><input type="text" id="fLabel" maxlength="30" autofocus></div></div>'+
    '<div class="col"><label for="fSay">מה להקריא <span style="color:var(--muted);font-weight:500">(אם שונה מהכיתוב)</span></label><div class="row"><input type="text" id="fSay" maxlength="80" placeholder="למשל: אני רוצה לשתות, או באותיות לטיניות: rotse" style="flex:1 1 160px;width:auto"><button class="btn" id="fHear" type="button">השמע</button></div><p class="help">אם ההגייה לא נכונה, כתוב כאן את המילה כפי שהיא צריכה להישמע. אפשר באותיות עבריות עם ניקוד, או באותיות לטיניות (למשל rotse) והאפליקציה תמיר לעברית עם ניקוד.</p><div class="help" id="fSayPv" hidden></div></div>'+
    '<div class="col"><label for="fFem">בלשון נקבה <span style="color:var(--muted);font-weight:500">(אם שונה, למשל: אוהבת)</span></label><input type="text" id="fFem" maxlength="80" placeholder="'+esc(FEM[d.label]||'ריק = אותו דבר')+'"><p class="help">אצל ילדה (לפי ההגדרה בתפריט הילד) יוצג הנוסח הזה. אם ריק, וקיימת צורה מוכרת, היא תיבחר לבד.</p></div>'+
    '<div class="col"><label for="fFemSay">הגייה בנקבה <span style="color:var(--muted);font-weight:500">(אם שונה, למשל: rotsa)</span></label><div class="row"><input type="text" id="fFemSay" maxlength="80" placeholder="ריק = אותה הגייה" style="flex:1 1 160px;width:auto"><button class="btn" id="fHearF" type="button">השמע בנקבה</button></div><div class="help" id="fFemPv" hidden></div></div>'+
    '<div class="col"><span class="fl">הקלטת קול <span style="color:var(--muted);font-weight:500">(מתנגנת במקום ההקראה, עד 10 שניות)</span></span><div class="row"><button class="btn" id="fRec" type="button">🎙 הקלט</button><button class="btn" id="fPlay" type="button" hidden>▶ השמע</button><button class="btn" id="fNoRec" type="button" hidden>מחק הקלטה</button></div><p class="help" id="fRecSt" aria-live="polite"></p></div>'+
    '<div class="col"><span class="fl">סימבול מארסאאק</span>'+
      '<div class="row"><input type="text" id="fSym" placeholder="מילה לחיפוש" style="flex:1 1 140px;width:auto"><button class="btn" id="fSymGo" type="button">חפש</button></div>'+
      '<div class="symres" id="fSymRes" hidden></div>'+
      '<p class="help">החיפוש שולח את המילה בלבד לאתר ארסאאק. הסימבול נשמר אצלך. הסימבולים מוגנים ברישיון CC BY-NC-SA לשימוש לא מסחרי.</p></div>'+
    '<div class="col"><span class="fl">תמונה אחרת</span>'+
      '<div class="row"><input type="text" id="fEmoji" aria-label="אימוג׳י" placeholder="אימוג׳י" maxlength="8" style="width:96px;font-size:1.4rem;text-align:center">'+
      '<label class="btn" for="fFile" style="cursor:pointer">העלה תמונה</label><input type="file" id="fFile" accept="image/*" hidden>'+
      '<label class="btn" for="fCam" style="cursor:pointer">צלם</label><input type="file" id="fCam" accept="image/*" capture="environment" hidden>'+
      '<button class="btn" id="fNoImg" hidden>הסר תמונה</button></div>'+
      '<div class="paste" id="fPaste" contenteditable="true" role="textbox" aria-label="אזור הדבקת תמונה" inputmode="none" spellcheck="false">הדבק כאן תמונה (Ctrl+V, או לחיצה ארוכה והדבק), או גרור קובץ לכאן</div>'+
      '<input type="text" id="fSearch" placeholder="חפש אימוג׳י: אוכל, שמח, בית..." aria-label="חיפוש אימוג׳י">'+
      '<div class="emojis" id="fEmojis"></div></div>'+
    '<div class="col"><span class="fl">צבע</span><div class="swatches" id="fColors" role="radiogroup" aria-label="צבע"></div></div>'+
    '<div class="col"><span class="fl">סוג התא</span><div class="seg" id="fType" role="group" style="align-self:flex-start"><button data-t="word">מילה</button><button data-t="link">פותח לוח</button></div>'+
      '<div id="fLinkBox" hidden><label for="fLink" class="fl">איזה לוח לפתוח</label><select id="fLink"></select></div></div>'+
    (orig?'<div class="row"><button class="btn" id="mvR">הזז ימינה</button><button class="btn" id="mvL">הזז שמאלה</button></div>':'')+
    '<div class="actions">'+(orig?'<button class="btn danger" id="fDel">מחק תא</button>':'')+'<button class="btn" id="fCancel">ביטול</button><button class="btn primary grow" id="fSave">שמור</button></div>',
  function(el,close){
    var q=function(s){return $(s,el)};
    q('#fLabel').value=d.label;q('#fSay').value=d.say;q('#fFem').value=d.f||'';q('#fFemSay').value=d.fs||'';q('#fEmoji').value=d.emoji;q('#fSym').value=d.label;
    var type=d.link&&data.boards[d.link]?'link':'word';
    q('#fLink').innerHTML=others.length?others.map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>'}).join(''):'<option value="">אין לוחות אחרים</option>';
    if(d.link&&data.boards[d.link])q('#fLink').value=d.link;
    function pv(){
      var tmp={label:q('#fLabel').value||'תצוגה',emoji:d.emoji,img:d.img};
      q('#pv').innerHTML='<div class="cell c-'+esc(d.color)+'" style="pointer-events:none"><span class="sym">'+symHTML(tmp)+'</span><span class="lbl">'+esc(tmp.label)+'</span>'+(type==='link'?ICON.folder:'')+'</div>';
      q('#fNoImg').hidden=!d.img;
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
    function takeFile(f){if(f&&/^image\//.test(f.type))resizeFile(f,{source:'upload'},function(ref){d.img=ref;d.emoji='';q('#fEmoji').value='';pv();toast('התמונה נוספה')});else toast('לא נמצאה תמונה')}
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
    data.children[id]=v;kids.push(id);n++;
  });
  Object.keys(obj.boards).forEach(function(id){
    var v=normBoard(id,obj.boards[id]);
    v.cells.forEach(function(c){c.img=remapImg(imgs,c.img,v.childId,function(i){newImgs[i]=1});c.aud=remapImg(imgs,c.aud,v.childId,function(i){newImgs[i]=1})});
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
    '<label class="switch"><span>להקריא מילה בכל לחיצה</span><input type="checkbox" id="sTap"></label>'+
    '<div class="col"><label for="sRate">מהירות דיבור</label><input type="range" id="sRate" min="0.5" max="1.5" step="0.1"></div>'+
    '<div class="col" id="sVoiceBox"><label for="sVoice">קול</label><select id="sVoice"></select><p class="help" id="sVoiceHelp"></p></div>'+
    '<div class="row"><button class="btn" id="sTest">נסה קול</button></div>'+
    '<label class="switch"><span>נעילת עריכה <span class="help">(מונעת שינוי לוחות בטעות. כדי לערוך מחזיקים את כפתור העריכה)</span></span><input type="checkbox" id="sLock"></label>'+
    '<div class="col"><label for="sScale">גודל כיתוב</label><input type="range" id="sScale" min="0.8" max="1.5" step="0.1"></div>'+
    '<p class="help">ההגדרות האלה נשמרות במכשיר הזה בלבד.</p>'+
    '<div class="col"><span class="fl">התקנה כאפליקציה</span><p class="help">כתובת האפליקציה: <b dir="ltr">sakoya-center.com/LilyPad</b></p>'+
      '<p class="help"><b>בטאבלט או בטלפון אנדרואיד (כרום):</b> פותחים את הכתובת, לוחצים על שלוש הנקודות בפינה, ובוחרים "התקן אפליקציה" או "הוסף למסך הבית".<br><b>באייפד או באייפון (ספארי):</b> לוחצים על כפתור השיתוף (ריבוע עם חץ למעלה), ובוחרים "הוסף למסך הבית".<br><b>במחשב (כרום או אדג׳):</b> לוחצים על סמל ההתקנה בצד שורת הכתובת.</p>'+
      '<p class="help">אחרי ההתקנה האפליקציה נפתחת במסך מלא ועובדת גם בלי אינטרנט. הנתונים מסתנכרנים כשיש חיבור.</p>'+
      '<div class="row"><button class="btn" id="sInstall" hidden>התקן עכשיו</button><button class="btn" id="sCopyUrl">העתק כתובת</button></div></div>'+
    '<div class="col"><span class="fl">גיבוי לקובץ</span><p class="help">הקובץ כולל את כל הילדים, הלוחות והתמונות. מומלץ לשמור גיבוי מדי פעם, גם כשהנתונים בענן.</p>'+
      '<div class="row"><button class="btn" id="sExport">שמור גיבוי לקובץ</button><label class="btn" for="sImpFile" style="cursor:pointer">הוסף מקובץ גיבוי</label><input type="file" id="sImpFile" accept=".json,application/json" hidden></div></div>'+
    (cloud.on?'<div class="col"><span class="fl">חשבון</span><p class="help" id="sUser"></p><div class="row"><button class="btn" id="sOut">התנתק</button></div></div>':'')+
    '<p class="credit">סימבולים מ-<a href="https://arasaac.org" target="_blank" rel="noopener">ARASAAC</a> (ממשלת אראגון, יוצר: Sergio Palao) ברישיון CC BY-NC-SA. מותר להשתמש בהם ללא מטרות רווח עם ציון המקור.</p>'+
    '<div class="actions"><button class="btn primary grow" id="sClose">סגור</button></div>'+
    '<p class="help" style="text-align:center;margin-top:10px">גרסה '+APP_VERSION+'</p>',
  function(el,close){
    var q=function(s){return $(s,el)};
    q('#sTap').checked=!!dev.speakOnTap;
    q('#sTap').onchange=function(e){dev.speakOnTap=e.target.checked;saveDev()};
    q('#sLock').checked=!!dev.lockEdit;
    q('#sLock').onchange=function(e){dev.lockEdit=e.target.checked;saveDev()};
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
function stopCloud(){presetRan=false;cloud.gen++;cloud.unsubs.forEach(function(u){try{u()}catch(e){}});Object.keys(cloud.kidSubs).forEach(function(id){var o=cloud.kidSubs[id];Object.keys(o).forEach(function(k){try{o[k]()}catch(e){}})});cloud.kidSubs={};cloud.seen={};cloud.kidP={};cloud.unsubs=[];cloud.on=false;cloud.fromCache={};data={children:{},boards:{},images:{}};ui.kid=null;ui.cur=null;ui.stack=[];ui.sentence=[];ui.mode='use'}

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
function runPresets(){
  if(presetRan)return;presetRan=true;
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
      Object.keys(out.boards).forEach(function(id){var b=out.boards[id];b.cells.forEach(function(c){c.img=remapImg(out.images,c.img,b.childId);if(c.aud)c.aud=remapImg(out.images,c.aud,b.childId)})});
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
