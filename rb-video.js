/* ============================================================
   rb-video.js — блок «Прямые гости: видео + статья» на главной
   Сайт «Рок-Байки» (rocktales.github.io)
   Порядок заливки: залить ПОСЛЕ videos.html (ссылка «вся видеотека»
   ведёт на него); обновление состава карточек — ежемесячная ревизия
   Правила 32 п.8. Критерий отбора: топ по просмотрам VK, не более
   одной карточки на группу (контент-план v15.17, задача 23.12).
   Механика: фасад-постер без картинок (нулевой вес, резкий на Smart TV),
   плеер VK подгружается только по клику. Правило 32 п.7.
   ============================================================ */
(function(){
  var host = document.getElementById('vblock');
  if (!host) return;

  var V = [
    {b:'KORROZIA METALLA', r:'Концерт на Шаболовке — Программа А (1993) Live HD',
     v:5755, l:31, c:9,
     a:'Как «Коррозия Металла» устроила ад в прямом эфире госканала: Самый дикий скандал в истории нашего ТВ',
     u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a7758d72b1b772b7a2f410d',
     oid:'-208196893', id:'456239278', h:'2b19b0c216158aae',
     g:'linear-gradient(135deg,#3d1016 0%,#1e080b 60%,#100405 100%)'},
    {b:'METALLICA', r:'Live in Moscow (1991) 2K',
     v:4319, l:44, c:1,
     a:'ОМОН, вертолёты и ревущая толпа: как Metallica играла в СССР',
     u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a51e16e60be554a34ec9c73',
     oid:'-208196893', id:'456239059', h:'90e43d78d766c09c',
     g:'linear-gradient(135deg,#2a2f38 0%,#14161c 60%,#0c0d11 100%)'},
    {b:'SEPULTURA', r:'Under Siege (Live in Barcelona 1991) 4K',
     v:3468, l:76, c:7,
     a:'Дикий драйв 1991-го: как Sepultura взорвала зал в Барселоне',
     u:'https://dzen.ru/media/id/61955156a9900a5adfec34bc/6a51e53121064f139a8ce744',
     oid:'-208196893', id:'456239047', h:'07b193a6f8ce57a8',
     g:'linear-gradient(135deg,#2b2b1e 0%,#14140d 60%,#0c0c08 100%)'}
  ];

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function fmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' '); }

  var css = document.createElement('style');
  css.textContent = [
    '#vblock{margin:34px 0 6px}',
    '#vblock h2{font-family:Oswald,sans-serif;font-size:26px;color:#fff;letter-spacing:1px;text-transform:uppercase}',
    '#vblock h2 em{font-style:normal;color:var(--acc)}',
    '#vblock .sub{color:var(--dim);margin:4px 0 16px;font-size:15px}',
    '#vblock .allv{color:var(--acc2);font-weight:700;font-size:14px}',
    '.vgrid3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}',
    '.gcard{position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;transition:transform .12s,border-color .12s,box-shadow .12s}',
    '.gcard:hover{transform:translateY(-2px);border-color:var(--acc);box-shadow:0 10px 24px rgba(0,0,0,.4)}',
    '.gposter{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;cursor:pointer;overflow:hidden;padding:0;text-align:left;background-size:cover;background-color:#181219}',
    '.gposter .gfilm{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.022) 0 2px,transparent 2px 26px)}',
    '.gposter .gglow{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 0%,rgba(229,52,75,.16),transparent 55%)}',
    '.gposter .ggrain{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:5px 5px;opacity:.35;mix-blend-mode:overlay}',
    '.gposter .gband{position:absolute;left:16px;top:18px;right:56px;font-family:Oswald,sans-serif;font-weight:700;font-size:23px;line-height:1.02;letter-spacing:1.3px;color:#fff;text-transform:uppercase;text-shadow:0 2px 14px rgba(0,0,0,.65)}',
    '.gposter .grest{position:absolute;left:16px;bottom:14px;color:rgba(239,232,230,.82);font-size:12.5px;letter-spacing:.3px;max-width:72%}',
    '.gposter .gbadge{position:absolute;top:9px;right:9px;z-index:3;background:rgba(19,16,22,.85);border:1px solid var(--acc2);color:var(--acc2);font-weight:700;font-size:11px;padding:3px 8px;border-radius:8px;letter-spacing:.5px}',
    '.gplay{position:absolute;inset:0;margin:auto;width:56px;height:56px;border-radius:50%;background:rgba(229,52,75,.92);color:#fff;display:flex;align-items:center;justify-content:center;font-size:19px;box-shadow:0 6px 26px rgba(229,52,75,.45);transition:transform .15s,background .15s}',
    '.gposter:hover .gplay{transform:scale(1.09);background:var(--acc)}',
    '.gplayer{position:relative}',
    '.gpframe{position:relative;aspect-ratio:16/9;background:#0a080c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;padding:16px;text-align:center}',
    '.gpframe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}',
    '.gpvk{font-family:Oswald,sans-serif;letter-spacing:2px;color:var(--acc2);font-size:12.5px;font-weight:700}',
    '.gpvk .gvk{background:var(--acc2);color:#1a1408;border-radius:6px;padding:1px 7px;margin-right:6px}',
    '.gptext{color:#fff;font-family:Oswald,sans-serif;font-size:17px;letter-spacing:.5px}',
    '.gclose{margin:8px 14px 12px;align-self:flex-start;cursor:pointer;font-family:inherit;background:transparent;border:1px solid var(--line);color:var(--dim);border-radius:10px;padding:6px 12px;font-size:13px;transition:color .12s,border-color .12s}',
    '.gmeta{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border-top:1px solid var(--line);font-size:12.5px;color:var(--dim)}',
    '.gmeta b{color:var(--txt)}',
    '.gart a{color:var(--link)}',
    '.gart{line-height:1.45}',
    '@media(max-width:820px){.vgrid3{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){.vgrid3{grid-template-columns:1fr}}'
  ].join('\n');
  document.head.appendChild(css);

  var html = '<section class="wrap" aria-label="Прямые гости: видео и статья">'
    + '<h2>Прямые <em>гости</em> · видео и статья</h2>'
    + '<p class="sub">Три самых просматриваемых ролика видеотеки — каждый привязан к своей байке<span class="allvwrap"></span></p>'
    + '<div class="vgrid3">'
    + V.map(function(d){
        return '<article class="gcard">'
          + '<button class="gposter" style="background-image:' + d.g + '" aria-label="Включить видео: ' + esc(d.b) + '" data-oid="' + d.oid + '" data-vid="' + d.id + '" data-h="' + d.h + '">'
          + '<span class="gfilm"></span><span class="gglow"></span>'
          + '<span class="gbadge">ПРЯМОЕ</span>'
          + '<span class="gband">' + esc(d.b) + '</span>'
          + '<span class="grest">' + esc(d.r) + '</span>'
          + '<span class="gplay" aria-hidden="true">▶</span>'
          + '<span class="ggrain" aria-hidden="true"></span>'
          + '</button>'
          + '<div class="gmeta"><span class="gviews"><b>' + fmt(d.v) + '</b> просмотров · ' + d.l + ' лайков</span>'
          + '<span class="gart">↔ <a href="' + esc(d.u) + '" target="_blank" rel="noopener">' + esc(d.a) + '</a></span></div>'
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
      var card = p.closest('.gcard');
      var wrap = document.createElement('div');
      wrap.className = 'gplayer';
      wrap.innerHTML = '<div class="gpframe"><iframe src="https://vkvideo.ru/video_ext.php?oid=' + p.dataset.oid
        + '&id=' + p.dataset.vid + '&hash=' + p.dataset.h + '&hd=3" '
        + 'allow="autoplay; encrypted-media; fullscreen; picture-in-picture; screen-wake-lock;" frameborder="0" allowfullscreen></iframe></div>'
        + '<button class="gclose btn ghost" type="button">← Свернуть</button>';
      p.hidden = true;
      p.after(wrap);
      return;
    }
    var x = e.target.closest('.gclose');
    if(x){
      var card2 = x.closest('.gcard');
      card2.querySelector('.gplayer').remove();
      card2.querySelector('.gposter').hidden = false;
    }
  });
})();
