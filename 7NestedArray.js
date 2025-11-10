// ============================
// Nested Arrays in JavaScript
// ============================

// Example: Students with marks in 3 subjects
let students = [
    ["Prathmesh", 85, 90, 92],
    ["Rohit", 75, 80, 70],
    ["Nishant", 60, 65, 72]
];

console.log("All Students:", students);

// Accessing nested values
console.log("First student:", students[0]);        // ["Prathmesh", 85, 90, 92]
console.log("First student's name:", students[0][0]); // "Prathmesh"
console.log("First student's first mark:", students[0][1]); // 85

// Changing a nested value
students[1][2] = 88; // Change Rohit's 2nd subject marks
console.log("After updating Rohit's marks:", students);


// ============================
// Nested Loops with Nested Arrays
// ============================

// Print all students with marks
for (let i = 0; i < students.length; i++) {
    let student = students[i];
    console.log("Student:", student[0]);
    for (let j = 1; j < student.length; j++) {
        console.log("  Mark " + j + ":", student[j]);
    }
}


// ============================
// 2D Array Example (Matrix)
// ============================

let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log("\nMatrix:", matrix);
console.log("Element at [1][2]:", matrix[1][2]); // row=1, col=2 → 6

// Traversing 2D Array
for (let row = 0; row < matrix.length; row++) {
    let rowData = "";
    for (let col = 0; col < matrix[row].length; col++) {
        rowData += matrix[row][col] + " ";
    }
    console.log("Row", row, ":", rowData);
}
