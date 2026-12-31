import mulaiPanggilAntrean from "./antrean-klinik";

export default function Page() {
  const daftarPasien = [
    { nomor: "1", nama: "Andri", poli: "Poli Umum" },
    { nomor: "2", nama: "Siti", poli: "Poli Gigi" },
    { nomor: "3", nama: "Budi", poli: "Poli Anak" },
  ];

  // Jalankan 1x aja, jangan dipanggil berkali-kali
  // Kalau di StrictMode ke-panggil 2x, console-nya bakal dobel
  mulaiPanggilAntrean(
    daftarPasien,
    1000,
    (pasien, sisa) => {
      console.log(
        `Memanggil pasien no. ${pasien.nomor} – ${pasien.nama} menuju ${pasien.poli}. (Sisa antrean: ${sisa})`
      );
    },
    () => {
      console.log("-----");
      console.log("Seluruh pasien dalam antrian telah dipanggil.");
      console.log(`Jumlah pasien: ${daftarPasien.length}`);
    }
  );

  return (
    <div>
      <h1>Pemanggil Antrean Klinik Berkala</h1>
      <p>Buka Console (F12)</p>
      <p>Antrean: 3 pasien, dipanggil tiap 1 detik</p>
      <p>Tunggu sampai muncul "Seluruh pasien telah dipanggil"</p>
      <ul>
        {daftarPasien.map((p) => (
          <li key={p.nomor}>
            No. {p.nomor} - {p.nama} - {p.poli}
          </li>
        ))}
      </ul>
    </div>
  );
}