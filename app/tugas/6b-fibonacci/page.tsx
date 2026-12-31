import cetakFibonacci from "./fibonacci";

export default function Page() {
  const jumlahSuku = 8;
  const hasil = cetakFibonacci(jumlahSuku);

  return (
    <div>
      <h1>Deret Fibonacci: {hasil}.</h1>
    </div>
  );
}