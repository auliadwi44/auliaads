export default function Page() {
  let tahun = 2024;
  let status: string;

  if ((tahun % 400 === 0) || (tahun % 4 === 0 && tahun % 100 !== 0)) {
    status = "merupakan";
  } else {
    status = "bukan";
  }

  console.log(`Tahun ${tahun} ${status} tahun kabisat.`);

  return (
    <div>
      <h1>Tahun {tahun} {status} tahun kabisat.</h1>
    </div>
  );
}