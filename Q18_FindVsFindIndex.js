
//find

function findMethod(){
    let arr = [
        {
            id : 1,
            name : 'karthik muppidi'
        },
        {
            id : 2,
            name : 'ram gopal'
        },
        {
            id : 2,
            name : 'venu Gopal'
        },
        {
           id : 3,
           name : 'parital pradeep'
        }

    ];


    console.log('check')
      
    // let data = arr.find(result)
    // console.log(data)

    let obj =function(x){
      return x.id == 3
    } 
     console.log(obj({id:3}))
     let result  = obj({id:3})
     console.log(result)

   let data = arr.find(obj)
    console.log(data)

    let output = arr.find((x)=>{return x.id == 2})
    console.log(output)

    ////FindIndex

    let index = arr.findIndex((x)=>{return x.id == 2})
    console.log(index)

}
    findMethod()

