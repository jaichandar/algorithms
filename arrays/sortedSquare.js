const squareSorted = (arr) => {
    let left = 0;
    let right = arr.length - 1;
    let index = arr.length - 1;
    let res = new Array(5);

    while (left <= right) {
        const sLeft = arr[left] * arr[left];
        const sRight = arr[right] * arr[right];

        if (sLeft > sRight) {
            res[index] = sLeft;
            left++;
        } else {
            res[index] = sRight;
            right--;
        }
        index--;
    }
    return res;
}

const result = squareSorted([-4,-1,0,3,10]);
console.log(result);