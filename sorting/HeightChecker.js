const heightChecker = (heights) => {
    let n = heights.length;
    let expected = [...heights];
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (expected[j] > expected[j + 1]) {
                const temp = expected[j];
                expected[j] = expected[j + 1];
                expected[j + 1] = temp;
            }
        }
    }
    let k = 0;
    for (let i = 0; i < heights.length; i++) {
        const hValue = heights[i];
        const eValue = expected[i];
        if (hValue !== eValue) {
            k++;
        }
    }
    return k;
}

const result = heightChecker([1,2,3,4,5])
console.log(result);