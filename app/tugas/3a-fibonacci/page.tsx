export default function Page() {
  let angkaSebelumnya = 0;
  let angkaSekarang = 1;
  let angkaSementara = 0;
  let hitungan = 1;
  let teksDeret = "";

  while (hitungan <= 10) {
    if (hitungan === 1) {
      teksDeret = `${angkaSebelumnya}`;
    } else {
      teksDeret = teksDeret + `, ${angkaSebelumnya}`;
    }

    angkaSementara = angkaSebelumnya + angkaSekarang;
    angkaSebelumnya = angkaSekarang;
    angkaSekarang = angkaSementara;

    hitungan = hitungan + 1;
  }

  console.log(`Deret Fibonacci => ${teksDeret}.`);

  return (
    <div>
      <h1>Deret Fibonacci =&gt; {teksDeret}.</h1>
    </div>
  );
}