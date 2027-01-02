const evenElements = (arr) => {
    let left = 0;
    let right = arr.length - 1;
    let index = 0;
    let res = [];

    while (left < right) {
        const lEven = arr[left] % 2 === 0;
        const rEven = arr[right] % 2 === 0;

        if (lEven) {
            res[index] = arr[left];
            index++;
        }

        if (rEven) {
            res[index] = arr[right];
            index++;
        }
        left++;
        right--;
    }
    return sort(res);
}

const sort = (arr) => {
    for (let i = 0; i < arr.length - 1; i++) {
        for(let j = 0; j < arr.length - i; j++) {
            if (arr[j] > arr[j + 1]) {
                const temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

const result = evenElements([1,2,3,4,5,6,8,9,10]);
console.log(result);