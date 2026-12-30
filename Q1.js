let a = 'karthik';
a = 7
console.log(a)

    function test(){
        let maths = 10;
        let science =9;
        let social =10;
        let hindi =10;
        console.log(maths)
        console.log(science)
        console.log(social)
        console.log(hindi)
        console.log(age)

    }

test()



  var a1= 'karthik';
  a = 7 // reassign
  console.log(a)
  var a1 = 'karthik dhoni' // redeclartion
  var age = 27;
  var highestMarks = 10;
  var name = 'karthik'

    function test(){
        var maths = 10;
        var science =9;
        var social =10;
        var hindi =10;
        console.log(maths)
        console.log(science)
        console.log(social)
        console.log(hindi)
        console.log(age)
        console.log(name)
    }

test()
console.log(highestMarks)
console.log(name)


function test(){
    if(1==1){
        var a = 10;
    }

    console.log(a)
}

// console.log(a)

function test(){
    if(1==1){
        let a = 10;
         console.log(a)
}
    console.log(a)
}

// test()


function assignment(){
    for(var i =0;i<=10;i++){
        console.log(i)
    }
    console.log(i)
}
// assignment()

function assignment(){
    for(let i =1;i<=10;i++){
        console.log(i)
        if(i<=11){
            console.log(`the value ${i} is printing `)
        }
        else{
            console.log('error')
        }
    }
    // console.log(i)

}
assignment()


const city1 ='vizag'
console.log(city1)
const city2 = 'vizianagaram'
const connectedCities = city1 +" "+ city2
console.log(connectedCities)


// Array 

const christainCountaries = ["USA","Canada","switzerland"]
christainCountaries.push("Argentana");   // ["Argentana","Brazil","Engaland"]
christainCountaries.shift(); // remove from front side 
christainCountaries.pop(); // remove from backside
console.log(christainCountaries)


//object

const employee ={
    salary : 250000,
    name: 'karthik',
    company: 'vasmi'
}
employee.company = 'vasmi group'
console.log(employee.company)


//function

const addNumber = function(a,b){
    return a+b;
};
console.log(addNumber(10,20))

const multiply = (a,b)=>{
    return a*b
}
console.log(multiply(2,3))


//higher orderfunction


const numbers = [10, 20, 30, 40];
const result = numbers.map(num=>
    num*4
);

console.log(result);


//non-primitiva data type





var evenNumbers = [2,4,6,8,10]
var add = function addition(a){
    return  a +2 ;
    console.log(add)
}
 console.log(add)
 
let king = function(){
  let name = 'karthik';
  let age  = 28;
  console.log(name)
 console.log(age)

}
king()


var name ='thala'
 function greet(){
    var codirector = 'karthik dhoni'
    console.log(codirector)
}
console.log(name)
greet()

let fruits = ["Apple", "Banana", "Mango", "Orange"];
let removed = fruits.pop();
console.log(removed); // Apple
console.log(fruits);  // ["Banana", "Mango", "Orange"]