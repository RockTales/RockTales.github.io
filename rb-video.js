/* ============================================================
   rb-video.js (v4) — блок «Топ видеотеки: видео и статья» на главной
   Сайт «Рок-Байки» (rocktales.github.io)
   v4 (20.12): карточки — vcardL (обложка + rub + заголовок + мета
   «N просмотров · M лайков · → статья»); клик по обложке/заголовку/ссылке
   ведёт на статью (плеер VK живёт в видеотеке videos.html); стили vcardL
   перенесены в style.css v9 — CSS-инжекта больше нет.
   Порядок заливки: залить ПОСЛЕ videos.html (ссылка «вся видеотека»
   ведёт на него); обновление состава карточек — ежемесячная ревизия
   Правил 32 п.8. Отбор: топ по просмотрам VK, ≤1 карточки на группу.
   ============================================================ */
(function(){
  var host=document.getElementById('vblock');
  if(!host) return;
  var V=[
   {t:'KORROZIA METALLA',r:'Концерт на Шаболовке — Программа А (1993) Live HD',v:5755,l:31,
    a:'Как «Коррозия Металла» устроила ад в прямом эфире госканала: Самый дикий скандал в истории нашего ТВ',
    u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a7758d72b1b772b7a2f410d',
    img:'https://sun9-54.vkuserphoto.ru/impg/KZ07cN-UOhfwDmwAgc8UbCkXq9ChDlx_OrOEsA/I2f-2JLWZ9c.jpg?size=800x450&quality=95&keep_aspect_ratio=1&background=000000&sign=8d27912d988918d3db0ebd9d70a6ed23&type=video_thumb'},
   {t:'METALLICA',r:'Live in Moscow (1991) · Тушино',v:4319,l:44,
    a:'ОМОН, вертолёты и ревущая толпа: как Metallica играла в СССР',
    u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a51e16e60be554a34ec9c73',
    img:'https://sun9-45.vkuserphoto.ru/impg/F4S12Ehe4DGciXNt83neWNS1-Zo4rZtkEIoGVQ/wK5pwy5ZGxE.jpg?size=1280x720&quality=95&sign=900575cfc29ead2eb9d2fc266e875655&type=video_thumb'},
   {t:'SEPULTURA',r:'Under Siege (Live in Barcelona 1991)',v:3468,l:76,
    a:'Дикий драйв 1991-го: как Sepultura взорвала зал в Барселоне',
    u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a51e53121064f139a8ce744',
    img:'https://sun9-7.vkuserphoto.ru/impg/-BchVejBqLx9LVPNHq0tzgBJSn8Yrhx86SgB-w/gVKQsFwFbv4.jpg?size=1280x720&quality=95&sign=8f70fe7483bce98e4e5a90afe8e43fe5&type=video_thumb'}
  ];
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
  function like(n){var m10=n%10,m100=n%100;if(m10===1&&m100!==11)return 'лайк';if(m10>=2&&m10<=4&&(m100<12||m100>14))return 'лайка';return 'лайков';}
  var html='<section id="vblock" class="vsec" aria-label="Топ видеотеки: видео и статья">'
    +'<h2>Топ <em>видеотеки</em> · видео и статья</h2>'
    +'<p class="sub">Три самых просматриваемых ролика видеотеки — каждый привязан к своей байке<span class="allvwrap"></span></p>'
    +'<div class="vgrid3">'
    +V.map(function(d){
        return '<article class="vcardL">'
          +'<a class="cov" href="'+esc(d.u)+'" target="_blank" rel="noopener" aria-label="Смотреть видео: '+esc(d.t)+'">'
          +'<img src="'+esc(d.img)+'" alt="'+esc(d.r)+'" loading="lazy" decoding="async">'
          +'<span class="vplay" aria-hidden="true">▶</span></a>'
          +'<div class="body"><span class="rub">'+esc(d.t)+'</span>'
          +'<h3><a href="'+esc(d.u)+'" target="_blank" rel="noopener">'+esc(d.r)+'</a></h3>'
          +'<div class="when"><b>'+fmt(d.v)+'</b> просмотров · <b>'+fmt(d.l)+'</b> '+like(d.l)+' · <a href="'+esc(d.u)+'" target="_blank" rel="noopener">→ '+esc(d.a)+'</a></div>'
          +'</div></article>';
      }).join('')
    +'</div></section>';
  host.outerHTML=html;
  fetch('videos.html',{method:'HEAD'}).then(function(r){
    if(r.ok){
      var s=document.querySelector('.allvwrap');
      if(s){var a=document.createElement('a');a.href='videos.html';a.className='allv';a.textContent='вся видеотека →';s.appendChild(document.createTextNode(' Полный раздел: '));s.appendChild(a);}
    }
  }).catch(function(){});
})();
