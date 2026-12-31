import ubahHarga from "./produk";

export default function Page() {
  const produkLama = {
    nama: "PP 1 kg / 100 lbr",
    harga: 5500,
    stok: 100,
  };

  const produkBaru = ubahHarga(produkLama, 6000);

  console.log("=== Produk Asli (harus tetap 5500) ===");
  console.log(produkLama);
  console.log("=== Produk Baru (harus jadi 6000) ===");
  console.log(produkBaru);

  return (
    <div>
      <h1>Pembaru Harga Produk Imutabel</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Produk asli harusnya tetap: harga 5500</p>
      <p>Produk baru harusnya: harga 6000</p>
    </div>
  );
}