// Problem 4: calculateEven
// Write a function calculateEven that takes an array (Array) as a parameter for the function and calculates the sum of even numbers in the array.

function calculateEven(arr) {
  let sum = 0;
  for (let num of arr) {
    if (num % 2 === 0) {
      sum += num;
    }
  }
  return sum;
}

// Example Test:
console.log(calculateEven([1, 4, 2, 5, -1, 8])); // Output: 14
