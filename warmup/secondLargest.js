const secondLargest = (arr) => {
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        if (value > largest) {
            secondLargest = largest;
            largest = value;
        } else if (value > secondLargest && value !== largest) {
            secondLargest = value;
        }
    }
}

const result = secondLargest([10, 5, 8, 20, 3]);
console.log(result);