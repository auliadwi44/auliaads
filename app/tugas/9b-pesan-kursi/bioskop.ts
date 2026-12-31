let kursi: string[][] = [
  ["O", "O", "O", "O"],
  ["O", "O", "O", "O"],
  ["O", "O", "O", "O"],
];

export function tampilkanDenah(): void {
  for (let baris = 0; baris < kursi.length; baris++) {
    let barisTeks = "";
    for (let kolom = 0; kolom < kursi[baris].length; kolom++) {
      barisTeks += kursi[baris][kolom];
      if (kolom < kursi[baris].length - 1) {
        barisTeks += ",";
      }
    }
    console.log(`[${barisTeks}]`);
  }
}

export function pesanKursi(baris: number, kolom: number): boolean {
  if (baris < 0 || baris >= kursi.length || kolom < 0 || kolom >= kursi[0].length) {
    return false;
  } else if (kursi[baris][kolom] !== "O") {
    return false;
  } else {
    kursi[baris][kolom] = "X";
    return true;
  }
}

export function hitungSisaKursi(): number {
  let sisa = 0;
  for (let baris = 0; baris < kursi.length; baris++) {
    for (let kolom = 0; kolom < kursi[baris].length; kolom++) {
      if (kursi[baris][kolom] === "O") {
        sisa++;
      }
    }
  }
  return sisa;
}