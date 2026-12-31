export function hitungRataRata(nilai: number[]): number {
  let total = 0;
  for (const n of nilai) {
    total += n;
  }
  return total / nilai.length;
}

export const cariNilaiTertinggi = function (nilai: number[]): number {
  let tertinggi = nilai[0];
  for (let i = 1; i < nilai.length; i++) {
    if (nilai[i] > tertinggi) {
      tertinggi = nilai[i];
    } else {
      
    }
  }
  return tertinggi;
};

export const hitungJumlahLulus = (nilai: number[], batasLulus: number): number => {
  let jumlah = 0;
  for (const n of nilai) {
    if (n >= batasLulus) {
      jumlah++;
    }
  }
  return jumlah;
};