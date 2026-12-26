const countOdd = (arr, i = 0, count = 0) => {
    if (arr.length === i) {
        return count;
    }

    if (arr[i] % 2 !== 0) {
        count++;
    }

    return countOdd(arr, ++i, count);
}

const result = countOdd([1,2,4,5,9]);
console.log(result);