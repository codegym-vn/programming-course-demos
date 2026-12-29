type MaVung = "noi-thanh" | "ngoai-thanh" | "tinh-khac";

interface CauHinhVung {
  phi: number;
  soNgay: number;
}

const BANG_PHI = {
  "noi-thanh": { phi: 15000, soNgay: 1 },
  "ngoai-thanh": { phi: 30000, soNgay: 2 },
  "tinh-khac": { phi: 45000, soNgay: 4 },
  "noi-tanh": { phi: 0, soNgay: 1 },
} as Record<MaVung, CauHinhVung>;

function moTa(vung: keyof typeof BANG_PHI): string {
  const v = BANG_PHI[vung];
  return `${vung}: ${v.phi}d, ${v.soNgay} ngay`;
}

console.log(moTa("noi-thanh"));
console.log(moTa("tinh-khac"));
