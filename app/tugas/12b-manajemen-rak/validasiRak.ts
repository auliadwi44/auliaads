export default function cekKoordinatValid(
  denah: { kode: string; isi: string; terisi: boolean }[][],
  baris: number,
  kolom: number
): boolean {
  return (
    baris >= 0 &&
    baris < denah.length &&
    kolom >= 0 &&
    kolom < denah[baris].length
  );
}