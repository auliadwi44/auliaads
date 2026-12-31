type Mahasiswa = { nama: string; nilai: number[] };
type Penilai = (mhs: Mahasiswa) => {
  nama: string;
  rataRata: number;
  status: string;
};

// HOF 1: bikin fungsi penilai
export function buatPenilai(batasLulus: number, labelLulus: string): Penilai {
  return (mhs: Mahasiswa) => {
    let total = 0;
    for (const n of mhs.nilai) {
      total += n;
    }

    const rataRata = mhs.nilai.length === 0 ? 0 : total / mhs.nilai.length;
    const status = rataRata >= batasLulus ? labelLulus : "Remedial";

    return {
      nama: mhs.nama,
      rataRata,
      status,
    };
  };
}

// HOF 2: nerima penilai + banyak mahasiswa lewat rest parameter
export function evaluasiBanyak(penilai: Penilai, ...daftarMhs: Mahasiswa[]) {
  const hasil = [];
  for (const mhs of daftarMhs) {
    hasil.push(penilai(mhs));
  }
  return hasil;
}