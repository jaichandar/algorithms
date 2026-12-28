var tribonacci = function(n) {
    const series = [0,1,1];
    for (let i = 3; i <= n; i++) {
        const value = series[i - 1] + series[i - 2] + series[i - 3];
        series.push(value);
    }

    return series[n];
};