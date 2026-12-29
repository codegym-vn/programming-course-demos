class KhachHang {
  readonly id: number;
  ten: string;
  private diem: number;
  hang: string;

  constructor(id: number, ten: string) {
    this.id = id;
    this.ten = ten;
    this.diem = 0;
  }

  congDiem(tien: number): void {
    // 10.000đ được 1 điểm
    this.diem += Math.floor(tien / 10000);
  }

  get soDiem(): number {
    return this.diem;
  }
}

const kh = new KhachHang(7, "Lan");
kh.congDiem(420000);
kh.diem = 1000;
kh.id = 8;
console.log(kh.id, kh.ten, kh.soDiem, kh.hang);
