const removeDuplicate = (arr) => {
  let i = 0;
  for (let j = 0; j < arr.length; j++) {
    const value = arr[j];
    if (arr[i] !== arr[j]) {
      i++;
      arr[i] = arr[j];
    }
  }
  for (let k = i + 1; k < arr.length; k++) {
    arr[k] = '_'
  }
  return arr;
}

const result = removeDuplicate([1,1,1,2,2,3,4]);
console.log(result);