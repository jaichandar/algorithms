const binarySearch = (arr, tar, i = 0, j = arr.length - 1) => {
    if (arr.length === i) {
        return -1;
    }
    const mid = Math.floor((i + j) / 2);
    if (arr[mid] === tar) {
        return mid;
    }
    if (tar > arr[mid]) {
        i = mid + 1;
    } else {
        j = mid - 1;
    }
    return binarySearch(arr, tar, i, j);
}

const result = binarySearch([-1,0,3,5,9,12], 9);
console.log(result);