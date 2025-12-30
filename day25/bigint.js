
// how to represent bigInt number 
// 1. using n notation
let bigint1 = 9007199254740991n;
console.log(bigint1);
 console.log(typeof bigint1);

// 2. using BigInt
let bigint2 = BigInt(464656565);
console.log(bigint2);
console.log(typeof bigint2);


// console.log(10n + 10);  // not possible
console.log(56n + "54");  // will contanatination
console.log(89n + 34n);  // normal operation


