export function hapusDariAntrean(daftar: string[], indeks: number): string[] {
  const hasil = [...daftar];

  if (indeks >= 0 && indeks < daftar.length) {
    hasil.splice(indeks, 1);
  } else {
    console.log("Indeks tidak ditemukan");
  }

  return hasil;
}