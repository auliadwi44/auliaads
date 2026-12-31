export default function Page() {
  let tinggiSegitiga = 5;
  let baris = 1;
  let hasil = "";

  while (baris <= tinggiSegitiga) {
    let kolom = 1;
    let teksBaris = "";

    while (kolom <= baris) {
      teksBaris = teksBaris + "* ";
      kolom = kolom + 1;
    }

    console.log(teksBaris);
    hasil = hasil + teksBaris + "\n";

    baris = baris + 1;
  }

  return (
    <div>
      <h1>Pola Segitiga Siku-Siku:</h1>
      <pre>{hasil}</pre>
    </div>
  );
}