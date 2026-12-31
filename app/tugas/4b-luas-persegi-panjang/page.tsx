import { hitungLuas } from "./geometri";

export default function Page() {
  const panjang = 10;
  const lebar = 5;
  const luas = hitungLuas(panjang, lebar);

  console.log(`Luas persegi panjang dengan panjang ${panjang} dan lebar ${lebar} adalah ${luas}.`);

  return (
    <div>
      <h1>Luas persegi panjang dengan panjang {panjang} dan lebar {lebar} adalah {luas}.</h1>
    </div>
  );
}