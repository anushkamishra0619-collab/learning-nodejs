const http=require("http");
const fs=require("fs");
const path=require("path");
const queryString=require("querystring");
http.createServer((req,resp)=>{
    const filePath = path.join(__dirname, "..", "html/form.html");
    fs.readFile(filePath,"utf-8",(err,data)=>{
        if(err){
            resp.writeHead(500,{"Content-Type":"text/plain"});
            resp.end("Internal Server Error");
            return;
        }resp.writeHead(200,{"Content-Type":"text/html"});
             if(req.url=="/"){
             resp.write(data);
             resp.end();
             }else if(req.url=="/register"){
                let dataBody=[];
                req.on("data",chunk=>{
                    dataBody.push(chunk);
                });
                req.on("end",()=>{
                    let rawData=Buffer.concat(dataBody).toString();
                    let readableData=queryString.parse(rawData);
                    console.log(readableData);
                });
            
                resp.write("<h1>Data Submitted</h1>");
                 resp.end();
    
        
            }
    

});
}).listen(5000);