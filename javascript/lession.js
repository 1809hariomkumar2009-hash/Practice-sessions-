

// ternary operator, returns type

let age = 10;
let personType = (age >= 18) ? "Adult" : "Minor";
console.log("You are a " + personType);

// nested ternary operator

let num = -9;
let ans = (num === 0)? "Zero" : (num > 0)? "Positive" : "Negative";
console.log("The number is " + ans);

// (num >= 0)? (num > 0)? console.log("Positive") : console.log("Zero") : console.log("Negative");