export default function Page() {
  let umur = 20;
  let kategori: string;

  if (umur < 12) {
    kategori = "anak-anak";
  } else if (umur >= 12 && umur <= 17) {
    kategori = "remaja";
  } else {
    kategori = "dewasa";
  }

  console.log(`Umur ${umur} tahun masuk dalam kategori ${kategori}.`);

  return (
    <div>
      <h1>Umur {umur} tahun masuk dalam kategori {kategori}.</h1>
    </div>
  );
}