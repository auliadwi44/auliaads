import { tambahAnggota } from "./tim";

export default function Page() {
  const daftarTim: { nama: string; peran: string }[] = [
    { nama: "Yusuf", peran: "Ketua" },
    { nama: "Budi", peran: "Sekretaris" },
  ];

  const total = tambahAnggota(daftarTim, { nama: "Aris", peran: "Bendahara" });

  console.log(`Daftar ${total} anggota tim:`);

  let nomor = 1;
  for (const anggota of daftarTim) {
    console.log(`${nomor}. ${anggota.nama} - ${anggota.peran}`);
    nomor++;
  }

  return (
    <div>
      <h1>Penambah Anggota Tim</h1>
      <p>Buka Console (F12) untuk lihat hasilnya.</p>
      <p>Total harusnya: 3 anggota tim</p>
    </div>
  );
}