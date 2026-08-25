// let user = {
//     name : "uttam",
//     age  : 23,
//     address :{
//         city : "cumilla",
//         area : "Chandina",
//         zipcode : "3510"
//     } 
// }
// // console.log(user ["address"]["zipcode"])
// // console.log(user. address. zipcode);
// let entry =  Object.entries(user);
// console.log(entry [0][1]);

let students =[
{
    name : "uttam",
    id : 101
},
{
    name : "noman",
    id : 102
},
{
    name : "tohin",
    id : 103,
    address : {
        city : "cumilla",
        thana : "chandina",
        porshoba : "chandina",
        Option : ["uttra", "dhaka", "gulshan", "gazipur"]
    }
},

]
students[2].address.Option[3]= "premium"
console.log(students[2].address.Option[3]);