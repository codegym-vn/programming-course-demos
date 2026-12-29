const PHI_GIAO = {
  "noi-thanh": 15000,
  "ngoai-thanh": 30000,
  "tinh-khac": 45000,
};

function phiGiao(vung: string): number {
  return PHI_GIAO[vung];
}

async function layDuLieu() {
  return {
    sanPham: [{ id: 1, ten: "Ao thun", gia: 150000 }],
    capNhatLuc: "2026-12-29",
  };
}

// Viết tay, đã lệch so với dữ liệu thật
type DuLieu = {
  sanPham: { id: number; ten: string }[];
};

function tomTat(d: DuLieu): string {
  const sp = d.sanPham[0];
  return `${sp?.ten} ${sp?.gia} (${d.capNhatLuc})`;
}

layDuLieu().then((d) => {
  console.log(tomTat(d));
  console.log(phiGiao("ngoai-thanh"));
});
