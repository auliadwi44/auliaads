export default function cariIndeksKode(
  katalog: { kode: string; nama: string; stok: number }[],
  kodeTarget: string
): number {
  let i = 0;
  while (i < katalog.length) {
    if (katalog[i].kode === kodeTarget) {
      return i;
    }
    i++;
  }
  return -1;
}