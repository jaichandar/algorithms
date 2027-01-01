const merge = (arr1, arr2) => {
    let p1 = 0;
    let p2 = 0;
    let result = [];
    while (p1 < arr1.length && p2 < arr2.length) {
        if (arr1[p1] < arr2[p2]) {
            result.push(arr1[p1]);
            p1++;
        } else {
            result.push(arr2[p2]);
            p2++;
        }
    }
    return [...result, ...arr1.slice(p1), ...arr2.slice(p2)];
}

const mergeSort = (arr) => {
    if (arr.length === 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

const result = mergeSort([9,8,7,6,5,4,3,2,1]);
console.log(result);

