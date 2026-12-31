import telusuriDenah from "./scanner-2d";

type Sel = { kode: string; barang: string; stok: number };
type SelMenipis = Sel & { baris: number; kolom: number };

export function cariStokMenipis(denah: Sel[][], batasMinimal: number): SelMenipis[] {
  const hasil: SelMenipis[] = [];

  telusuriDenah(denah, (sel, baris, kolom) => {
    if (sel.stok <= batasMinimal) {
      hasil.push({ ...sel, baris, kolom });
    }
  });

  return hasil;
}

export function pantauGudangBerkala(
  denah: Sel[][],
  batasMinimal: number,
  intervalMs: number,
  maksCek: number,
  onLaporan: (daftarMenipis: SelMenipis[], cekKe: number) => void
): void {
  let cekKe = 0;

  const timer = setInterval(() => {
    cekKe++;
    const daftarMenipis = cariStokMenipis(denah, batasMinimal);
    onLaporan(daftarMenipis, cekKe);

    if (cekKe >= maksCek) {
      clearInterval(timer);
    }
  }, intervalMs);
}