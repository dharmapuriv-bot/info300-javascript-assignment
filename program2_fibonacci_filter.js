// Vishvag Vijay Dharmapuri Jeevamurugan
const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question("Enter the number of Fibonacci numbers to generate: "));

let fibonacci = [];

if (n >= 1) {
  fibonacci.push(0);
}
if (n >= 2) {
  fibonacci.push(1);
}

for (let i = 2; i < n; i++) {
  fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
}

let oddFibonacci = [];

for (let i = 0; i < fibonacci.length; i++) {
  if (fibonacci[i] % 2 !== 0) {
    oddFibonacci.push(fibonacci[i]);
  }
}

console.log("Full sequence: [" + fibonacci.join(", ") + "]");
console.log("Odd Fibonacci numbers: [" + oddFibonacci.join(", ") + "]");