// const linearSearch = (arr, target) => {
//     for (let i = 0; i < arr.length; i++) {
//         const value = arr[i];
//         if (value === target) {
//             return i;
//         }
//     }
//     return -1;
// }

// const result = linearSearch([4,9,1,0,2], 2);
// console.log(result);

const linearSearch = (arr, target, i = 0) => {
    if (arr.length === i) {
        return -1;
    }
    const value = arr[i];
    if (value === target) {
        return i;
    }
    return linearSearch(arr, target, ++i);
}

const result = linearSearch([4,9,1,0,2], 2);
console.log(result);