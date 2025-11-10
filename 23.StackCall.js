// Function definition of hello
function hello() {
    console.log("hello");
}

// Function definition of demo
function demo() {
    // When demo() is called, this line will call hello()
    hello();
}

// Execution starts from here
demo();  

/*
📌 Call Stack Explanation Step by Step:

1. The program starts executing.
2. `demo()` is called → so `demo` function is pushed to the call stack.
   Call Stack: [demo]

3. Inside `demo()`, we call `hello()` → so `hello` function is pushed on top of the stack.
   Call Stack: [demo, hello]

4. `hello()` executes → prints "hello" → then finishes and is popped from the stack.
   Call Stack after hello: [demo]

5. After `hello()` finishes, control goes back to `demo()`.
   `demo()` finishes execution → popped from the stack.
   Call Stack: []

6. Program ends → Call Stack is empty.
*/
