
// ================================
// Objects in JavaScript - simple & explained
// ================================


const student = {
  name: "prathmesh", // key: value pair (string)
  age: 21,           // number
  marks: 94          // number
};
console.log("Initial student object:", student); // shows the whole object


// --------- 1) Get value from object ----------
// Dot notation (most common)
console.log("Name :", student.name); // "prathmesh"

// Bracket notation (needed when key is dynamic or not a valid identifier)
console.log("Age (bracket):", student["age"]); // 21

// Dynamic key example:
let key = "marks";
console.log("Marks (dynamic):", student[key]); // 94


// --------- 2) Add / Update / Delete properties ----------
// Add a new property
student.city = "Pune";
console.log("After adding city:", student);

// Update an existing property
student.marks = student.marks + 1; // increase marks by 1
console.log("After increasing marks:", student);

// Delete a property
delete student.age;
console.log("After deleting age property:", student); // age no longer exists


// Check if property exists
console.log("age in student?", "age" in student); // false
console.log("name in student?", "name" in student); // true


// --------- 3) Nested object (object inside object) ----------
const classroom = {
  name: "10A",
  teacher: {
    name: "Mrs. Sharma",
    subject: "Mathematics"
  },
  // students is an array of objects (next section)
  students: [
    { name: "Prathmesh", marks: 85 },
    { name: "Rohit", marks: 75 }
  ]
};

// Access nested values
console.log("Teacher name:", classroom.teacher.name); // "Mrs. Sharma"

// Optional chaining (safe access) - avoids error if path doesn't exist
console.log("Principal name:", classroom.principal?.name); // undefined (no error)



// --------- 4) Array of objects (useful for lists) ----------
const studentsArray = [
  { name: "Amit", marks: 90 },
  { name: "Rohit", marks: 78 },
  { name: "Nishant", marks: 65 }
];

console.log("Students array:", studentsArray);
// Access first student's marks:
console.log("First student marks:", studentsArray[0].marks); // 90


// --------- 5) Loops and math operations on object properties ----------
// Example: Add 5 grace marks to every student and compute average

// Using a simple for loop
let total = 0;
for (let i = 0; i < studentsArray.length; i++) {
  studentsArray[i].marks += 5;       // math operation on object property
  total += studentsArray[i].marks;   // accumulate marks
}
console.log("After adding 5 grace marks:", studentsArray);

// Calculate average
let average = total / studentsArray.length; // careful: divide by number of students
console.log("Average marks:", average); // numeric result


// Using array methods (map + reduce) — modern and concise
const boosted = studentsArray.map(s => ({ ...s, marks: s.marks + 2 })); // create new array
const sum = boosted.reduce((acc, s) => acc + s.marks, 0);
console.log("Boosted students (map):", boosted);
console.log("Sum of boosted marks:", sum);


// --------- 6) Methods inside objects (functions that use `this`) ----------
const person = {
  name: "Rahul",
  age: 20,
  greet() { // shorthand method syntax
    console.log("Hello, I'm " + this.name); // `this` refers to person object
  }
};
person.greet(); // calls the method


// --------- 7) Copying objects (shallow copy) ----------
const original = { name: "X", meta: { id: 1 } };

// Shallow copy with spread
const copyShallow = { ...original };
copyShallow.name = "Y"; // changes only the copy's name
console.log("original:", original);
console.log("copyShallow:", copyShallow);

// But nested objects are shared (shallow) — changing nested property affects both:
copyShallow.meta.id = 99;
console.log("After modifying nested id:");
console.log("original.meta.id:", original.meta.id);     // 99 -> changed too
console.log("copyShallow.meta.id:", copyShallow.meta.id); // 99

// If you need a deep copy you must use structuredClone (modern) or JSON methods
// e.g. const deep = structuredClone(original); (not in all environments) 
// or: const deep = JSON.parse(JSON.stringify(original)); // loses functions, non-JSON values


// --------- 8) Iterating object properties ----------
const obj = { a: 1, b: 2, c: 3 };

// for...in (older, iterates keys)
for (let prop in obj) {
  console.log("for..in key:", prop, "value:", obj[prop]);
}

// Object.keys / values / entries + for..of (more modern)
for (let [k, v] of Object.entries(obj)) {
  console.log("entry:", k, v);
}


// --------- 9) Useful built-in helpers ----------
const sample = { x: 10, y: 20 };
console.log("Keys:", Object.keys(sample));     // ["x","y"]
console.log("Values:", Object.values(sample)); // [10,20]
console.log("Entries:", Object.entries(sample)); // [["x",10],["y",20]]

// freeze to prevent modifications
const locked = Object.freeze({ p: 1 });
// locked.p = 2; // silently fails in non-strict mode or throws in strict mode
console.log("locked.p:", locked.p);


// --------- 10) Const objects - can modify contents but not reassign ----------
const arr = [1, 2, 3];
arr.push(4);           // allowed
console.log("const array after push:", arr);
// arr = [];           // ❌ not allowed (would throw) - cannot reassign a const bin
