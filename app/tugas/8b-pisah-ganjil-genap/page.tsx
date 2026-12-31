import { ambilGenap, ambilGanjil } from "./pemisah";

export default function Page() {
  const angkaAcak: number[] = [12, 7, 4, 9, 20, 15, 3, 8, 11, 6];

  const genap = ambilGenap(angkaAcak);
  const ganjil = ambilGanjil(angkaAcak);

  const gabungan = [...genap, ...ganjil];

  console.log(`Genap: ${genap.join(", ")}`);
  console.log(`Ganjil: ${ganjil.join(", ")}`);
  console.log(`Gabungan (Genap dulu, Ganjil belakang): ${gabungan.join(", ")}`);

  return (
    <div>
      <h1>Pemisah Bilangan Genap dan Ganjil</h1>
      <p>Angka Awal: {angkaAcak.join(", ")}</p>
      <p>Genap: {genap.join(", ")}</p>
      <p>Ganjil: {ganjil.join(", ")}</p>
      <p>Gabungan: {gabungan.join(", ")}</p>
    </div>
  );
}