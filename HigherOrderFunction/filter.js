let age = [10,20,25,30,50,14,67]
let elder = function(num){
  return num>30
}
const res = age.filter(elder)
console.log(res)


let younger = [10,20,25,30,50,14,67]

const output = age.filter((num)=>
   num<30
)
console.log(output)


