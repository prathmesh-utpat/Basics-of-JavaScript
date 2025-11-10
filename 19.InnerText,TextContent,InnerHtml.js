// Select the <div> element
let demoElement = document.getElementById("demo");

// 1. innerText
// ---------------------
// Shows only the VISIBLE text on the page.
// Ignores hidden elements (like display:none).
let innerTextValue = demoElement.innerText;
document.getElementById("output1").innerText = "innerText: " + innerTextValue;

// 2. textContent
// ---------------------
// Shows ALL the text inside, including hidden text.
// Does not care if element is hidden.
let textContentValue = demoElement.textContent;
document.getElementById("output2").innerText = "textContent: " + textContentValue;

// 3. innerHTML
// ---------------------
// Shows the HTML inside (with tags).
// Includes elements like <span>, <b>, etc.
let innerHTMLValue = demoElement.innerHTML;
document.getElementById("output3").innerText = "innerHTML: " + innerHTMLValue;

// Also log to console for clear comparison
console.log("innerText:", innerTextValue);
console.log("textContent:", textContentValue);
console.log("innerHTML:", innerHTMLValue);
