// Cố ý sai: giá trị mặc định phải là hằng lúc biên dịch (CS1736)
static int Them(int x, List<int> ds = new List<int>())
{
    ds.Add(x);
    return ds.Count;
}
Console.WriteLine(Them(1));
