const findDisappear = (nums) => {
    let count = 0;
    const hash = {};
    const result = [];

    for (let i = 0; i < nums.length; i++) {
        count++;
        const value = nums[i];

        if (value in hash) {
            hash[value]++
        } else {
            hash[value] = 1;
        }
    }

    for (let i = 1; i <= count; i++) {
        if (!hash[i]) {
            result.push(i)
        }
    }

    return result;
}

const result = findDisappear([4,3,2,7,8,2,3,1]);
console.log(result);