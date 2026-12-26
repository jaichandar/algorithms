const checkExist = (arr, ele, i = 0) => {
    if (arr.length === i) {
        return false;
    }

    if (arr[i] === ele) {
        return true;
    }

    return checkExist(arr, ele, ++i);
}

const result = checkExist([1,2,3], 10);
console.log(result);