import { cetakDeretPrima } from "./cetakPrima";

export default function Page() {
  const batas = 20;
  const hasil = cetakDeretPrima(batas);

  return (
    <div>
      <h1>Deret bilangan prima kurang dari {batas} : {hasil}.</h1>
    </div>
  );
}