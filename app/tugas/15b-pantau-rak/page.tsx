import { cariStokMenipis, pantauGudangBerkala } from "./gudang-service";

type Sel = { kode: string; barang: string; stok: number };

function buatDenah(): Sel[][] {
  const denah: Sel[][] = [];
  // 5 baris x 10 kolom
  for (let baris = 0; baris < 5; baris++) {
    const barisRak: Sel[] = [];
    const huruf = String.fromCharCode(65 + baris); // A, B, C, D, E
    for (let kolom = 0; kolom < 10; kolom++) {
      barisRak.push({
        kode: `${huruf}${kolom + 1}`,
        barang: `Barang ${huruf}${kolom + 1}`,
        stok: 20, // default stok aman
      });
    }
    denah.push(barisRak);
  }

  // Timpa 2 sel biar menipis, sesuai contoh PDF
  denah[1][0] = { kode: "B1", barang: "Mouse", stok: 3 };
  denah[0][2] = { kode: "A3", barang: "Switch", stok: 5 };

  return denah;
}

export default function Page() {
  const denah = buatDenah();

  // Cek awal biar kelihatan cariStokMenipis-nya juga kepake
  console.log("Cek awal (batas 5):", cariStokMenipis(denah, 5));

  // Pantau 3x, tiap 1000ms, batas menipis = 5
  pantauGudangBerkala(denah, 5, 1000, 3, (daftarMenipis, cekKe) => {
    console.log(`--- Laporan Pengecekan ke-${cekKe} ---`);
    if (daftarMenipis.length === 0) {
      console.log("Semua stok aman.");
    }
    for (const item of daftarMenipis) {
      console.log(
        `- [${item.baris}][${item.kolom}] ${item.kode} ${item.barang} (Sisa stok: ${item.stok})`
      );
    }

    // Simulasi perubahan stok kayak di contoh PDF
    if (cekKe === 1) {
      denah[0][2].stok = 1;
      console.log("Ubah stok switch menjadi 1");
    }

    if (cekKe === 3) {
      console.log("Pemantauan gudang selesai.");
    }
  });

  return (
    <div>
      <h1>Pemindai & Pemantau Stok Rak Gudang 2D</h1>
      <p>Buka Console (F12)</p>
      <p>Denah: 5 baris x 10 kolom = 50 sel</p>
      <p>Batas menipis: stok &lt;= 5</p>
      <p>Pemantauan: 3x, tiap 1000ms</p>
      <p>Awal: B1 Mouse stok 3 (menipis), A3 Switch stok 5 (menipis)</p>
      <p>Setelah cek ke-1, stok Switch diubah jadi 1</p>
    </div>
  );
}