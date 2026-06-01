const { error } = require("console");
const fs=require("fs")

const data="Hello ,Node .js!"
fs.writeFile("./message.txt",data,(err)=>{
    if (err) {
        console.log(err);
        
    }else{
        console.log("data Writen Successfully");
       
    }
})

// fs.readFile("./message.txt",(err,data)=>{
//     if (err) {
//         console.log(err);
        
//     }else{
//         console.log(data.toString());
//     }
// });

// const data=" Update data"
// fs.appendFile("./message.txt",data,(err)=>{
//     if (err) {
//         console.log(err);
        
//     }else{
//         console.log("Data Appended Successfully");
        
//     }
// })

// fs.unlink("./message.txt",(err)=>{
//     if (err) {
//         console.log(err);
        
//     }else{
//         console.log("Data deleted Successfully");
        
//     }
// })