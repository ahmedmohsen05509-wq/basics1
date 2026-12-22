// Problem 8: getDistinctNumbers
// Write a function getDistinctNumbers that takes an array of numbers (Array) as a parameter.

function getDistinctNumbers(arr) {
  let distinct = [];
  for (let num of arr) {
    if (!distinct.includes(num)) {
      distinct.push(num);
    }
  }

  console.log(`The number of distinct numbers is ${distinct.length}`);
  console.log(`The distinct numbers are: ${distinct.join(" ")}`);
}

// Example Test:
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
