function arrayToList (myArray){
    let list = null;
    for (let i = myArray.length - 1; i >= 0; i--){
        list = { value: myArray[i], rest: list}

    }
    return list
}

// list to array

function listToArray (list) {
    let myList = [];
    for (let node = list; node; node = node.rest) {
        myList.push(node.value);
    }
    return myList;
}



//nth version
function nth (list, N) {
    if(!list) return undefined;
    else if (N == 0){
        return list.value;
    }
    else{
        return nth(list.rest, N-1)
    }
}

function prepend(val, list){
    return { value: val, rest: list};
}


