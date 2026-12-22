// Problem 5: assignGrades
// Write a function assignGrades that takes an array of student scores (Array) as a parameter.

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

// Example Test:
assignGrades([40, 55, 70, 58]);
