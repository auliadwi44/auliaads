import { mulaiHitungMundur } from "./sistem";

export default function Page() {
  const waktuAwal = 5;
  const hasil = mulaiHitungMundur(waktuAwal);

  // Cetak satu per satu ke console biar kayak simulasi
  hasil.forEach((baris) => {
    console.log(baris);
  });

  return (
    <div>
      <h1>Hitung Mundur dari {waktuAwal}</h1>
      {hasil.map((baris, index) => (
        <p key={index}>{baris}</p>
      ))}
    </div>
  );
}