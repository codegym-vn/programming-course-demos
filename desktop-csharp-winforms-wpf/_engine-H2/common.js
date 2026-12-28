const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const KW=new Set("using var new static async await return int string bool decimal void class record public private protected internal readonly partial namespace if else try catch finally foreach for in while true false null this throw override event delegate object get set out is not".split(" "));
const TY=new Set("Form Button TextBox Label EventArgs EventHandler Console Application DialogResult CancelEventArgs FormClosingEventArgs FormClosedEventArgs Debug ErrorProvider AutoValidate Size Point Product RoutedEventArgs MouseButtonEventArgs NutBam AddProductForm PriceBoardForm Form1 ThongTinForm Thread BindingList".split(" "));
function hl(s){
  let out="",i=0;
  while(i<s.length){
    if(s.startsWith("//",i)){out+='<span class="cm">'+esc(s.slice(i))+'</span>';break;}
    const c=s[i];
    if(c=='"'||(c=='$'&&s[i+1]=='"')){let j=i+(c=='$'?2:1);while(j<s.length&&s[j]!='"'){if(s[j]=='\\')j++;j++;}out+='<span class="str">'+esc(s.slice(i,j+1))+'</span>';i=j+1;continue;}
    if(/[0-9]/.test(c)&&!/[A-Za-z_]/.test(s[i-1]||"")){let j=i;while(j<s.length&&/[0-9_]/.test(s[j]))j++;out+='<span class="num">'+esc(s.slice(i,j))+'</span>';i=j;continue;}
    if(/[A-Za-z_]/.test(c)){let j=i;while(j<s.length&&/[A-Za-z0-9_]/.test(s[j]))j++;const w=s.slice(i,j);out+=KW.has(w)?'<span class="kw">'+w+'</span>':TY.has(w)?'<span class="ty">'+w+'</span>':esc(w);i=j;continue;}
    out+=esc(c);i++;
  }
  return out;
}
function hlx(s){
  // XAML: thẻ, thuộc tính, chuỗi
  return esc(s).replace(/([\w:.]+)="([^"]*)"/g,'<span class="xa">$1</span>=<span class="str">"$2"</span>')
    .replace(/(&lt;\/?)([\w:.]+)/g,'$1<span class="xt">$2</span>');
}
/* lines: mảng chuỗi; opt: {cur:[số dòng], wait:[..], dim:[..], xaml:bool} */
function renderCode(el,lines,opt){
  opt=opt||{};const f=opt.xaml?hlx:hl;
  el.innerHTML=lines.map((l,k)=>{const n=k+1;let c="ln";
    if((opt.cur||[]).includes(n))c+=" cur";else if((opt.wait||[]).includes(n))c+=" wait";else if((opt.dim||[]).includes(n))c+=" dim";
    return '<div class="'+c+'"><span class="no">'+n+'</span><span>'+f(l)+'</span></div>';}).join("");
  const cur=el.querySelector(".ln.cur,.ln.wait");
  if(cur&&opt.scroll!==false){const t=cur.offsetTop-el.clientHeight/2;if(el.scrollHeight>el.clientHeight)el.scrollTop=Math.max(0,t);}
}
function qp(){return new URLSearchParams(location.search);}
function bindKeys(next,prev){document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||""))return;if(e.key=="ArrowRight"){next();e.preventDefault();}if(e.key=="ArrowLeft"){prev();e.preventDefault();}});}
function setStatus(el,head,html,kind){el.className="status"+(kind?" "+kind:"");el.innerHTML='<b class="h">'+head+'</b>'+html;}
