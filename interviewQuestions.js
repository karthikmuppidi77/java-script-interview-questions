
// hoisting let nd const we cannot access the values before initilization

console.log(jayanthi)
var jayanthi = 'bal diwas'

//normal function

update()
function update(){
    console.log('andhra vij to hyderabad with in 2 hrs journey was implemented the central government ')
    var proposal ='NDA government'

}
 // Arrow function 
   
//    nationalHighway()
   var nationalHighway = ()=>{
       console.log('andhra vij to hyderabad with in 2 hrs journey was implemented the central government ')
       var proposal ='NDA government'
 }
//out put we will get type error
 

//arrow function does not have this ,instead it will inhert the surronding code from parent side  the function is defined 

//normal function

    // var richestCountry = 'norway';
    // var cleanestCountry = 'japan'; 
      const countryKnowledge = {
       richestCountry : 'europe',
       cleanestCountry : 'Asian' ,
       strongestCountries:  function (islamCountry){
         
        let WesternCountry = 'Saudhi Arabia'
        console.log(islamCountry)
        console.log(this.richestCountry)
        console.log(this.cleanestCountry)
        return WesternCountry
    }
    
}
   
    countryKnowledge.strongestCountries('isreal')
    const output= countryKnowledge.strongestCountries()
    console.log(output)


    
const popularStates = {

    USA:'texas',
    MP : 'jhansi',

    greet: function(){
        const state = (vizag)=>{
        console.log(vizag)
        console.log(this.USA)
        console.log(this.MP)  
    }

    greet()
}
}
popularStates.Andhrapradesh('city of destiny')