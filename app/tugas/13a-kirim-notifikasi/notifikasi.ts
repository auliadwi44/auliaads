export function kirimNotifikasi(
  pelanggan: { nama: string; email: string },
  formatPesan: (nama: string) => string
): void {
  // Object destructuring
  const { nama, email } = pelanggan;

  // Jalankan callback-nya
  const pesan = formatPesan(nama);

  console.log(pesan);
  console.log(`Ke: ${email}`);
}