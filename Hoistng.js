// let bookName;
console.log(bookName) 
var bookName ='chandra'

greet()
function greet(){
    console.log('iam a great')
}

// world()
var world = ()=>{
    console.log('hello world')
}

console.log(world1)
var world1 = 'india'

// var a;
// console.log(a)
let a = 10;
console.log(a)

//arrow function with single parameter

var add =num=>num+5
console.log(add(5))

function adding(a,b,c){
    console.log(arguments)
}
adding(1,3,5)

const test =(a,b,c)=>{
    console.log(arguments)
}
test(1,3,5)

//  Arrow function does not have their own this. Instead, they inherit this from the 
// surrounding code at the time the function is defined.

const user = {
    name: "John",

    greet: function() {
        console.log(this.name);
    }
};

user.greet(); //john


const user1 = {
    name: "John",

    greet: () => {
        console.log(this.name);
    }
};

user1.greet(); // undefined

const user2 = {
    name: "John",

    greet: function() {

        const arrow = () => {
            console.log(this.name);
        };

        arrow();
    }
};

user2.greet();

function Person(name, age) {
    this.name = name;
    this.age = age;
}

const person1 = new Person("John", 25);

console.log(person1.name);
console.log(person1.age);

const person2 = new Person('karthik',27)
console.log(person2.name)
console.log(person2.age)


const Person2 = (name, age) => {
    this.name = name;
    this.age = age;
};

const person = new Person2("John", 25);
// console.log(person)

