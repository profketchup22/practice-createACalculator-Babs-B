// A calculator program in JavaScript
// that performs mathematical operations
// based on user input using readline-sync module.



// readline-sync module allows for synchronous input from the console
const readline = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout,
});

// To calculate absolute value
function absoluteValue(num) {
  return Math.abs(num);
}

// To calculate power
function power(base, exponent) {
  return Math.pow(base, exponent);
}

// To calculate square root
function squareRoot(num) {
  return Math.sqrt(num);
}

// To find maximum from an array
function findMax(...numbers) {
  return Math.max(...numbers);
}

//To find minimum from an array
function findMin(...numbers) {
  return Math.min(...numbers);
}

// To generate a random integer within a specified range
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// To round a number to a specified number of decimal places
function decimalRound(num, decimalPlaces) {
  const factor = Math.pow(10, decimalPlaces);
  return Math.round(num * factor) / factor;
}

// Helper function to ask questions and get user input
function ask(question) {
    return new Promise((resolve) => {
      readline.question(question, (answer) => {
        resolve(answer);
      });
    });
    }

// Main calculator function
async function calculator() {
    console.log("Available operations: abs, power, sqrt, max, min, random, round");
    let operation = await ask("Choose an operation: ");
    let result; 

    if (operation === "abs") {  // absolute value
        let num = Number(await ask("Enter a number: "));
        result = absoluteValue(num);
    }
    else if (operation === "power") {  // power calculation
    let base = Number(await ask("Enter the base: "));
    let exponent = Number(await ask("Enter the exponent: "));
    result = power(base, exponent);
    }
     else if (operation === "sqrt") {  // square root calculation
    let num = Number(await ask("Enter a number: "));
    result = squareRoot(num);
    }
    else if (operation === "max") {  // maximum from an array
        let nums = await ask("Enter numbers separated by commas: ");
        let numArray = nums.split(",").map(Number);
        result = findMax(...numArray);
    }
    else if (operation === "min") {  // minimum from an array
        let nums = await ask("Enter numbers separated by commas: ");
        let numArray = nums.split(",").map(Number);
        result = findMin(...numArray);
    }
      else if (operation === "random") {  // random number generation
    let min = Number(await ask("Enter the minimum value: "));
    let max = Number(await ask("Enter the maximum value: "));
    result = randomInt(min, max);
    }
    else if (operation === "round") {  // changing decimal places
        let num = Number(await ask("Enter a number: "));
        let decimalPlaces = Number(await ask("Enter number of decimal places: "));
        result = decimalRound(num, decimalPlaces);
    }
    else {
        result = "Invalid operation selected.";
    }

    console.log("Results: ", result);   
    readline.close();
}

calculator();
// Test cases

// Absolute value of -45.67 // Expected output: 45.67
// Power of 5^3 // Expected output: 125
// Square root of 144 // Expected output: 12
// Max and Min from [3, 78, -12, 0.5, 27] // Expected output: Max: 78, Min: -12
// Random number between 1 and 50 // Expected output: Random integer between 1 and 50 // I got 42 :P
// Round 23.67891 to 2 decimal places // Expected output: 23.68

