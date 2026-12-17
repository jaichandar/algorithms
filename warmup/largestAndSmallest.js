const largestAndSmallest = (arr) => {
    let largest = -Infinity;
    let smallest = Infinity;

    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];

        if (value > largest) {
            largest = value;
        }
        if (value < smallest) {
            smallest = value;
        }
    }

    return { largest, smallest }
}

const testCases = [
    [10, 5, 8, 20, 3],
    [12, 4, 7, 2, 9],
    [1, 2, 3, 4, 5],
    [50, 40, 30, 20, 10],
    [5, 5, 5, 5],
    [-10, -5, -20, 0, 5],
    [-100, -50, -25, -75],
    [100],
    [2, 1],
    [7, 7, 7, 3, 3, 1],
    [100, 500, 200, 1000, 50],
    [0, -1, 1, -2, 2],
    [999, 9999, 99, 99999, 9],
    [-5, -5, -5, -5],
    [25, -25, 0, 100, -100]
];

for (let i = 0; i < testCases.length; i++) {
    const result = largestAndSmallest(testCases[i]);
    console.log(result);
}