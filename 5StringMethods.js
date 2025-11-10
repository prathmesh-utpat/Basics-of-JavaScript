// ============================
// String Methods in JavaScript
// ============================

// 1. trim() → removes extra spaces from both sides
let msg = "   Hello     ";
console.log("Original:", msg);
console.log("After trim():", msg.trim());


// 2. toUpperCase() & toLowerCase()
let a = " Nitin Vikas Rahul ";
console.log("Upper Case:", a.toUpperCase()); // Converts all letters to UPPERCASE
console.log("Lower Case:", a.toLowerCase()); // Converts all letters to lowercase


// 3. length → gives number of characters (including spaces)
console.log("Length of a:", a.length);


// 4. slice(start, end) → extracts part of a string
console.log("Slice (2, 7):", a.slice(2, 7)); // from index 2 to 6


// 5. substring(start, end) → similar to slice, but no negative index
console.log("Substring (2, 7):", a.substring(2, 7));


// 6. replace(search, newValue) → replaces first match
let text = "I love JavaScript";
console.log("Replace:", text.replace("JavaScript", "Python"));


// 7. replaceAll(search, newValue) → replaces all matches
let fruitText = "Apple, Apple, Apple";
console.log("ReplaceAll:", fruitText.replaceAll("Apple", "Mango"));


// 8. concat() → joins strings
let firstName = "Rahul";
let lastName = "Sharma";
console.log("Concat:", firstName.concat(" ", lastName));


// 9. indexOf() & lastIndexOf()
let str = "Hello World, Hello JavaScript";
console.log("indexOf 'Hello':", str.indexOf("Hello"));     // 0 (first match)
console.log("lastIndexOf 'Hello':", str.lastIndexOf("Hello")); // 13 (last match)


// 10. startsWith() & endsWith()
console.log("Starts with ' Nitin':", a.startsWith(" Nitin")); // true
console.log("Ends with 'Rahul ':", a.endsWith("Rahul "));     // true



// 11. split() → splits string into array
let names = "Amit,Rohit,Sumit";
console.log("Split by comma:", names.split(","));
