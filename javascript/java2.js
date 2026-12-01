// // even or odd
// let num = prompt("Enter a number: ");
// num = Number(num);
// if (isNaN(num)) {
//   alert("Please enter a valid number.");
// } else if (num % 2 === 0) {
//   alert("even");
// } else {
//   alert("odd");
// }


// // negive or positive 

// if (num > 0) {
//   alert("positive");
// } else if (num < 0) {
//   alert("negative");
// } else {
//   alert("zero");
// }

// // divisible by 10
// if (num % 10 === 0) {
//   alert("divisible by 10");
// } else {
//   alert("not divisible by 10");
// }

// // pass or fail
// let marks = prompt("Enter your marks: ");
// marks = Number(marks);
// if (isNaN(marks)) {
//   alert("Please enter valid marks.");
// } else if (marks >= 50) {
//   alert("You have passed.");
// } else {
//   alert("You have failed.");
// }

// // voting eligibility
// let age = prompt("Enter your age: ");
// age = Number(age);
// if (isNaN(age)) {
//   alert("Please enter your age.");
// } else if (age >= 18){
//   alert("You are eligible to vote.");
// } else {
//   alert("You are not eligible to vote.");
// }

// // greater of two numbers
// let num1 = prompt("Enter the first number: ");
// let num2 = prompt("Enter the second number: ");
// num1 = Number(num1);
// num2 = Number(num2);
// if (isNaN(num1) || isNaN(num2)) {
//   console.log("Please enter valid numbers.");
// } else if (num1 > num2) {
//   console.log(num1 + " is greater than " + num2);
// } else {
//   console.log(num2 + " is greater than " + num1);
// }

let a = 134;
if (a >= 100 && a<= 999) {
  console.log("3 digit number");
} else {
    console.log("not a 3 digit number");
}

let cp = 1000, sp = 800;
a = sp - cp;
if (a > 0) {
  console.log("profit of " + a);
} else if (a < 0) {
  console.log("loss of " + Math.abs(a));
} else {
  console.log("no profit, no loss");
}

// Driving eligibility
let age = 20;
if (age >= 18) {
  console.log("You are eligible to drive.");
} else {
  console.log("You are not eligible to drive.");
}

// negative, positive or zero
let number = -5;
if (number > 0) {
  console.log("positive");
} else if (number < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

// Positive/Negative and Even/Odd 
let num = 5;
if (num > 0) {
  console.log("positive");
} else if (num < 0) {
  console.log("negative");
} else {
  console.log("zero");
}
if (num % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
}

// Largest Number: Even/Odd and Positive/Negative
let num1 = 10, num2 = 20, num3 = 15;
let largest;

if (num1 >= num2 && num1 >= num3) {
  largest = num1;
} else if (num2 >= num1 && num2 >= num3) {
  largest = num2;
} else {
  largest = num3;
}

console.log("The largest number is: " + largest);

if (largest % 2 === 0) {
  console.log("The largest number is even.");
} else {
  console.log("The largest number is odd.");
}

// Three-Digit Even/Odd Check 
let numx = 247;
if (numx >= 100 && numx <= 999) {
  console.log("Three-digit number");
  if (numx % 2 === 0) {
    console.log("even");
  } else {
    console.log("odd");
  }
} else {
  console.log("Not a three-digit number");
}

// Leap Year or Not 
let year = 2016;
if ((year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0)) {
  console.log(year + " is a leap year.");
} else {
  console.log(year + " is not a leap year.");
}


// Triangle Validity and Type (By Sides) 
let x = 5, y = 5, z = 8;
if (x + y > z && x + z > y && y + z > x) {
  console.log("Valid triangle");
  if (x === y && y === z) {
    console.log("Equilateral triangle");
  } else if (x === y || y === z || x === z) {
    console.log("Isosceles triangle");
  } else {
    console.log("Scalene triangle");
  }
} else {
  console.log("Invalid triangle");
}


// divisible by 2 and 3 
let numberx = 18;
if (numberx % 2 === 0 && numberx % 3 === 0) {
  console.log(numberx + " is divisible by both 2 and 3.");
} else {
  console.log(numberx + " is not divisible by both 2 and 3.");
}

// Profit, Loss, or No Profit 
let costPrice = 1000, sellingPrice = 1000;
let profitOrLoss = sellingPrice - costPrice;
if (profitOrLoss > 0) {
  console.log("Profit of " + profitOrLoss);
} else if (profitOrLoss < 0) {
  console.log("Loss of " + Math.abs(profitOrLoss));
} else {
  console.log("No profit, no loss");
}

// Compare Two Numbers 
let numA = 10, numB = 20;
if (numA > numB) {
  console.log(numA + " is greater than " + numB);
} else if (numA < numB) {
  console.log(numA + " is less than " + numB);
} else {
  console.log(numA + " is equal to " + numB);
}

// Grading System 
let score = 85;
if (score >= 80) {
  console.log("A");
} else if (score >= 70) {
  console.log("B");
} else if (score >= 60) {
  console.log("C");
} else if (score < 40) {
  console.log("F");
}

// Age Category 
let ageCategory = 25;
if (ageCategory >= 0 && ageCategory <= 12) {
  console.log("Child");
} else if (ageCategory <= 17) {
  console.log("Teenager");
} else {
  console.log("Adult");
}

// Tax Rate Based on Salary 
let salary = 60000;
if (salary <= 50000) {
  console.log("Tax rate: 10%");
} else {
  console.log("Tax rate: 20%");
}

// Electricity Bill Calculator  
let unitsConsumed = 250;
let billAmount;
if (unitsConsumed <= 100) {
  billAmount = unitsConsumed * 5;
} else if (unitsConsumed <= 200) {
  billAmount = 500 + (unitsConsumed - 100) * 6;
} else {
  billAmount = 500 + (unitsConsumed - 200) * 7;
}
console.log("Electricity bill amount: " + billAmount);


// Student Division by Marks 
let marks = 48;
if (marks >= 60) {
  console.log("First Division");
} else if (marks >= 45) {
  console.log("Second Division");
} else if (marks >= 33) {
  console.log("Third Division");
} else {
  console.log("Fail");
}

// Temperature Check 
let temperature = 30;
if (temperature < 20) {
  console.log("Cold");
} else if (temperature < 35) {
  console.log("Warm");
} else {
  console.log("Hot");
}

// Digit Count

let numberToCheck = 145;
if (numberToCheck >= 0 && numberToCheck <= 9) {
  console.log("1 digit");
} else if (numberToCheck >= 10 && numberToCheck <= 99) {
  console.log("2 digits");
} else if (numberToCheck >= 100 && numberToCheck <= 999) {
  console.log("3 digits");
} else if (numberToCheck >= 1000 && numberToCheck <= 9999) {
  console.log("4 digits");
} else {
  console.log("5 or more digits");
}


// 5. Ternary Operator //

// Even or Odd 
let numberToCheck2 = 7;
let result = (numberToCheck2 % 2 === 0) ? "Even" : "Odd";
console.log(numberToCheck2 + " is " + result);

// Adult or Minor
let ageToCheck = 20;
let personType = (ageToCheck >= 18) ? "Adult" : "Minor";
console.log("You are a " + personType);

// Greater Number
let num1ToCompare = 10, num2ToCompare = 20;
let greaterNumber = (num1ToCompare > num2ToCompare) ? num1ToCompare : num2ToCompare;
console.log("The greater number is: " + greaterNumber);

// Pass or Fail
let marksToCheck = 45;
let passOrFail = (marksToCheck >= 50) ? "Pass" : "Fail";
console.log("You have " + passOrFail);

// Maximum of Three Numbers 
let numh1 = 10, numh2 = 20, numh3 = 30;
let maxNumber = (numh1 >= numh2 && numh1 >= numh3) ? numh1 : (numh2 >= numh1 && numh2 >= numh3) ? numh2 : numh3;
console.log("The maximum number is: " + maxNumber);


// Nested Ternary Operator

// age group
let ageGroup12 = 65;
let ageCategoryxy = (ageGroup12 <= 12) ? "Child" : (ageGroup12 <= 18) ? "Teenager" : (ageGroup12 >= 60) ? "Senior Citizen" : "Adult";
console.log("You are a " + ageCategoryxy);

// Absolute Value
let numberToCheck3 = -15;
let absoluteValue = (numberToCheck3 < 0) ? -numberToCheck3 : numberToCheck3;
console.log("The absolute value is: " + absoluteValue);

// Divisible by 2
let numberToCheck4 = 10;
let divisibleBy2 = (numberToCheck4 % 2 === 0) ? "Divisible by 2" : "Not divisible by 2";
console.log(numberToCheck4 + " is " + divisibleBy2);
