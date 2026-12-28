const fib = (n, i = 2, series = [0,1]) => {
    if (n === 0) return [];
    if (n === 1) return [0];

    if (n === i) {
        return series;
    }

    const value = series[i - 1] + series[i - 2];
    series.push(value);
    return fib(n, ++i, series); 
}

const result = fib(5);
console.log(result);