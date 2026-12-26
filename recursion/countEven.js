const countEven = (arr, i = 0, count = 0) => {
    if (arr.length === i) {
        return count;
    }
    if (arr[i] % 2 === 0) {
        count++;
    }
    return countEven(arr, ++i, count);
}

const result = countEven([1,2,4,5]);
console.log(result);