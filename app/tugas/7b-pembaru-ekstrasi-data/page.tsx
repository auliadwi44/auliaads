import perbaruiDanAmbil from "./nilai";

export default function Page() {
  const daftarNilai: number[] = [75, 85, 90];

  const hasil = perbaruiDanAmbil(daftarNilai, 90);

  console.log(hasil);

  return (
    <div>
      <h1>Pembaru Nilai & Ekstraksi Data</h1>
      <p>{hasil}</p>
      <p>Larik setelah diubah: {daftarNilai.join(", ")}</p>
    </div>
  );
}