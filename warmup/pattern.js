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

// -----------------------------------------------------------
// 1
// 01
// 010
// 1010
// 10101

let toggle = 1;
for (let i = 1; i <= 5; i++) {
    let rows = '';
    for (let j = 1; j <= i; j++) {
        rows += toggle;
        if (toggle === 1) {
            toggle = 0;
        } else {
            toggle = 1;
        }
    }
    console.log(rows);
}