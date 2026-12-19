/* ============================================================
   rb-video.js (v3) — блок «Топ видеотеки: видео + статья» на главной
   Сайт «Рок-Байки» (rocktales.github.io)
   v3 (19.12): название блока «Топ видеотеки» (вместо прежнего, звучало плохо);
   на карточки поставлены НАСТОЯЩИЕ обложки роликов VK (og:image из m.vk.com,
   отдаются с Referer сайта; градиент остаётся под картинкой как фолбэк).
   v2 (19.12): секция получает id="vblock" — в v1 стили #vblock …
   умирали после outerHTML-замены (заголовок рендерился дефолтом);
   бэдж «🔥 Топ» — глобальный .badge (как на статичных карточках); названия и ссылки на байку —
   Oswald, как в карточках сайта; мета — как .tmeta.
   Фикс дублирования плеера: .gposter{display:block} перебивал
   атрибут hidden — вместо hidden используется style.display,
   плюс защита от повторной вставки .gplayer.
   Порядок заливки: залить ПОСЛЕ videos.html (ссылка «вся видеотека»
   ведёт на него); обновление состава карточек — ежемесячная ревизия
   Правил 32 п.8. Отбор: топ по просмотрам VK, ≤1 карточки на группу.
   Механика: обложка — lazy-<img> с CDN VK, плеер VK — только по
   клику. Правило 32 п.7.
   ============================================================ */
(function(){
  var host = document.getElementById('vblock');
  if (!host) return;

  var V = [
    {b:'KORROZIA METALLA', r:'Концерт на Шаболовке — Программа А (1993) Live HD',
     v:5755, l:31,
     a:'Как «Коррозия Металла» устроила ад в прямом эфире госканала: Самый дикий скандал в истории нашего ТВ',
     u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a7758d72b1b772b7a2f410d',
     oid:'-208196893', id:'456239278', h:'2b19b0c216158aae',
     img:'https://sun9-54.vkuserphoto.ru/impg/KZ07cN-UOhfwDmwAgc8UbCkXq9ChDlx_OrOEsA/I2f-2JLWZ9c.jpg?size=800x450&quality=95&keep_aspect_ratio=1&background=000000&sign=8d27912d988918d3db0ebd9d70a6ed23&type=video_thumb',
     g:'linear-gradient(135deg,#41131a 0%,#1e080b 62%,#100405 100%)'},
    {b:'METALLICA', r:'Live in Moscow (1991) · Тушино',
     v:4319, l:44,
     a:'ОМОН, вертолёты и ревущая толпа: как Metallica играла в СССР',
     u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a51e16e60be554a34ec9c73',
     oid:'-208196893', id:'456239059', h:'90e43d78d766c09c',
     img:'https://sun9-45.vkuserphoto.ru/impg/F4S12Ehe4DGciXNt83neWNS1-Zo4rZtkEIoGVQ/wK5pwy5ZGxE.jpg?size=1280x720&quality=95&sign=900575cfc29ead2eb9d2fc266e875655&type=video_thumb',
     g:'linear-gradient(135deg,#2c323c 0%,#14161c 62%,#0c0d11 100%)'},
    {b:'SEPULTURA', r:'Under Siege (Live in Barcelona 1991)',
     v:3468, l:76,
     a:'Дикий драйв 1991-го: как Sepultura взорвала зал в Барселоне',
     u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a51e53121064f139a8ce744',
     oid:'-208196893', id:'456239047', h:'07b193a6f8ce57a8',
     img:'https://sun9-7.vkuserphoto.ru/impg/-BchVejBqLx9LVPNHq0tzgBJSn8Yrhx86SgB-w/gVKQsFwFbv4.jpg?size=1280x720&quality=95&sign=8f70fe7483bce98e4e5a90afe8e43fe5&type=video_thumb',
     g:'linear-gradient(135deg,#2d2d1f 0%,#14140d 62%,#0c0c08 100%)'}
  ];

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function fmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' '); }
  function like(n){ var m10=n%10, m100=n%100; if(m10===1&&m100!==11)return 'лайк'; if(m10>=2&&m10<=4&&(m100<12||m100>14))return 'лайка'; return 'лайков'; }

  var css = document.createElement('style');
  css.textContent = [
    '.vsec{margin:34px 0 6px}',
    '.vsec h2{font-family:\'Oswald\',sans-serif;font-size:28px;color:#fff;letter-spacing:1px;text-transform:uppercase}',
    '.vsec h2 em{font-style:normal;color:var(--acc)}',
    '.vsec .sub{color:var(--dim);margin:4px 0 18px;font-size:15px}',
    '.vsec .allv{color:var(--acc2);font-weight:700;font-size:14px}',
    '.vgrid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}',
    '.vcard{position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;transition:transform .12s,border-color .12s,box-shadow .12s}',
    '.vcard:hover{transform:translateY(-2px);border-color:var(--acc);box-shadow:0 10px 24px rgba(0,0,0,.35)}',
    '.gposter{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;cursor:pointer;overflow:hidden;padding:0;text-align:left;background-color:#181219;font-family:inherit}',
    '.gposter .gimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
    '.gposter .gscrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,9,.3) 0%,rgba(10,6,9,0) 38%,rgba(10,6,9,.8) 100%)}',
    '.gposter .gfilm{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0 2px,transparent 2px 26px)}',
    '.gposter .ggrain{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:5px 5px;opacity:.3;mix-blend-mode:overlay}',
    '.gposter .gband{position:absolute;left:16px;right:56px;top:20px;font-family:\'Oswald\',sans-serif;font-weight:700;font-size:23px;line-height:1.05;letter-spacing:1.4px;color:#fff;text-transform:uppercase;text-shadow:0 2px 14px rgba(0,0,0,.65)}',
    '.gposter .grest{position:absolute;left:16px;right:16px;bottom:14px;color:rgba(239,232,230,.88);font-size:12.5px;letter-spacing:.3px;line-height:1.4}',
    '.gplay{position:absolute;inset:0;margin:auto;width:54px;height:54px;border-radius:50%;background:rgba(229,52,75,.92);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 6px 26px rgba(229,52,75,.45);transition:transform .15s,background .15s}',
    '.gposter:hover .gplay{transform:scale(1.1);background:var(--acc)}',
    '.gplayer{position:relative}',
    '.gpframe{position:relative;aspect-ratio:16/9;background:#0a080c}',
    '.gpframe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}',
    '.gclose{margin:10px 14px 14px;align-self:flex-start;font-size:13.5px}',
    '.gmeta{margin-top:auto;display:flex;flex-direction:column;gap:7px;padding:12px 14px 13px;border-top:1px solid var(--line);font-size:12.5px;color:var(--dim)}',
    '.gmeta b{color:var(--txt);font-weight:600}',
    '.gart{font-family:\'Oswald\',sans-serif;font-size:14.5px;line-height:1.4;font-weight:500;color:#fff;letter-spacing:.2px}',
    '.gart:hover{color:var(--link);text-decoration:none}',
    '@media(max-width:820px){.vgrid3{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){.vgrid3{grid-template-columns:1fr}}'
  ].join('\n');
  document.head.appendChild(css);

  var html = '<section id="vblock" class="vsec" aria-label="Топ видеотеки: видео и статья">'
    + '<h2>Топ <em>видеотеки</em> · видео и статья</h2>'
    + '<p class="sub">Три самых просматриваемых ролика видеотеки — каждый привязан к своей байке<span class="allvwrap"></span></p>'
    + '<div class="vgrid3">'
    + V.map(function(d){
        return '<article class="vcard">'
          + '<button class="gposter" style="background-image:' + d.g + '" aria-label="Включить видео: ' + esc(d.b) + '" data-oid="' + d.oid + '" data-vid="' + d.id + '" data-h="' + d.h + '">'
          + '<img class="gimg" src="' + esc(d.img) + '" alt="" loading="lazy" decoding="async">'
          + '<span class="gscrim"></span><span class="gfilm"></span>'
          + '<span class="badge">🔥 Топ</span>'
          + '<span class="gband">' + esc(d.b) + '</span>'
          + '<span class="grest">' + esc(d.r) + '</span>'
          + '<span class="gplay" aria-hidden="true">▶</span>'
          + '<span class="ggrain" aria-hidden="true"></span>'
          + '</button>'
          + '<div class="gmeta"><span class="gviews"><b>' + fmt(d.v) + '</b> просмотров · <b>' + d.l + '</b> ' + like(d.l) + '</span>'
          + '<a class="gart" href="' + esc(d.u) + '" target="_blank" rel="noopener">→ ' + esc(d.a) + '</a></div>'
          + '</article>';
      }).join('')
    + '</div></section>';

  host.outerHTML = html;

  fetch('videos.html', {method:'HEAD'}).then(function(r){
    if (r.ok) {
      var s = document.querySelector('.allvwrap');
      if (s) { var a = document.createElement('a'); a.href='videos.html'; a.className='allv'; a.textContent='вся видеотека →'; s.appendChild(document.createTextNode(' Полный раздел: ')); s.appendChild(a); }
    }
  }).catch(function(){});

  document.addEventListener('click', function(e){
    var p = e.target.closest('.gposter');
    if(p){
      var card = p.closest('.vcard');
      if (!card || card.querySelector('.gplayer')) return;
      var wrap = document.createElement('div');
      wrap.className = 'gplayer';
      wrap.innerHTML = '<div class="gpframe"><iframe src="https://vkvideo.ru/video_ext.php?oid=' + p.dataset.oid
        + '&id=' + p.dataset.vid + '&hash=' + p.dataset.h + '&hd=3" '
        + 'allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" frameborder="0" allowfullscreen></iframe></div>'
        + '<button class="btn ghost gclose" type="button">← Свернуть</button>';
      p.style.display = 'none';
      p.after(wrap);
      return;
    }
    var x = e.target.closest('.gclose');
    if(x){
      var card2 = x.closest('.vcard');
      var pl = card2.querySelector('.gplayer');
      if (pl) pl.remove();
      card2.querySelector('.gposter').style.display = '';
    }
  });
})();
