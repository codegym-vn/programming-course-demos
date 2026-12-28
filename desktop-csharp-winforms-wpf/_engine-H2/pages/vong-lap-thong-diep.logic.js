// Mô hình hàng đợi thông điệp + vòng lặp của Application.Run (đã đơn giản hoá)
const MSG_INFO={
  WM_MOUSEMOVE:"chuột di chuyển trên cửa sổ",
  WM_LBUTTONDOWN:"nhấn chuột trái",
  WM_LBUTTONUP:"nhả chuột trái",
  WM_KEYDOWN:"nhấn phím",
  WM_CHAR:"ký tự được gõ",
  WM_KEYUP:"nhả phím",
  WM_SIZE:"cửa sổ đổi cỡ",
  WM_PAINT:"cần vẽ lại một phần cửa sổ",
  WM_CLOSE:"yêu cầu đóng cửa sổ",
  WM_QUIT:"thoát vòng lặp"
};
function createLoop(opt){
  opt=opt||{};
  return {queue:[],paintPending:false,paintWhat:new Set(),soLanBam:0,labelText:"Xin chào",shownLabel:"Xin chào",
    pressed:false,shownPressed:false,sleepMs:opt.sleepMs||0,closed:false,ended:false,seq:0,lastPump:0};
}
// Đưa thông điệp vào hàng đợi. Windows gộp WM_MOUSEMOVE: chỉ giữ cái mới nhất.
function post(L,type,t,extra){
  if(L.ended||L.closed)return false;
  if(type=="WM_MOUSEMOVE"){const old=L.queue.find(m=>m.type=="WM_MOUSEMOVE");if(old){old.t=t;return false;}}
  L.queue.push(Object.assign({id:++L.seq,type,t:t||0},extra||{}));return true;
}
// GetMessage: lấy thông điệp đầu hàng đợi; WM_PAINT chỉ được tạo khi hàng đợi không còn gì khác.
function getMessage(L){
  if(L.queue.length)return L.queue.shift();
  if(L.paintPending&&!L.closed)return {id:++L.seq,type:"WM_PAINT",synth:true};
  return null;
}
// DispatchMessage: control nhận thông điệp, phát sự kiện, gọi hàm xử lý.
// Trả về {ev:[mô tả], handler:bool, busyMs}
function dispatch(L,m){
  const r={ev:[],handler:false,busyMs:0,quit:false};
  switch(m.type){
    case "WM_MOUSEMOVE":r.ev.push("Form1 phát MouseMove: không có hàm xử lý, bỏ qua");break;
    case "WM_LBUTTONDOWN":
      if(m.target=="btnChao"){L.pressed=true;L.paintPending=true;L.paintWhat.add("nút ở trạng thái nhấn");r.ev.push("btnChao phát MouseDown, đổi sang trạng thái nhấn (cần vẽ lại)");}
      else r.ev.push("Form1 phát MouseDown: không có hàm xử lý");
      break;
    case "WM_LBUTTONUP":
      if(m.target=="btnChao"&&L.pressed){L.pressed=false;L.paintPending=true;L.paintWhat.add("nút nhả ra");
        r.ev.push("btnChao phát MouseUp, rồi phát Click");
        r.ev.push("Click gọi btnChao_Click");
        L.soLanBam++;L.labelText="Bạn đã bấm "+L.soLanBam+" lần";L.paintPending=true;L.paintWhat.add("lblLoiChao");
        r.handler=true;r.busyMs=L.sleepMs;}
      else {L.pressed=false;r.ev.push("Nhả chuột ngoài nút: không có Click");}
      break;
    case "WM_KEYDOWN":case "WM_CHAR":case "WM_KEYUP":r.ev.push("Phím '"+m.key+"': không có hàm xử lý, bỏ qua");break;
    case "WM_SIZE":L.paintPending=true;L.paintWhat.add("toàn bộ form");r.ev.push("Form1 phát Resize, xếp lại control (cần vẽ lại)");break;
    case "WM_PAINT":
      L.shownLabel=L.labelText;L.shownPressed=L.pressed;
      r.ev.push("Vẽ lại: "+([...L.paintWhat].join(", ")||"cửa sổ"));L.paintPending=false;L.paintWhat.clear();break;
    case "WM_CLOSE":
      r.ev.push("Form1 phát FormClosing rồi FormClosed; cửa sổ bị huỷ");
      r.ev.push("Form chính đã đóng: Application.Run gửi WM_QUIT");
      L.closed=true;L.queue=[];L.paintPending=false;L.queue.push({id:++L.seq,type:"WM_QUIT"});break;
    case "WM_QUIT":r.ev.push("GetMessage nhận WM_QUIT và trả false: vòng lặp kết thúc, Main chạy hết");L.ended=true;r.quit=true;break;
  }
  return r;
}
// Windows coi cửa sổ "Not Responding" khi có thông điệp nhập (chuột, phím) chờ quá 5 giây mà chương trình không lấy ra.
function notResponding(L,now,busy){
  if(!busy)return false;
  return L.queue.some(m=>m.type!="WM_PAINT"&&now-m.t>=5000);
}
if(typeof module!=="undefined")module.exports={createLoop,post,getMessage,dispatch,notResponding,MSG_INFO};
