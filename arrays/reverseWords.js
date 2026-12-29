var reverseWords = function(s) {
    s = s.trim().split(' ');
    s = s.filter((val) => val !== '');
    let left = 0;
    let right = s.length - 1;
    while (left <= right) {
        const temp = s[left];
        s[left] = s[right];
        s[right] = temp; 
        left++;
        right--;
    }
    return s.join(' ');
};

const result = reverseWords('a good   example');
console.log(result);