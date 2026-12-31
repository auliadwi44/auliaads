import {
  hitungRataRata,
  cariNilaiTertinggi as cariTertinggi,
  hitungJumlahLulus,
} from "./statistik";

export default function Page() {
  const nilaiUjian: number[] = [85, 90, 70, 60, 95, 80];
  const batasLulus = 70;

  const rataRata = hitungRataRata(nilaiUjian);
  const tertinggi = cariTertinggi(nilaiUjian);
  const jumlahLulus = hitungJumlahLulus(nilaiUjian, batasLulus);

  console.log(`Rata-rata nilai: ${rataRata}`);
  console.log(`Nilai tertinggi: ${tertinggi}`);
  console.log(`Jumlah mahasiswa lulus: ${jumlahLulus} dari ${nilaiUjian.length} mahasiswa`);

  return (
    <div>
      <h1>Modul Statistik Nilai Mahasiswa</h1>
      <p>Nilai: {nilaiUjian.join(", ")}</p>
      <p>Rata-rata nilai: {rataRata}</p>
      <p>Nilai tertinggi: {tertinggi}</p>
      <p>Jumlah mahasiswa lulus: {jumlahLulus} dari {nilaiUjian.length} mahasiswa</p>
    </div>
  );
}