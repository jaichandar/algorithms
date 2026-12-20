const secondHigest = (s) => {
    const numbers = normalize(s);
    let largest = -Infinity;
    let secondLargest = -Infinity;
    for (let i = 0; i < numbers.length; i++) {
        const value = numbers[i];
        if (value > largest) {
            secondLargest = largest;
            largest = value;
        } else if (value > secondLargest) {
            secondLargest = value;
        }
    }

    if (secondLargest === -Infinity) {
        return -1
    } else {
        return secondLargest;
    }
}

const normalize = (s) => {
    let result = [];
    for (let i = 0; i < s.length; i++) {
        const value = s[i]
        if (value.charCodeAt() >= 48 && value.charCodeAt() <= 57) {
            result.push(Number(value))
        }
    }
    return [...new Set(result)];
}

const result = secondHigest('dfa12321afd');
console.log(result);