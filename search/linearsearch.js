const linearSearch = (arr, target) => {
    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        if (value === target) {
            return i;
        }
    }
    return -1;
}

const result = linearSearch([4,9,1,0,2], 2);
console.log(result);