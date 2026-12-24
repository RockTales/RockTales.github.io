
/* ============================================================
   rb-video.js (v7) — блок «Топ видеотеки: видео и статья» на главной
   Сайт «Рок-Байки» (rocktales.github.io)
   v5 (20.12): клик по обложке открывает плеер VK inline (iframe
   video_ext + кнопка «← Свернуть») — механика v3 в дизайне vcardL;
   клик по «→ статья» ведёт на статью в Дзене. Сетка .vgrid3 и сброс
   кнопки-обложки — в style.css v10. Ссылка «вся видеотека» появляется,
   только если videos.html существует.
   v6 (20.12): фикс «сколько кликнешь — столько плееров»: обложка
   скрывается через style.display (hidden перебивается CSS-правилом
   .vcardL .cov{display:block}), повторный клик по уже открытой
   карточке ничего не делает (guard .gplayer).
   v7 (22.12): хвост заголовка « · видео и статья» обёрнут в
   <span class="vh2tail"> — на смартфонах (<=600px) он прячется в
   style.css v12, заголовок «Топ видеотеки» остаётся одной строкой
   при любой ширине экрана.
   Порядок заливки: после style.css v12. Обновление состава карточек —
   ежемесячная ревизия Правил 32 п.8. Отбор: топ по просмотрам VK,
   не более одной карточки на группу.
   ============================================================ */
(function(){
  var host=document.getElementById('vblock');
  if(!host) return;
  var V=[
   {t:'KORROZIA METALLA',r:'Концерт на Шаболовке — Программа А (1993) Live HD',v:5755,l:31,
    a:'Как «Коррозия Металла» устроила ад в прямом эфире госканала: Самый дикий скандал в истории нашего ТВ',
    u:'https://dzen.ru/media/rocktales/kak-korroziia-metalla-ustroila-ad-v-priamom-efire-goskanala-samyi-dikii-skandal-v-istorii-nashego-tv-6a7758d72b1b772b7a2f410d',
    img:'https://sun9-54.vkuserphoto.ru/impg/KZ07cN-UOhfwDmwAgc8UbCkXq9ChDlx_OrOEsA/I2f-2JLWZ9c.jpg?size=800x450&quality=95&keep_aspect_ratio=1&background=000000&sign=8d27912d988918d3db0ebd9d70a6ed23&type=video_thumb',
    oid:'-208196893',vid:'456239278',h:'2b19b0c216158aae'},
   {t:'METALLICA',r:'Live in Moscow (1991) · Тушино',v:4319,l:44,
    a:'ОМОН, вертолёты и ревущая толпа: как Metallica играла в СССР',
    u:'https://dzen.ru/media/rocktales/omon-vertolety-i-revuscaia-tolpa-kak-metallica-igrala-v-sssr-6a51e16e60be554a34ec9c73',
    img:'https://sun9-45.vkuserphoto.ru/impg/F4S12Ehe4DGciXNt83neWNS1-Zo4rZtkEIoGVQ/wK5pwy5ZGxE.jpg?size=1280x720&quality=95&sign=900575cfc29ead2eb9d2fc266e875655&type=video_thumb',
    oid:'-208196893',vid:'456239059',h:'90e43d78d766c09c'},
   {t:'SEPULTURA',r:'Under Siege (Live in Barcelona 1991)',v:3468,l:76,
    a:'Дикий драйв 1991-го: как Sepultura взорвала зал в Барселоне',
    u:'https://dzen.ru/media/rocktales/dikii-draiv-1991go-kak-sepultura-vzorvala-zal-v-barselone-6a51e53121064f139a8ce744',
    img:'https://sun9-7.vkuserphoto.ru/impg/-BchVejBqLx9LVPNHq0tzgBJSn8Yrhx86SgB-w/gVKQsFwFbv4.jpg?size=1280x720&quality=95&sign=8f70fe7483bce98e4e5a90afe8e43fe5&type=video_thumb',
    oid:'-208196893',vid:'456239047',h:'07b193a6f8ce57a8'}
  ];
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
  function like(n){var m10=n%10,m100=n%100;if(m10===1&&m100!==11)return 'лайк';if(m10>=2&&m10<=4&&(m100<12||m100>14))return 'лайка';return 'лайков';}
  var html='<section id="vblock" class="vsec" aria-label="Топ видеотеки: видео и статья">'
    +'<h2>Топ <em>видеотеки</em><span class="vh2tail"> · видео и статья</span></h2>'
    +'<p class="sub">Три самых просматриваемых ролика видеотеки — каждый привязан к своей байке<span class="allvwrap"></span></p>'
    +'<div class="vgrid3">'
    +V.map(function(d){
        return '<article class="vcardL">'
          +'<button class="cov" type="button" data-oid="'+esc(d.oid)+'" data-vid="'+esc(d.vid)+'" data-h="'+esc(d.h)+'" aria-label="Включить видео: '+esc(d.t)+'">'
          +'<img src="'+esc(d.img)+'" alt="'+esc(d.r)+'" loading="lazy" decoding="async">'
          +'<span class="vplay" aria-hidden="true">▶</span></button>'
          +'<div class="body"><span class="rub">'+esc(d.t)+'</span>'
          +'<h3><a href="'+esc(d.u)+'" target="_blank" rel="noopener">'+esc(d.r)+'</a></h3>'
          +'<div class="when"><b>'+fmt(d.v)+'</b> просмотров · <b>'+fmt(d.l)+'</b> '+like(d.l)+' · <a href="'+esc(d.u)+'" target="_blank" rel="noopener">→ '+esc(d.a)+'</a></div>'
          +'</div></article>';
      }).join('')
    +'</div></section>';
  host.outerHTML=html;
  document.addEventListener('click',function(e){
    var p=e.target.closest('.cov');
    if(p&&p.closest('.vcardL')){
      var card=p.closest('.vcardL');
      if(card.querySelector('.gplayer')) return;
      var wrap=document.createElement('div');
      wrap.className='gplayer';
      wrap.innerHTML='<div class="gpframe"><iframe src="https://vkvideo.ru/video_ext.php?oid='+p.dataset.oid
        +'&id='+p.dataset.vid+'&hash='+p.dataset.h+'&hd=3" '
        +'allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" frameborder="0" allowfullscreen></iframe></div>'
        +'<button class="gclose btn ghost" type="button">← Свернуть</button>';
      p.style.display='none';
      p.after(wrap);
      return;
    }
    var x=e.target.closest('.gclose');
    if(x){
      var card2=x.closest('.vcardL');
      card2.querySelector('.gplayer').remove();
      card2.querySelector('.cov').style.display='';
    }
  });
  fetch('videos.html',{method:'HEAD'}).then(function(r){
    if(r.ok){
      var s=document.querySelector('.allvwrap');
      if(s){var a=document.createElement('a');a.href='videos.html';a.className='allv';a.textContent='вся видеотека →';s.appendChild(document.createTextNode(' Полный раздел: '));s.appendChild(a);}
    }
  }).catch(function(){});
})();
