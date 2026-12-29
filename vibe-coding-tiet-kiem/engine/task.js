/* task.js: danh sách nhiệm vụ dùng chung (agent A, khoá VCT course 211).
   var T = Tasks(listEl, fbEl, barEl, [{id:'a', text:'...'}], {inOrder:true, onDone:fn});
   T.done(id[, msg])  đánh dấu xong (nếu inOrder thì chỉ nhận nhiệm vụ đang làm; trả true/false)
   T.cur()            id nhiệm vụ đang làm
   T.say(msg, kind)   kind: 'rev' (đúng), 'warn' (gợi ý), 'bad' (chưa đúng)
   T.reset()          làm lại từ đầu
   T.count()          số nhiệm vụ đã xong */
function Tasks(list, fb, bar, items, opt){
  opt = opt || {}; var done = {}, n = 0;
  function cur(){ for (var i = 0; i < items.length; i++) if (!done[items[i].id]) return items[i].id; return null; }
  function draw(){
    var c = cur();
    list.innerHTML = items.map(function(t, i){
      var cls = done[t.id] ? 'done' : (t.id === c ? 'cur' : '');
      return '<li class="' + cls + '"><span class="ck">' + (done[t.id] ? '✓' : (i + 1)) + '</span><span class="tx">' + t.text + '</span></li>';
    }).join('');
    if (bar) bar.innerHTML = '<div class="bar-p" role="progressbar" aria-valuemin="0" aria-valuemax="' + items.length + '" aria-valuenow="' + n + '"><i style="width:' + (100 * n / items.length) + '%"></i></div><div class="st" style="margin:4px 0 0">Đã xong ' + n + '/' + items.length + ' nhiệm vụ</div>';
  }
  function say(m, k){ if (fb) fb.innerHTML = m ? '<div class="' + (k || 'rev') + '" role="status">' + m + '</div>' : ''; }
  var T = {
    done: function(id, msg){
      if (done[id]) return false;
      if (opt.inOrder !== false && cur() !== id) return false;
      done[id] = 1; n++; draw();
      if (n === items.length){ say((msg ? msg + ' ' : '') + (opt.allMsg || 'Bạn đã làm xong tất cả nhiệm vụ.'), 'rev'); if (opt.onDone) opt.onDone(); }
      else say(msg || 'Đúng rồi! Sang nhiệm vụ tiếp theo.', 'rev');
      return true;
    },
    isDone: function(id){ return !!done[id]; },
    cur: cur, say: say, count: function(){ return n; },
    reset: function(){ done = {}; n = 0; draw(); say(''); }
  };
  draw(); return T;
}
if (typeof module !== 'undefined') module.exports = { Tasks: Tasks };
