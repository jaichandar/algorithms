const reverseString = (arr) => {
    let i = 0;
    let j = arr.length - 1;

    while (i < j) {
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }
    return arr;
}

const result = reverseString(["H","a","n","n","a","h"]);
console.log(result);