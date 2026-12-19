const countDigits = (numbers) => {
    numbers = Math.abs(numbers);
    numbers = String(numbers);
    let length = 0;
    for (let i = 0; i < numbers.length; i++) {
        length++;
    }
    return length;
}

const result = countDigits(259);
console.log(result);