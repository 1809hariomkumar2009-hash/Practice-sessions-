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