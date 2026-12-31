import { hapusDariAntrean } from "./antrean";

export default function Page() {
  const antreanAwal: string[] = ["Andi", "Budi", "Citra", "Dewi"];

  console.log("--- Pengujian 1: Indeks Valid ---");
  const hasil1 = hapusDariAntrean(antreanAwal, 1);
  hasil1.forEach((nama, i) => {
    console.log(`${i + 1}. ${nama}`);
  });

  console.log("--- Pengujian 2: Indeks Tidak Valid ---");
  const hasil2 = hapusDariAntrean(antreanAwal, 10);
  hasil2.forEach((nama, i) => {
    console.log(`${i + 1}. ${nama}`);
  });

  return (
    <div>
      <h1>Penghapus Elemen Antrean</h1>
      <p>Antrean Awal: {antreanAwal.join(", ")}</p>
      <p>Hasil Hapus Indeks 1: {hasil1.join(", ")}</p>
      <p>Hasil Hapus Indeks 10: {hasil2.join(", ")}</p>
    </div>
  );
}