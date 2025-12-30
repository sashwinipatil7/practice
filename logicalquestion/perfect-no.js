
//A perfect number is a number that equals the sum of its proper divisors (excluding itself).
//For example: 6 → 1 + 2 + 3 = 6
 function isPerfectNumber(num) {

  if (num <= 1) return false; // No perfect numbers less than 2

  let sum = 0;

  // Find all divisors except the number itself
  for (let i = 1; i <= num / 2; i++) {
    if (num % i === 0) {
      sum += i;
    }
  }

  // Check if sum of divisors equals the number
  return sum === num;
}

// Example usage:
console.log(isPerfectNumber(6));   // true
console.log(isPerfectNumber(28));  // true
console.log(isPerfectNumber(12));  // false
