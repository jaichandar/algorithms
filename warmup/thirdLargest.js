const thirdLargestNumber = (arr) => {
    arr = [...new Set(arr)];
    if (arr.length < 3) {
        return 'Invalid Input';
    }
    let firstLargest = -Infinity;
    let secondLargest = -Infinity;
    let thirdLargest = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        if (value > firstLargest) {
            thirdLargest = secondLargest;
            secondLargest = firstLargest;
            firstLargest = value;
        } else if (value > secondLargest) {
            thirdLargest = secondLargest;
            secondLargest = value;
        } else if (value > thirdLargest) {
            thirdLargest = value;
        }
    }
    return thirdLargest;
}

const result = thirdLargestNumber([10, 5, 8, 20, 10, 3]);
console.log(result);