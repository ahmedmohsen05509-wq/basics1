// Problem 3: containsValue
// Write a function containsValue that takes an array (Array) and a target value as parameters.
// The function should check if the array contains the specific value; if it is in the array print "Yes", if it's not print "No".

function containsValue(arr, target) {
  for (let num of arr) {
    if (num === target) {
      console.log("Yes");
      return;
    }
  }
  console.log("No");
}

// Example Test:
containsValue([8, 0, 1, 5], 1); // Output: Yes
