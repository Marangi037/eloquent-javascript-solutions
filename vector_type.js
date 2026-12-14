class Vec {
    constructor (x, y){
        this.x = x;
        this.y = y;
    }
    plus(newVec){
        return  new Vec(this.x + newVec.x, this.y + newVec.y);
    }
    minus(newVec){
        return new Vec(this.x - newVec.x, this.y - newVec.y)
    }
    get length(){
        return Math.sqrt(this.x ** 2 + this.y ** 2);
    }
}

/* let vec = new Vec(1, 2);
console.log(vec.plus(new Vec(2, 3)));
console.log(new Vec(1, 2).minus(new Vec(2, 3)));
console.log(new Vec(3, 4).length); */
