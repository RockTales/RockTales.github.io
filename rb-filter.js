(function(){
var P=location.pathname.indexOf('catalog-2')>-1?80:0;
var N=["Агата Кристи","Ария","Алиса","Сектор Газа","Песняры","Metallica","Gorky Park","Гражданская оборона","Кино","Джимми Пейдж","Чёрный Кофе","КиШ","ДДТ","Марк Нопфлер","Круиз","Юрий Антонов","Эрик Клэптон","SHAH","Sepultura","Slayer","Кузьмин","Валерий Кипелов","Megadeth","БАУ","Sodom","Kreator","Queen","Земляне","Guns N’ Roses","Товарищи","Сантана","Motörhead","Поющие гитары","Оззи Озборн","Гробовая Доска","Рондо","Эпидемия","Виктор Зинчук"];
var M1={0:0,1:1,2:1,3:2,4:3,6:4,7:3,8:5,9:6,10:7,11:8,12:9,14:8,15:1,16:10,17:11,18:1,19:12,20:3,23:8,24:1,25:4,26:13,27:14,28:1,29:1,30:15,31:1,32:16,33:1,34:17,35:1,37:18,38:18,39:20,40:19,41:18,42:21,43:22,44:23,45:1,46:24,47:25,48:5,49:2,50:26,51:2,52:22,53:5,54:5,55:5,56:10,57:28,58:6,59:27,60:5,61:5,62:6,63:37,64:8,65:29,66:30,67:31,68:32,69:33,70:7,71:1,72:34,73:35,75:10,76:1,78:36,79:5};
var E1={0:2,1:9,2:8,3:0,4:9,5:8,6:9,7:0,8:9,9:9,10:8,11:8,12:8,13:7,14:8,15:8,16:9,17:0,18:0,19:9,20:9,21:8,22:8,23:8,24:8,25:7,26:7,27:8,28:8,29:8,30:7,31:9,32:8,33:9,34:8,35:0,36:8,37:8,38:9,39:8,40:9,41:9,42:8,43:2,44:1,45:2,46:8,47:8,48:8,49:9,50:7,51:8,52:8,53:8,54:8,55:7,56:8,57:8,58:9,59:8,60:8,61:8,62:9,63:9,64:8,65:8,66:9,67:8,68:6,69:8,70:8,71:8,72:8,73:8,74:9,75:7,76:8,77:0,78:1,79:0};
var M2={},E2={};
var Y={"6":"1960-е","7":"1970-е","8":"1980-е","9":"1990-е","0":"2000-е","1":"2010-е","2":"2020-е"};
var M=P?M2:M1,E=P?E2:E1;
var cs=document.querySelectorAll('.c,.card');
var fa=document.getElementById('fa');
if(fa&&cs.length){
 var A={},B={};
 for(var i=0;i<cs.length;i++){var a=M[i],e=E[i];if(a!==undefined)A[a]=1;if(e!==undefined)B[e]=1}
 var fe=document.getElementById('fe');
 for(var k in A){var o=document.createElement('option');o.value=k;o.textContent=N[k];fa.appendChild(o)}
 for(var k in B){var o=document.createElement('option');o.value=k;o.textContent=Y[k];fe.appendChild(o)}
 fa.onchange=fe.onchange=function(){var a=fa.value,e=fe.value;
  for(var i=0;i<cs.length;i++){var c=cs[i],g=M[i],h=E[i];
   c.style.display=((a&&g!==a)||(e&&h!==e))?'none':''}};
}
var L={"@context":"https://schema.org","@type":"ItemList","itemListElement":[]};
for(var i=0;i<cs.length;i++){var q=cs[i].querySelector('h3 a');
 if(q){var u=q.getAttribute('href');if(u.indexOf('//')===0)u='https:'+u;
 L.itemListElement.push({"@type":"ListItem","position":i+P+1,"name":q.textContent,"url":u})}}
var s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(L);document.head.appendChild(s);
})();