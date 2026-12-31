export default function Page() {
  let angka1 = 12;
  let angka2 = 45;
  let angka3 = 27;
  let terbesar: number;

  if (angka1 >= angka2 && angka1 >= angka3) {
    terbesar = angka1;
  } else if (angka2 >= angka1 && angka2 >= angka3) {
    terbesar = angka2;
  } else {
    terbesar = angka3;
  }

  console.log(`Dari angka ${angka1}, ${angka2}, dan ${angka3}, yang paling besar angka ${terbesar}.`);

  return (
    <div>
      <h1>Dari angka {angka1}, {angka2}, dan {angka3}, yang paling besar angka {terbesar}.</h1>
    </div>
  );
}