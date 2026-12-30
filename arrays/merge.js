const merge = (arr1, arr2) => {
    const result = new Array(arr1.length + arr2.length);
    let p1 = 0;
    let p2 = 0;
    let i = 0;
    while (p1 < arr1.length || p2 < arr2.length) {
        const p1Value = arr1[p1];
        const p2Value = arr2[p2];
        if (p1Value < p2Value) {
            result[i] = p1Value;
            p1++;
            i++;
        } else {
            result[i] = p2Value;
            p2++;
            i++;
        }
    }
    return result;
}

const result = merge([1,3,5,7,8], [2,4,9,10]);
console.log(result);