export const hitungRataRata = function (
  namaMhs: string,
  ...nilai: number[]
): { nama: string; jumlahNilai: number; rataRata: number } {
  const jumlahNilai = nilai.length;

  // Tangani kalau nggak ada nilai sama sekali
  if (jumlahNilai === 0) {
    return {
      nama: namaMhs,
      jumlahNilai: 0,
      rataRata: 0,
    };
  }

  let total = 0;
  for (const n of nilai) {
    total += n;
  }

  const rataRata = total / jumlahNilai;

  return {
    nama: namaMhs,
    jumlahNilai,
    rataRata,
  };
};