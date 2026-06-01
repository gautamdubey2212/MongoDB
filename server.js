 const http = require('http');

 const server = http.createServer((req,resp)=>{
    switch (req.url) {

        case "/":
            resp.end("Home....");
            break;

        case "/about":
            resp.end("About....");
            break;

             case "/about":
            resp.end("Contact....");
            break;

        default:
            resp.end("Error....");
            break;
    }

});

server.listen(7000, () => {
    console.log("Server running on port 7000");
});