// Problem 9: countGeneral
// Modify the function to count General occurrences of every number in the array.

function countGeneral(arr) {
  let counts = {};
  for (let num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }

  for (let key in counts) {
    console.log(`${key}->${counts[key]}`);
  }
}

// Example Test:
countGeneral([1, 2, 3, 1, 3, 6]);
