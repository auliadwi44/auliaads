import { jumlahkanMatriks, cetakMatriks } from "./operasi-matriks";

export default function Page() {
  const matriksA: number[][] = [
    [10, 5, 50],
    [2, 20, 30],
    [1, 3, 4],
  ];

  const matriksB: number[][] = [
    [9, 4, 50],
    [3, 27, 23],
    [4, 5, 5],
  ];

  console.log("=== Skenario 1: Dimensi Sama ===");
  const hasil1 = jumlahkanMatriks(matriksA, matriksB);
  cetakMatriks(hasil1);

  const matriksC: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
  ];

  const matriksD: number[][] = [
    [1, 2],
    [3, 4],
  ];

  console.log("=== Skenario 2: Dimensi Beda ===");
  const hasil2 = jumlahkanMatriks(matriksC, matriksD);
  console.log(hasil2);

  return (
    <div>
      <h1>Kalkulator Penjumlahan Matriks 2D</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Hasil Skenario 1 harusnya: [19, 9, 100], [5, 47, 53], [5, 8, 9]</p>
    </div>
  );
}