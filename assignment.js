// Route Academy - React Native Track (JS / TS)
// Assignment Solutions

// 1. Write a function getMin that takes an array as a parameter and returns the minimum value.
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

// 2. Write a function getSecondSmallest that returns the second smallest element in the array.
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

// 3. Write a function containsValue that checks if an array contains a target value ("Yes" / "No").
function containsValue(arr, target) {
  for (let num of arr) {
    if (num === target) {
      console.log("Yes");
      return;
    }
  }
  console.log("No");
}

// 4. Write a function calculateEven that calculates the sum of even numbers in the array.
function calculateEven(arr) {
  let sum = 0;
  for (let num of arr) {
    if (num % 2 === 0) {
      sum += num;
    }
  }
  return sum;
}

// 5. Write a function assignGrades that assigns grades based on the best score.
function assignGrades(scores) {
  if (scores.length === 0) return;
  let bestScore = Math.max(...scores);

  for (let i = 0; i < scores.length; i++) {
    let score = scores[i];
    let grade = "";

    if (score >= bestScore - 10) {
      grade = "A";
    } else if (score >= bestScore - 20) {
      grade = "B";
    } else if (score >= bestScore - 30) {
      grade = "C";
    } else if (score >= bestScore - 40) {
      grade = "D";
    } else {
      grade = "F";
    }

    console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
  }
}

// 6. Write a function analyzeScores that calculates the average and counts scores above, below, or equal to average.
function analyzeScores(scores) {
  if (scores.length === 0) return;

  let sum = 0;
  for (let score of scores) {
    sum += score;
  }
  let average = sum / scores.length;

  let above = 0;
  let below = 0;
  let equal = 0;

  for (let score of scores) {
    if (score > average) {
      above++;
    } else if (score < average) {
      below++;
    } else {
      equal++;
    }
  }

  console.log(`Above average: ${above}`);
  console.log(`Below average: ${below}`);
  console.log(`Equal average: ${equal}`);
}

// 7. Write a function reverseArray that displays elements in reverse order.
function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  console.log(reversed.join(" "));
}

// 8. Write a function getDistinctNumbers that displays number of distinct elements and unique numbers.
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

// 9. Write a function countGeneral that counts occurrences of every number in the array.
function countGeneral(arr) {
  let counts = {};
  for (let num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }

  for (let key in counts) {
    console.log(`${key}->${counts[key]}`);
  }
}

// 10. Write the function selectionSort that sorts an array using Selection Sort algorithm.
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

// ==========================================
// Test Execution
// ==========================================
console.log("--- Q1: getMin ---");
console.log(getMin([8, 0, 1, 5]));

console.log("\n--- Q2: getSecondSmallest ---");
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));

console.log("\n--- Q3: containsValue ---");
containsValue([8, 0, 1, 5], 1);

console.log("\n--- Q4: calculateEven ---");
console.log(calculateEven([1, 4, 2, 5, -1, 8]));

console.log("\n--- Q5: assignGrades ---");
assignGrades([40, 55, 70, 58]);

console.log("\n--- Q6: analyzeScores ---");
analyzeScores([8, 5, 1, 3]);

console.log("\n--- Q7: reverseArray ---");
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

console.log("\n--- Q8: getDistinctNumbers ---");
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);

console.log("\n--- Q9: countGeneral ---");
countGeneral([1, 2, 3, 1, 3, 6]);

console.log("\n--- Q10: selectionSort ---");
console.log(selectionSort([1, 0, 3, 6, 2, 5]));
