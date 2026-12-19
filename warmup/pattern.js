for (let i = 1; i <= 5; i++) {
    let pattern = '';
    for (let j = 1; j <= i; j++) {
        pattern += `${i} `
    }
    console.log(pattern)
}
// --------------------------------------------------------------
// ----*
// ---**
// --***
// -****
// *****

for (let i = 1; i <= 5; i++) {
    let row = '';

    for (let j = 1; j <= 5 - i; j++) {
        row += '-'
    }
    
    for (let k = 5; k > 5 - i; k--) {
        row += '*';
    }

    console.log(row)
}