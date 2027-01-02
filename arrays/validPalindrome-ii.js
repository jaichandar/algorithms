var validPalindrome = function(s) {
    let left = 0;
    let right = s.length - 1;
    const twoStrings = [];

    while (left <= right) {
        const leftValue = s[left];
        const rightValue = s[right];

        if (leftValue !== rightValue) {
            const removedLeftValue = removeChar(s, left);
            const removedRightValue = removeChar(s, right);
            twoStrings.push(removedLeftValue, removedRightValue);
            break; 
        }
        left++;
        right--;
    }
    if (!twoStrings.length) {
        return true;
    }
    if (palindrome(twoStrings[0]) || palindrome(twoStrings[1])) {
        return true;
    } else {
        return false;
    }
};

const palindrome = (str) => {
    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

const removeChar = (string, index) => {
    let res = '';
    for (let i = 0; i < string.length; i++) {
        const value = string[i];
        if (i !== index) {
            res += value;
        }
    }
    return res;
}

const result = validPalindrome('malayalams') // true
console.log(result);