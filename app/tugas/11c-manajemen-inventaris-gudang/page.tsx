import { gudang, tambahProduk, ubahStok, hapusProdukHabis } from "./inventaris";

export default function Page() {
  // Biar kalau di-refresh / dirender 2x nggak numpuk, kosongin dulu
  gudang.length = 0;

  console.log("=== TAMBAH 3 PRODUK ===");
  tambahProduk("P001", "KRESEK 15 DOP", 10);
  tambahProduk("P002", "CUP 16OZ NATURAL", 5);
  tambahProduk("P003", "MARGARIN 250 GR", 2);

  console.log("=== UBAH STOK ===");
  ubahStok("P002", -5); // jadi 0, harusnya berhasil
  ubahStok("P003", -5); // mau jadi -3, harusnya DITOLAK
  ubahStok("P001", -2); // jadi 8, berhasil

  console.log("=== SEBELUM DIBERSIHKAN ===");
  console.log(gudang);

  console.log("=== HAPUS YANG HABIS ===");
  hapusProdukHabis();

  console.log("=== SISA GUDANG ===");
  console.log(gudang);

  return (
    <div>
      <h1>Manajemen Inventaris Gudang</h1>
      <p>Buka Console (F12) untuk lihat simulasinya.</p>
      <p>Yang harusnya kehapus: CUP 16OZ NATURAL (stok 0)</p>
      <p>Yang harusnya ditolak: MARGARIN dikurangi 5 padahal sisa 2</p>
      <p>Sisa gudang: KRESEK 15 DOP (8), MARGARIN 250 GR (2)</p>
    </div>
  );
}