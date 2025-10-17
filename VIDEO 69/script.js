let a = 6

function factorial(number) {
    // shortcut to create arrays and using reduce to create factorial program
    let arr = Array.from(Array(number + 1).keys())
    console.log(arr.slice(1,))
    // .reduce((a,b)=>a*b) no need of return a*b
    let c = arr.slice(1,).reduce((a, b) => {
        return a * b
    })
   return c
}



function facfor(number){
    let fac=1;
    for (let index = 1; index <=number; index++) {
       fac=fac*index 
    }
    return fac
}
console.log(factorial(a))
console.log(facfor(a))
