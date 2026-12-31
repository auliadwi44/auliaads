import { gabungProfil as buatProfilAman } from "./pengguna";

export default function Page() {
  const dataAkun = {
    id: 111,
    username: "yudhis96",
    password: "rahasia123",
  };

  const kontak = {
    email: "cakep@gmail.com",
    kota: "Bumiayu",
  };

  const profilAman = buatProfilAman(dataAkun, kontak);

  console.log("=== Profil Aman (tanpa password) ===");
  console.log(profilAman);

  return (
    <div>
      <h1>Penggabung & Pembersih Data Profil</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Hasilnya harusnya nggak ada password-nya lagi.</p>
    </div>
  );
}