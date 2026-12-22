// Problem 2: getSecondSmallest
// Write a function getSecondSmallest that takes an array (Array) as a parameter and returns the second smallest element in the array.

function getSecondSmallest(arr) {
  if (arr.length < 2) return null;
  let min = Infinity;
  let secondMin = Infinity;

  for (let num of arr) {
    if (num < min) {
      secondMin = min;
      min = num;
    } else if (num < secondMin && num !== min) {
      secondMin = num;
    }
  }
  return secondMin;
}

// Example Test:
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2])); // Output: 1
