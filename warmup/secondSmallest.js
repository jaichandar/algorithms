const secondSmallest = (arr) => {
    let smallest = Infinity;
    let secondSmallest = Infinity;
    
    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        if (value < smallest) {
            secondSmallest = smallest;
            smallest = value;
        } else if (value < secondSmallest && value !== smallest) {
            secondSmallest = value;
        }
    }
    if (secondSmallest === Infinity) {
        return 'No Second Smallest';
    } else {
        return secondSmallest;
    }
}

const testCases = [
  [10, 5, 8, 20, 3],
  [12, 4, 7, 2, 9],
  [1, 2, 3, 4, 5],
  [5, 5, 3, 3, 1],
  [10, 10, 20, 30, 40],
  [-10, -5, -20, 0, 5],
  [100, 50, 25, 75, 10],
  [7, 7, 7, 3, 3, 1],
  [2, 1],
  [5, 5, 5, 5]
];

for (let i = 0; i < testCases.length; i++) {
    const result = secondSmallest(testCases[i]);
    console.log(result)
}
