export function cekPrima(n: number): boolean {
  if (n < 2) {
    return false;
  }

  let i = 2;
  while (i < n) {
    if (n % i === 0) {
      return false;
    }
    i = i + 1;
  }

  return true;
}