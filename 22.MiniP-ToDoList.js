// Select important elements
let btn = document.querySelector("button"); // main add button
let ul = document.querySelector("ul");      // list container
let inp = document.querySelector("input");  // input box

// ===============================
// Add New Task
// ===============================
btn.addEventListener("click", function () {
    // 1. Create a new list item (li)
    let item = document.createElement("li");

    // 2. Set text of li from input value
    item.innerText = inp.value;

    // 3. Create delete button
    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";            // button text
    delbtn.classList.add("delete");         // add class for styling/selection

    // 4. Append delete button inside li
    item.appendChild(delbtn);

    // 5. Append li inside ul
    ul.appendChild(item);

    // 6. Clear input box for next task
    inp.value = "";
});

// ===============================
// Delete Task (Event Delegation)
// ===============================
// Instead of attaching event to every button separately,
// we attach a single event listener to the <ul>.
ul.addEventListener("click", function (event) {
    // Check if the clicked element has class "delete"
    if (event.target.classList.contains("delete")) {
        // Get parent li of delete button
        let par = event.target.parentElement;
        console.log("Deleting:", par.innerText);
        par.remove(); // remove li from ul
    }
});
