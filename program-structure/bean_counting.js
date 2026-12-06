function countBs (char) {
    let counter = 0;
    let record = 0;
    while (counter < char.length) {
        if (char[counter] == "B") record += 1;
        counter++;
    }
    return record;
}
console.log(countBs("lovbB"));

function countChar (char, letter) {
    let counter = 0;
    let record = 0;
    while (counter < char.length) {
        if (char[counter] == letter) record += 1;
        counter++;
    }
    return record;
}

console.log(countChar("string", "g"));
