(function(){
  var CID='61955156a9900a5adfec34bc';
  var NS='https://mc.yandex.ru/metrika/tag.js?id=115174681';
  if(!document.querySelector('script[src="'+NS+'"]')){
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}
      k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
    })(window,document,'script',NS,'ym');
    ym(115174681,'init',{ssr:true,clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false,referrer:document.referrer,url:location.href});
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a'):null;
    if(!a||!a.href) return;
    if(a.href.indexOf(CID)!==-1&&window.ym){
      ym(115174681,'reachGoal','goto_dzen');
    }
  },true);
  if(/catalog(-2)?\.html?$/.test(location.pathname)){
    try{ ym(115174681,'reachGoal','catalog'); }catch(e){}
  }

  try{if(document.referrer&&/dzen\.ru|\.dzen\.ru/i.test(document.referrer)){ym(115174681,'reachGoal','zt_arrival');}}catch(e){}
})();
