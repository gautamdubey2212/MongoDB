const fs = require('fs');

fs.unlink("./text1.txt",(err)=>{
    if (err) {
       console.log(err); 
    }else{
        console.log("File Deleted successfullyy!!!");
    }
})