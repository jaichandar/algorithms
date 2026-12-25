const factorial = (n) => {
    const values = [];
    for (let i = n; i >= 1; i--){
        values.push(i);
    }
    const result = fact(values);
    return result;
}

const fact = (arr, i = 0) => {
    if (arr.length - 1 === i) {
        return arr[i];
    }

    return arr[i] * fact(arr, ++i);
}

const result = factorial(10);
console.log(result);