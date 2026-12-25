const http=require("http");
const fs=require("fs");
const path=require("path");
http.createServer((req,resp)=>{
    const filePath = path.join(__dirname, "..", "html/form.html");
    
    fs.readFile(filePath,"utf-8",(err,data)=>{
        if(err){
             resp.writeHead(500,{"Content-Type":"text/plain"});
             resp.end("Internal Server Error");
             return;
        }
             resp.writeHead(200,{"Content-Type":"text/html"});
             if(req.url=="/"){
             resp.write(data);
             }else if(req.url=="/register"){
                resp.write("<h1>Data Submitted</h1>");
             }
             resp.end();

        
            
})
}).listen(3000);
    
    