import { tampilkanDenah, pesanKursi, hitungSisaKursi } from "./bioskop";

export function jalankanKasir(): void {
  console.log("=== Denah Awal ===");
  tampilkanDenah();
  console.log(`Sisa kursi: ${hitungSisaKursi()}`);

  console.log("=== Simulasi Pemesanan ===");

  // Pesanan yang berhasil - ini yang bikin hasilnya pas sama PDF
  console.log(`Pesan (0,0): ${pesanKursi(0, 0) ? "Berhasil" : "Gagal"}`);
  console.log(`Pesan (0,2): ${pesanKursi(0, 2) ? "Berhasil" : "Gagal"}`);
  console.log(`Pesan (0,3): ${pesanKursi(0, 3) ? "Berhasil" : "Gagal"}`);
  console.log(`Pesan (1,1): ${pesanKursi(1, 1) ? "Berhasil" : "Gagal"}`);
  console.log(`Pesan (1,3): ${pesanKursi(1, 3) ? "Berhasil" : "Gagal"}`);

  // Pesanan yang harusnya GAGAL
  console.log(`Pesan lagi (0,0) yang udah X: ${pesanKursi(0, 0) ? "Berhasil" : "Gagal"}`);
  console.log(`Pesan (5,5) di luar batas: ${pesanKursi(5, 5) ? "Berhasil" : "Gagal"}`);
  console.log(`Pesan (-1,0) di luar batas: ${pesanKursi(-1, 0) ? "Berhasil" : "Gagal"}`);

  console.log("=== Denah Akhir ===");
  tampilkanDenah();
  console.log(`Sisa kursi: ${hitungSisaKursi()}`);
}