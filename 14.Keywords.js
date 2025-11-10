// ===========================================
// 1. THIS keyword (in Objects & Functions)
// ===========================================

const person = {
    name: "Prathmesh",
    age: 21,
    greet: function () {
        console.log("Hello, my name is " + this.name);
        // "this" refers to the current object (person)
    }
};

person.greet(); // Hello, my name is Prathmesh

// Outside object, "this" depends on context
console.log(this); // In browser: refers to Window object


// ===========================================
// 2. TRY & CATCH (Error Handling)
// ===========================================

try {
    // risky code
    let x = y + 1; // ❌ y is not defined → error
    console.log(x);
} catch (error) {
    // if error happens, code here runs
    console.log("Something went wrong:", error.message);
}

console.log("Program continues after error handling...");


// ===========================================
// 3. ARROW FUNCTIONS (ES6 Feature)
// ===========================================

// Normal function
function add(a, b) {
    return a + b;
}

// Arrow function (shorter syntax)
const addArrow = (a, b) => a + b;

console.log("Normal:", add(2, 3));     // 5
console.log("Arrow:", addArrow(2, 3)); // 5

// Arrow functions don’t have their own "this"
const obj = {
    value: 42,
    normalFn: function () {
        console.log("Normal:", this.value); // works
    },
    arrowFn: () => {
        console.log("Arrow:", this.value); // ❌ undefined (takes from outer scope)
    }
};

obj.normalFn();
obj.arrowFn();


// ===========================================
// 4. setTimeout (run code once after delay)
// ===========================================

console.log("Start");

setTimeout(() => {
    console.log("This runs after 2 seconds");
}, 2000); // 2000ms = 2s

console.log("End (but timeout still waiting)...");


// ===========================================
// 5. setInterval (run code repeatedly)
// ===========================================

let count = 1;
let intervalId = setInterval(() => {
    console.log("Message no.", count);
    count++;

    if (count > 5) {
        clearInterval(intervalId); // stop after 5 times
        console.log("Interval stopped ✅");
    }
}, 1000); // runs every 1 second
