// 1. Arrow function
export const tambah = (a: number, b: number): number => {
  return a + b;
};

// 2. Statement function
export function kurang(a: number, b: number): number {
  return a - b;
}

// 3. Function expression
export const kali = function (a: number, b: number): number {
  return a * b;
};

// 4. Arrow function + if/else
export const bagi = (a: number, b: number): number | string => {
  if (b === 0) {
    return "Error: Tidak bisa dibagi dengan 0";
  } else {
    return a / b;
  }
};