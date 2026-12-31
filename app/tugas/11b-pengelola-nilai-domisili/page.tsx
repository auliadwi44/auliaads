"use client";

import {
  hitungRataRataNilai,
  saringMahasiswaLuarKota,
  type Mahasiswa,
} from "./akademik";

export default function Page() {
  const kotaKampus = "Brebes";

  const daftarMhs: Mahasiswa[] = [
    {
      nama: "Andi",
      alamat: { kota: "Tegal", kodePos: "52111" },
      nilai: [90, 86, 88],
    },
    {
      nama: "Budi",
      alamat: { kota: "Brebes", kodePos: "52211" },
      nilai: [80, 85, 84],
    },
    {
      nama: "Anwar",
      alamat: { kota: "Pemalang", kodePos: "52311" },
      nilai: [70, 80, 75],
    },
    {
      nama: "Susi",
      alamat: { kota: "Brebes", kodePos: "52212" },
      nilai: [76, 80, 78],
    },
  ];

  const luarKota = saringMahasiswaLuarKota(daftarMhs, kotaKampus);

  for (const mhs of daftarMhs) {
    console.log(`${mhs.nama} - Nilai Rata-Rata: ${hitungRataRataNilai(mhs)}`);
  }
  console.log(
    `Mahasiswa luar kota: ${luarKota.map((m) => m.nama).join(", ")}`
  );

  return (
    <div style={{ padding: 20, fontFamily: "monospace" }}>
      <h1>Pengelola Nilai & Domisili Mahasiswa</h1>
      <p>
        <b>Kota Kampus: {kotaKampus}</b>
      </p>
      <hr />
      {daftarMhs.map((mhs) => (
        <p key={mhs.nama}>
          {mhs.nama} - {mhs.alamat.kota} ({mhs.alamat.kodePos}) - Nilai
          Rata-Rata: <b>{hitungRataRataNilai(mhs)}</b>
        </p>
      ))}
      <hr />
      <p>
        <b>Mahasiswa luar kota: {luarKota.map((m) => m.nama).join(", ")}</b>
      </p>
      <p style={{ color: "gray", fontSize: 12 }}>
        Cek console (F12) untuk output aslinya
      </p>
    </div>
  );
}