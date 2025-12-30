 test1 = "Hello how are you"; // Declare global variable

function getData() {
    // Function scope

    test1 = "hello Radhika"; // Reassign global variable (OK)
    test2 = 500; 

    // console.log(t1); // t1 is not declared anywhere

    if (test2 === 500) {
        let test3 = true; // Block-scoped variable
        console.log("Inside if block:");
        console.log("test1:", test1); // "hello Radhika"
        console.log("test2:", test2); // 500
        console.log("test3:", test3); // true
    }

    console.log("Inside function:");
    console.log("test1:", test1); // "hello Radhika"
    console.log("test2:", test2); // 500
    // console.log("test3:", test3); //  Error: test3 is block-scoped
}

getData();

console.log("Outside function:");
console.log("test1:", test1); // "hello Radhika"
// console.log("test2:", test2); // ✅ Accessible, but bad practice (implicit global)
// console.log("test3:", test3); //  Error: test3 is not defined


// 🔍 Explanation:
// Variable	Scope	Behavior
// test1	Global	Reassigned inside function; reflects globally
// test2	Implicit Global	Created without let/var/const – becomes global (bad practice)
// test3	Block	Declared with let inside if block – not accessible outside the block
// ✅ Best Practices:
// Always use let, const, or var to declare variables.

// Avoid creating implicit globals like test2 = 500.

// Use const for values that don’t change, let otherwise.

// Be cautious with block scope (let / const) inside if or loops.

