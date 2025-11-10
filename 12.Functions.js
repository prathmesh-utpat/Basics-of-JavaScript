// ===============================
// FUNCTIONS IN JAVASCRIPT
// ===============================

// 1. Basic Syntax
function print1to5() {
    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }
}
print1to5(); // calls the function


// 2. Roll a Dice (always between 1–6)
function rollDice() {
    // Math.random() → gives random number between 0 and 1
    // Multiply by 6 → range becomes 0 to 5.999
    // floor() → 0 to 5
    // +1 → 1 to 6
    let rand = Math.floor(Math.random() * 6) + 1;
    console.log("Dice rolled:", rand);
}
rollDice();


// 3. Function with Arguments
function sum(a, b) {
    console.log("Sum is:", a + b);
}
sum(10, 10);  // 20


// 4. Average of 3 Numbers

// Also missing closing parenthesis in avg(10,10,10;

function avg(a, b, c) {
    console.log("Average is:", (a + b + c) / 3);
}
avg(10, 10, 10); // 10


// 5. Using Return Keyword
// return → sends value back to the caller instead of just printing

function multiply(x, y) {
    return x * y;  // function ends here and gives back a result
}

let result = multiply(5, 4);  // stores the returned value
console.log("Multiply result:", result); // 20

// Note: console.log() only displays, return actually gives the value
// so we can store it, pass it, or use in another expression

console.log("Double of result:", result * 2); // 40
