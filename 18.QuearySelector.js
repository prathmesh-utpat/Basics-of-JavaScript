// ===============================
// MODERN DOM SELECTORS
// ===============================

// 1. querySelector (select by ID)
// -------------------------------
// Selects the FIRST element that matches the CSS selector.
// Here, "#uniqueId" means ID = "uniqueId"
let elementById = document.querySelector("#uniqueId");

// Change color of the selected element
elementById.style.color = "blue";

// Print its text in the console
console.log("querySelector by ID:", elementById.innerText);


// 2. querySelector (select by Class)
// ----------------------------------
// Selects the FIRST element with class = "myClass"
let firstClassElement = document.querySelector(".myClass");

// Change text style
firstClassElement.style.fontSize = "20px";

// Print its text
console.log("querySelector by Class:", firstClassElement.innerText);


// 3. querySelector (select by Tag)
// --------------------------------
// Selects the FIRST <h2> element
let firstHeading = document.querySelector("h2");

// Change background color
firstHeading.style.backgroundColor = "yellow";

// Print its text
console.log("querySelector by Tag:", firstHeading.innerText);


// 4. querySelectorAll (select ALL elements with class)
// ----------------------------------------------------
// Selects ALL elements with class = "myClass"
// Returns a NodeList (like an array)
let allClassElements = document.querySelectorAll(".myClass");

// Loop through all class elements and apply changes
allClassElements.forEach((element, index) => {
  element.classList.add("highlight"); // Add CSS class
  console.log(`querySelectorAll by Class [${index}]:`, element.innerText);
});


// 5. querySelectorAll (select ALL elements by Tag)
// ------------------------------------------------
// Selects ALL <h2> elements
let allHeadings = document.querySelectorAll("h2");

// Loop through all <h2> elements
allHeadings.forEach((heading, index) => {
  heading.style.border = "1px solid red"; // Add border
  console.log(`querySelectorAll by Tag [${index}]:`, heading.innerText);
});
