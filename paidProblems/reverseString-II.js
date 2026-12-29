const reverseString_II = (arr) => {
    let str = '';
    arr.forEach((val) => {
        str += val;
    })
    str = str.split(' ');
    let left = 0;
    let right = str.length - 1;

    while (left <= right) {
        const temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
    return str.join(' ').split('');
}

const result = reverseString_II(["t","h","e"," ","s","k","y"," ","i","s"," ","b","l","u","e"]);
console.log(result);

// output:
// ["b","l","u","e"," ","i","s"," ","s","k","y"," ","t","h","e"]