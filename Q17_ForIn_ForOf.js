// Both for-in and for-of are used to iterate over the datastructure

// dataStructures-Array,StringnnodeList

//for-in
const fruits = ['guava','mango','grapes']
for(let i of fruits){
    console.log(i)
}
 
const vegitables =  {
    protien : 'soyabeans',
    vitaminA : 'carrort',
    iron     :  'spinch',

}
console.log(Object.keys(vegitables))
console.log(Object.values(vegitables))
console.log(Object.entries(vegitables))
console.log('*****************')
for (let key of Object.keys(vegitables)) {
  console.log(key);
}
for (let key in Object.keys(vegitables)) {
  console.log(key);
}
for (let key of Object.values(vegitables)) {
  console.log(key);
}

console.log('*****************1')
for (let key of Object.values(vegitables)) {
  console.log(key);
}
console.log('*****************2')

for (let [key,value] of Object.entries(vegitables)) {
  console.log(key,value);
}
// Day 2

let i = [5,6,10];
for(let k in i){
  console.log(k)
}

let i1= [5,6,10];
for(let k of i1){
  console.log(k)
}

let roadTypes = {
  type1 : 'CC',
  type2 :  "BT roads",
  type3 : 'mud Roads'
}
for (let roads in roadTypes){
  console.log(roads)
}

let RoadTypes = {
  type1 : 'CC',
  type2 :  "BT roads",
  type3 : 'mud Roads'
}
// for (let roads of RoadTypes){
  // console.log(roads)
// }

//output - TypeError: RoadTypes is not iterable

let RoadTypes1 = {
  type1 : 'CC',
  type2 :  "BT roads",
  type3 : 'mud Roads'
}

console.log(RoadTypes1.type3); 
// console.log(RoadTypes1[type3]); //dynamic


for (let roads in RoadTypes1){
  console.log(RoadTypes1[roads])
}

console.log('indian highways')

let HighwayNames = {
  name1 : 'national Highway',
  name2 : 'state Highway',
  name3 : 'express Highway'
}
for(let ministry in Object.keys(HighwayNames)){
     console.log(ministry)
}
for(let ministry of Object.values(HighwayNames)){
     console.log(ministry)
}
for(let ministry of Object.entries(HighwayNames)){
    for(let converting of ministry){
      console.log(converting)
    }
}


