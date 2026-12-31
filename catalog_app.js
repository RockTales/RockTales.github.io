(function(){
var A=[].concat(window.RB_C1A||[],window.RB_C1B||[],window.RB_C2A||[],window.RB_C2B||[]);
if(!A.length)return;
var w=document.querySelector('.wrap');if(!w)return;
var h='';
for(var i=0;i<A.length;i++){var x=A[i];h+='<div class=c><h3><a href='+x[0]+' target=_blank>'+x[1]+'</a></h3><span class=s>'+x[2]+'</span><p class=d>'+x[3]+'</p></div>'}
var t=document.createElement('template');t.innerHTML=h;
w.insertBefore(t.content,w.lastChild);
})();
