// ================================
// 1. FUNCTION SCOPE
// ================================
// Variables declared inside a function are only accessible within that function.

function functionScopeExample() {
    let a = 10; // function scoped
    console.log("Inside function, a =", a);
}
functionScopeExample();
// console.log(a); // ❌ Error: a is not defined (not accessible outside)


// ================================
// 2. BLOCK SCOPE
// ================================
// Variables declared with let/const inside { } are only accessible within that block.

{
    let b = 20; // block scoped
    const c = 30; // block scoped
    console.log("Inside block: b =", b, "c =", c);
}
// console.log(b); // ❌ Error: not accessible outside block
// console.log(c); // ❌ Error: not accessible outside block


// ================================
// 3. LEXICAL SCOPE
// ================================
// A function can access variables from its parent scope (where it was created).
// This is the foundation for closures.

let outerVar = "I am outside";

function outer() {
    let innerVar = "I am inside";

    function inner() {
        console.log(outerVar); // ✅ can access outerVar
        console.log(innerVar); // ✅ can access innerVar
    }
    inner();
}
outer();
