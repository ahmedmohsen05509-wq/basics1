// Problem 7: reverseArray
// Write a function reverseArray that takes an array of integers (Array) as a parameter and displays them in reverse order.

function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  console.log(reversed.join(" "));
}

// Example Test:
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
