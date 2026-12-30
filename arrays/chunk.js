const chunk = (arr, k) => {
    const result = [];
    for (let i = 0; i < arr.length; i += k) {
        const value = arr.slice(i, i + k);
        result.push(value);
    }
    return result;
}


const result = chunk([0, 1, 2, 3, 3, 4, 5, 6, 7, 8, 9], 3);
console.log(result);