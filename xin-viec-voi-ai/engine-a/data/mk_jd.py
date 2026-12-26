import json,re
E='/Users/tuananhcan/Downloads/programming-course-demos/xin-viec-voi-ai/engine-a'
KW={1:['Facebook','TikTok','Canva','Google Sheets','Excel','CapCut','quảng cáo Facebook','livestream'],
    2:['Excel','PivotTable','XLOOKUP/VLOOKUP','SUMIFS','làm sạch dữ liệu','SQL','Power BI','Looker Studio','Tableau','Python','biên lợi nhuận','làm sạch số liệu']}
LO={1:{'chịu được áp lực':'các đợt khuyến mãi lớn (11/11, Tết) lịch đăng bài dày, có thể làm muộn.','4 buổi/tuần':'cần người cam kết đủ 6 tháng, không bỏ giữa kỳ thi.'},
    2:{'chịu được áp lực':'tuần chốt báo cáo cuối tháng, cuối quý có thể làm muộn.','người không chuyên':'sợ ứng viên giỏi số nhưng nói khó hiểu với lãnh đạo.','Cẩn thận':'sai số liệu sẽ dẫn tới quyết định sai.'}}
def build(n,txt):
    bl=[];sec=None
    for line in txt.split('\n'):
        s=line.strip()
        if not s: continue
        if s in('Về chúng tôi','Về vị trí','Bạn sẽ làm gì mỗi ngày','Yêu cầu','Ưu tiên (điểm cộng)','Quyền lợi','Quy trình tuyển dụng','Cách ứng tuyển'):
            sec=s;bl.append({'h':s});continue
        c=''
        if sec=='Bạn sẽ làm gì mỗi ngày': c='hn'
        elif sec=='Yêu cầu': c='bb'
        elif sec=='Ưu tiên (điểm cộng)': c='dc'
        t=s
        if sec in('Bạn sẽ làm gì mỗi ngày','Yêu cầu','Ưu tiên (điểm cộng)'):
            for k in sorted(KW[n],key=len,reverse=True):
                t=re.sub(r'(?<!\[)'+re.escape(k)+r'(?!\])', '[['+k+']]', t, count=1) if '[['+k not in t else t
        b={'t':t,'c':c}
        for k,v in LO[n].items():
            if k in s and sec=='Yêu cầu': b['c']=(c+' lo').strip(); b['note']=v
        if sec is None: b['c']=''
        bl.append(b)
    return bl
import os; S=os.path.dirname(os.path.abspath(__file__))+'/'
t1=open(S+'tin-1.txt').read();t2=open(S+'tin-2.txt').read()
d={"title":"Tô màu năm lớp trong tin tuyển dụng mẫu của CodeGym","height":660,
"hint":"Bấm từng lớp để tô màu tin tuyển dụng. Đổi tin ở hai nút trên cùng.",
"foot":"Hai tin tuyển dụng của Công ty CodeGym là giả định. \"Điều họ lo\" là suy đoán từ cách viết tin; hãy hỏi lại khi phỏng vấn.",
"layers":[{"id":"bb","name":"Bắt buộc","color":"#dc2626"},{"id":"dc","name":"Điểm cộng","color":"#16a34a"},{"id":"tk","name":"Từ khoá","color":"#eab308"},{"id":"hn","name":"Việc hằng ngày","color":"#2563eb"},{"id":"lo","name":"Điều họ lo","color":"#d97706"}],
"jds":[{"name":"Thực tập sinh marketing","blocks":build(1,t1)},{"name":"Chuyên viên phân tích kinh doanh","blocks":build(2,t2)}]}
json.dump(d,open(E+'/data/mo-xe-tin-tuyen-dung.json','w'),ensure_ascii=False,indent=0)
for j in d['jds']:
    for b in j['blocks']:
        if b.get('t') and '[[' in b['t']: print(b['t'][:110])
