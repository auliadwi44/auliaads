export default function Page() {
  let batasAkhir = 5;
  let total = 0;
  let i = 1;
  let teksDeret = "";

  while (i <= batasAkhir) {
    total = total + i;

    if (i === 1) {
      teksDeret = `${i}`;
    } else {
      teksDeret = teksDeret + ` + ${i}`;
    }

    i = i + 1;
  }

  console.log(`Sum of ${batasAkhir} => ${teksDeret} = ${total}.`);

  return (
    <div>
      <h1>Sum of {batasAkhir} =&gt; {teksDeret} = {total}.</h1>
    </div>
  );
}