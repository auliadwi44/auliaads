import { cekSaldo, setorTunai, tarikTunai } from "./atm";

export default function Page() {
  // State variable - saldo awal
  let saldoTabungan = 100000;

  // Simulasi transaksi beruntun
  cekSaldo(saldoTabungan); // 100000
  saldoTabungan = setorTunai(saldoTabungan, 50000); // 100000 + 50000 = 150000
  saldoTabungan = tarikTunai(saldoTabungan, 30000); // 150000 - 30000 = 120000
  saldoTabungan = tarikTunai(saldoTabungan, 200000); // GAGAL, melebihi saldo, tetap 120000
  cekSaldo(saldoTabungan); // 120000

  return (
    <div>
      <h1>Simulasi Mesin ATM</h1>
      <p>Saldo Awal: Rp 100000</p>
      <p>Setor Rp 50000 -&gt; Saldo Rp 150000</p>
      <p>Tarik Rp 30000 -&gt; Saldo Rp 120000</p>
      <p>Tarik Rp 200000 -&gt; GAGAL, saldo tidak cukup</p>
      <p>
        <b>Saldo Akhir: Rp {saldoTabungan}</b>
      </p>
    </div>
  );
}