const sumOfOdd = (arr, i = 0) => {
    if (arr.length - 1 === i) {
        return arr[i];
    }

    if (arr[i] % 2 !== 0) {
        return arr[i] + sumOfOdd(arr, ++i);
    }

    return sumOfOdd(arr, ++i);
}

const result = sumOfOdd([1,2,3,4,5,6,7,8,9]);
console.log(result);