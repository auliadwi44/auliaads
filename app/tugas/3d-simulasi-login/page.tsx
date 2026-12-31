export default function Page() {
  let pinRahasia = "1234";
  let tebakan1 = "1111";
  let tebakan2 = "9999";
  let tebakan3 = "1234";

  let jumlahPercobaan = 0;
  let aksesDiberikan = false;
  let tebakanSaatIni = "";

  do {
    jumlahPercobaan = jumlahPercobaan + 1;

    if (jumlahPercobaan === 1) {
      tebakanSaatIni = tebakan1;
    } else if (jumlahPercobaan === 2) {
      tebakanSaatIni = tebakan2;
    } else {
      tebakanSaatIni = tebakan3;
    }

    console.log(`Percobaan ${jumlahPercobaan}: PIN ${tebakanSaatIni}`);

    if (tebakanSaatIni === pinRahasia) {
      aksesDiberikan = true;
    }
  } while (aksesDiberikan === false && jumlahPercobaan < 3);

  let status = "";
  if (aksesDiberikan) {
    status = "diberikan";
  } else {
    status = "diblokir";
  }

  console.log(`Akses ${status}.`);

  return (
    <div>
      <h1>Percobaan: {jumlahPercobaan}x</h1>
      <h2>Akses {status}.</h2>
    </div>
  );
}