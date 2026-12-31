import { hitungRataRata as prosesNilai } from "./kalkulasi";

export default function Page() {
  // Panggil 2x dengan jumlah argumen beda
  const hasil1 = prosesNilai("Siti", 70, 80, 84);
  const hasil2 = prosesNilai("Budi", 90, 85, 95, 80, 100);
  const hasil3 = prosesNilai("Ani"); // ngetes yang 0 nilai

  console.log(hasil1);
  console.log(hasil2);
  console.log(hasil3);

  return (
    <div>
      <h1>Penghitung Rata-Rata Nilai Fleksibel</h1>
      <p>Buka Console (F12)</p>
      <p>Siti: {hasil1.jumlahNilai} nilai, Rata-rata: {hasil1.rataRata}</p>
      <p>Budi: {hasil2.jumlahNilai} nilai, Rata-rata: {hasil2.rataRata}</p>
      <p>Ani: {hasil3.jumlahNilai} nilai, Rata-rata: {hasil3.rataRata}</p>
    </div>
  );
}