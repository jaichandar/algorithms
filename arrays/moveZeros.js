const moveZeros = (arr) => {
    let i = 0;
    for (let j = 0; j < arr.length; j++) {
        const value = arr[j];

        if (value !== 0) {
            arr[i] = arr[j];
            i++;
        }
    }

    for (let k = i; k < arr.length; k++) {
        arr[k] = 0
    }
    return arr;
}

const result = moveZeros([0,1,0,3,12]);
console.log(result);