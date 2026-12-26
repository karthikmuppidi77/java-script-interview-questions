
//using Arrow function
// const numbers = [10, 20, 30, 40];
// const result = numbers.map(num=>
//     num*4
// );

// console.log(result);

const brand = 'RedTape'
const mainPrice = [5000,4999,5999,9000]
const percentage = function (num){
     return num*30/100;
}
const discount = mainPrice.map(percentage)
console.log(discount)
console.log(brand)


const product = 'RedTape'
const mainPriceValue = [5000,4999,5999,9000]
const finalAmount = mainPrice.map((num)=>{
    return num-num*30/100
})
console.log(finalAmount)
console.log(product)
