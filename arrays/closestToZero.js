const closestToZero = (arr) => {
    let closest = Math.abs(arr[0]);

    for (let i = 0; i < arr.length; i++) {
        const value = Math.abs(arr[i]);

        if (value < closest) {
            closest = arr[i];
        }
    }
    
    if (closest < 0 && arr.includes(Math.abs(closest))) {
        return Math.abs(closest)
    } else {
        return closest;
    }
}

const result = closestToZero([2,-1,2]);
console.log(result);