// Problem 1: getMin
// Write a function getMin that takes an array (Array) as a parameter for the function and returns the minimum value of the array.

function getMin(arr) {
  if (arr.length === 0) return null;
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

// Example Test:
console.log(getMin([8, 0, 1, 5])); // Output: 0
