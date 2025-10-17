let arr = [1, 2, 4, 5, 7]
// index= [0 1 2 3 4]
arr[0] = 566
console.log(arr, typeof arr)

console.log(arr.length)

console.log(arr[0])
console.log(arr[2])
console.log(arr[4])

console.log(arr.toString())

console.log(arr.join(" And "))

console.log(arr.pop())
console.log(arr)

arr.push(100)
console.log(arr)

arr.push("Ayush")
console.log(arr)

arr.shift()   // works same as pop
console.log(arr)

arr.unshift(45) // works same as push
console.log(arr)

delete arr[0]
console.log(arr)

let a1 = [1, 2, 3]
let a2 = [4, 5, 6]
let a3 = [7, 8, 9]
let d = a1.concat(a2, a3)
console.log(d)

let numbers = [1, 2, 3, 4, 5]
numbers.splice(1, 2)
console.log(numbers)
numbers.splice(1, 3, 222, 333)
console.log(numbers)

const num = [1, 2, 3, 4]
console.log(num.slice(2))
const num1 = [1, 2, 3, 4]
console.log(num1.slice(1, 3))
