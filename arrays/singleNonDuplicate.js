var singleNonDuplicate = function(nums) {
    const hash = {};

    for (let i = 0; i < nums.length; i++) {
        const value = nums[i];

        if (value in hash) {
            hash[value]++;
        } else {
            hash[value] = 1;
        }
    }

    for (let key in hash) {
        if (hash[key] === 1) {
            return Number(key);
        }
    }
};