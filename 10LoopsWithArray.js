// ============================
// Loops with Arrays
// ============================

let fruits = ["Apple", "Banana", "Mango", "Orange"];

// 1. Using for loop
console.log("\nUsing for loop:");
for (let i = 0; i < fruits.length; i++) {
    console.log("Fruit", i, ":", fruits[i]);
}

// 2. Using while loop
console.log("\nUsing while loop:");
let j = 0;
while (j < fruits.length) {
    console.log("Fruit", j, ":", fruits[j]);
    j++;
}

// 3. Using for...of loop (best for arrays)
console.log("\nUsing for...of loop:");
for (let fruit of fruits) {
    console.log(fruit);
}

// 4. Using forEach method
console.log("\nUsing forEach method:");
fruits.forEach((fruit, index) => {
    console.log("Index", index, ":", fruit);
});


// ============================
// Nested Loops with Nested Arrays
// ============================

// Example 1: Students with marks
let students = [
    ["Prathmesh", 85, 90, 92],
    ["Rohit", 75, 80, 70],
    ["Nishant", 60, 65, 72]
];

console.log("\nStudents with Marks:");
for (let i = 0; i < students.length; i++) {
    console.log("Student:", students[i][0]);
    for (let j = 1; j < students[i].length; j++) {
        console.log("  Subject", j, ":", students[i][j]);
    }
}


// Example 2: 2D Array (Matrix)
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("\nMatrix Values:");
for (let row = 0; row < matrix.length; row++) {
    let rowData = "";
    for (let col = 0; col < matrix[row].length; col++) {
        rowData += matrix[row][col] + " ";
    }
    console.log("Row", row, ":", rowData);
}


// Example 3: Pattern with Nested Loop
console.log("\nStar Pattern:");
for (let row = 1; row <= 5; row++) {
    let stars = "";
    for (let col = 1; col <= row; col++) {
        stars += "* ";
    }
    console.log(stars);
}
