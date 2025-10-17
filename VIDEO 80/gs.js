class User {

    constructor(name) {
        // involes the name
        this.name = name;
    }

    get name() {
        return this._name;
    }
    set name(value) {
        if (value.length < 4) {
            console.log("Nmae is too short.");
            return;
        }
        this._name = value;
    }
}

let user = new User("John");
console.log(user.name); // John

// setter is running
user.name = "Ayush" // Name is too short.
console.log(user.name)
