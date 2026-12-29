interface SanPham {
  id: number;
  ten: string;
  gia: number;
  tonKho: number;
}

// Hai kiểu viết tay, lặp lại các trường của SanPham
interface SanPhamMoi {
  id: number;
  ten: string;
  gia: number;
  tonKho: number;
}
interface ThayDoi {
  ten: string;
  gia: number;
  tonKho: number;
}

let idTiep = 10;
function taoSanPham(du: SanPhamMoi): SanPham {
  return { ...du, id: idTiep++ };
}

function capNhat(sp: SanPham, td: ThayDoi): SanPham {
  return { ...sp, ...td };
}

const ao = taoSanPham({ ten: "Ao polo", gia: 260000, tonKho: 5 });
const re = capNhat(ao, { gia: 199000 });
console.log(ao.id, ao.gia, re.gia, re.ten);
