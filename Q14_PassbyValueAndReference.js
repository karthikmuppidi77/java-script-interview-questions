// pass by value
let num = 34
console.log(num)

let action = 'marvels'
function thrillerMovies(name){
    name = 'eve'
    console.log(name)
}
thrillerMovies('thriller')
console.log(action)
//pass by reference

let arr = [1,2,3]
function AddtoArr(value){
    value.push(5)
    console.log(value)
}
AddtoArr(arr)
console.log(arr)