// Problem 6: analyzeScores
// Write a function analyzeScores that takes an array of scores (Array) as a parameter.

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

// Example Test:
analyzeScores([8, 5, 1, 3]);
