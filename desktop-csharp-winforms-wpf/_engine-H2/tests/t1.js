const M=require("../pages/vong-lap-thong-diep.logic.js");
function run(L,label){const out=[];let m;while((m=M.getMessage(L))){const r=M.dispatch(L,m);out.push(m.type+(r.handler?"*":""));if(r.quit)break;}console.log(label,out.join(" "),"| label:",L.shownLabel,"| ended:",L.ended);}
let L=M.createLoop();
M.post(L,"WM_MOUSEMOVE",0);M.post(L,"WM_MOUSEMOVE",10);M.post(L,"WM_LBUTTONDOWN",20,{target:"btnChao"});M.post(L,"WM_LBUTTONUP",30,{target:"btnChao"});
console.log("queue len (mousemove gộp):",L.queue.length);
run(L,"1 click:");
M.post(L,"WM_LBUTTONDOWN",0,{target:"btnChao"});M.post(L,"WM_LBUTTONUP",0,{target:"btnChao"});M.post(L,"WM_LBUTTONDOWN",0,{target:"btnChao"});M.post(L,"WM_LBUTTONUP",0,{target:"btnChao"});
run(L,"2 click:");
// busy: tin nhắn chờ 6 s
L.queue=[];M.post(L,"WM_MOUSEMOVE",1000);console.log("NR at 5500:",M.notResponding(L,5500,true),"at 6100:",M.notResponding(L,6100,true),"not busy:",M.notResponding(L,6100,false));
L.queue=[];M.post(L,"WM_CLOSE",0);M.post(L,"WM_LBUTTONDOWN",0,{target:"btnChao"});
run(L,"close:");console.log("post after end:",M.post(L,"WM_SIZE",0));
