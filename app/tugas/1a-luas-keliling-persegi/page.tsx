'use client';

import { useState } from 'react';

// Tugas 1a
export default function Page() {
  const [s, setS] = useState(5);

  return (
    <div style={{ padding: 30 }}>
      <h1>Luas & Keliling Persegi</h1>
      
      <p>Sisi: {s} cm</p>
      
      <input
        type="number"
        value={s}
        onChange={(e) => setS(Number(e.target.value))}
      />
      
      <p>Luas = {s} x {s} = {s * s} cm²</p>
      <p>Keliling = 4 x {s} = {4 * s} cm</p>
    </div>
  );
}