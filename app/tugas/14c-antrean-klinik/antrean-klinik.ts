type Pasien = { nomor: string; nama: string; poli: string };

export default function mulaiPanggilAntrean(
  daftarPasien: Pasien[],
  intervalMs: number,
  saatDipanggil: (pasien: Pasien, sisa: number) => void,
  saatHabis: () => void
): void {
  // Salin biar larik asli nggak ikut termutasi
  const antrean = [...daftarPasien];

  const timer = setInterval(() => {
    if (antrean.length > 0) {
      // Ambil pasien pertama, hapus dari antrean
      const pasien = antrean[0];
      antrean.splice(0, 1);

      // Panggil callback, kirim pasien + sisa antrean
      saatDipanggil(pasien, antrean.length);
    } else {
      // Kalau udah habis, berentiin interval-nya
      clearInterval(timer);
      saatHabis();
    }
  }, intervalMs);
}