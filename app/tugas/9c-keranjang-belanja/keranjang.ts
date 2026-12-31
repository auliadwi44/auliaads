import apakahAda from "./pencarian";

export function hapusDuplikat(daftar: string[]): string[] {
  let hasil: string[] = [];

  for (let i = 0; i < daftar.length; i++) {
    const item = daftar[i];
    if (!apakahAda(hasil, item)) {
      hasil = [...hasil, item];
    }
  }

  return hasil;
}

export function buatRingkasan(daftar: string[]): string {
  if (daftar.length === 0) {
    return "Keranjang masih kosong";
  }

  if (daftar.length === 1) {
    return `Item utama: ${daftar[0]}`;
  }

  const [pertama, kedua, ...sisanya] = daftar;

  if (sisanya.length === 0) {
    return `Item utama: ${pertama}, ${kedua}`;
  }

  return `Item utama: ${pertama}, ${kedua}, dan ${sisanya.length} item lainnya`;
}