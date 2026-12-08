// Included an optional parameter z for changing the step for the range function.
let range = (x, y, z = 1) => {
    let myArray = [];
    if (z < 0){
        for (let i = x; i >= y; i += z){
            myArray.push(i);
        }
    }
    else {
        for (let i = x; i <= y; i += z){
            myArray.push(i);
        }
    }
    return myArray;
   
}

//addition of array items
let sum = (numbers) => {
    let total = 0;
    for (let i = 0; i < numbers.length; i++){
        total += numbers[i];
    }
        return total;
}


console.log(sum(range(5, 2, -1)));