  const fs = require('fs');

  let Data = "Hello EveryOne my name is Gautam Dubey";

  fs.writeFile("./text1.txt",Data,(err)=>{
    if (err) {
        console.log(err);
    }else{
        console.log("File created!!");
    }
  })