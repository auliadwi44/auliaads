'use client';

import { useState } from 'react';

export default function GanjilGenap() {

  const [angka, setAngka] = useState<number | string>('');
  const [hasil, setHasil] = useState<string>('');

  const cek = () => {
    const num = Number(angka);
    
    if (angka === '' || isNaN(num)) {
      setHasil('Masukkan angka yang valid');
      return;
    }

    if (num % 2 === 0) {
      setHasil('Genap');
    } else {
      setHasil('Ganjil');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Cek Ganjil Genap</h1>
      
      <input
        type="number"
        value={angka}
        onChange={(e) => setAngka(e.target.value)}
        placeholder="Masukkan angka"
        style={{ padding: '8px', marginRight: '8px' }}
      />

      <button onClick={cek} style={{ padding: '8px' }}>
        Cek
      </button>

      <h2>{hasil}</h2>
    </div>
  );
}