const sleep = () => {
    return new Promise((res) => {
        setTimeout(() => {
            res();
        }, 1000)
    })
}

const smallest = async (arr, i = 0, small = Infinity) => {
    if (arr.length === i) {
        return small;
    }
    const value = arr[i];
    if (value < small) {
        small = value;
    }
v
    return await smallest(arr, ++i, small);
}

const result = smallest([10,20,5]).then((res) => console.log(res));
console.log(result);