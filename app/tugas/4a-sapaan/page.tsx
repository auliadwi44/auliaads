import sapa from "./sapaan";

export default function Page() {
  const hasil = sapa("Aulia");

  console.log(hasil);

  return (
    <div>
      <h1>{hasil}</h1>
    </div>
  );
}