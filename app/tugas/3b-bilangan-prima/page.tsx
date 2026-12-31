export default function Page() {
  let angkaUji = 17;
  let adalahPrima = true;
  let pembagi = 2;

  while (pembagi <= angkaUji - 1) {
    if (angkaUji % pembagi === 0) {
      adalahPrima = false;
    }
    pembagi = pembagi + 1;
  }

  let status = "";
  if (adalahPrima) {
    status = "merupakan";
  } else {
    status = "bukan";
  }

  console.log(`Angka ${angkaUji} ${status} bilangan prima.`);

  return (
    <div>
      <h1>Angka {angkaUji} {status} bilangan prima.</h1>
    </div>
  );
}