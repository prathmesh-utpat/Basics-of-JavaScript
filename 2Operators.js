// ============================
// JavaScript Operators
// ============================

// 1. Arithmetic Operators
let a = 10;
let b = 3;

console.log("Arithmetic Operators:");
console.log("a + b =", a + b);   // Addition (10 + 3 = 13)
console.log("a - b =", a - b);   // Subtraction (10 - 3 = 7)
console.log("a * b =", a * b);   // Multiplication (10 * 3 = 30)
console.log("a / b =", a / b);   // Division (10 / 3 = 3.333..)
console.log("a % b =", a % b);   // Modulus (remainder) (10 % 3 = 1)
console.log("a ** b =", a ** b); // Exponentiation (10^3 = 1000)


// 2. Assignment Operators
let x = 5;
console.log("\nAssignment Operators:");
console.log("x =", x);       // Simple assignment
x += 3; // same as x = x + 3
console.log("x += 3:", x);
x -= 2; // same as x = x - 2
console.log("x -= 2:", x);
x *= 4; // same as x = x * 4
console.log("x *= 4:", x);
x /= 2; // same as x = x / 2
console.log("x /= 2:", x);
x %= 3; // same as x = x % 3
console.log("x %= 3:", x);
x **= 2; // same as x = x ** 2
console.log("x **= 2:", x);


// 3. Comparison Operators
let p = 10, q = "10";
console.log("\nComparison Operators:");
console.log("p == q:", p == q);   // Equal (checks value only) → true
console.log("p === q:", p === q); // Strict Equal (checks value + type) → false
console.log("p != q:", p != q);   // Not equal (value only) → false
console.log("p !== q:", p !== q); // Strict not equal (value + type) → true
console.log("p > 5:", p > 5);     // Greater than
console.log("p < 5:", p < 5);     // Less than
console.log("p >= 10:", p >= 10); // Greater than or equal
console.log("p <= 5:", p <= 5);   // Less than or equal


// 4. Logical Operators
let cond1 = true;
let cond2 = false;
console.log("\nLogical Operators:");
console.log("cond1 && cond2:", cond1 && cond2); // AND → true if both true
console.log("cond1 || cond2:", cond1 || cond2); // OR → true if at least one true
console.log("!cond1:", !cond1);                 // NOT → reverses boolean


// 8. Increment & Decrement Operators
let num = 5;
console.log("\nIncrement & Decrement:");
console.log("num++:", num++); // Post-increment → returns old value (5), then increases
console.log("After num++:", num); // Now num = 6
console.log("++num:", ++num); // Pre-increment → increases first, then returns (7)

console.log("num--:", num--); // Post-decrement → returns old value (7), then decreases
console.log("After num--:", num); // Now num = 6
console.log("--num:", --num); // Pre-decrement → decreases first, then returns (5)

