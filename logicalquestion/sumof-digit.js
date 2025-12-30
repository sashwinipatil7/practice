


function sumOfDigits(num) {
  let sum = 0;
  while (num > 0) {
    let digit = num % 10; // get last digit
    sum += digit;         
    num = Math.floor(num / 10); // remove last digit
  }
  return sum;
}


let number = 1234;
console.log("Sum of digits:", sumOfDigits(number));
