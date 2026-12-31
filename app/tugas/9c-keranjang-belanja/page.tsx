import { jalankanCheckout } from "./checkout";

export default function Page() {
  jalankanCheckout();

  return (
    <div>
      <h1>Pembersih Duplikat & Ringkasan Keranjang Belanja</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Hasilnya harusnya: Item utama: Buku, Pena, dan 3 item lainnya</p>
    </div>
  );
}