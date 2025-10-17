function nice(name) {
    console.log("hey " + name + " you are nice!")
    console.log("hey " + name + " you are good")
    console.log("hey " + name + " your tshirt is  nice")
    console.log("hey " + name + " your course is good too")
}
nice("Ayush")
nice("Bhupendra")
nice("Girish")




function sum(a, b, c = 5) {
    /*  console.log(a + b)
      console.log(a - b)
      console.log(a * b)
      console.log(a / b)
      console.log(a % b)
      */
    return a + b + c
}
result1 = sum(3, 6)
result2 = sum(7, 5)
result3 = sum(3, 14, 1)
console.log("The evaluated results of these expression is:", result1)
console.log("The evaluated results of these expression is:", result2)
console.log("The evaluated results of these expression is:", result3)

// Arrow Function
const func1 = (x) => {
    console.log("Hey i am an Arrow Function", x) 
}
func1(45)
func1(18)
func1(7)


