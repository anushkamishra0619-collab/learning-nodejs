const http=require("http");
const fs=require("fs");
const path=require("path");
http.createServer((req,resp)=>{
    const filePath = path.join(__dirname, "..", "web.html");

    fs.readFile(filePath,'utf-8',(err,data)=>{
        if(err){
            resp.writeHead(500,{"Content-Type":"text/plain"});
            resp.write("Internal Server Error");
            resp.end();
        }else{
            resp.writeHead(200,{"Content-Type":"text/html"});
        resp.write(data);
        resp.end();
        }
    })
}).listen(4000);