type Tugas = { id: number; nama: string; durasiMs: number };

export default function jalankanTugasBerurutan(
  saatSelesaiSemua: (totalMs: number) => void,
  ...daftarTugas: Tugas[]
): void {
  let waktuTunggu = 0;

  for (const tugas of daftarTugas) {
    // Pisahin durasiMs dari properti lain pakai destructuring + rest
    const { durasiMs, ...info } = tugas;

    waktuTunggu += durasiMs;

    // Tangkap waktuTunggu saat ini biar nggak ketimpa loop berikutnya
    const waktuSelesai = waktuTunggu;

    setTimeout(() => {
      console.log(
        `Tugas selesai pada ${waktuSelesai}ms -> ID: ${info.id}, Nama: ${info.nama}`
      );
    }, waktuSelesai);
  }

  // Setelah tugas terakhir selesai, panggil callback selesai
  setTimeout(() => {
    saatSelesaiSemua(waktuTunggu);
  }, waktuTunggu);
}