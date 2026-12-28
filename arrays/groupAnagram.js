const groupAnagram = (arr) => {
    const modValues = arr.map((val) => {
       return val.split('').sort().join('');
    })
    const hash = {};
    for (let i = 0; i < modValues.length; i++) {
        const value = modValues[i];

        if (value in hash) {
            hash[value].push(arr[i]);
        } else {
            hash[value] = [arr[i]];
        }
    }
    return Object.values(hash);
}

const result = groupAnagram(["eat","tea","tan","ate","nat","bat"]);
console.log(result);