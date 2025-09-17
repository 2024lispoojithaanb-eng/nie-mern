const http = require('http');
//adding two numbers
let a=5;
let b=6;
let sum = a+b;

const server = http.createServer((req, res)=>{
    //response shown in browser
    res.end(`the sum is : ${sum}`);
});
server.listen(4000, ()=>{
    console.log("server running on http://localhost:4000");
});