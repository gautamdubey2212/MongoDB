 const fs = require('fs');

 let data = "Heloo, Node.js";

 fs.appendFile("./text1.txt",data,(err)=>{
    if (err) {
        console.log(err);
    }else{
        console.log("Data Appended!!");
    }
 })