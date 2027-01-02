const employee1 = {
  name : 'karthik',
  designation : 'mern stack',


}
const employee2 = {
  name : 'sunitha',
  designation : 'FE',
}
const employee3 = {
  name : 'Aswin',
  designation : 'php',

}
    const role = function(companyName,location){
    console.log(`my name is ${this.name} and iam ${this.designation} developer.iam working in ${companyName} and he's location is ${location}`)
  }

role.call(employee1,'vasmigroup','visakhapatnam')
role.apply(employee2,['vasmi group','visakhapatnam'])
role.call(employee3,'infosys','hyderabad')
const later = role.bind(employee1,'KR technologoies','srikakulam')
later()
