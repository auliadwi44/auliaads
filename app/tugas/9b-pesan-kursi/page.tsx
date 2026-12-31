import { jalankanKasir } from "./kasir";

export default function Page() {
  jalankanKasir();

  return (
    <div>
      <h1>Simulasi Pemesanan Kursi Bioskop</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Denah akhir harusnya: [X,O,X,X], [O,X,O,X], [O,O,O,O]</p>
      <p>Sisa kursi harusnya: 7</p>
    </div>
  );
}