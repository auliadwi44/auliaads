import { formatProfil } from "./mahasiswa";

export default function Page() {
  const mahasiswa1 = {
    nim: "123456789",
    nama: "Budi",
    ipk: 3.8,
  };

  const mahasiswa2 = {
    nim: "202602",
    nama: "Aulia",
    ipk: 3.2,
  };

  console.log(formatProfil(mahasiswa1));
  console.log(formatProfil(mahasiswa2));

  return (
    <div>
      <h1>Format Profil Mahasiswa</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Hasilnya harusnya: 123456789 - Budi (Cumlaude)</p>
    </div>
  );
}