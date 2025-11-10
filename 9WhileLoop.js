// ============================
// While Loop in JavaScript
// ============================

// 1. Simple Counting (1 to 5)
let i = 1;
while (i <= 5) {
    console.log("Count:", i);
    i++; // increase value to avoid infinite loop
}

// 2. Reverse Counting (10 to 1)
let j = 10;
while (j >= 1) {
    console.log("Reverse:", j);
    j--; // decrease value
}

// 3. Even Numbers (2 to 20)
let e = 2;
while (e <= 20) {
    console.log("Even:", e);
    e += 2; // add 2 each time
}

// 4. Odd Numbers (1 to 15)
let o = 1;
while (o <= 15) {
    console.log("Odd:", o);
    o += 2; // add 2 each time
}

// 5. Example with user input (prompt)
// (Uncomment if running in browser)
// let password = "";
// while (password !== "1234") {
//     password = prompt("Enter password (hint: 1234)");
// }
// alert("Correct password entered ✅");


// 6. Nested While Loop - Multiplication Table
let num = 2;
while (num <= 5) {
    console.log("\nMultiplication Table of", num);
    let mul = 1;
    while (mul <= 10) {
        console.log(num + " x " + mul + " = " + (num * mul));
        mul++;
    }
    num++;
}
