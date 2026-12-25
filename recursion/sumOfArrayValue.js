const sleep = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 1000)
    })
}

const sumOfArray = async (arr, i = 0) => {
    if (arr.length - 1 === i) {
        return arr[i];
    };
    await sleep();
    return arr[i] + await sumOfArray(arr, ++i);
}
sumOfArray([3,4,6,2,1,4,6,7]).then((res) => {
    console.log(res, '<== sum');
})