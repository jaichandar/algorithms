const mergeStringAlternative = (word1, word2) => {
    let result = '';
    const word = word1.length > word2.length ? word1 : word2;
    for (let i = 0; i < word.length; i++) {
        const value = word1[i];
        const value1 = word2[i];
        if (value) {
            result += value;
        }
        if (value1) {
            result += value1;
        }
    }
    return result;
}

const result = mergeStringAlternative('ab','pqrs');
console.log(result);