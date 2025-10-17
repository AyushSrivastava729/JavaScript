console.log(" I am a tutorial on loops")

let a = 1
/*console.log(a)
console.log(a+1)
console.log(a+2) */
for (i = 0; i < 100; i++) {
    console.log(a + i);
}

let obj = {
    name: "Ayush",
    role: "programmer",
    company: "code with Ayush AI"
}
for (const key in obj) {
    const element = obj[key];
    console.log(element)
    console.log(key)
}
for (const c of "Ayush") {
    console.log(c)
}
let b = 0;
while (b < 6) {
    console.log(b)
    b++;
}

let c = 10;
do {
    console.log(c)
    c++
} while (c < 6);


