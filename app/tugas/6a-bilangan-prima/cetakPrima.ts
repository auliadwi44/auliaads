import { cekPrima } from "./prima";

export function cetakDeretPrima(batas: number): string {
  let hasil = "";
  let i = 2;

  while (i < batas) {
    if (cekPrima(i)) {
      if (hasil === "") {
        hasil = `${i}`;
      } else {
        hasil = hasil + `,${i}`;
      }
    }
    i = i + 1;
  }

  console.log(`Deret bilangan prima kurang dari ${batas} : ${hasil}.`);
  return hasil;
}