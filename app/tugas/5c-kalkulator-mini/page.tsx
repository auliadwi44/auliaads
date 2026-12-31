import { tambah as tambahAngka, kurang, kali as kalikan, bagi } from "./kalkulator";

export default function Page() {
  // Simulasi perhitungan beruntun: ((10 + 5) - 3) * 2 / 4
  const langkah1 = tambahAngka(10, 5); // 15
  const langkah2 = kurang(langkah1, 3); // 12
  const langkah3 = kalikan(langkah2, 2); // 24
  const langkah4 = bagi(langkah3, 4); // 6
  const tesBagiNol = bagi(10, 0); // Error

  console.log(`10 + 5 = ${langkah1}`);
  console.log(`${langkah1} - 3 = ${langkah2}`);
  console.log(`${langkah2} * 2 = ${langkah3}`);
  console.log(`${langkah3} / 4 = ${langkah4}`);
  console.log(`10 / 0 = ${tesBagiNol}`);

  return (
    <div>
      <h1>Kalkulator Mini</h1>
      <p>10 + 5 = {langkah1}</p>
      <p>{langkah1} - 3 = {langkah2}</p>
      <p>{langkah2} * 2 = {langkah3}</p>
      <p>{langkah3} / 4 = {langkah4}</p>
      <p>10 / 0 = {tesBagiNol}</p>
    </div>
  );
}