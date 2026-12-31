export default function cetakFibonacci(jumlahSuku: number): string {
  let current = 0;
  let previous = 1;
  let temp = 0;
  let teks = "";
  let i = 0;

  while (i < jumlahSuku) {
    if (i === 0) {
      teks = `${current}`;
    } else {
      teks = teks + `,${current}`;
    }

    temp = current + previous;
    previous = current;
    current = temp;

    i = i + 1;
  }

  console.log(`Deret Fibonacci: ${teks}.`);
  return teks;
}