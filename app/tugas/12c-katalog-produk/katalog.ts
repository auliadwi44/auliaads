import cariIndeksKode from "./pencarianProduk";

type Produk = { kode: string; nama: string; stok: number };

export function gabungKatalog(katalogA: Produk[], katalogB: Produk[]): Produk[] {
  const gabungan = [...katalogA, ...katalogB];
  const hasil: Produk[] = [];

  for (const produk of gabungan) {
    const indeks = cariIndeksKode(hasil, produk.kode);
    if (indeks === -1) {

      hasil.push({ ...produk });
    } else {

      hasil[indeks] = {
        ...hasil[indeks],
        stok: hasil[indeks].stok + produk.stok,
      };
    }
  }

  return hasil;
}

export function buatSorotan(katalog: Produk[]): string {
  if (katalog.length < 2) {
    return "Katalog masih kurang dari 2 produk";
  }

  const [pertama, kedua] = katalog;

  const { nama: namaPertama, ...sisaPertama } = pertama;
  const { nama: namaKedua, ...sisaKedua } = kedua;


  console.log(`Detail ${namaPertama}:`, sisaPertama);
  console.log(`Detail ${namaKedua}:`, sisaKedua);

  const sisa = katalog.length - 2;
  return `Produk unggulan: ${namaPertama}, ${namaKedua}, dan ${sisa} produk lainnya`;
}