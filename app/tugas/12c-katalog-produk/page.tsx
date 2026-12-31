import { gabungKatalog as gabungDuaKatalog, buatSorotan } from "./katalog";

export default function Page() {
  const katalogA = [
    { kode: "P001", nama: "KRESEK 15 DOP", stok: 10 },
    { kode: "P002", nama: "CUP 16OZ NATURAL", stok: 5 },
    { kode: "P003", nama: "MARGARIN 250 GR", stok: 2 },
  ];

  const katalogB = [
    { kode: "P002", nama: "CUP 16OZ NATURAL", stok: 7 },
    { kode: "P004", nama: "SENDOK BEBEK", stok: 20 },
    { kode: "P005", nama: "SEDOTAN BENGKOK", stok: 15 },
  ];

  const hasilGabung = gabungDuaKatalog(katalogA, katalogB);
  const sorotan = buatSorotan(hasilGabung);

  console.log("Katalog A (harus tetap asli):", katalogA);
  console.log("Katalog B (harus tetap asli):", katalogB);
  console.log("Hasil Gabung:", hasilGabung);
  console.log(sorotan);

  return (
    <div>
      <h1>Penggabung Katalog & Akumulasi Stok</h1>
      <p>Buka Console (F12)</p>
      <p>Katalog A: 3 produk, Katalog B: 3 produk</p>
      <p>Hasil gabung harusnya: 5 produk (P002 stoknya jadi 12)</p>
      <p>Sorotan: {sorotan}</p>
      <ul>
        {hasilGabung.map((p) => (
          <li key={p.kode}>
            {p.kode} - {p.nama} - stok: {p.stok}
          </li>
        ))}
      </ul>
    </div>
  );
}