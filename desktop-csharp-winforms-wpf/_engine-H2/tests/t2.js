const M=require("../pages/dang-ky-su-kien.logic.js");
const G={name:"GhiLog",site:0},I={name:"InHoaDon",site:0},L1={name:"lambda",site:7},L2={name:"lambda",site:9};
let l=[];l=M.subscribe(l,G);l=M.subscribe(l,L1);l=M.subscribe(l,G);l=M.subscribe(l,I);
console.log("list:",l.map(x=>x.name+x.site).join(","));
let r=M.unsubscribe(l,G);console.log("-=GhiLog removed idx",r.index,"->",r.list.map(x=>x.name).join(","));
r=M.unsubscribe(r.list,L2);console.log("-= lambda khác dòng removed?",r.removed);
r=M.unsubscribe(r.list,L1);console.log("-= cùng lambda (cùng biến) removed?",r.removed,r.list.map(x=>x.name).join(","));
console.log("raise empty safe",JSON.stringify(M.raise([],true)),"unsafe",JSON.stringify(M.raise([],false)));
// Ví dụ trong bài (code-reading): A, +InB, Bam, -InB, Bam => ABA
let a=[{name:"A",site:2}];a=M.subscribe(a,{name:"InB",site:0});let out=M.raise(a,true).calls.map(x=>x.name=="A"?"A":"B").join("");a=M.unsubscribe(a,{name:"InB",site:0}).list;out+=M.raise(a,true).calls.map(x=>x.name=="A"?"A":"B").join("");console.log("ABA check:",out);
