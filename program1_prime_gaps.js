// Vishvag Vijay Dharmapuri Jeevamurugan
const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question("Enter a positive number up to 1000: "));

function isPrime(num) {
  if (num < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

let primes = [];

for (let i = 2; i <= n; i++) {
  if (isPrime(i)) {
    primes.push(i);
  }
}

console.log("Primes up to " + n + ": [" + primes.join(", ") + "]");

if (primes.length < 2) {
  console.log("The largest gap is 0, between N/A and N/A");
  console.log("The average gap is 0.00");
} else {
  let largestGap = primes[1] - primes[0];
  let firstPrime = primes[0];
  let secondPrime = primes[1];
  let totalGap = 0;

  for (let i = 0; i < primes.length - 1; i++) {
    let gap = primes[i + 1] - primes[i];
    totalGap += gap;

    if (gap > largestGap) {
      largestGap = gap;
      firstPrime = primes[i];
      secondPrime = primes[i + 1];
    }
  }

  let averageGap = totalGap / (primes.length - 1);

  console.log("The largest gap is " + largestGap + ", between " + firstPrime + " and " + secondPrime);
  console.log("The average gap is " + averageGap.toFixed(2));
}