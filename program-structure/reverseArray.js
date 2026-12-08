//take array as an argument and produce a reversed array
function reverseArray (myArray) {
    let reversedArray = [];
    for (let i = myArray.length - 1; i >= 0; i--){
        reversedArray.push(myArray[i]);
    }
    return reversedArray;
}

// modify the array given as argument by reversing its elements

function reverseArrayInPlace (myArray) {
    let size = Math.floor(myArray.length / 2);
    let temp = 0;
    for (let i = 0; i < size; i++) {
        temp = myArray[i];
        myArray[i] = myArray[myArray.length - 1 - i];
        myArray[myArray.length - 1 - i] = temp;

    }
    return myArray;
}

console.log(reverseArrayInPlace([1,2,3]))