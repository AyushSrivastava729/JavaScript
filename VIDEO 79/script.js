let a = prompt("Enter first number")

let b = prompt("Enter second number")
if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("Sorry this is not allowed")
}

// this will append the string, so we need to convert it in integer
//let sum =a+b 
let sum = parseInt(a) + parseInt(b)


function main() {
    let x = 2;
    try {
        console.log("The sum is", sum * x)
        return true

    } catch (error) {
        console.log("Error aa gya bhai")
        return false
    }
    finally {
        console.log("files are being closed and DB connection is being closed")
    }
}
let c = main()

/* without finally the code execution will still takes place.
finally are profitable in the functions,and when we write the return
statement in the function,the remaining code after the return statement
will not be executed,so finally are used to execute the return code 
after the first return code is being executed
*/