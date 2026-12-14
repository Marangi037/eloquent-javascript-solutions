class Group {
    constructor(values = []){
        this.values = values;
    }
    add (value) {
        if (this.values.includes(value)){
            return;
        }
        else{
            this.values.push(value);
        }
    }
    delete (value){
        let index = this.values.indexOf(value);

        if (index > -1){
            this.values.splice(index, 1);
        }
    }
    has(value){
        let index = this.values.indexOf(value);
        return index >- 1 ? true : false;
    }
    
    static from (iterable){
        let group = new Group;
        for (let item in iterable){
            group.add(item);
        }
        return group;
    }
    [Symbol.iterator] = function() {
        return new groupIterator(this)
    }
    
}
/* 
let group = Group.from([1, 10]);

group.add(11);
group.delete(10);
console.log(group.has(10)); */


// making th group iterable

class groupIterator{
    constructor(members){
        this.members = members;
        this.position = 0;
    }
    next() {
        if( this.position >= this.members.length){
            return {done: true};
        }
        let result =  { value: this.members[this.position], done: false}
        this.position++;
        return result;
    }
}