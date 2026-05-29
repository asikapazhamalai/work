let start = 26, end = 80;

for (let num = start; num <= end; num++) {
  let isPrime = true;

  if (num < 2) continue;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log("First prime number:", num);
    break;
  }
}