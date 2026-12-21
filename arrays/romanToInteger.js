const romanToInteger = (str) => {
    const romanHash = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        const firstValue = str[i];
        const nextValue = str[i + 1];
        if (romanHash[nextValue] > romanHash[firstValue]) {
            sum += (romanHash[nextValue] - romanHash[firstValue]);
            i++;
        } else {
            sum += romanHash[firstValue];
        }
    }
    return sum;
}

const result = romanToInteger('MCMXCIV');
console.log(result);