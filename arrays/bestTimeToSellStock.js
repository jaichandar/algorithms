const maxProfit = (arr) => {
    let minValue = arr[0];
    let maxProfit = 0;

    for (let i = 1; i < arr.length; i++) {
        const value = arr[i];
        if (value < minValue) {
            minValue = value;
        }
        const profit = value - minValue;
        if (profit > maxProfit) {
            maxProfit = profit
        }
    }

    return maxProfit;
}

const result = maxProfit([7,1,5,3,6,4]);
console.log(result);