const http=require("http");
const fs=require("fs");
const path=require("path");
http.createServer((req,resp)=>{
    if(req.url=="/"){
    const filePath = path.join(__dirname, "..", "html/form.html");
    fs.readFile(filePath,"utf-8",(err,data)=>{
        if(err){
            resp.writeHead(500,{"Content-Type":"text/plain"});
            resp.end("Internal Server Error");
            return;
        } resp.write(data);
        resp.end();
    });
}
else if(req.url=="/style.css"){
    const filePath = path.join(__dirname, "..", "html/style.css");
    fs.readFile(filePath,"utf-8",(err,data)=>{
        if(err){
            resp.writeHead(500,{"Content-Type":"text/plain"});
            resp.end("Internal Server Error");
            return;
        } resp.writeHead(200,{"Content-Type":"text/css"});
        resp.write(data);
        resp.end();
    });
}
else if(req.url=="/register"){
    resp.writeHead(500,{"Content-Type":"text/html"});
    resp.write("<h1>Data submitted</h1>");
    resp.end();
}

}).listen(5000);