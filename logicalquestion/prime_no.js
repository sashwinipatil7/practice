


// function checkPrime(num) {
//   if (num <= 1) {
//     return false;
//   }

//   for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//       return false;
//     }
//   }
//   return true;
// }
// for (let i = 1; i <= 10; i++) {
//   if (checkPrime(i)) {
//     console.log(i);
//   }
// // }

function isPrime(num) {
  if (num <= 1) {
    return false; // Numbers <= 1 are not prime
  }

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false; // Found a divisor, so not prime
    }
  }
  return true; // No divisors found, so prime
}

let number = 6;
if (isPrime(number)) {
  console.log(number + " is a prime number");
} else {
  console.log(number + " is not a prime number");
}