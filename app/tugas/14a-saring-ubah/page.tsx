import { saringProduk, ubahSemuaProduk as ubahHarga } from "./katalog-utils";

export default function Page() {
  const katalog = [
    { nama: "KRESEK 15 DOP", kategori: "Plastik", harga: 4500 },
    { nama: "CUP 16OZ NATURAL", kategori: "Plastik", harga: 12000 },
    { nama: "MARGARIN 250 GR", kategori: "Bahan Kue", harga: 6000 },
    { nama: "SENDOK BEBEK", kategori: "Alat Makan", harga: 3500 },
    { nama: "SEDOTAN BENGKOK", kategori: "Plastik", harga: 2500 },
  ];

  // 1. Saring yang kategori Plastik aja
  const katalogPlastik = saringProduk(
    katalog,
    (item) => item.kategori === "Plastik"
  );

  // 2. Ubah harga hasil saringan: diskon 10%, imutabel pakai spread
  const katalogPlastikPromo = ubahHarga(katalogPlastik, (item) => {
    return {
      ...item,
      harga: item.harga - (item.harga * 10) / 100,
    };
  });

  console.log("Katalog Asli:", katalog);
  console.log("Hasil Saringan:", katalogPlastik);
  console.log("Setelah Promo:", katalogPlastikPromo);

  return (
    <div>
      <h1>Utilitas Saring & Ubah Katalog Kustom</h1>
      <p>Buka Console (F12)</p>
      <p>Katalog Asli: {katalog.length} produk</p>
      <p>Hasil Saringan (Plastik): {katalogPlastik.length} produk</p>
      <p>Setelah Promo Diskon 10%:</p>
      <ul>
        {katalogPlastikPromo.map((p) => (
          <li key={p.nama}>
            {p.nama} - {p.kategori} - Rp {p.harga}
          </li>
        ))}
      </ul>
      <p>Katalog asli harus tetap, cek di Console!</p>
    </div>
  );
}