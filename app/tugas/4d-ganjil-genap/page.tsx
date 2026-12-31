import { cekGanjilGenap } from "./utilitas";

export default function Page() {
  const angka = 7;
  const hasil = cekGanjilGenap(angka);

  console.log(`Angka ${angka} merupakan bilangan ${hasil.toLowerCase()}.`);

  return (
    <div>
      <h1>Angka {angka} merupakan bilangan {hasil.toLowerCase()}.</h1>
    </div>
  );
}