const M=require("../pages/vong-doi-form.logic.js");
let s=M.newForm();const run=(seq,lab)=>{seq.forEach(e=>s=M.applyEv(s,e));console.log(lab.padEnd(18),seq.map(e=>e.ev+(e.cancel?"(Cancel)":"")).join(" → ")||"(không có)", "| state",s.state,"active",s.active);};
run(M.lifeStart(s),"mở");run(M.lifeStart(s),"mở lần 2");
run(M.lifeSwitchAway(s),"chuyển đi");run(M.lifeSwitchAway(s),"chuyển đi lần 2");
run(M.lifeClose(s,"UserClosing",true),"✕ khi inactive+huỷ");
run(M.lifeClose(s,"UserClosing",true),"✕ huỷ lần 2");
run(M.lifeClose(s,"UserClosing",false),"✕ không huỷ");
run(M.lifeClose(s,"UserClosing",false),"✕ sau khi đóng");
