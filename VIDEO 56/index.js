console.log("hello i am conditional tutorial")

let age=17;
let grace=2;
// let age+=grace;
console.log(age+grace)
console.log(age-grace)
console.log(age/grace)
console.log(age ** grace) // exponential operator

if((age+grace)>18){
    console.log("you can drive")
}
else if(age==0){
    console.log("Are you Kidding ?")
}
else if(age==1){
    console.log("Are you again Kidding ?")
}
else{
    console.log("you cannot drive")
}


a=6
b=8
let c=a>b?(a-b):(b-a)
/*
translates to:
if(a>b){
let c=a-b
}
else{
  let c=b-a
 }
*/
console.log(c)