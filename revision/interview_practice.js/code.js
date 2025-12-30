// let sum = 0;
// let str = "Hello World"; // Example string

// for (let i = 0; str.charAt(i) !== " " && i < str.length; i++) {
//     sum = sum + 1;
// }

// //console.log(sum); // Output: 5 (length of "Hello")

// var test1 ="Hello javascript javascript";
// var test2 ="well come to fullstack development";

// //console.log(typeoftest1);
// //console.log(typeof(test1));
// console.log(test1.valueOf);
//1 to 100 print  prime number
for (let num = 2; num <= 100; num++) {
    let isPrime = true;
    
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
       // console.log(num);
    }
//string is good or bad
let str=("this is string");
let strlen =str.length;
console,log{strlen}


let iseven;
if (strLen  %2==0);{
isEven = true;
}   else{
  IsEven=
}