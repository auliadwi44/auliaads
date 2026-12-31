export function hitungFaktorial(angka: number): number {
  let hasil = 1;
  let i = angka;

  while (i >= 1) {
    hasil = hasil * i;
    i = i - 1;
  }

  return hasil;
}