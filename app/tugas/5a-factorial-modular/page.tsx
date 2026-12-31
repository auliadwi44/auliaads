import { hitungFaktorial } from "./matematika";

export default function Page() {
  const angka = 4;
  const hasil = hitungFaktorial(angka);

  // Buat teks 4*3*2*1
  let teks = "";
  let i = angka;
  while (i >= 1) {
    if (i === angka) {
      teks = `${i}`;
    } else {
      teks = teks + `*${i}`;
    }
    i = i - 1;
  }

  console.log(`Faktorial ${angka}! => ${teks} = ${hasil}`);

  return (
    <div>
      <h1>Faktorial {angka}! =&gt; {teks} = {hasil}</h1>
    </div>
  );
}