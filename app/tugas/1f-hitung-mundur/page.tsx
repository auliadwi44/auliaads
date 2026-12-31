export default function Page() {
  let angka = 10;
  let hasil: number[] = [];

  do {
    console.log(angka);
    hasil.push(angka);
    angka = angka - 1;
  } while (angka >= 1);

  console.log("Mulai!");

  return (
    <div>
      <h1>Hitung Mundur:</h1>
      <p>{hasil.join(", ")}</p>
      <h2>Mulai!</h2>
    </div>
  );
}