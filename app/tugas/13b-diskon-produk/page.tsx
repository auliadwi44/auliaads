import buatPenerapDiskon from "./diskon";

export default function Page() {
  const produk = {
    nama: "KRESEK 15 DOP",
    harga: 10000,
  };

  // Bikin 2 fungsi diskon berbeda dari 1 HOF yang sama
  const diskon10 = buatPenerapDiskon(10);
  const diskon25 = buatPenerapDiskon(25);

  const hasilDiskon10 = diskon10(produk);
  const hasilDiskon25 = diskon25(produk);

  console.log(`Harga produk: ${produk.harga}`);
  console.log(`Diskon 10%: ${hasilDiskon10.harga}`);
  console.log(`Diskon 25%: ${hasilDiskon25.harga}`);
  console.log("Produk asli (harus tetap 10000):", produk);
  console.log("Hasil diskon 10%:", hasilDiskon10);
  console.log("Hasil diskon 25%:", hasilDiskon25);

  return (
    <div>
      <h1>Diskon Produk</h1>
      <p>Buka Console (F12)</p>
      <p>Produk: {produk.nama} - Harga awal: {produk.harga}</p>
      <p>Diskon 10%: {hasilDiskon10.harga}</p>
      <p>Diskon 25%: {hasilDiskon25.harga}</p>
      <p>Produk asli harus tetap: {produk.harga}</p>
    </div>
  );
}