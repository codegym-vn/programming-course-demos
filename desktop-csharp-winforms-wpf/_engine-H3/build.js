// Ghép common.css + common.js + pages/<slug>.html/.js thành index.html
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"..");
const PAGES={
 "list-va-bindinglist":"module-3-winforms-nang-cao/3-1-datagridview",
 "binding-mode":"module-5-binding-mvvm/5-1-binding",
 "observable-collection":"module-5-binding-mvvm/5-2-observablecollection",
 "icommand-canexecute":"module-5-binding-mvvm/5-3-mvvm",
 "ui-thread-dong-bang":"module-6-ung-dung-hoan-chinh/6-1-async-ui",
 "progress-va-huy":"module-6-ung-dung-hoan-chinh/6-1-async-ui"};
const css=fs.readFileSync(path.join(__dirname,"common.css"),"utf8");
const cjs=fs.readFileSync(path.join(__dirname,"common.js"),"utf8");
for(const [slug,dir] of Object.entries(PAGES)){
  const h=path.join(__dirname,"pages",slug+".html");if(!fs.existsSync(h))continue;
  const js=fs.readFileSync(path.join(__dirname,"pages",slug+".js"),"utf8");
  let html=fs.readFileSync(h,"utf8").replace("/*@CSS*/",()=>css).replace("/*@JS*/",()=>cjs+"\n"+js);
  const out=path.join(ROOT,dir,slug);fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(path.join(out,"index.html"),html);console.log("built",dir+"/"+slug);
}
