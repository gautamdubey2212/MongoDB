fs.readFile("./text1.txt",(err)=>{
    if (err) {
        console.log(err);
    }else{
        console.log(data.toString());
    }
 })