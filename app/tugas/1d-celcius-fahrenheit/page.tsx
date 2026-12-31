export default function Page() {
  let suhuCelcius = 30;
  let suhuFahrenheit = (suhuCelcius * 9 / 5) + 32;

  console.log(`Suhu ${suhuCelcius} Celcius setara dengan ${suhuFahrenheit} Fahrenheit.`);

  return (
    <div>
      <h1>Suhu {suhuCelcius} Celcius setara dengan {suhuFahrenheit} Fahrenheit.</h1>
    </div>
  );
}