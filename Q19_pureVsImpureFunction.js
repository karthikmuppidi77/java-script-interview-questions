// pure   function
let c = 15
function add (a,b,){
     return a+b

}

console.log(add(5,10))

//impure function with string

let message = 'good morning'
function greeting(name){
  return `hi welcome ${name},${message}`
}
console.log(greeting('karthik'))

//proper function with number

let indiancode = 91
function codes(country){
    indiancode = 92
    return `${country},${indiancode}`

}
console.log(codes('india'))
console.log(codes('india'))
console.log(codes('india'))


// improper function

let count = 10;
function decreament(){
    count --;
    return count;
}
console.log(decreament())
console.log(decreament())
console.log(decreament())
console.log(decreament())
console.log(decreament())
console.log(decreament())

