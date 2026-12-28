// Thứ tự sự kiện của form chính (Microsoft Learn: Order of Events in Windows Forms)
// Mở: (constructor) → Load → [VisibleChanged: form hiện] → Activated → Shown
// Đóng: FormClosing → (nếu không huỷ) FormClosed → Deactivate
function lifeStart(st){
  if(st.state!="none")return [];
  return [{ev:"ctor"},{ev:"Load"},{ev:"Visible"},{ev:"Activated"},{ev:"Shown"}];
}
function lifeSwitchAway(st){return st.state=="open"&&st.active?[{ev:"Deactivate"}]:[];}
function lifeSwitchBack(st){return st.state=="open"&&!st.active?[{ev:"Activated"}]:[];}
// reason: "UserClosing"; cancel: e.Cancel = true trong FormClosing
function lifeClose(st,reason,cancel){
  if(st.state!="open")return [];
  const seq=[];
  if(!st.active)seq.push({ev:"Activated"}); // bấm ✕ trên cửa sổ không active: Windows kích hoạt nó trước
  seq.push({ev:"FormClosing",reason,cancel});
  if(cancel){seq.push({ev:"Canceled"});return seq;}
  seq.push({ev:"FormClosed",reason},{ev:"Deactivate"},{ev:"Ended"});
  return seq;
}
// áp dụng một sự kiện lên trạng thái
function applyEv(st,e){
  const s=Object.assign({},st);
  switch(e.ev){case "ctor":s.state="created";break;case "Load":s.loaded=true;s.label="Đang chuẩn bị dữ liệu...";break;
    case "Visible":s.state="open";break;case "Activated":s.active=true;break;case "Deactivate":s.active=false;break;
    case "Shown":s.label="Sẵn sàng bán hàng";break;case "FormClosed":s.state="closed";break;case "Ended":s.state="ended";break;}
  return s;
}
function newForm(){return {state:"none",active:false,loaded:false,label:"label1"};}
if(typeof module!=="undefined")module.exports={lifeStart,lifeSwitchAway,lifeSwitchBack,lifeClose,applyEv,newForm};
