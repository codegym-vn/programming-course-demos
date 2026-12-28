// Ghép common.css + common.js + pages/<slug>.logic.js vào pages/<slug>.html -> index.html tự chứa
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"..");
const MAP={
  "vong-lap-thong-diep":"module-1-su-kien/1-2-lap-trinh-huong-su-kien",
  "dang-ky-su-kien":"module-1-su-kien/1-2-lap-trinh-huong-su-kien",
  "vong-doi-form":"module-2-winforms-co-ban/2-1-form",
  "validating-errorprovider":"module-2-winforms-co-ban/2-4-kiem-tra-du-lieu",
  "show-va-showdialog":"module-3-winforms-nang-cao/3-2-nhieu-form",
  "routed-event":"module-4-wpf-xaml/4-3-control-va-routed-event"
};
const css=fs.readFileSync(path.join(__dirname,"common.css"),"utf8");
const js=fs.readFileSync(path.join(__dirname,"common.js"),"utf8");
const only=process.argv[2];
for(const [slug,dir] of Object.entries(MAP)){
  if(only&&only!==slug)continue;
  const src=path.join(__dirname,"pages",slug+".html");
  if(!fs.existsSync(src)){console.log("bỏ qua",slug);continue;}
  let h=fs.readFileSync(src,"utf8");
  const lp=path.join(__dirname,"pages",slug+".logic.js");
  const logic=fs.existsSync(lp)?fs.readFileSync(lp,"utf8").replace(/\nif\s*\(typeof module[\s\S]*$/,"\n"):"";
  h=h.replace("/*@CSS*/",()=>css).replace("//@JS",()=>js).replace("//@LOGIC",()=>logic);
  const out=path.join(ROOT,dir,slug);fs.mkdirSync(out,{recursive:true});
  fs.writeFileSync(path.join(out,"index.html"),h);
  console.log("ghi",path.join(dir,slug,"index.html"),h.length);
}
