import { kirimNotifikasi } from "./notifikasi";

export default function Page() {
  const pelanggan = {
    nama: "Yusuf",
    email: "yusuf@example.com",
  };

  // Callback 1: selamat datang
  kirimNotifikasi(pelanggan, (nama) => {
    return `Selamat datang, ${nama}! Terima kasih telah mendaftar.`;
  });

  // Callback 2: pengingat tagihan
  kirimNotifikasi(pelanggan, (nama) => {
    return `Halo ${nama}, tagihan bulan ini akan jatuh tempo besok.`;
  });

  return (
    <div>
      <h1>Pengirim Notifikasi Pelanggan</h1>
      <p>Buka Console (F12)</p>
      <p>Pelanggan: Yusuf - yusuf@example.com</p>
      <p>Harusnya muncul 2 pesan berbeda dari 1 fungsi yang sama.</p>
    </div>
  );
}