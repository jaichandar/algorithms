const countNegativeNumberInMatrix = (grid) => {
    let count = 0;
    for (let i = 0; i < grid.length; i++) {
        const arr = grid[i];
        for (let  j = 0; j < arr.length; j++) {
            const value = arr[j];
            if (value < 0) {
                count++;
            }
        }
    }
    return count;
}

const result = countNegativeNumberInMatrix([[3,2],[1,0]]);
console.log(result)