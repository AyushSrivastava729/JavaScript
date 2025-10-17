let a=[1,93,5,6,88]
 for (let index = 0; index < a.length; index++) {
    const element = a[index];
    console.log(element)
} 

let b=[1,9,5,6,8]
b.forEach ((value,index,arr)=>{
    console.log(value,index,b)
})

let obj={
    a:1,
    b:2,
    c:3
}
// used in the context of object
for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const element = obj[key];  
        console.log(element,key) 
    }
}

let c=[1,2,3,4,5]
for (const iterator of c) { // either say iterator or value or element
    console.log(iterator)
}
