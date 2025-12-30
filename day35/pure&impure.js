// Pure Function
// Returns same output for same input
// Has no side effects
// Doesn't modify anything outside.
// No random or external factors.

function mul(a,b){
    return a * b;
}

console.log(mul(10, 12));
console.log(mul(20, 12));
console.log(mul(10, 22));


// Impure Function
// Impure function always return different output for same input.
// Depend on external states or variables
// may cause side effects 
// Does modify anything outside.
// Depends on external factors

let total = 0;
function addTotal(x){
    total = total + x;
    return total;
}

console.log(addTotal(10));
console.log(addTotal(20));
console.log(addTotal(50));