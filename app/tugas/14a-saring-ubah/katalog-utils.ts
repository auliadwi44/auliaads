type Produk = { nama: string; kategori: string; harga: number };

export function saringProduk(
  daftar: Produk[],
  kriteria: (item: Produk) => boolean
): Produk[] {
  const hasil: Produk[] = [];
  for (const item of daftar) {
    if (kriteria(item)) {
      hasil.push(item);
    }
  }
  return hasil;
}

export function ubahSemuaProduk(
  daftar: Produk[],
  pengubah: (item: Produk) => Produk
): Produk[] {
  const hasil: Produk[] = [];
  for (const item of daftar) {
    hasil.push(pengubah(item));
  }
  return hasil;
}