// object literal
let iQpersons ={
    name1 :'karthik',
    name2 : 'sathwik',
    name3 : 'kushab'
}
console.log(iQpersons.name1)
console.log(iQpersons.name2)


//object constructor

const books= new Object();
books.authorname = 's-chand';
books.cost = 250;
books.subject = 'm1'

console.log(books.subject)

//constructor

function Person(name,age){
 this.employee = name
 this.older = age
}
let candiate = new Person('karthik muppidi',28)
console.log(candiate)

// object.create()
// This is used when we want to inherit properties from an existing object while 
// creating a new object

let animal = {
    name : 'elephant',
    task : function(){
          let interview = 'developing side'
          console.log(interview)
    }
}
 let out = Object.create(animal)
 console.log(out.name)
 out.task()


//  object.assign()
 let target = {
     point : 'iam target'
 }

 let source = {
    referal : 'take my referal to the target point we will combine'
 }
  let concept = Object.assign(target,source)
  console.log(concept)
