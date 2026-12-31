type Transaksi = {
  id: string;
  pelanggan: { nama: string; isMember: boolean };
  total: number;
};

export function buatAturanDiskonMember(persen: number) {
  return (trx: Transaksi): Transaksi => {
    // Kalau bukan member, kembalikan salinan tanpa perubahan
    if (!trx.pelanggan.isMember) {
      return { ...trx, pelanggan: { ...trx.pelanggan } };
    }
    // Kalau member, total dikurangi diskon, imutabel pakai spread
    return {
      ...trx,
      pelanggan: { ...trx.pelanggan },
      total: trx.total - (trx.total * persen) / 100,
    };
  };
}

export function buatAturanPajak(persen: number) {
  return (trx: Transaksi): Transaksi => {
    return {
      ...trx,
      pelanggan: { ...trx.pelanggan },
      total: trx.total + (trx.total * persen) / 100,
    };
  };
}