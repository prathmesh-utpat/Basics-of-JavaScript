// Select the <h1> element from the page
let h1 = document.querySelector("h1");

// Function to change color after a delay
function changecolor(color, delay, nextcolorchange) {
    setTimeout(() => {
        h1.style.color = color;  // change the color of h1
        if (nextcolorchange) nextcolorchange(); // call the next function if provided
    }, delay);
}

// Nested callbacks (color changes one by one with delay)
changecolor("red", 1000, () => {
    changecolor("orange", 1000, () => {
        changecolor("green", 1000, () => {
            changecolor("blue", 1000, () => {
                // more and more nesting if we keep adding...
            });
        });
    });
});

/*
📌 Explanation: Callback Hell

1. When we want to perform multiple async tasks (like setTimeouts),
   we call one function inside another as a "callback".

2. In this example:
   - First color changes to red
   - After 1 second, it changes to orange
   - After another second, it changes to green
   - Then to blue, and so on...

3. Problem: To manage order, we keep nesting callbacks inside callbacks.
   This creates a "pyramid shape" code structure (also called "Pyramid of Doom").

   Example:
   task1(() => {
       task2(() => {
           task3(() => {
               task4(() => { ... });
           });
       });
   });

4. This is called **Callback Hell** because:
   - Code becomes difficult to read
   - Hard to debug
   - Difficult to maintain
   - If logic is big, nesting grows very deep

👉 Solution: Use **Promises** or **async/await** to write the same logic in a cleaner way.
*/
