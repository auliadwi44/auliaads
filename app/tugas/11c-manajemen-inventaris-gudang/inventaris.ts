export let gudang: { kode: string; nama: string; stok: number }[] = [];

export function tambahProduk(kode: string, nama: string, stok: number): void {
  gudang.push({ kode, nama, stok });
  console.log(`Ditambah: ${kode} - ${nama} (stok: ${stok})`);
}

export function ubahStok(kode: string, perubahan: number): void {
  for (let i = 0; i < gudang.length; i++) {
    if (gudang[i].kode === kode) {
      const stokBaru = gudang[i].stok + perubahan;
      if (stokBaru < 0) {
        console.log(`DITOLAK: ${kode} - ${gudang[i].nama} stok tidak boleh negatif (sisa: ${gudang[i].stok}, mau dikurangi ${-perubahan})`);
      } else {
        gudang[i].stok = stokBaru;
        console.log(`Diubah: ${kode} - ${gudang[i].nama} stok jadi ${gudang[i].stok}`);
      }
      return;
    }
  }
  console.log(`Tidak ditemukan: ${kode}`);
}

export function hapusProdukHabis(): void {
  for (let i = 0; i < gudang.length; i++) {
    if (gudang[i].stok === 0) {
      console.log(`Dihapus (habis): ${gudang[i].kode} - ${gudang[i].nama}`);
      gudang.splice(i, 1);
      i--; // <-- INI KUNCINYA, biar nggak ada yang kelewat
    }
  }
}