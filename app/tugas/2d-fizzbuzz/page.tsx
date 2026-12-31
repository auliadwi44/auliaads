export default function Page() {
  let i = 1;
  let hasil: string[] = [];

  while (i <= 20) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log(`${i} (FizzBuzz)`);
      hasil.push(`${i} (FizzBuzz)`);
    } else if (i % 3 === 0) {
      console.log(`${i} (Fizz)`);
      hasil.push(`${i} (Fizz)`);
    } else if (i % 5 === 0) {
      console.log(`${i} (Buzz)`);
      hasil.push(`${i} (Buzz)`);
    } else {
      console.log(`${i}`);
      hasil.push(`${i}`);
    }

    i = i + 1;
  }

  return (
    <div>
      <h1>FizzBuzz 1 - 20:</h1>
      <p>{hasil.join(", ")}</p>
    </div>
  );
}