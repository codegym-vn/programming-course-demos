// Mô hình danh sách gọi (invocation list) của một event kiểu EventHandler
// Mỗi phần tử: {name, site} - site là dòng code tạo ra delegate (lambda khác dòng = hàm khác)
function sameDelegate(a,b){return a.name==b.name&&a.site==b.site;}
function subscribe(list,h){return list.concat([h]);}
// Delegate.Remove: gỡ lần xuất hiện CUỐI CÙNG khớp; không khớp thì giữ nguyên
function unsubscribe(list,h){
  for(let i=list.length-1;i>=0;i--)if(sameDelegate(list[i],h))return {list:list.slice(0,i).concat(list.slice(i+1)),removed:true,index:i};
  return {list:list.slice(),removed:false,index:-1};
}
// Click?.Invoke(this, EventArgs.Empty): gọi lần lượt theo thứ tự gắn
function raise(list,safe){
  if(list.length==0)return safe?{calls:[],nullSkip:true}:{calls:[],error:"NullReferenceException"};
  return {calls:list.slice()};
}
if(typeof module!=="undefined")module.exports={subscribe,unsubscribe,raise,sameDelegate};
