const isEven = (x) => {
    if (x < 0) {
        x = Math.abs(x);
        return isEven(x);
    }
    else{   
        if (x == 0){
            return true;
        }
        else if(x == 1){
            return false;
        }
        else {
            return isEven(x-2);
        }
    }
}

console.log(isEven(-2));