import { periksaDaftarNilai } from "./belanja";

export default function Page() {
  const daftarNilai: number[] = [70, 80, 90, 95];
  const ambangBatas = 75;

  const hasil = periksaDaftarNilai(daftarNilai, ambangBatas);

  console.log(`Hasil akhir: ${hasil}`);

  return (
    <div>
      <h1>Periksa Nilai Ambang & Pencarian</h1>
      <p>Daftar Nilai: {daftarNilai.join(", ")}</p>
      <p>Ambang Batas: {ambangBatas}</p>
      <p>Hasil: {hasil} (1 = Semua Lulus, 0 = Ada yang Tidak Lulus)</p>
    </div>
  );
}