const sortSentance = (s) => {
    const hash = {};
    s = s.split(' ');
    for (let i = 0; i < s.length; i++) {
        const place = s[i].slice(s[i].length - 1);
        const value = s[i].slice(0, s[i].length - 1);
        hash[place] = value;
    }
    let res = '';
    for (let i = 1; i <= s.length; i++) {
        res += `${hash[i]} `;
    }
    return res.trim();
}

const result = sortSentance('Myself2 Me1 I4 and3');
console.log(result)