const maximumCount = (nums) => {
    let negative = 0;
    let positive = 0
    for (let i = 0; i < nums.length; i++) {
        const value = nums[i];
        if (value !== 0) {
            if (value > 0) {
                positive++;
            } else if(value < 0) {
                negative++;
            }   
        }
    }
    return Math.max(positive, negative);
}

const result = maximumCount([5,20,66,1314]);
console.log(result);