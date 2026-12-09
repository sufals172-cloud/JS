// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         let error=true
//         if(error){
//             resolve({name:'Sufal',age:20})
//         }
//         else{
//             reject("Error: Something went wrong")
//         }
//     })
// }).then((user)=>{
//     console.log(user)
//     return user.name
// }).then(function(username){
//     console.log(username)
// }).catch((error)=>{
//     console.log(error)
// }).then(()=>{
//     console.log("executed")
// })








// async function get(){
//     try{
//     const user=await Promiseone
//     console.log(user)}
//     catch(error){
//         console.log("Handle the error")
//     }
// }
// get()




async function get(){
    try{
    const data= await fetch('https://api.github.com/users/hiteshchoudhary')
    const d1= await data.json()
    console.log(d1)
    }
    catch(error){
        console.log("Handel the error")
    }
}
get()