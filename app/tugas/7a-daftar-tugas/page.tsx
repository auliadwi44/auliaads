import { tambahTugas } from "./tugas";

export default function Page() {
  const daftar: string[] = ["Kerjakan Tugas Algoritma", "Belajar TypeScript"];

  const total1 = tambahTugas(daftar, "Kerjakan Tugas 7a");
  const total2 = tambahTugas(daftar, "Presentasi Kelompok");

  console.log(`Terdapat ${total2} buah tugas terbaru, yaitu: ${daftar.join(", ")}.`);
  console.log(daftar.join(","));

  return (
    <div>
      <h1>Terdapat {total2} buah tugas terbaru, yaitu: {daftar.join(", ")}.</h1>
      <p>{daftar.join(",")}</p>
      <p>Total setelah tambah pertama: {total1}</p>
      <p>Total setelah tambah kedua: {total2}</p>
    </div>
  );
}