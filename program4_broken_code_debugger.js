// Vishvag Vijay Dharmapuri Jeevamurugan
const readlineSync = require('readline-sync');

// Fixed: used parseInt so the input is treated as a number instead of a string
let start = parseInt(readlineSync.question("Enter start number: "));

// Fixed: used parseInt so the input is treated as a number instead of a string
let end = parseInt(readlineSync.question("Enter end number: "));

let count = 0;
for (let i = start; i <= end; i++) {
  // Fixed: used modulus operator (%) to correctly check if a number is even
  if (i % 2 == 0) {
    // Fixed: changed =+ to += so count increases correctly
    count += 1;
  }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);