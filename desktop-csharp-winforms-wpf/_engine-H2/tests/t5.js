const M=require("../pages/show-va-showdialog.logic.js");
console.log(M.luuClick({ma:"SP03",ten:"  ",gia:"10000",sl:"5"}));
console.log(M.luuClick({ma:" SP03 ",ten:"Bánh quy",gia:"12000",sl:"3.7"}));
console.log(M.otherClose("Esc"),M.addIfOk("Cancel",null),M.addIfOk("OK",{}),M.fmtVnd(1250000),M.fmtVnd(4000),M.fmtVnd(0));
