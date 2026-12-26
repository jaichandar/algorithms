const countVowels = (str) => {
    const vowelHash = {};
    const vowels = ['a','e','i','o','u'];
    for (let i = 0; i < vowels.length; i++) {
        const char = vowels[i];

        if (char in vowelHash) {
            vowelHash[char]++
        } else {
            vowelHash[char] = 1;
        }
    }
    return count(str, vowelHash)
    
}

const count = (str, hash, i = 0, c = 0) => {
    if (str.length === i) {
        return c;
    }
    const char = str[i];
    if (char in hash) {
        c++;
    }
    return count(str, hash, ++i, c);
}

const result = countVowels('hello');
console.log(result);