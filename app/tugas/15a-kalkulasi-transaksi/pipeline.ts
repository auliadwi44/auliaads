type Transaksi = {
  id: string;
  pelanggan: { nama: string; isMember: boolean };
  total: number;
};

type Tahapan = (trx: Transaksi) => Transaksi;

export default function jalankanPipeline(
  transaksiAwal: Transaksi,
  ...tahapan: Tahapan[]
): Transaksi {
  let hasil = transaksiAwal;

  // Jalankan satu-satu berurutan, hasil tahap 1 jadi input tahap 2
  for (const tahap of tahapan) {
    hasil = tahap(hasil);
  }

  return hasil;
}