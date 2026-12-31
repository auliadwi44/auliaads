import { buatDebounce as buatDebounceCari } from "./waktu-utils";
import jalankanTugasBerurutan from "./task-runner";

export default function Page() {
  // --- 1. SIMULASI DEBOUNCE ---
  const cariDebounced = buatDebounceCari((kataKunci) => {
    console.log(`[PENCARIAN DIEKSEKUSI] Kata kunci: ${kataKunci}`);
  }, 500);

  // Dipanggil 3x berturut-turut, yang jalan cuma yang terakhir
  console.log("--- Simulasi Debounce: ketik 3x cepat ---");
  cariDebounced("java");
  cariDebounced("type");
  cariDebounced("typescript");

  // --- 2. SIMULASI TUGAS BERURUTAN ---
  console.log("--- Simulasi Tugas Berurutan ---");
  jalankanTugasBerurutan(
    (totalMs) => {
      console.log(`Semua tugas rampung dalam total waktu: ${totalMs}ms`);
    },
    { id: 1, nama: "Validasi Data", durasiMs: 1000 },
    { id: 2, nama: "Kompresi Berkas", durasiMs: 1500 },
    { id: 3, nama: "Kirim Laporan", durasiMs: 800 }
  );

  return (
    <div>
      <h1>Penjadwal Tugas Berurutan & Debounce Pencarian</h1>
      <p>Buka Console (F12)</p>
      <p>Debounce: ketik java -&gt; type -&gt; typescript, yang dieksekusi harusnya cuma typescript</p>
      <p>Tugas: Validasi Data (1000ms) - Kompresi Berkas (1500ms) - Kirim Laporan (800ms)</p>
      <p>Total harusnya: 3300ms</p>
    </div>
  );
}