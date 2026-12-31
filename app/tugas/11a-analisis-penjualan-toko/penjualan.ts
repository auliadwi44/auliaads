type Transaksi = { produk: string; harga: number; kuantitas: number };

export function hitungTotalOmzet(transaksi: Transaksi[]): number {
  let total = 0;
  for (const t of transaksi) {
    total = total + t.harga * t.kuantitas;
  }
  return total;
}

export const cariTransaksiTerbesar = function (transaksi: Transaksi[]): Transaksi {
  let terbesar = transaksi[0];
  for (let i = 1; i < transaksi.length; i++) {
    if (transaksi[i].harga * transaksi[i].kuantitas > terbesar.harga * terbesar.kuantitas) {
      terbesar = transaksi[i];
    } else {

    }
  }
  return terbesar;
};

export const hitungTransaksiGrosir = (transaksi: Transaksi[]): number => {
  let jumlah = 0;
  for (const t of transaksi) {
    if (t.kuantitas >= 5) {
      jumlah++;
    }
  }
  return jumlah;
};