// Sinh các bước của routed event khi bấm chuột vào một Button trong cây Window > StackPanel > Button (WPF)
// - PreviewMouseDown: tunneling, Window -> StackPanel -> Button
// - MouseDown: bubbling, Button -> StackPanel -> Window; dùng CHUNG dữ liệu sự kiện với PreviewMouseDown
//   (Preview đã Handled thì MouseDown cũng coi như Handled)
// - Chuột trái: ButtonBase tự xử lý MouseLeftButtonDown ở Button (nhấn nút, e.Handled = true) trước các hàm của bạn
// - Nhả chuột trái khi nút đang nhấn: Button phát Click (bubbling, dữ liệu sự kiện mới)
// handled: { "Window.PreviewMouseDown": true, ... } ; target: "btnThem" | "btnXoa" (btnXoa không gắn hàm ở chính nó)
const ELS=["Window","StackPanel","Button"];
function routedSteps(opt){
  const target=opt.target||"btnThem",btn=opt.button||"left",H=opt.handled||{};
  const has=(el,ev)=>el!="Button"||target=="btnThem"; // btnXoa không gắn hàm riêng
  const steps=[];let handled=false,pressed=false;
  steps.push({phase:"down",kind:"info",text:"Nhấn chuột "+(btn=="left"?"trái":"phải")+" lên "+target});
  for(const el of ELS){ // tunneling
    const ev="PreviewMouseDown";if(!has(el,ev)){steps.push({phase:"down",el,ev,kind:"nohandler",handled});continue;}
    if(handled){steps.push({phase:"down",el,ev,kind:"skip",handled});continue;}
    const setH=!!H[el+"."+ev];handled=handled||setH;steps.push({phase:"down",el,ev,kind:"run",setHandled:setH,handled});
  }
  for(const el of [...ELS].reverse()){ // bubbling
    const ev="MouseDown";
    if(el=="Button"&&btn=="left"){
      if(!handled){pressed=true;handled=true;steps.push({phase:"down",el,ev:"MouseLeftButtonDown",kind:"class",handled});}
      else steps.push({phase:"down",el,ev:"MouseLeftButtonDown",kind:"classskip",handled});
    }
    if(!has(el,ev)){steps.push({phase:"down",el,ev,kind:"nohandler",handled});continue;}
    if(handled){steps.push({phase:"down",el,ev,kind:"skip",handled});continue;}
    const setH=!!H[el+"."+ev];handled=handled||setH;steps.push({phase:"down",el,ev,kind:"run",setHandled:setH,handled});
  }
  steps.push({phase:"up",kind:"up",pressed,button:btn});
  if(pressed){
    let h2=false;
    for(const el of [...ELS].reverse()){
      const ev="Click";if(!has(el,ev)){steps.push({phase:"click",el,ev,kind:"nohandler",handled:h2});continue;}
      if(h2){steps.push({phase:"click",el,ev,kind:"skip",handled:h2});continue;}
      const setH=!!H[el+"."+ev];h2=h2||setH;steps.push({phase:"click",el,ev,kind:"run",setHandled:setH,handled:h2});
    }
  }
  steps.push({phase:"end",kind:"end",pressed});
  return steps;
}
function ranList(steps){return steps.filter(s=>s.kind=="run").map(s=>s.el+"."+s.ev);}
if(typeof module!=="undefined")module.exports={routedSteps,ranList};
