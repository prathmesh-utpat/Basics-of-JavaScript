// =============================
// Conditional Statements in JavaScript
// =============================

// 1. IF STATEMENT
let age = 18;
if (age >= 18) {
    console.log("You can vote ✅");
}


// 2. IF-ELSE STATEMENT
let marks = 35;
if (marks >= 40) {
    console.log("Pass 🎉");
} else {
    console.log("Fail ❌");
}


// 3. IF-ELSE IF-ELSE STATEMENT
let score = 85;
if (score >= 90) {
    console.log("Grade: A+");
} else if (score >= 75) {
    console.log("Grade: A");
} else if (score >= 50) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}


// 4. NESTED IF STATEMENT
let num = 10;
if (num > 0) {
    if (num % 2 === 0) {
        console.log("Positive Even Number");
    } else {
        console.log("Positive Odd Number");
    }
} else {
    console.log("Number is Negative");
}


// 5. SWITCH STATEMENT
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid Day");
}


