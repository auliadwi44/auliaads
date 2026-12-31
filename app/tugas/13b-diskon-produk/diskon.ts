export default function buatPenerapDiskon(persen: number) {
  // Ini HOF-nya: ngembaliin fungsi baru
  return (produk: { nama: string; harga: number }) => {
    const hargaSetelahDiskon = produk.harga - (produk.harga * persen) / 100;

    // Pakai spread, objek asli nggak diubah
    return {
      ...produk,
      harga: hargaSetelahDiskon,
    };
  };
}