const findChampion = (grid) => {
    let index = 0;
    let sum = 0;
    for (let i = 0; i < grid.length; i++) {
        const value = grid[i];
        let gridSum = 0;
        for (let j = 0; j < value.length; j++) {
            gridSum += value[j];
        }

        if (gridSum > sum) {
            sum = gridSum;
            index = i;
        }
    }
    return index;
}

const result = findChampion([[0,0,1],[1,0,1],[0,0,0]]);
console.log(result);