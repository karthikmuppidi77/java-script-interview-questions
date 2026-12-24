// var is depricated in moderen java script we are not using

var name ='karthik';
name = 'karthik dhoni'
console.log(name)


//var can update same variable in the same scope

var age = 24;
age = 25;
var age =27;
console.log(age)



let hero = 'captain america';
hero =  'doom'
console.log(hero)
// let hero = 'iron man'// in let same variable cannot declare again in the same scope


//const we cannot reassign the redeclare 
 const name1 = 'bhisma';
 name2= 'ganga puthra bishma'; // we cannot resign

 const name3 = 'king shanthu'
 console.log(name3)


  var b=20;
 function test(){
    var a=10;
    console.log(a)
    console.log(b)
    console.log(c)

  
 }

 //console.log(a)

 test();

 var c=3;
