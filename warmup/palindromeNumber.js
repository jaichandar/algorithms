// console.log(1234 % 10)
// console.log(Math.floor(1234 / 10))

const pNumber = (number) => {
    let reverse = 0;
    let clone = number;
    while (number > 0) {
        const rem = Math.floor(number % 10);
        reverse = Math.floor(reverse * 10) + rem;
        number = Math.floor(number / 10);
    }
    return reverse === clone;
}

const result = pNumber(121);
console.log(result)