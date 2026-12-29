let x =[1,2,45,67,87]
let y =[3,4]
let z= [...x,...y]
let z1 = x+y;
let z2 = x.concat(y)  // older 
console.log(z2)
let z3 = [...x,...y,...z] //modern
console.log(z3)

let k = x;
k.push(98) 
console.log(k)
console.log(x)

let k1 = [...x]
k1.push(100)
console.log(k1)
console.log(x)

// array
let numbers = [10,20,30]
numbers.push(40)
numbers.push(50)
console.log(numbers)

let initialValue =[...numbers,'organic farming','vizag utsav']
console.log(numbers)
console.log(initialValue)


// with out push add new numbers

let newNumbers = [...numbers,50,70]
console.log(newNumbers)

let naam = 'karthik'
let seperate = naam.split('')
console.log(seperate)

// now in itreable with the spread operator in string formate

let peru = 'peddi'
let hesaru = [...peru]
console.log(hesaru)


// Passing array of values as individual arguments to a function

let primeNumbers =[2,5,7,11]
function add(p,q,r){
      console.log(p,q,r)
}
add(...primeNumbers)

//interview question

let num = [1,2,3]
let outervalues = [...num,4,5]
console.log(outervalues)

let GrowingCities = {
   city1 : 'vizag',
   city2 : 'surat'
}

GrowingCities.city3 = 'pune';
console.log(GrowingCities)
let extensionGrowinCities = {...GrowingCities,city3:'Ahambadbad'}
console.log(extensionGrowinCities)

let AutomobileCity = {
   ...GrowingCities,
   city4 : 'Vijaywada'
}
console.log(AutomobileCity)