const CS_KW=new Set("using var new static async await return int string bool decimal double void class record public private protected partial readonly if else try catch finally foreach for in while true false null throw is not this ref nameof event get set value namespace object override abstract interface".split(" "));
const CS_TY=new Set("Task List BindingList BindingSource ObservableCollection Product HocVien Form DataGridView TextBox Button Label NumericUpDown EventArgs RoutedEventArgs Window Action Func ICommand RelayCommand INotifyPropertyChanged PropertyChangedEventHandler PropertyChangedEventArgs CancellationToken IProgress Progress OperationCanceledException Thread ObservableObject ObservableBase MainViewModel BaoCaoViewModel EqualityComparer".split(" "));
function escH(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function hlCs(s){
  let out="",i=0;
  while(i<s.length){
    if(s.startsWith("//",i)){out+='<span class="cm">'+escH(s.slice(i))+'</span>';break;}
    const c=s[i];
    if(c=='"'||(c=='$'&&s[i+1]=='"')){let j=i+(c=='$'?2:1);while(j<s.length&&s[j]!='"'){if(s[j]=='\\')j++;j++;}out+='<span class="str">'+escH(s.slice(i,j+1))+'</span>';i=j+1;continue;}
    if(/[0-9]/.test(c)&&!/[A-Za-z_]/.test(s[i-1]||"")){let j=i;while(j<s.length&&/[0-9_.]/.test(s[j]))j++;out+='<span class="num">'+escH(s.slice(i,j))+'</span>';i=j;continue;}
    if(/[A-Za-z_]/.test(c)){let j=i;while(j<s.length&&/[A-Za-z0-9_]/.test(s[j]))j++;const w=s.slice(i,j);out+=CS_KW.has(w)?'<span class="kw">'+w+'</span>':CS_TY.has(w)?'<span class="ty">'+w+'</span>':escH(w);i=j;continue;}
    out+=escH(c);i++;
  }
  return out;
}
function hlXaml(s){
  let out="",re=/(<!--.*?-->)|("[^"]*"?)|(<\/?[\w:.]+|\/?>)|([\w:.]+(?==))/g,last=0,m;
  while((m=re.exec(s))){out+=escH(s.slice(last,m.index));const cls=m[1]?"cm":m[2]?"str":m[3]?"tg":"at";out+='<span class="'+cls+'">'+escH(m[0])+'</span>';last=re.lastIndex;}
  return out+escH(s.slice(last));
}
const $=id=>document.getElementById(id);
/* lines: mảng chuỗi; cur: Set/array số dòng (1-based) tô vàng */
function renderCode(el,lines,cur,lang,dim){
  const C=new Set(cur||[]),D=new Set(dim||[]),f=lang=="xaml"?hlXaml:hlCs;
  el.innerHTML=lines.map((l,k)=>'<div class="ln'+(C.has(k+1)?' cur':'')+(D.has(k+1)?' dim':'')+'"><span class="no">'+(k+1)+'</span><span>'+f(l)+'</span></div>').join("");
  const c=el.querySelector(".ln.cur");
  if(c){const top=c.offsetTop-el.offsetTop, h=el.clientHeight;if(top<el.scrollTop+10||top>el.scrollTop+h-30)el.scrollTop=Math.max(0,top-h/3);}
}
function makeLog(el,ph){
  const L={items:[],clear(){L.items=[];L.draw();},add(t,cls){L.items.forEach(x=>x.n=false);[].concat(t).forEach(x=>L.items.push({t:x,c:cls||"",n:true}));if(L.items.length>80)L.items.splice(0,L.items.length-80);L.draw();},
    draw(){el.innerHTML=L.items.length?L.items.map(x=>'<div class="'+x.c+(x.n?' new':'')+'">'+escH(x.t)+'</div>').join(""):'<span class="ph">'+escH(ph||"(chưa có sự kiện)")+'</span>';el.scrollTop=el.scrollHeight;}};
  L.draw();return L;
}
function qp(name){return new URLSearchParams(location.search).get(name);}
function findLine(lines,needle,from){for(let k=(from||0);k<lines.length;k++)if(lines[k].includes(needle))return k+1;return 0;}
