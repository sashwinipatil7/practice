function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i; // result = result * i
  }
  return result;
}

let number = 7;
console.log("Factorial of " + number + " is " + factorial(number));


