var singleNumber = function(nums) {
    const hash = {};
    nums.forEach((val) => {
        val = Number(val)
        if (val in hash) {
            hash[val]++;
        } else {
            hash[val] = 1;
        }
    })
    for (let key in hash) {
        if (hash[key] <= 1) {
            return Number(key);
        }
    }
};