import {
  tambahBarang,
  ubahStok,
  bersihkanStokHabis,
  tampilkanStokGudang,
} from "./gudang";

export default function Page() {
  console.log("--- Tambah Barang ---");
  tambahBarang("Beras", 10);
  tambahBarang("Gula", 5);
  tambahBarang("Minyak", 3);
  tampilkanStokGudang();

  console.log("--- Kurangi Stok Gula Sampai Habis ---");
  ubahStok("Gula", -5);
  tampilkanStokGudang();

  console.log("--- Bersihkan Stok Habis ---");
  bersihkanStokHabis();
  tampilkanStokGudang();

  return (
    <div>
      <h1>Manajemen Stok Gudang</h1>
      <p>Buka Console (F12) untuk lihat simulasinya.</p>
      <p>Barang awal: Beras 10, Gula 5, Minyak 3</p>
      <p>Setelah Gula dikurangi 5 dan dibersihkan, sisa Beras dan Minyak.</p>
    </div>
  );
}