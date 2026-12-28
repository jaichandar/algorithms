const relativeSortArray = (arr1, arr2) => {
    const res = [];

    for (let i = 0; i < arr2.length; i++) {
        const value = arr2[i];
        const respectiveValue = arr1.filter((v) => v === value);
        res.push(...respectiveValue);
    }
    let notFound = [];
    for (let i = 0; i < arr1.length; i++) {
        const value = arr1[i];
        if (!res.includes(value)) {
            notFound.push(value);
        }
    }
    res.push(...notFound.sort((a, b) => a - b));
    return res;
}

const result = relativeSortArray([28,6,22,8,44,17], [22,28,8,6])
console.log(result);