import { tambahItem as tambahKeKeranjang, buatStruk } from "./keranjang";

export default function Page() {
  const pesananAwal = {
    idPesanan: "ORD-001",
    pelanggan: { nama: "Budi", isMember: true },
    items: [{ nama: "KRESEK 15 DOP", harga: 4500, qty: 10 }],
  };

  const pesanan1 = tambahKeKeranjang(pesananAwal, {
    nama: "CUP 16OZ NATURAL",
    harga: 12000,
    qty: 10,
  });

  const pesananAkhir = tambahKeKeranjang(pesanan1, {
    nama: "MARGARIN 250 GR",
    harga: 6000,
    qty: 10,
  });

  const struk = buatStruk(pesananAkhir);

  console.log("Pesanan awal (harus tetap 1 item):", pesananAwal);
  console.log("Pesanan akhir (harus 3 item):", pesananAkhir);
  console.log("Struk:", struk);

  return (
    <div>
      <h1>Sistem Checkout Keranjang Belanja</h1>
      <p>Buka Console (F12)</p>
      <p>ID: {struk.idPesanan} - {struk.namaPelanggan}</p>
      <p>Total Awal: {struk.totalAwal}</p>
      <p>Diskon: {struk.diskon}</p>
      <p>Total Bayar: {struk.totalBayar}</p>
    </div>
  );
}