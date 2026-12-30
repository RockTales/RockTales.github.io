var fl=document.createElement('link');fl.rel='icon';fl.type='image/png';fl.href='data:image/png;base64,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';document.head.appendChild(fl);
(async()=>{
try{
let B=''; for(let k=1;k<=12;k++){const v=window['RB_PART'+k]; if(v)B+=v; else break;}

const bin=Uint8Array.from(atob(B),c=>c.charCodeAt(0));
const text=await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
const DATA=JSON.parse(text);

// Патчи чисел и ссылок подгружаются из updates.js — при выгрузке кабинета Дзена правится только он
const UFIX = window.RB_UFIX || {};
DATA.items.forEach(i=>{ const old=i.u.split('/').pop(); if(UFIX[old]) i.u = i.u.slice(0, i.u.length-old.length)+UFIX[old]; });
const UPD = window.RB_UPD || {};
DATA.items.forEach(i=>{ const h=i.u.split('/').pop(); const v=UPD[h]; if(v){ i.s=v[0]; i.f=v[1]; i.m=v[2]; i.c=v[3]; } });
if (window.RB_STATS) DATA.stats = window.RB_STATS;

const fmt = n => n >= 1e6 ? (n/1e6).toFixed(2).replace('.',',')+' млн' : n >= 1e3 ? (n/1e3).toFixed(1).replace('.',',')+' тыс.' : String(n);
const num = n => Number(n).toLocaleString('ru-RU');
/* v20 (26.12): короткий формат чисел для узких экранов (класс .ws) */
const sShort = n => n>=1000 ? (n/1000).toFixed(1).replace('.',',').replace(',0','')+' тыс.' : String(n);
const fdate = s => s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4);
const esc = s => String(s).replace(/&/g,'&').replace(/</g,'<').replace(/>/g,'>').replace(/"/g,'"');

const st = DATA.stats;

// Период статистики — начало из первой даты публикации, конец — дата выгрузки
const ds = DATA.items.map(i=>i.d).sort();
document.getElementById('stat-period').textContent = fdate(ds[0])+'–'+fdate(st.until);

document.getElementById('totals').innerHTML =
  `<span class="stat"><b class="num">${fmt(st.shows)}</b><i class="lbl">показов статей</i></span><i class="dot">·</i><span class="stat"><b class="num">${fmt(st.finishes)}</b><i class="lbl">дочитываний</i></span><i class="dot">·</i><span class="stat"><b class="num">${num(st.minutes)}</b><i class="lbl">минут чтения</i></span><i class="dot">·</i><span class="stat"><b class="num">${st.count}</b><i class="lbl">статей</i></span>`;
document.getElementById('stat-note').textContent = 'Данные кабинета Дзена — на '+fdate(st.until);

const TODAY=new Date().toISOString().slice(0,10);
const YEST=new Date(Date.now()-86400000).toISOString().slice(0,10);
function whenDate(i){
  if(i.d===TODAY) return 'сегодня';
  if(i.d===YEST) return 'вчера';
  if(i.s>=20000) return 'Топ · '+fdate(i.d);
  if(i.c>100) return '💬 100+ · '+fdate(i.d);
  return fdate(i.d);
}

/* П46 (v15.21, 20.12): блок «Самое читаемое» — скоринговый состав за автором; пересборка — в воскресном срезе */
  const TOP4_HEX=['6b06b886c62ccd6122e1eb5e','6aa827d99ca2d66b07ce9dd0','6ac4d503f4c23c3b7f4ee9b3','6aae2cea1d30087399d579e6'];
    /* v21 (26.12): подробные тизеры для всех 10 карточек топа — по фактам из самих статей (новая задача автора 12:35) */
  const TOP4_DE={'6b06b886c62ccd6122e1eb5e':'Для миллионов фанатов связка Дубинин — Кипелов была эталоном: один сочинял хиты, от которых ревели стадионы, второй проживал их голосом. За пятнадцать лет (1987–2002) они были братьями по оружию, а после «Химеры» и «Судного дня» в Лужниках — чужими людьми. Дубинин до сих пор не понимает, зачем Кипелов сломал всё на подъёме; Кипелов в видеоответе 2020-го вывернул атмосферу конца 90-х: прессинг, «наёмный работник», сцена с температурой. Вердикт Дубинина: «Мы не друзья, хоть и не враги». Почему воссоединение невозможно — разбор в байке.','6aa827d99ca2d66b07ce9dd0':'Гитарный эксперт Юрий Шильников (Фредгитарист) сорвал маски с кумиров: Кузьмин — «худший гитарист, который продолжает играть плохо», Холстинин — «синдром вечных оправданий»: мол, в СССР не было инструментов и учителей. Но сверстники Холстинина Маврин и Малолетов жили в тех же условиях и пахали на гитаре, а не искали отговорок. Итог разбора — слепой тест на чистоту звука и личный топ лучших советских гитаристов: Маврин, Малолетов, Смольский. Чьи руки «грязные», а чья школа образцовая — итоги теста в байке.','6ac4d503f4c23c3b7f4ee9b3':'В 1985-м гитарист «Землян» Игорь Романов был поп-кумиром: миллионы сходили по нему с ума после «Травы у дома» на «Песне-83». Но на пике славы он бросил сытую эстраду и ушёл в тяжёлый андеграунд: группа «Союз», легальные пластинки метала на «Мелодии», статус одного из самых техничных гитаристов страны. В 2003-м расколотой «Алисе», потерявшей Шаталина и Нефёдова, нужен был спасатель — и «попсовик из 80-х» им стал: 15 лет, альбомы «Изгой», «Стать Севера», «Саботаж» и новая эпоха группы. Как эстрадник стал иконой метала — в байке.','6aae2cea1d30087399d579e6':'«Мы увольняем тебя, Стас!» — музыканты Gorky Park разорвали отношения с создателем группы Стасом Наминым прямо в Америке, на пике мирового успеха. Намин вспоминал это как «банальное кидалово»: он вложил в проект душу и миллионы, а музыканты переписали документы на себя, как только почувствовали вкус больших долларов. Расплата вышла жёсткой: без разрешения Намина группа мгновенно лишилась юридических прав на название на Западе. Предательство или освобождение от опеки? Обе версии, цена самостоятельности и судьба группы — в байке.','6a79b304ab63e974d6baa8f7':'От советского подполья до эпохи альтернативы: топ-10 отечественных метал-коллективов, за которые фанатам до сих пор неловко. «Кураж» — «митол для девочек» с текстами про сладкий рок-н-ролл; «Эпидемия» — «эльфийский» пафос и детские сказки; «Ария» времён «Крещения огнём», англоязычный «Мастер», «клюквенный» Gorky Park и [AMATORY] на пороге «электронной попсы». Плагиат, потеря звука и заигрывание с попсой — обвинения, за которые сцена не простила до сих пор. Полный список с именами и скандальными фактами — в байке.','6a9116d73d4e4b46601f72f6':'«Наш рок — это просто барды с электрогитарами. Они не умеют делать кач. А мы делаем фирму!» Юрий Хой не признавал ни «ДДТ», ни «Аквариум»: его эталон — Red Hot Chili Peppers и американский рэпкор, а фонотека к концу 90-х насчитывала около тысячи импортных CD. Пока коллеги покупали квартиры, Хой вез коробки с дисками — и скрещивал западные риффы с воронежским матом. За это его записывали в «колхозный панк» и упрекали в плагиате: «Кащей Бессмертный», Prodigy, Clawfinger. Отстой или пионер — по фактам в байке.','6a87fb7cf615f929eeba24ea':'31 августа 2002 года в «Лужниках» отгремел «Судный день» — последний концерт золотого состава «Арии». Двадцать лет спустя споры не утихают: Кипелов ушёл сам или его выжили? За кулисами — деньги, авторские права и товарный знак: Холстинин и Дубинин зарегистрировали бренд на свою компанию, а вокалисту, музыку почти не писавшему, заявили: «Ты у нас просто поешь, ты не автор». В ответ — версия Холстинина о нежелании работать и обвинения Дубинина в подговоре Терентьева и Манякина. Кто победил в этом расколе — в байке.','6a82ee242d005f4e882c4961':'28 сентября 1991-го на аэродроме Тушино около миллиона фанатов встречали Metallica, AC/DC и Pantera — а главной метал-группы страны на фестивале не было. «Арию» вычеркнули из «Монстров Рока»: продюсер Зосимов счёл их музыку «нафталиновым совковым хэви-металом» и продвигал «Э.С.Т.», в которую вложил деньги; на сцену чуть не вышел Крупнов, но организаторы побоялись его срыва. Ирония судьбы: «Э.С.Т.» заставили миллионную толпу петь «Катюшу», и Хэтфилд аплодировал стоя. Почему «Ария» осталась за бортом — по фактам в байке.','6aa682a8afd5287dd45ec3a5':'В конце 80-х «Рондо» во главе с блондином Александром Ивановым было главным ответом западному хард-року в СССР, а в 90-е группа запела нежные баллады — и «Боже, какой пустяк» звучал из каждого утюга. Путь к «переобуванию» начался со скандала: основатель Литвин в 1987-м уволил весь состав и выпустил на сцену клон Иванова — перекрашенного в блондина вокалиста. Суд 1989-го вернул имя, но 90-е диктовали радиоформат: кассовый хит против стадионного рока. Предательство, выживание или расчёт — изнанка «переобувания» в байке.','6ae579aa2b80bf7f064f5ec4':'Самый бескомпромиссный гитарный критик рунета — Юрий Шильников (Фредгитарист) — вынес приговор «легендам» советской гитары. Виктор Зинчук со «знаменитым рекордом Гиннеса», который, по мнению критика, «просто выдумка»: под видом скоростного пассажа — «грязное легато» и слабые пальцы. «Реактивный гитарист» Сергей Путятов — тотальный рассинхрон рук. А на первом месте Серго Чантурия с мастер-классом, где попытка спеть импровизацию в унисон с гитарой превратилась в фарс. «Эпоха фальшивых кумиров подошла к концу?» — в байке.'};
/* v19 (30.12): короткие заголовки ТОП-ленты (утверждены автором 30.12) — только лента, в статьях/каталогах прежние */
const TOP4_SHORT = {
'6b06b886c62ccd6122e1eb5e': "Дубинин и Кипелов: «Мы не друзья» 🎸",
'6aa827d99ca2d66b07ce9dd0': "Гитарный эксперт: Холстинин и Кузьмин «играют грязно»",
'6ac4d503f4c23c3b7f4ee9b3': "Гитарист «Землян» спас «Алису»: попса → метал 🔥",
'6aae2cea1d30087399d579e6': "«Мы увольняем тебя, Стас!»: бунт Gorky Park в Америке",
'6a79b304ab63e974d6baa8f7': "Топ-10 «худших» метал-групп СССР и России 😱",
'6a9116d73d4e4b46601f72f6': "«Наш рок — отстой!»: за что Хой презирал рокеров",
'6a87fb7cf615f929eeba24ea': "«Просто открывай рот»: за что Холстинин выгнал Кипелова",
'6a82ee242d005f4e882c4961': "Почему «Арию» вычеркнули из «Монстров Рока» в Тушино",
'6aa682a8afd5287dd45ec3a5': "Предал рок ради попсы? Почему «Рондо» «переобулся»",
'6ae579aa2b80bf7f064f5ec4': "Рок-виртуозы или фрики? Мифы о лучших гитаристах СССР"
};
function pd4(i){const h=i.u.split('/').pop();return TOP4_DE[h]||i.de||'';}
  let topList=TOP4_HEX.map(hx=>DATA.items.find(i=>i.u.split('/').pop()===hx)).filter(Boolean);
  if(topList.length<10) topList=topList.concat([...DATA.items].filter(i=>!topList.includes(i)).sort((a,b)=>b.f-a.f)).slice(0,10);
const renderTop=()=>{
  document.getElementById('topgrid').innerHTML=topList.map((i,ix)=>
    `<article class="tcardL">
       <a class="cwrapL" href="${i.u}" target="_blank" rel="noopener"><span class="rankL">#${ix+1}</span>${coverHTML(i)}</a>
       <h3><a href="${i.u}" target="_blank" rel="noopener">${TOP4_SHORT[i.u.split('/').pop()]||i.t}</a></h3>
       ${pd4(i)?`<p class="d"><a href="${i.u}" target="_blank" rel="noopener">${pd4(i)}</a></p>`:''}
       <div class="tmetaL"><span><span class="wn"><b>${num(i.s)}</b> ${pl(i.s,'показ','показа','показов')}</span><span class="ws"><b>${sShort(i.s)}</b></span></span><span><span class="wn"><b>${num(i.f)}</b> дочит.</span><span class="ws"><b>${sShort(i.f)}</b></span></span><span class="cmtL">💬 ${i.c}</span><a class="dzgo" href="${i.u}" target="_blank" rel="noopener" aria-label="Открыть в Дзене"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#000"/><path fill="#fff" d="M12 2.6L13.15 10.85L21.4 12L13.15 13.15L12 21.4L10.85 13.15L2.6 12L10.85 10.85Z"/></svg></a></div>
     </article>`).join('');
};
renderTop();
/* v22 (26.12): подгонка карточек топа — только заголовок до 3 строк; описания не сжимаются (автоподгон для p.d отключен), лишнее режется лимитом строк */
function fitLines(el,max){
  if(!el) return;
  for(let n=0;n<6;n++){
    const cs=getComputedStyle(el);
    const fs=parseFloat(cs.fontSize);
    const lh=parseFloat(cs.lineHeight)||fs*1.45;
    if(el.scrollHeight<=max*lh+2) return;
    if(fs<=9) return;
    el.style.fontSize=(fs-1.5)+'px';
  }
}
function fitTop(){
  document.querySelectorAll('#topgrid .tcardL').forEach(c=>{
    const h3=c.querySelector('h3'); if(h3){h3.style.fontSize='';}
    const p=c.querySelector('p.d'); if(p){p.style.fontSize='';}/* v22 (26.12): автосжатие описаний убрано по претензии автора — шрифт всегда 14px */
  });
}
fitTop();
/* v20 (26.12): служебная строка всегда в одну строку — автоподгон размера шрифта */
function fitMeta(){
  document.querySelectorAll('#grid .when, #topgrid .tmetaL').forEach(m=>{
    m.style.fontSize='';
    let fs=parseFloat(getComputedStyle(m).fontSize);
    for(let n=0;n<10&&m.scrollWidth>m.clientWidth;n++){
      if(fs<=9.5) break;
      fs-=0.5; m.style.fontSize=fs+'px';
    }
  });
}
fitMeta();
window.addEventListener('load',function(){fitTop();fitMeta();});
window.addEventListener('resize',function(){fitTop();fitMeta();});
/* v18 (26.12): тикер — кликабельные группы (>=2 статей), пересборка по DATA (улучшения №1–2) */
(function(){
  var cnt={};
  DATA.items.forEach(function(i){var a=i.a||'';if(a)cnt[a]=(cnt[a]||0)+1;});
  var gs=Object.keys(cnt).filter(function(a){return cnt[a]>=2;}).sort(function(x,y){return cnt[y]-cnt[x];});
  if(!gs.length)return;
  var seq=gs.map(function(a){return '<a href="catalog.html?artist='+encodeURIComponent(a)+'">'+a+'</a><i>·</i>';}).join('');
  document.querySelectorAll('.ticker-track').forEach(function(tr){tr.innerHTML='<span>'+seq+'</span><span>'+seq+'</span>';});
})();
(function(){
  var tg=document.getElementById('topgrid'),tn=document.querySelector('.topnav');
  if(!tg||!tn)return;
  tn.querySelectorAll('.tnav').forEach(function(b){b.addEventListener('click',function(){var d=parseInt(b.dataset.dir,10),max=tg.scrollWidth-tg.clientWidth;var card=tg.querySelector('.tcardL'),gap=parseFloat(getComputedStyle(tg).columnGap)||0,step=card?card.offsetWidth+gap:tg.clientWidth*0.85;if(d>0&&tg.scrollLeft>=max-2)tg.scrollTo({left:0,behavior:'smooth'});else if(d<0&&tg.scrollLeft<=2)tg.scrollTo({left:max,behavior:'smooth'});else tg.scrollBy({left:d*step,behavior:'smooth'})});});
})();

const grid=document.getElementById('grid');
const qEl=document.getElementById('q');
const sortEl=document.getElementById('sort');
qEl.addEventListener('input',render);
sortEl.addEventListener('change',render);
document.querySelectorAll('#tags button').forEach(b=>{
  b.addEventListener('click',()=>{
    qEl.value=b.dataset.q;
    document.querySelectorAll('#tags button').forEach(x=>x.classList.toggle('on',x===b));
    render();
    qEl.focus();
  });
});

function pl(n,a,b,c){const m10=n%10,m100=n%100;return m10===1&&m100!==11?a:(m10>=2&&m10<=4&&(m100<12||m100>14))?b:c;}
function word(n){
  const m10=n%10,m100=n%100;
  if(m10===1&&m100!==11)return 'байка';
  if(m10>=2&&m10<=4&&(m100<12||m100>14))return 'байки';
  return 'баек';
}
function render(){
  const q=qEl.value.trim().toLowerCase();
  let list=DATA.items;
  if(q) list=list.filter(i=>i.t.toLowerCase().includes(q)||(i.a||'').toLowerCase().includes(q));
  const rcEl=document.getElementById('rc');
  if(q){rcEl.hidden=false;rcEl.textContent='Найдено: '+list.length+' '+word(list.length);}
  else rcEl.hidden=true;
  document.querySelectorAll('#tags button').forEach(x=>x.classList.toggle('on',x.dataset.q.toLowerCase()===q));
  const s=sortEl.value;
  if(s==='pop') list.sort((a,b)=>b.s-a.s);
  else if(s==='mins') list.sort((a,b)=>b.m-a.m);
  else list.sort((a,b)=>b.d.localeCompare(a.d));
  document.getElementById('empty').hidden=list.length>0;
  grid.innerHTML=list.map(i=>`
    <article class="refL">
      <a class="cov" href="${i.u}" target="_blank" rel="noopener">${coverHTML(i)}</a>
      <div class="body"><span class="rub">${esc(i.a||'')}</span><h3><a href="${i.u}" target="_blank" rel="noopener">${i.t}</a></h3>${i.de?`<p class="d"><a href="${i.u}" target="_blank" rel="noopener">${i.de}</a></p>`:''}<div class="when">${whenDate(i)}<span><span class="wn"><b>${num(i.s)}</b> ${pl(i.s,'показ','показа','показов')}</span><span class="ws"><b>${sShort(i.s)}</b></span></span></span><span><span class="wn"><b>${num(i.f)}</b> дочит.</span><span class="ws"><b>${sShort(i.f)}</b></span></span></span><span>💬 ${i.c}</span><a class="dzgo" href="${i.u}" target="_blank" rel="noopener" aria-label="Открыть в Дзене"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#000"/><path fill="#fff" d="M12 2.6L13.15 10.85L21.4 12L13.15 13.15L12 21.4L10.85 13.15L2.6 12L10.85 10.85Z"/></svg></a></div></div>
    </article>`).join('');
}
render();

// Подгрузка обложек из covers/<hex>.txt (файл содержит URL Дзен-CDN или data-URI)
function hexOf(i){ return i.u.split('/').pop(); }
(async()=>{
  const groups={};
  DATA.items.filter(i=>!i.img).forEach(i=>{const h=hexOf(i);(groups[h]=groups[h]||[]).push(i);});
  let changed=false;
  await Promise.all(Object.keys(groups).map(async h=>{
    try{
      const r=await fetch('covers/'+h+'.txt',{cache:'no-store'});
      if(!r.ok) return;
      const uri=(await r.text()).trim();
      if(!uri) return;
      groups[h].forEach(i=>{i.img=uri;});
      changed=true;
    }catch(e){}
  }));
  if(changed){render();renderTop();fitTop();fitMeta();}
})();

}catch(e){document.getElementById("grid").innerHTML='<p style="padding:30px">Не удалось загрузить данные: '+e.message+'</p>';}
})();
