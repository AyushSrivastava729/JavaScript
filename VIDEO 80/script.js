let obj = {
    a: 1,
    b: "Ayush"
}

console.log(obj)

// prototypes are formed to use the prototypical inheritance

//let animal = {
//    eats: true
//};

//let rabbit = {
//    jumps: true
//};

//rabbit.__proto__ = animal; // sets rabbit.[[Prototype]]=animal

class Animal {
    constructor(name) {
        this.name = name;
        console.log("Object is created...")
    }
    eats() {
        console.log("Kha raha hoon")
    }

    jumps() {
        console.log("Kood raha hoon")
    }
}


class lion extends Animal {
    constructor(name) {
        // to call animal constructor use super keyword
        super(name)
        this.name = name;
        console.log("Object is created...")
    }
    eats() {
        super.eats() // to run super class method also
        console.log("Kha raha hoon and roars")
    }
}

let a = new Animal("Bunny");
console.log(a)

let l = new lion("Shera")
console.log(l)