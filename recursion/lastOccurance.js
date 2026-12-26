const lastOccurance = (arr, ele, i = arr.length - 1) => {
    if (i <= 0) {
        return -1;
    }

    if (arr[i] === ele) {
        return i;
    }

    return lastOccurance(arr, ele, --i);
}

const result = lastOccurance([1,2,3,2], 3);
console.log(result);