 function AmazonCart(...mobileProducts){ 
    console.log(mobileProducts)
 }
 AmazonCart('poco x6','samsung m17','iphone18pro','realme2')


 function cart(first,...items) {
    console.log(first);
    console.log(items[2]);
}

cart("Laptop", "Mobile", "Mouse", "Keyboard")

function organicUtsav(){

   const organic = {
   toys:'etikoppaka',
   farm:'agriculture pestiside',
   trend:'ice cream mango',
   stalls: 200
}
 const{toys,...rest} = organic // destructuring
 console.log(toys)
 console.log(rest)
}
organicUtsav()


function organicUtsav(a, b, c) {
    console.log(a);
    console.log(b);
    console.log(c);
}

const items = ['toys', 'farm', 'mango'];
console.log(items)
console.log(...items)
// output = ['toys','farm','mango'] //out put if i call with out spread operator


// Rest	Spread
// Used in function parameters	Used in function calls
// Collects arguments	Expands array values
// Creates an array	Passes individual values


