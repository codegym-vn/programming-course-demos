interface SanPham { id: number; ten: string; gia: number }
type KetQua<T> =
  | { ok: true; data: T }
  | { ok: false; loi: string };

// Máy chủ giả: trả Response thật của trình duyệt
async function giaFetch(url: string): Promise<Response> {
  if (url === "/loi.json") return new Response("", { status: 500 });
  const gia = url === "/sai.json" ? '"150000"' : "150000";
  const body = `[{"id":1,"ten":"Áo thun","gia":${gia}}]`;
  return new Response(body, { status: 200 });
}

function laSanPham(x: unknown): x is SanPham {
  return typeof x === "object" && x !== null &&
    "id" in x && typeof x.id === "number" &&
    "ten" in x && typeof x.ten === "string" &&
    "gia" in x && typeof x.gia === "number";
}
function laMangSanPham(x: unknown): x is SanPham[] {
  return Array.isArray(x) && x.every(laSanPham);
}

// Sửa hàm này: nhận thêm bộ kiểm, trả Promise<KetQua<T>>
async function layJson<T>(url: string): Promise<T> {
  const res = await giaFetch(url);
  return res.json();
}

async function chay(): Promise<void> {
  for (const url of ["/products.json", "/loi.json", "/sai.json"]) {
    const kq = await layJson(url, laMangSanPham);
    console.log(kq.ok
      ? `${url}: ${kq.data.length} sản phẩm`
      : `${url}: ${kq.loi}`);
  }
}
void chay();
