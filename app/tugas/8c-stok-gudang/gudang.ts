let namaBarang: string[] = [];
let stokBarang: number[] = [];

export function tambahBarang(nama: string, stok: number): void {
  namaBarang.push(nama);
  stokBarang.push(stok);
}

export function ubahStok(nama: string, perubahan: number): void {
  for (let i = 0; i < namaBarang.length; i++) {
    if (namaBarang[i] === nama) {
      const stokBaru = stokBarang[i] + perubahan;
      if (stokBaru >= 0) {
        stokBarang[i] = stokBaru;
      } else {
        console.log(`Stok ${nama} tidak cukup, gagal diubah`);
      }
      return;
    }
  }
  console.log(`Barang ${nama} tidak ditemukan`);
}

export function bersihkanStokHabis(): void {
  for (let i = stokBarang.length - 1; i >= 0; i--) {
    if (stokBarang[i] === 0) {
      namaBarang.splice(i, 1);
      stokBarang.splice(i, 1);
    }
  }
}

export function tampilkanStokGudang(): void {
  if (namaBarang.length === 0) {
    console.log("Gudang kosong");
    return;
  }
  for (let i = 0; i < namaBarang.length; i++) {
    console.log(`${i + 1}. ${namaBarang[i]}, jumlah stok ${stokBarang[i]}`);
  }
}