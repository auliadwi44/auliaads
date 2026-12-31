export function mulaiHitungMundur(waktuAwal: number): string[] {
  let hasil: string[] = [];
  let i = waktuAwal;

  do {
    hasil.push(`${i}`);
    i = i - 1;
  } while (i >= 1);

  // Logika if/else sederhana
  if (i === 0) {
    hasil.push("Sistem Dijalankan!");
  } else {
    hasil.push("Sistem Gagal Dijalankan!");
  }

  return hasil;
}