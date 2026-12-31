import {
  hitungTotalOmzet as hitungOmzet,
  cariTransaksiTerbesar,
  hitungTransaksiGrosir,
} from "./penjualan";

export default function Page() {
  const transaksi = [
    { produk: "KRESEK 15 DOP", harga: 4500, kuantitas: 10 },
    { produk: "CUP 16OZ NATURAL", harga: 12000, kuantitas: 5 },
    { produk: "MARGARIN 250 GR", harga: 6000, kuantitas: 2 },
    { produk: "SENDOK BEBEK", harga: 3500, kuantitas: 1 },
  ];

  for (const t of transaksi) {
    console.log(
      `${t.produk} ${t.kuantitas}X@${t.harga.toLocaleString("id-ID")} ${(t.harga * t.kuantitas).toLocaleString("id-ID")}`
    );
  }

  const total = hitungOmzet(transaksi);
  const terbesar = cariTransaksiTerbesar(transaksi);
  const jumlahGrosir = hitungTransaksiGrosir(transaksi);

  const namaGrosir = [];
  for (const t of transaksi) {
    if (t.kuantitas >= 5) {
      namaGrosir.push(t.produk);
    }
  }

  console.log(`TOTAL: ${total.toLocaleString("id-ID")}`);
  console.log(`TRANSAKSI TERBESAR: ${terbesar.produk}`);
  console.log(`TRANSAKSI GROSIR: ${namaGrosir.join(", ")} (jumlah: ${jumlahGrosir})`);

  return (
    <div>
      <h1>Modul Analisis Penjualan Toko</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>TOTAL harusnya: 120.500</p>
      <p>TERBESAR harusnya: CUP 16OZ NATURAL</p>
      <p>GROSIR harusnya: KRESEK 15 DOP</p>
    </div>
  );
}