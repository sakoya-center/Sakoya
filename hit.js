/* ספירת כניסות אנונימית: בלי עוגיות ובלי מידע אישי. הנתונים מוצגים בלוח הבקרה הפרטי. */
(function(){
  var NS='sakoya-9440288774b67f09',API='https://api.counterapi.dev/v1/';
  try{if(localStorage.getItem('sk_nocount')==='1')return}catch(e){}
  function hit(k){try{fetch(API+NS+'/'+k+'/up',{keepalive:true,mode:'cors'}).catch(function(){})}catch(e){}}
  var page=(location.pathname.replace(/^\/+|\/+$/g,'').replace(/\.html$/,'')||'index').toLowerCase().replace(/[^a-z0-9-]/g,'-');
  var today=new Date(Date.now()+2*3600*1000).toISOString().slice(0,10);
  var seen;try{seen=sessionStorage.getItem('sk_seen_'+page)}catch(e){}
  if(!seen){hit('p-'+page);hit('d-'+today);try{sessionStorage.setItem('sk_seen_'+page,'1')}catch(e){}}
  document.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('wa.me')>-1)hit('ev-whatsapp');else if(h.indexOf('tel:')===0)hit('ev-phone');
  },true);
  document.addEventListener('submit',function(){hit('ev-form')},true);
})();
