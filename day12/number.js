let test1 = 10;

var test2 = 21.5;

var test3 = 1.5e7;

var test4 = -51.5;

console.log(typeof test1);
console.log(typeof test2);
console.log(typeof test4);
console.log(typeof test3);

// to work with the number JS is providing below methods.

// 1. number to string 
var test5 = test1.toString();
console.log(typeof test5);

// 2. to get the value of number.
console.log(test2.valueOf());

//3. compare the numbers 
console.log(test1 == test2);

var test6 = '10';
console.log(test1 == test6); // true // will compare only values
console.log(test1 === test6); // false // will compare values with data types as well


// 4. Concatination of number with string
// var test7 = 10 + 10; // 20 // becoz both operands are numbers
var test7 = 10 + '10'; // 1010 // bcoz one operand is string so will do concatination
console.log(test7);


// 5. Substrction of numbers with string 
// var test8 = 10 - 10; // 0 
var test8 = 10 - '10'; // 0 // in case of substraction string will be convert to number
console.log(test8);


var test9 = 50 - 'abc';
console.log(test9); // NaN (Not a Number) bcoz not able to convert abc string to number 

var test10 = 'xyz' - 100;
console.log(test9); // NaN (Not a Number) bcoz not able to convert xyz string to number 

var test11 = 10 + '10' + 10;
console.log(test11); // once we get the string as any oprand it will convert number to string first then will do the concatination

var test12 = 10 + 20 + '10' + 10;
console.log(test12); 
// if we get both operand as number it will do the addition first then will do the concatination

var test13 = 10 + 20 + '10' + 10 + 10 + 10;
console.log(test13); 
// once we do the concatination of number and string then rest all number and string will be considered as string. 

var test14 = '10'- '4';
console.log(test14); 
// when we substract the number or string JS will try to convert it to number 