// ==========================
// DOM SELECTORS IN JAVASCRIPT
// ==========================

// 1. getElementById
// ------------------
// Select element with a unique ID.
// It returns only ONE element.
let elementById = document.getElementById("myId");

// Change text color of the selected element
elementById.style.color = "blue";

// Print its text in the console
console.log("getElementById:", elementById.innerText);


// 2. getElementsByClassName
// --------------------------
// Select ALL elements that have the given class name.
// It returns a collection (like an array).
let elementsByClass = document.getElementsByClassName("myClass");

// Loop through all elements and apply changes
for (let i = 0; i < elementsByClass.length; i++) {
  elementsByClass[i].classList.add("highlight"); // Add CSS class
  console.log("getElementsByClassName:", elementsByClass[i].innerText);
}


// 3. getElementsByTagName
// ------------------------
// Select ALL elements with the given tag name (like <h2>, <p>, <div>).
let elementsByTag = document.getElementsByTagName("h2");

// Loop through all <h2> elements and change background color
for (let i = 0; i < elementsByTag.length; i++) {
  elementsByTag[i].style.backgroundColor = "yellow";
  console.log("getElementsByTagName:", elementsByTag[i].innerText);
}
