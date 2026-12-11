function every2(array, test) {
   return !array.some(element => !test(element));
}

function every(array, test){
    return array.reduce((a, b) => a && test(b), true);
}


