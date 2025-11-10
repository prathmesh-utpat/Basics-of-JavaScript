// ============================
// For Loops in JavaScript
// ============================

// 1. Simple Count (1 to 5)
for (let i = 1; i <= 5; i++) {
    console.log("Count:", i);
}

// 2. Reverse Count (10 to 1)
for (let j = 10; j >= 1; j--) {
    console.log("Reverse:", j);
}

// 3. Odd Numbers (1 to 15)
for (let k = 1; k <= 15; k = k + 2) {
    console.log("Odd:", k);
}

// 4. Even Numbers (2 to 20)
for (let e = 2; e <= 20; e = e + 2) {
    console.log("Even:", e);
}


// ============================
// Nested Loops
// ============================

// Example 1: Multiplication Table (2 to 5)
for (let num = 2; num <= 5; num++) {
    console.log("\nMultiplication Table of", num);
    for (let mul = 1; mul <= 10; mul++) {
        console.log(num + " x " + mul + " = " + (num * mul));
    }
}


// Example 2: Printing a Pattern (Stars)
console.log("\nStar Pattern:");
for (let row = 1; row <= 5; row++) {
    let stars = "";
    for (let col = 1; col <= row; col++) {
        stars += "* ";
    }
    console.log(stars);
}
/*
Output:
* 
* * 
* * * 
* * * * 
* * * * *
*/


// Example 3: 2D Array with Nested Loop
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("\nMatrix Values:");
for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
        console.log("Row", row, "Col", col, "=", matrix[row][col]);
    }
}
