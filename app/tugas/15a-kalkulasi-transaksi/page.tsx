import { buatAturanDiskonMember as buatDiskon, buatAturanPajak } from "./aturan-harga";
import jalankanPipeline from "./pipeline";

export default function Page() {
  const trxMember = {
    id: "TRX-01",
    pelanggan: { nama: "Rina", isMember: true },
    total: 200000,
  };

  const trxNonMember = {
    id: "TRX-02",
    pelanggan: { nama: "Bima", isMember: false },
    total: 200000,
  };

  // 3 tahap: 1. Diskon member 10%, 2. Pajak 11%, 3. Biaya layanan tetap 2500
  const diskonMember = buatDiskon(10);
  const pajak = buatAturanPajak(11);
  const biayaLayanan = (trx: typeof trxMember) => {
    return {
      ...trx,
      pelanggan: { ...trx.pelanggan },
      total: trx.total + 2500,
    };
  };

  const akhirMember = jalankanPipeline(trxMember, diskonMember, pajak, biayaLayanan);
  const akhirNonMember = jalankanPipeline(trxNonMember, diskonMember, pajak, biayaLayanan);

  console.log("Awal Member:", trxMember);
  console.log("Akhir Member:", akhirMember);
  console.log("Awal Non-Member:", trxNonMember);
  console.log("Akhir Non-Member:", akhirNonMember);

  return (
    <div>
      <h1>Pipeline Kalkulasi Transaksi Modular</h1>
      <p>Buka Console (F12)</p>
      <p>3 Tahap: Diskon Member 10% - Pajak 11% - Biaya Layanan 2500</p>
      <p>Awal Member: {trxMember.total} - Akhir Member: {akhirMember.total}</p>
      <p>Awal Non-Member: {trxNonMember.total} - Akhir Non-Member: {akhirNonMember.total}</p>
      <p>Objek awal harus tetap 200000, cek di Console!</p>
    </div>
  );
}