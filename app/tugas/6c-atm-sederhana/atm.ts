export function cekSaldo(saldo: number): number {
  console.log(`Saldo Anda saat ini: Rp ${saldo}`);
  return saldo;
}

export function setorTunai(saldo: number, jumlah: number): number {
  const saldoBaru = saldo + jumlah;
  console.log(`Setor Rp ${jumlah} berhasil. Saldo menjadi Rp ${saldoBaru}`);
  return saldoBaru;
}

export function tarikTunai(saldo: number, jumlah: number): number {
  // Logika boolean: penarikan hanya boleh kalau jumlah > 0 DAN saldo cukup
  if (jumlah > 0 && jumlah <= saldo) {
    const saldoBaru = saldo - jumlah;
    console.log(`Tarik Rp ${jumlah} berhasil. Saldo menjadi Rp ${saldoBaru}`);
    return saldoBaru;
  } else {
    console.log(`Tarik Rp ${jumlah} GAGAL. Saldo tidak mencukupi! Saldo tetap Rp ${saldo}`);
    return saldo;
  }
}