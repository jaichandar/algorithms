const maxConsecutive = (arr) => {
    let c = 0;
    let max = 0;

    for (let i = 0; i < arr.length; i++) {
        const value = arr[i];
        if (value > 0) {
            c++;
        }
        if (c > max) {
            max = c;
        }
        if (value == 0) {
            c = 0;
        }
    }
    return max;
}

const result = maxConsecutive([1,1,0,1,1,1]);
console.log(result);