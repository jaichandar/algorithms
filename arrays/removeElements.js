const removeElements = (arr, ele) => {
    let i = 0;
    for (let j = 0; j < arr.length; j++) {
        if (arr[j] !== ele) {
            arr[i] = arr[j];
            i++
        }
    }
    for (let k = i; k < arr.length; k++) {
        arr[k] = '_'
    }
    return i;
}

const result = removeElements([0,1,2,2,3,0,4,2], 2);
console.log(result);