import { denahRak, simpanBarang, cariBarang, hitungSlotKosong } from "./rakGudang";

export default function Page() {
  for (const baris of denahRak) {
    for (const sel of baris) {
      sel.isi = "";
      sel.terisi = false;
    }
  }

  console.log("=== SIMPAN BARANG ===");
  simpanBarang(0, 0, "KRESEK 15 DOP");
  simpanBarang(0, 2, "CUP 16OZ NATURAL");
  simpanBarang(1, 1, "MARGARIN 250 GR");

  console.log("=== COBA YANG GAGAL ===");
  simpanBarang(0, 0, "SENDOK BEBEK");
  simpanBarang(5, 5, "BARANG NYASAR");

  console.log("=== CARI BARANG ===");
  console.log(cariBarang("CUP 16OZ NATURAL"));
  console.log(cariBarang("SENDOK BEBEK"));

  console.log("=== DENAH AKHIR ===");
  console.log(denahRak);
  console.log(`Slot kosong tersisa: ${hitungSlotKosong()}`);

  return (
    <div>
      <h1>Manajemen Denah Rak Gudang</h1>
      <p>Buka Console (F12)</p>
      <p>Denah: 2 baris x 3 kolom = 6 slot</p>
      <p>Terisi: 3 slot, Kosong harusnya: 3 slot</p>
      <p>Cari CUP harusnya: Ditemukan di [0][2] - Kode A3</p>
    </div>
  );
}