const missingNumber = (nums) => {
    const n = nums.length;
    const sum = (n * (n + 1) )/ 2;
    let ac = 0;
    for (let i = 0; i < nums.length; i++) {
        ac += nums[i];
    }
    return sum - ac;
}

const result = missingNumber([3,0,1]);
console.log(result);