import { buatPenilai, evaluasiBanyak } from "./penilaian";

export default function Page() {
  // 2 fungsi penilai berbeda
  const penilaiReguler = buatPenilai(70, "Lulus");
  const penilaiUnggulan = buatPenilai(85, "Cum Laude");

  const ayu = { nama: "Ayu", nilai: [70, 80, 75] };
  const doni = { nama: "Doni", nilai: [80, 85, 75] };
  const siti = { nama: "Siti", nilai: [60, 65, 55] };

  // Evaluasi pakai 2 penilai yang beda
  const hasilReguler = evaluasiBanyak(penilaiReguler, ayu, doni, siti);
  const hasilUnggulan = evaluasiBanyak(penilaiUnggulan, ayu, doni, siti);

  console.log("------- Evaluasi Lulus -------");
  console.log(hasilReguler);
  console.log("------- Evaluasi CumLaude -------");
  console.log(hasilUnggulan);

  return (
    <div>
      <h1>Evaluator Kelulusan Massal</h1>
      <p>Buka Console (F12)</p>

      <h3>Evaluasi Lulus (Batas 70)</h3>
      <ul>
        {hasilReguler.map((h) => (
          <li key={h.nama}>
            {h.nama} - Rata-rata: {h.rataRata} - Status: {h.status}
          </li>
        ))}
      </ul>

      <h3>Evaluasi Cum Laude (Batas 85)</h3>
      <ul>
        {hasilUnggulan.map((h) => (
          <li key={h.nama}>
            {h.nama} - Rata-rata: {h.rataRata} - Status: {h.status}
          </li>
        ))}
      </ul>
    </div>
  );
}