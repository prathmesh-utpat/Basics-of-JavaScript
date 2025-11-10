// ✅ Creating a Promise
function getData(success) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("✅ Data received successfully!"); // Promise fulfilled
            } else {
                reject("❌ Failed to get data!"); // Promise rejected
            }
        }, 2000); // Simulating delay (2 seconds)
    });
}

// ✅ Using the Promise
console.log("Requesting data...");

getData(true) // try changing true -> false to see reject case
    .then((result) => {
        // .then() runs when promise is resolved
        console.log("Promise resolved:", result);
    })
    .catch((error) => {
        // .catch() runs when promise is rejected
        console.log("Promise rejected:", error);
    })
    .finally(() => {
        // .finally() runs no matter success or failure
        console.log("Promise finished (success or fail).");
    });

/*
📌 Explanation in Simple Words:

1. A Promise represents a value that will be available in the future.
   - It can either "resolve" (success) or "reject" (fail).

2. In the function getData():
   - After 2 seconds, it either resolves with data OR rejects with an error.

3. When we call getData(true):
   - After delay → promise resolves → .then() executes.

4. If we call getData(false):
   - After delay → promise rejects → .catch() executes.

5. .finally() always runs at the end (cleanup or ending message).

👉 Promises help us avoid "callback hell" by giving a cleaner way to handle async operations.
*/
