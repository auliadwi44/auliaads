export const periksaDaftarNilai = (daftarNilai: number[], ambangBatas: number): number => {
  const semuaLulus = daftarNilai.every((nilai) => nilai >= ambangBatas);

  const nilaiPertamaDiAtas = daftarNilai.find((nilai) => nilai > ambangBatas);

  console.log(`Semua nilai >= ${ambangBatas}? ${semuaLulus}`);
  console.log(`Nilai pertama di atas ${ambangBatas}: ${nilaiPertamaDiAtas}`);

  return semuaLulus ? 1 : 0;
};