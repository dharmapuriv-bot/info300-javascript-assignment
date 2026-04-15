// Vishvag Vijay Dharmapuri Jeevamurugan
const readlineSync = require('readline-sync');

let text = readlineSync.question("Enter a string: ");
let lowerText = text.toLowerCase();

let frequencies = {};
let firstRepeatedLetter = "";

for (let i = 0; i < lowerText.length; i++) {
  let ch = lowerText[i];

  if (ch >= 'a' && ch <= 'z') {
    if (frequencies[ch]) {
      frequencies[ch]++;
    } else {
      frequencies[ch] = 1;
    }

    if (firstRepeatedLetter === "" && frequencies[ch] > 1) {
      firstRepeatedLetter = ch;
    }
  }
}

console.log("Letter frequencies:");
for (let letter in frequencies) {
  console.log(letter + ": " + frequencies[letter]);
}

if (firstRepeatedLetter !== "") {
  console.log("First repeated letter: " + firstRepeatedLetter);
} else {
  console.log("First repeated letter: None");
}
