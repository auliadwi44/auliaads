export default function Page() {
  let n = 4;
  let hasilFaktorial = 1;
  let i = n;
  let teksPerkalian = "";

  do {
    hasilFaktorial = hasilFaktorial * i;

    if (i === n) {
      teksPerkalian = `${i}`;
    } else {
      teksPerkalian = teksPerkalian + ` * ${i}`;
    }

    i = i - 1;
  } while (i >= 1);

  console.log(`Faktorial ${n} => ${teksPerkalian} = ${hasilFaktorial}.`);

  return (
    <div>
      <h1>Faktorial {n} =&gt; {teksPerkalian} = {hasilFaktorial}.</h1>
    </div>
  );
}