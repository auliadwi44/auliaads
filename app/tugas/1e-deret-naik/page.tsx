export default function Page() {
  let i = 1;
  let deret: number[] = [];

  while (i <= 10) {
    console.log(i);
    deret.push(i);
    i = i + 1;
  }

  return (
    <div>
      <h1>Deret Angka Naik:</h1>
      <p>{deret.join(", ")}</p>
    </div>
  );
}