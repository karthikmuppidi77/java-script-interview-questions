let num = {
    vale : 10
}
Object.freeze(num)
num.vale= 20;
console.log(num.vale)
num.value2 =30
console.log(num.value2)
console.log(num)

let offers = {
    cloths :'10%',
    flowers : '12%',
}
// Object.seal(offers)
offers.cloths = '30%';
console.log(offers)
offers.electronics = '20%'
console.log(offers)