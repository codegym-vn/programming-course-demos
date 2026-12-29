interface DongLuu {
  id: number;
  sl: number;
}

// Hợp đồng: kho nào cũng phải đọc và ghi được
interface KhoLuu {
  doc(): DongLuu[];
  ghi(ds: DongLuu[]): void;
}

class KhoBoNho implements KhoLuu {
  #duLieu: DongLuu[] = [];

  doc(): DongLuu[] {
    return this.#duLieu.map((d) => ({ ...d }));
  }
}

abstract class ThanhToan {
  abstract phi(tong: number): number;

  tongPhaiTra(tong: number): number {
    return tong + this.phi(tong);
  }
}

// COD: đơn dưới 500.000đ thu thêm 15.000đ
class ThanhToanCOD extends ThanhToan {}

const kho = new KhoBoNho();
kho.ghi([{ id: 1, sl: 2 }]);
console.log(JSON.stringify(kho.doc()));

const cod = new ThanhToanCOD();
console.log(cod.tongPhaiTra(150000));
console.log(cod.tongPhaiTra(600000));
