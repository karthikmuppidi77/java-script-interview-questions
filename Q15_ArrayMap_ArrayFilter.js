
// Map Array
let oddNumbers =[1,3,5,7,9,10]

const square = function(num){
          return num*num
}
const largestValues = function(value){
    return value > 50
}
const result = oddNumbers.map(square).filter(largestValues) // chaining
console.log(result)

