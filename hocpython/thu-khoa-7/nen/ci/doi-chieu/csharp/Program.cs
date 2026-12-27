// Thói quen C# đối chiếu với Python. Kết quả so với mong-doi.txt
void In(string ten, string giaTri) => Console.WriteLine(ten + ": " + giaTri);

int bay = -7;
In("chia, dư", (bay / 2) + " " + (bay % 3) + " 7/2 " + (7 / 2));
In("Math.Round(2.5), Math.Round(3.5)", Math.Round(2.5) + " " + Math.Round(3.5));
In("làm tròn nửa ra xa 0", Math.Round(2.5, MidpointRounding.AwayFromZero).ToString());

var a = new List<int> { 1, 2 };
var b = a;
b.Add(3);
In("gán List", string.Join(" ", a));

var h1 = new List<Func<int>>();
for (int i = 0; i < 3; i++) h1.Add(() => i);
In("closure for", string.Join(" ", h1.Select(f => f())));
var h2 = new List<Func<int>>();
foreach (var i in new[] { 0, 1, 2 }) h2.Add(() => i);
In("closure foreach", string.Join(" ", h2.Select(f => f())));

int lan = 0;
var q = new[] { 1, 2, 3 }.Select(x => { lan++; return x; });
In("LINQ chưa duyệt", lan.ToString());
In("LINQ duyệt hai lần", q.Sum() + " " + q.Sum() + ", chạy " + lan + " lượt");

try
{
    var ds = new List<int> { 1, 2, 2, 3 };
    foreach (var x in ds) if (x == 2) ds.Remove(x);
    In("xoá khi duyệt", string.Join(" ", ds));
}
catch (Exception e) { In("xoá khi duyệt", e.GetType().Name); }

try { In("khoá thiếu", new Dictionary<string, int>()["x"].ToString()); }
catch (Exception e) { In("khoá thiếu", e.GetType().Name); }

In("1 + \"1\"", 1 + "1");
int? soLuong = 0;
In("0 ?? 10", (soLuong ?? 10).ToString());
In("nạp chồng", M.F() + ", " + M.F(1));
In("record ==", (new GiaoDich("A", 1) == new GiaoDich("A", 1)).ToString());
In("class ==", (new Lop("A") == new Lop("A")).ToString());

var daLuu = new List<string>();
async Task<int> Luu(string ma)
{
    daLuu.Add(ma);
    await Task.Yield();
    return daLuu.Count;
}
var viec = Luu("A1");
In("chưa await", "đã lưu " + daLuu.Count);
In("sau await", (await viec).ToString());

static class M
{
    public static string F() => "không tham số";
    public static string F(int x) => "một tham số";
}
record GiaoDich(string Ma, int Tien);
class Lop(string ma) { public string Ma { get; } = ma; }
