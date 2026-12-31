export function buatDebounce(
  aksi: (kataKunci: string) => void,
  jedaMs: number
): (kataKunci: string) => void {
  let timerId: ReturnType<typeof setTimeout> | undefined = undefined;

  return (kataKunci: string) => {
    // Kalau dipanggil lagi sebelum jeda habis, batalin jadwal sebelumnya
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }

    timerId = setTimeout(() => {
      aksi(kataKunci);
    }, jedaMs);
  };
}