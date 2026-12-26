const palindrome = (str, i = str.length - 1, palstr = '') => {
    if (i < 0) {
        if (str === palstr) {
            return true;
        } else {
            return false;
        }
    }
    const char = str[i];
    palstr += char;
    return palindrome(str, --i, palstr);
}

const result = palindrome('madam')
console.log(result);