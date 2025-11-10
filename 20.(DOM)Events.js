// ========================
// 1. Mouse Events
// ========================
let box = document.getElementById("box");

// onclick → fires when clicked
box.onclick = function () {
  box.style.backgroundColor = "lightgreen";
  box.innerText = "Clicked!";
};

// onmouseenter → fires when mouse enters element
box.onmouseenter = function () {
  box.style.backgroundColor = "orange";
  box.innerText = "Mouse In!";
};

// ========================
// 2. Event Listener
// ========================
let btn = document.getElementById("btn");

// addEventListener (better than inline events)
btn.addEventListener("click", function () {
  alert("Button clicked using addEventListener!");
});

// "this" in event listener → refers to the element itself
btn.addEventListener("mouseover", function () {
  this.style.backgroundColor = "yellow"; // "this" = btn
});

// ========================
// 3. Keyboard Events
// ========================
let keyboardInput = document.getElementById("keyboardInput");
let keyOutput = document.getElementById("keyOutput");

// keydown → fires when key is pressed down
keyboardInput.addEventListener("keydown", function (event) {
  keyOutput.innerText = "Key Down: " + event.key;
});

// keyup → fires when key is released
keyboardInput.addEventListener("keyup", function (event) {
  keyOutput.innerText = "Key Up: " + event.key;
});

// ========================
// 4. Form Events
// ========================
let form = document.getElementById("myForm");
let formOutput = document.getElementById("formOutput");
let courseSelect = document.getElementById("courseSelect");

// Submit event → extract form data
form.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent page reload
  let formData = new FormData(form); // extract form data
  let username = formData.get("username");
  let email = formData.get("email");
  let course = formData.get("course");
  formOutput.innerText =
    `Submitted → Username: ${username}, Email: ${email}, Course: ${course}`;
});

// change event → fires when value changes (like dropdown)
courseSelect.addEventListener("change", function () {
  formOutput.innerText = "Selected Course: " + this.value;
});

// input event → fires on every keystroke/change
form.username.addEventListener("input", function () {
  formOutput.innerText = "Typing Username: " + this.value;
});
