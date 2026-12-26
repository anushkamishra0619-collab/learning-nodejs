const http=require("http");
const userForm=require("./data");
const userData=require("./userdata");

http.createServer((req,resp)=>{
    resp.writeHead(200,{"Content-Type":"text/html"});
    if(req.url=="/"){
        userForm(req,resp);
    }else if(req.url=="/submit"){
        userData(req,resp);
    }
    resp.end();
}).listen(3200);
