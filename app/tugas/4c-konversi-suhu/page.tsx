import { konversiCelciusKeFahrenheit as ubahSuhu } from "./suhu";

export default function Page() {
  const celcius = 30;
  const fahrenheit = ubahSuhu(celcius);

  console.log(`Suhu ${celcius} Celcius setara dengan ${fahrenheit} Fahrenheit.`);

  return (
    <div>
      <h1>Suhu {celcius} Celcius setara dengan {fahrenheit} Fahrenheit.</h1>
    </div>
  );
}