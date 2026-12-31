import { hapusDuplikat as bersihkan, buatRingkasan } from "./keranjang";

export function jalankanCheckout(): void {
  const keranjang1: string[] = ["Buku", "Pena", "Penghapus", "Buku"];
  const keranjang2: string[] = ["Pena", "Penggaris", "Buku", "Spidol"];

  console.log("=== Keranjang 1 ===");
  console.log(keranjang1);
  console.log("=== Keranjang 2 ===");
  console.log(keranjang2);

  const gabungan: string[] = [...keranjang1, ...keranjang2];
  console.log("=== Setelah Digabung ===");
  console.log(gabungan);

  const bersih = bersihkan(gabungan);
  console.log("=== Setelah Hapus Duplikat ===");
  console.log(bersih);
  
  console.log("=== Ringkasan ===");
  console.log(buatRingkasan(bersih));
}