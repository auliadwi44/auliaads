import { prosesPesanan } from "./pesanan";

export default function Page() {
  const pesanan = {
    id: "ORD-101",
    menu: "Kopi Gula Aren",
  };

  prosesPesanan(pesanan, 2000, (pesan) => {
    console.log(pesan);
  });

  return (
    <div>
      <h1>Simulasi Konfirmasi Pesanan Tertunda</h1>
      <p>Buka Console (F12)</p>
      <p>Pesanan: {pesanan.id} - {pesanan.menu}</p>
      <p>Harusnya muncul "Memproses..." dulu, terus 2 detik kemudian baru muncul "Konfirmasi..."</p>
    </div>
  );
}