import 'dart:math';

// Route Academy - React Native / Dart Solutions for Assignment

// 1. getMin
int? getMin(List<int> arr) {
  if (arr.isEmpty) return null;
  int minVal = arr[0];
  for (int num in arr) {
    if (num < minVal) minVal = num;
  }
  return minVal;
}

// 2. getSecondSmallest
int? getSecondSmallest(List<int> arr) {
  if (arr.length < 2) return null;
  double minVal = double.infinity;
  double secondMin = double.infinity;

  for (int num in arr) {
    if (num < minVal) {
      secondMin = minVal;
      minVal = num.toDouble();
    } else if (num < secondMin && num != minVal) {
      secondMin = num.toDouble();
    }
  }
  return secondMin.toInt();
}

// 3. containsValue
void containsValue(List<int> arr, int target) {
  if (arr.contains(target)) {
    print("Yes");
  } else {
    print("No");
  }
}

// 4. calculateEven
int calculateEven(List<int> arr) {
  int sum = 0;
  for (int num in arr) {
    if (num % 2 == 0) sum += num;
  }
  return sum;
}

// 5. assignGrades
void assignGrades(List<int> scores) {
  if (scores.isEmpty) return;
  int bestScore = scores.reduce(max);

  for (int i = 0; i < scores.length; i++) {
    int score = scores[i];
    String grade;

    if (score >= bestScore - 10) {
      grade = 'A';
    } else if (score >= bestScore - 20) {
      grade = 'B';
    } else if (score >= bestScore - 30) {
      grade = 'C';
    } else if (score >= bestScore - 40) {
      grade = 'D';
    } else {
      grade = 'F';
    }

    print('Student ${i + 1} score is $score and grade is $grade');
  }
}

// 6. analyzeScores
void analyzeScores(List<int> scores) {
  if (scores.isEmpty) return;

  double sum = scores.reduce((a, b) => a + b).toDouble();
  double avg = sum / scores.length;

  int above = 0, below = 0, equal = 0;

  for (int score in scores) {
    if (score > avg) {
      above++;
    } else if (score < avg) {
      below++;
    } else {
      equal++;
    }
  }

  print('Above average: $above');
  print('Below average: $below');
  print('Equal average: $equal');
}

// 7. reverseArray
void reverseArray(List<int> arr) {
  print(arr.reversed.join(' '));
}

// 8. getDistinctNumbers
void getDistinctNumbers(List<int> arr) {
  List<int> distinct = [];
  for (int num in arr) {
    if (!distinct.contains(num)) {
      distinct.add(num);
    }
  }

  print('The number of distinct numbers is ${distinct.length}');
  print('The distinct numbers are: ${distinct.join(' ')}');
}

// 9. countGeneral
void countGeneral(List<int> arr) {
  Map<int, int> counts = {};
  for (int num in arr) {
    counts[num] = (counts[num] ?? 0) + 1;
  }

  counts.forEach((key, value) {
    print('$key->$value');
  });
}

// 10. selectionSort
List<int> selectionSort(List<int> arr) {
  List<int> sortedArr = List.from(arr);
  int n = sortedArr.length;

  for (int i = 0; i < n - 1; i++) {
    int minIndex = i;
    for (int j = i + 1; j < n; j++) {
      if (sortedArr[j] < sortedArr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex != i) {
      int temp = sortedArr[i];
      sortedArr[i] = sortedArr[minIndex];
      sortedArr[minIndex] = temp;
    }
  }

  return sortedArr;
}

void main() {
  print("--- Q1: getMin ---");
  print(getMin([8, 0, 1, 5]));

  print("\n--- Q2: getSecondSmallest ---");
  print(getSecondSmallest([1, 9, 0, 5, 4, 2]));

  print("\n--- Q3: containsValue ---");
  containsValue([8, 0, 1, 5], 1);

  print("\n--- Q4: calculateEven ---");
  print(calculateEven([1, 4, 2, 5, -1, 8]));

  print("\n--- Q5: assignGrades ---");
  assignGrades([40, 55, 70, 58]);

  print("\n--- Q6: analyzeScores ---");
  analyzeScores([8, 5, 1, 3]);

  print("\n--- Q7: reverseArray ---");
  reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  print("\n--- Q8: getDistinctNumbers ---");
  getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);

  print("\n--- Q9: countGeneral ---");
  countGeneral([1, 2, 3, 1, 3, 6]);

  print("\n--- Q10: selectionSort ---");
  print(selectionSort([1, 0, 3, 6, 2, 5]));
}
