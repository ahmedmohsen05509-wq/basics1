// Problem 10: selectionSort
// Write the function selectionSort that takes an array (Array) as a parameter and sorts it.

function selectionSort(arr) {
  let sortedArr = [...arr];
  let n = sortedArr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (sortedArr[j] < sortedArr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      let temp = sortedArr[i];
      sortedArr[i] = sortedArr[minIndex];
      sortedArr[minIndex] = temp;
    }
  }

  return sortedArr;
}

// Example Test:
console.log(selectionSort([1, 0, 3, 6, 2, 5]));
